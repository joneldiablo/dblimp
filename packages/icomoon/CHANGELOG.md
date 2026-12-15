# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [2.0.0] - 2026-12-15

### Added

- Explicit `icomoonComponents` map.
- Bundled default icon set usable without `addIcons`; verified identical to
  the 95-icon `dbl-components`/`@farm-js/react-goat` default catalog.
- `getList()` export and name-deduplicated `addIcons()` merging.

### Changed

- **Breaking:** requires explicit registration via `appCtrl.init({ components })`.
- Rewrote README for agent-oriented usage.

## [0.0.2] - 2026-09-03

### Changed

- Full TypeScript migration of the package sources. Build passes cleanly
  (`cjs` + `esm`).

### Added

- Project README.

[2.0.0]: https://github.com/joneldiablo/dblimp/releases/tag/v2.0.0
[0.0.2]: https://github.com/joneldiablo/dblimp/releases/tag/v0.0.2
