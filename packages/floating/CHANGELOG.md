# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [2.0.0] - 2026-12-15

### Added

- Explicit `floatingComponents` map and named `FloatingContainer` export.

### Changed

- **Breaking:** requires `@dblimp/core@^2.0.0`; register via the component map.
- Rewrote README for agent-oriented usage.

### Fixed

- `FloatingContainer` binds its reference element after commit so popovers
  position correctly when the reference ref is initially null.
- `FloatingContainer` `open: "toggle"` now uses the latest open state, so a
  second toggle closes the panel instead of only opening it.

## [0.0.2] - 2026-09-03

### Changed

- Full TypeScript migration of the package sources. Build passes cleanly
  (`cjs` + `esm`).

### Added

- Project README.

[2.0.0]: https://github.com/joneldiablo/dblimp/releases/tag/v2.0.0
[0.0.2]: https://github.com/joneldiablo/dblimp/releases/tag/v0.0.2
