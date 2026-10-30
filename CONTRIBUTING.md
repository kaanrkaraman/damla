# Contributing

## Setup

```sh
git config core.hooksPath .githooks
bun install
uv sync
scripts/lint.sh
```

You need Xcode, [uv](https://docs.astral.sh/uv/) and [Bun](https://bun.sh).

## Layout

- `extension/src` is the browser extension in TypeScript. `bun run build` bundles it into `extension/dist` (Safari) and `extension/dist-chromium`; `bun run dev` rebuilds unminified with sourcemaps on every change.
- `helper/server.py` is the local download helper. It uses only the standard library.
- `Damla/` is the Xcode project for the app and the extension wrapper.
- `packaging/` builds, signs, notarizes and releases the app.

## Build

```sh
./packaging/build.sh
```

Without signing variables this makes an ad-hoc build that runs on your Mac. Safari needs "Allow Unsigned Extensions" for it. A release also needs your own Developer ID, notarization profile and Sparkle key; see `packaging/README.md`. If you fork the project, generate a new Sparkle key and replace `SUPublicEDKey` and `SUFeedURL` in `Damla/Damla/Info.plist`.

## Checks

- `scripts/format.sh` formats Python, TypeScript and Swift.
- `scripts/lint.sh` runs ruff, ty, pytest, tsc, Biome, swift-format, shellcheck and `scripts/check.py`, which keeps versions, the helper port, the API version, the manifest and the translations consistent.
- The pre-commit hook runs both, and also scans the staged changes for secrets, generated files and large files.

## Commits

[Conventional Commits](https://www.conventionalcommits.org): `type(scope): subject`, with type one of `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore` or `revert`. The header is at most 50 characters, starts in lowercase and has no final period. Make one change per commit.

## Translations

Strings live in `extension/_locales/<lang>/messages.json` and `Damla/Damla/Localizable.xcstrings`. To add a language, add it to both and to `knownRegions` in the Xcode project. `scripts/check.py` fails when a string is missing or unused.

## Releasing

```sh
python3 scripts/bump_version.py X.Y.Z
PUBLISH=1 SIGN_ID="Developer ID Application: ..." NOTARY_PROFILE=... packaging/release.sh
```

Write the changes under `[Unreleased]` in `CHANGELOG.md` first. The release uses them as the update notes.

See [docs/internals.md](docs/internals.md) for decisions that are not obvious from the code.
