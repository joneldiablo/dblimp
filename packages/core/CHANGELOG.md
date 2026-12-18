# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [2.0.2] - 2026-12-18

### Fixed

- Removed the `padding-bottom: 2rem` / `margin-bottom: -2rem` hack on the
  transformed `ScrollContainer` content so its invisible overflow no longer
  covers clickable siblings below the container (detached `ScrollBar` tracks
  and sticky footers now receive pointer events).

## [2.0.1] - 2026-12-18

### Added

- Transform scroll controller registry (`scroll-controller`) so a detached
  `ScrollBar` targeting a `ScrollContainer` reads its metrics and drives its
  `transform: translate` without using `scrollLeft`.
- `ScrollContainer` `scrollBarMode="none"` for containers controlled by an
  external/detached `ScrollBar`.
- Showcase story `core/containers/scroll-table` with sticky header/footer
  tables controlled by both integration modes.

### Fixed

- `ScrollContainer` absolute horizontal offsets for native controlled
  `ScrollBar` changes and `update.<name>` `position`/`percentage` events.
- `ScrollBar` native track minimum sizing inside flex containers.

## [2.0.0] - 2026-12-15

### Added

- Explicit schema component registration maps (`coreComponents`) and recursive
  `static dependencies` registration.
- Standardized `eventHandler` helpers/contract (`emitComponentEvent`,
  `onComponentEvent`, `emitEvent`, `onEvent`, `offEvent`).
- CSS-first responsive contract (`styleContract`, container queries, shared
  breakpoints, tokens) and `useJsonRender`, schema validation utilities.
- Native `ScrollBar` bridge and `ScrollContainer` modes (`custom`/`native`,
  external target portal) with CSS smooth programmatic scrolling.
- Vitest + jsdom test suite and architecture ADRs 001–004.

### Changed

- **Breaking:** components must be registered explicitly; removed legacy
  `Group`, `CardGroup` and `GridGroup` components (`GroupField` remains).
- `JsonRenderComponent` / `JsonRenderContainer` re-resolve templates and sync
  child render props on every update.
- Events use normalized `{ [name]: detail }` envelopes on `<event>.<name>`
  channels.

### Fixed

- `ScrollContainer` stale closures, duplicate wrappers and external/native
  scrollbar synchronization.
- `GridSwitchContainer` no longer mutates read-only React element keys
  (React 19 compatibility).
- `Component.rootClassesProp` hook lets components forward `classes` to inner
  controls without leaking them onto the root element.
- `JsonRender` no longer wraps `NavigationNavLink` / `NavigationLink` sections
  in extra `<section>` elements.

## [0.0.2] - 2026-09-03

### Changed

- Full TypeScript migration of the package sources. Build passes cleanly
  (`cjs` + `esm`).

### Added

- Project README.

[2.0.2]: https://github.com/joneldiablo/dblimp/releases/tag/v2.0.3
[2.0.1]: https://github.com/joneldiablo/dblimp/releases/tag/v2.0.2
[2.0.0]: https://github.com/joneldiablo/dblimp/releases/tag/v2.0.0
[0.0.2]: https://github.com/joneldiablo/dblimp/releases/tag/v0.0.2
