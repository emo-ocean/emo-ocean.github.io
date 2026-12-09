# Blog Maintenance

## Entry Points

- [Home](https://emo-ocean.github.io/)
- [Velvet Arcade (Embedded HTML5 Games)](https://emo-ocean.github.io/games/)
- [Tags & Search](https://emo-ocean.github.io/tag.html)
- [RSS Feed](https://emo-ocean.github.io/rss.xml)

## Architecture & Configuration

This site is generated with [Gmeek](https://github.com/Meekdai/Gmeek).
Global metadata, English localization (`"i18n": "EN"`), head asset injection, and navigation links live in [config.json](config.json).

All custom Persona-inspired blue UI assets and embedded HTML5 games live under `static/` at the repository root. Gmeek copies everything inside `static/` directly into `docs/` during every full build:

- `static/theme/ocean-atelier.css` & `static/theme/ocean-atelier.js`: Velvet Blue kinetic UI theme, geometric shard & clockwork background canvas, embedded homepage Arcade stage, live tag/keyword filtering, sticky article TOC, image lightbox, and Daytime / Dark Hour theme sync.
- `static/games/index.html`: Standalone Velvet Arcade gallery (`/games/`).
- `static/games/elden-poker.html`: *Elden Poker* (15-floor tactical poker roguelike; `static/games/tide-lantern.html` redirects here for backward compatibility).
- `static/games/prism-chart.html`: *Prism Chart* (Arcana optics puzzle with 10 handcrafted charts + endless generator).
- `static/games/echo-stones.html`: *Echo Stones* (Velvet Major Arcana tile synthesis with Arcana Shift).

## Build & Deployment

The [build Gmeek workflow](.github/workflows/Gmeek.yml) runs automatically when the repository owner opens or edits an Issue, on its daily schedule (UTC 16:00), or manually via `workflow_dispatch`.
Edit articles through GitHub Issues, and edit theme or game files under `static/` + `config.json` (do not hand-edit generated files inside `docs/`).
