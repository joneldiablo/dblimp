# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [2.0.0] - 2026-12-15

### Added

- Explicit `youtubeComponents` map.

### Changed

- **Breaking:** requires `@dblimp/core@^2.0.0`; register via the component map.
- Rewrote README for agent-oriented usage.

### Fixed

- The YouTube wrapper/iframe now fills the proportional container at 100%, so
  changing `ratio` resizes the video iframe together with its aspect box.

## [0.0.2] - 2026-09-03

### Changed

- Full TypeScript migration of the package sources. Build passes cleanly
  (`cjs` + `esm`).

### Added

- Project README.

[2.0.0]: https://github.com/joneldiablo/dblimp/releases/tag/v2.0.0
[0.0.2]: https://github.com/joneldiablo/dblimp/releases/tag/v0.0.2
