# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [2.0.0] - 2026-12-15

### Added

- Explicit `bs5Components` map ready to spread into `appCtrl.init({ components })`.
- Vitest coverage for actions, containers, fields, navigation and tables.

### Changed

- **Breaking:** requires `@dblimp/core@^2.0.0` and explicit component
  registration.
- Aligned package exports and English agent-oriented README with the v2
  contracts; BS5 remains the legacy surface ahead of deprecation.
- Removed the unimplemented `JsonEditorField` placeholder from BS5 exports and
  showcase; the complete editor lives in `@dblimp/bs6`.

### Fixed

- `ScrollContainer` renders a single scroll viewport without duplicated
  wrappers.
- `FileField` loads `lzma` lazily (avoids browser bundling crashes).

## [0.0.2] - 2026-09-03

### Changed

- Full TypeScript migration of the package sources. Build passes cleanly
  (`cjs` + `esm`).

### Added

- Project README.

[2.0.0]: https://github.com/joneldiablo/dblimp/releases/tag/v2.0.0
[0.0.2]: https://github.com/joneldiablo/dblimp/releases/tag/v0.0.2
