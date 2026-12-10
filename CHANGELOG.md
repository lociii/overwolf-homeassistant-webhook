# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Changed

## 1.11.0 [2026-12-10]

- Added mandatory ad boxes, see [requirements](https://dev.overwolf.com/ow-electron/getting-started/guidelines-and-requirements/#monetization-requirements).

## 1.10.0 [2026-12-08]

- Update supported games and features
    - Added support for Roblox Microsoft edition (22174)
    - Added support for ARK: Survival Ascended (23476)
    - Added support for ARC Raiders (27168)
    - Added support for Hytale (27618)
    - Added support for Arknights: Endfield (27724)
    - Added support for Slay the Spire 2 (27858)
    - Added support for Call of Duty General Instance (27860)
    - Added support for Windrose (27886)
    - Added support for Subnautica 2 (27936)
    - Added support for WARDOGS (28196)
    - Added support for Aniimo (28230)
    - Added support for WoW Forever (28268)
    - Added support for ROB RUN (28318)
    - Added support for Roblox - Rivals (46883)
    - Extended support for World of Warcraft (765)
    - Extended support for League of Legends (5426)
    - Extended support for Dota 2 (7314) and Valorant (21640)
    - Extended support for Warframe (8954) and Counter-Strike 2 (22730)
    - Extended support for Rainbow Six: Siege (10826)
    - Extended support for PUBG (10906)
    - Extended support for Apex Legends (21566)
    - Updated support for Rocket League (10798)
    - Removed support for Hearthstone (9898)
    - Removed support for League of Legends: Swarm (13956)
    - Removed support for Diablo 2 Resurrected (21848)
    - Removed support for Halo Infinite (21854)
    - Removed legacy Call of Duty game IDs (23424, 24542, 234241), some are now covered by Call of Duty General Instance (27860)
- Changes to game IDs
    - Teamfight Tactics is now reported as Game ID 28164 instead of 21570
    - Teamfight Tactics PBE is now reported as Game ID 28162 instead of 215701
- Bug fixes and improvements
    - Game detection logs showing the title and game ID, with explanations when unsupported games or invalid settings prevent listening.
    - Startup log history for windows opened later, and visible game event provider errors.
    - Dismiss buttons and 30-second auto-close timers for settings success and error messages. Showing another message resets its timer.
    - Register game features with retries, cancellation, and callback timeouts; require supported features and successful initial game information before reporting listener startup.
    - Limit webhook batches to 100 events and the queue to 1,000 events, retaining the newest events when full. Abort requests after 10 seconds and flush queued events when listening stops. Delivery remains fire and forget, without retries or response-status validation.
    - Resize the event log to the remaining window space, shrinking it while messages are visible and restoring it when they close.
    - Refresh the game-feature scraper, development dependencies, and build tooling; enable strict TypeScript checking.
    - Use game-update data directly and ignore stale running-game queries when games start, stop, or switch.
    - Recheck the running game after settings are saved and use the background window's configuration.
    - Decode JSON-encoded game data recursively, including nested objects and arrays.
    - Render event logs as text instead of HTML.
    - Validate saved webhook URLs and throttle values when loading settings.

## 1.9.0 [2025-11-27]

- Update supported games and features
    - Added support for Battlefield 6 (26462)

## 1.8.0 [2025-11-20]

- Update supported games and features
    - Added support for Minecraft Bedrock (22176)
    - Added support for Peak (26092)
    - Added support for 2XKO (26840)
    - Extended support for Genshin Impact (21656)
    - Extended support for Elden Ring Nightreign (25918)
    - Removed support for Starcraft 2 (5855)
    - Removed support for Heroes of the Storm (10624)
    - Removed support for XDefiant (22994)
    - Removed support for Starfield (23222)
    - Removed support for Stormgate (23818)
    - Removed support for Manor lords (24176)
    - Removed support for Hades 2 (24218)
    - Removed support for The First Descendant (24360)
- Renovate development environment and update dependencies

## 1.7.0 [2025-06-29]

- Update supported games and features
    - Added support for League of Legends: Arena (22848)
    - Added support for Marvel Rivals (24890)
    - Added support for Schedule 1 (25610)
    - Added support for Splitgate 2 (25884)
    - Added support for Elden Ring Nightreign (25918)
    - Added support for Rematch (26120)
    - Added support for League of Legends: Arena PBE (215561)
    - Added support for Teamfight Tactics PBE (215701)
    - Removed support for Valheim (21668)
    - Removed support for Eternal Return (21672)
- League of Legends: Arena (incl. PBE) and Teamfight Tactics (only PBE) are now reported with specific Game IDs again
- Game scraper: Change how we decide which games are supported and which are not

## 1.6.0 [2025-04-14]

- Update supported games and features
    - Added support for Street Fighter 6 (22894)
    - Added support for Monster Hunter Wilds (25446)
    - Added support for REPO (25448)
    - Removed support for League of Legends PBE: Arena (22848)
    - Removed support for Marvel Rivals (24890)
    - Removed support for Teamfight Tactics PBE (22848)
- League of Legends, League of Legends: Arena and Teamfight Tactics are now all reported as Game ID 5426

## 1.5.0 [2025-01-18]

### Changed

- Update supported games and features
    - Added support for League of Legends: Swarm
    - Added support for Supervive
    - Added support for Deadlock
    - Added support for Black Myth Wukong
    - Added support for Call of Duty: Black Ops 6 and Call of Duty: Warzone 2.0
    - Added support for Warhammer 40000 Space Marine 2
    - Added support for Path of Exile 2
    - Added support for Marvel Rivals
    - Removed support for [World of Tanks](https://dev.overwolf.com/ow-native/live-game-data-gep/supported-games/deprecated/world-of-tanks)
    - Removed support for [World of Warships](https://dev.overwolf.com/ow-native/live-game-data-gep/supported-games/deprecated/world-of-warships)
- Renovate environment

## 1.4.1 [2024-09-06]

### Changed

- Fix minimum required Overwolf version, thanks [@RHeynsZa](https://github.com/RHeynsZa)

## 1.4.0 [2024-08-21]

### Changed

- Update supported games and features
    - Added support for Dark and Darker
    - Added support for Hearthstone
    - Added support for Roblox
    - Added support for The First Descendant
    - Added support for Wuthering Waves
    - Improved support for Stormgate

## 1.3.0 [2024-06-19]

### Changed

- Update supported games and features

## 1.2.0 [2024-02-12]

### Changed

- Limit event log to 100 events
- Add button to manually clear event log
- Fix dev environment with GitHub Codespaces

## 1.1.0 [2023-11-20]

### Changed

- Event will now contain the short title of a game
- Event key `event` has been renamed to `type`
- Allow all .local URLs as hook targets
- Update feature scraper
- Update supported games and features

## 1.0.0 [2023-01-30]

- Initial release
