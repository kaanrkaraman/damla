# Changelog

All notable changes to Damla. Each release section is shown to users in the update dialog and on the GitHub release page.

## [Unreleased]

## [0.9.0] - 2026-12-14

### Added
- TikTok support: download buttons on videos in the For You feed and on video pages.

## [0.8.1] - 2026-12-10

### Changed
- Downloads now fetch up to 8 video fragments in parallel for faster HLS and DASH downloads.
- Inline download buttons batch layout reads and skip redundant redraws while scrolling or when tabs are in the background.

### Fixed
- Restored inline download buttons on X after X removed `data-testid` attributes from posts, including quote posts with quoted videos.
- Inline download buttons hide when covered by modals or sticky headers, stay deduplicated per post, and move cleanly into Instagram post modals.
- Starting a download from the popup now updates the toolbar badge and inline page buttons.
- Fixed a rare helper deadlock on verbose `yt-dlp` stderr output and hardened settings/history file writes against concurrent requests.

## [0.8.0] - 2026-10-30

### Added
- The extension also runs in Chrome. Load the folder from `Damla-Chrome-<version>.zip` unpacked; downloads still go through the Damla app, and cookies come from the browser that started the download.

## [0.7.3] - 2026-10-15

### Changed
- The popup opens faster.
- The selected option in Settings is brighter.
- Settings keep the height of the video list.

## [0.7.2] - 2026-10-15

### Changed
- The video list and Settings share one popup size.
- The selected option in Settings is filled with the accent color.

## [0.7.1] - 2026-10-15

### Fixed
- Damla crashed right after launching, which stopped the helper from restarting, "Check for updates" and the Safari extension prompt.

## [0.7.0] - 2026-10-15

### Changed
- The extension is rebuilt in TypeScript.
- The bundled Python is 3.14.

## [0.6.1] - 2026-10-15

### Changed
- Switches in Settings follow the system accent color.

## [0.6.0] - 2026-10-15

### Added
- German translation; the extension and the app follow the system language.
- A warning in the popup when the extension and the helper do not match.
- "What's new" link in Settings and release notes in the update dialog.

### Changed
- The helper listens on port 7560.
- The folder picker prompt follows the system language.

### Fixed
- Safari could refuse to load the extension after the app had run, because Python wrote cache files into the signed app and broke its signature.
- Reloading the extension no longer logs "duplicate variable" errors on open pages.

## [0.5.0] - 2026-10-15

### Added
- Manual "Check for updates" under the version footer in Settings.
- The toolbar icon dims on pages without videos.

### Changed
- Resolution and format share one Video group; every selector slides between options.
- The video codec follows what the Mac plays natively; VP9 is never downloaded.
- Settings keep the size of the video list and no longer explain every option.

## [0.4.1] - 2026-10-15

### Fixed
- The extension could not reach the helper because its sandbox lacked network access.

## [0.4.0] - 2026-10-15

### Added
- First release: Safari extension and local yt-dlp helper for Instagram, X, Facebook and YouTube.
- Signed and notarized app with automatic updates.
