# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [2.0.0] - 2026-12-15

### Added

- Explicit component map export for schema registration.

### Changed

- **Breaking:** requires `@dblimp/core@^2.0.0`; register via the component map.
- Upgraded `react-konva` compatibility for React 19.
- Rewrote README for agent-oriented usage.

### Fixed

- `konvaComponents` now wraps `react-konva` string intrinsic exports
  (`RectKonva`, `LayerKonva`, `CircleKonva`, ...) instead of skipping them.
- Expanded showcase examples to cover the original Konva library demos
  (basic shapes, draggable, transformer, free drawing, gradients/shadows,
  animation, text labels and custom shapes).

## [0.0.2] - 2026-09-03

### Changed

- Full TypeScript migration of the package sources. Build passes cleanly
  (`cjs` + `esm`).

### Added

- Project README.

[2.0.0]: https://github.com/joneldiablo/dblimp/releases/tag/v2.0.0
[0.0.2]: https://github.com/joneldiablo/dblimp/releases/tag/v0.0.2
