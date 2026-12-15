# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.1.0-alpha.0] - 2026-12-15

Initial alpha release aligned with `@dblimp/core@^2.0.0` and pinned to
`bootstrap@6.0.0-alpha.2`.

### Added

- Fresh Bootstrap 6 implementation of Actions, Containers, Fields/Controls,
  Navigation and Tables (`Table` + `AioTable`/`DataTable`).
- Explicit `bs6Components` map with BS5 public-name compatibility (D-07)
  and `Group`/`CardGroup`/`GridGroup` intentionally omitted.
- Schema-first templates with `static dependencies`, `static events` and
  `static styleContract` container queries/tokens.
- Native dialog/drawer/menu adapters, external `ScrollBar` in the AioTable
  sticky footer, and CSS smooth programmatic scrolling.
- Vitest suite, showcase stories and Playwright e2e coverage.

[0.1.0-alpha.0]: https://github.com/joneldiablo/dblimp/releases/tag/v0.1.0-alpha.0
