const autoCloseMilliseconds = 30000

export class AlertMessage {
    private timeout: ReturnType<typeof setTimeout> | null = null

    constructor(private element: HTMLElement) {
        element
            .querySelector<HTMLButtonElement>(".alert-close")
            ?.addEventListener("click", () => this.hide())
    }

    public show(): void {
        this.hide()
        this.element.classList.add("show")
        this.timeout = setTimeout(() => this.hide(), autoCloseMilliseconds)
    }

    public hide(): void {
        if (this.timeout !== null) {
            clearTimeout(this.timeout)
            this.timeout = null
        }
        this.element.classList.remove("show")
    }
}
