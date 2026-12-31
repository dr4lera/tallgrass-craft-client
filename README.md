# Tallgrass Craft

The Tallgrass Craft launcher for Windows and Mac.

[Download the launcher](https://dr4lera.github.io/tallgrass-craft-client/) · [Latest release](https://github.com/dr4lera/tallgrass-craft-client/releases/latest) · [Get help](https://github.com/dr4lera/tallgrass-craft-client/issues)

The download website lives in `docs/` and is published with GitHub Pages from `main /docs`. It uses self-hosted launcher assets and Nunito/Monocraft (OFL licenses included). Platform downloads have a verified static fallback and refresh from the public latest-release API when available. No accounts, analytics, or secret configuration are stored by the site.

To preview: `python3 -m http.server 8768 --bind 127.0.0.1 --directory docs`

This repository hosts public download pages and release files. It does not expose local account data, signing keys, QA worlds, or private launcher build files.

## Community themes

[Browse and share themes](https://dr4lera.github.io/tallgrass-craft-client/themes.html). Downloads work without an account. Sharing uses GitHub’s own sign-in and issue composer; the site never asks for passwords or tokens. Open issues titled `[Theme] Name` with a valid fenced JSON theme appear in the gallery. Authors can edit their posts; closing a post removes it from discovery. Community themes are appearance-only JSON and are marked separately from built-in presets.

My themes finds public posts by GitHub username on the site. It does not authenticate a visitor or grant editing access; GitHub checks ownership when the author edits or closes a post. The gallery reads only public issues and never requests a personal access token.
