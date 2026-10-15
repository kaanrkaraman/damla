# Damla

Download videos from Instagram, X, Facebook and YouTube without leaving Safari.

Open a post, click Damla in the toolbar and pick what you want. Everything runs on your Mac.

## Install

1. Download the latest `Damla-<version>.dmg` from [Releases](https://github.com/kaanrkaraman/damla/releases/latest).
2. Drag Damla to Applications and open it from there.
3. In Safari, open Settings › Extensions, turn on Damla and allow it on the sites you use.

### Chrome

The Chrome extension talks to the Damla app from steps 1 and 2, so install that first and keep it running.

1. Download `Damla-Chrome-<version>.zip` from the same release, unzip it and move the folder somewhere it can stay.
2. Open `chrome://extensions`, turn on Developer mode (top right), click Load unpacked and choose that folder.
3. Open a video on Instagram, X, Facebook or YouTube and click the download button on the video, or the Damla icon in the toolbar.

To update, replace the folder with the one from the new release and click the reload button on Damla in `chrome://extensions`.

Damla needs macOS 14 or later on Apple Silicon.

## Use

- Click the Damla icon on a page with videos. Download one, or tap Select and download several at once.
- Download buttons also appear on the videos themselves. You can turn them off in Settings.
- Pick a resolution, a save location and whether to sort files into folders by site.
- Turn on Safari session for posts that need a login. Safari then needs Full Disk Access for Damla.

The icon is dimmed on pages without videos.

## Languages

English, Turkish (Türkçe) and German (Deutsch). Damla follows your system language.

## Build from source

See [CONTRIBUTING.md](CONTRIBUTING.md).

## Credits

Damla uses [yt-dlp](https://github.com/yt-dlp/yt-dlp) and [FFmpeg](https://ffmpeg.org), and updates itself with [Sparkle](https://sparkle-project.org). Released under the [MIT License](LICENSE).
