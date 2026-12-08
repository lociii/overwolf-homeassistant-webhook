import { isGameData } from "./game-data"

const featureAttempts = 10
const featureRetryMilliseconds = 3000
const callbackTimeoutMilliseconds = 10000

interface GameEventDelegate {
    onInfoUpdates(data: unknown): void
    onNewEvents(data: unknown): void
    onStatus?(message: string): void
}

export class GameEventListener {
    private controller: AbortController | null = null
    private active = false

    constructor(
        private delegate: GameEventDelegate,
        private features: string[]
    ) {}

    public async start(): Promise<void> {
        this.stop()
        const controller = new AbortController()
        this.controller = controller
        const signal = controller.signal
        try {
            overwolf.games.events.onInfoUpdates2.addListener(this.onInfoUpdates)
            overwolf.games.events.onNewEvents.addListener(this.onNewEvents)
            await this.registerFeatures(signal)
            this.delegate.onStatus?.("Requesting initial game info")
            const result = await this.request<unknown>(signal, (resolve) =>
                overwolf.games.events.getInfo(resolve)
            )
            if (signal.aborted) {
                throw new Error("Game event listener startup cancelled")
            }
            if (
                !isGameData(result) ||
                result.success !== true ||
                (result.res != null && !isGameData(result.res))
            ) {
                throw new Error(
                    "Initial game info query failed: " + JSON.stringify(result)
                )
            }
            this.active = true
            if (isGameData(result.res)) {
                this.delegate.onInfoUpdates(result.res)
            } else {
                this.delegate.onStatus?.(
                    "No initial game info available; waiting for game updates"
                )
            }
        } catch (error) {
            if (this.controller === controller) {
                this.stop()
            }
            throw error
        }
    }

    public stop(): void {
        this.active = false
        this.controller?.abort()
        this.controller = null
        overwolf.games.events.onInfoUpdates2.removeListener(this.onInfoUpdates)
        overwolf.games.events.onNewEvents.removeListener(this.onNewEvents)
    }

    private onInfoUpdates = (
        event: overwolf.games.events.InfoUpdates2Event
    ): void => {
        if (this.active) {
            this.delegate.onInfoUpdates(event.info)
        }
    }

    private onNewEvents = (
        event: overwolf.games.events.NewGameEvents
    ): void => {
        if (this.active) {
            this.delegate.onNewEvents(event)
        }
    }

    private async registerFeatures(signal: AbortSignal): Promise<void> {
        for (let attempt = 1; attempt <= featureAttempts; attempt++) {
            this.delegate.onStatus?.(
                `Registering game features (attempt ${attempt}/${featureAttempts})`
            )
            const result = await this.request<unknown>(signal, (resolve) =>
                overwolf.games.events.setRequiredFeatures(
                    this.features,
                    resolve
                )
            )
            if (isGameData(result) && result.success === true) {
                if (
                    Array.isArray(result.supportedFeatures) &&
                    result.supportedFeatures.some(
                        (feature: unknown) =>
                            typeof feature === "string" &&
                            this.features.includes(feature)
                    )
                ) {
                    this.delegate.onStatus?.(
                        "Registered game features: " +
                            result.supportedFeatures.join(", ")
                    )
                    return
                }
                throw new Error("No requested game features are supported")
            }
            this.delegate.onStatus?.(
                "Game feature registration rejected: " + JSON.stringify(result)
            )
            if (attempt === featureAttempts) {
                throw new Error(
                    "Game feature registration failed: " +
                        JSON.stringify(result)
                )
            }
            await this.request<void>(signal, (resolve) => {
                const timeout = setTimeout(resolve, featureRetryMilliseconds)
                return () => clearTimeout(timeout)
            })
        }
    }

    private request<Result>(
        signal: AbortSignal,
        invoke: (resolve: (result: Result) => void) => void | (() => void)
    ): Promise<Result> {
        return new Promise((resolve, reject) => {
            if (signal.aborted) {
                reject(new Error("Game event listener startup cancelled"))
                return
            }
            let settled = false
            // Native APIs can return request handles despite their void typings.
            // Only our cancellable retry delay returns a cleanup function.
            let cleanupOperation: unknown
            const cleanupInvocation = () => {
                if (typeof cleanupOperation === "function") {
                    cleanupOperation()
                }
            }
            const cleanup = () => {
                clearTimeout(timeout)
                signal.removeEventListener("abort", onAbort)
                cleanupInvocation()
            }
            const fail = (error: unknown) => {
                if (!settled) {
                    settled = true
                    cleanup()
                    reject(error)
                }
            }
            const onAbort = () =>
                fail(new Error("Game event listener startup cancelled"))
            const timeout = setTimeout(
                () => fail(new Error("Game event provider callback timed out")),
                callbackTimeoutMilliseconds
            )
            signal.addEventListener("abort", onAbort, { once: true })
            try {
                cleanupOperation = invoke((result) => {
                    if (!settled) {
                        settled = true
                        cleanup()
                        resolve(result)
                    }
                })
                if (settled) {
                    cleanupInvocation()
                }
            } catch (error) {
                fail(error)
            }
        })
    }
}
