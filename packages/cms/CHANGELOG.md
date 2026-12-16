# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [2.0.0] - 2026-12-15

### Added

- Explicit `cmsComponents` map (alias of `CMS_COMPONENTS`) and deprecated
  `registerCmsComponents` compatibility helper.
- Declared `@dblimp/floating` and `@dblimp/splide` peer dependencies used by
  templates.

### Changed

- **Breaking:** requires `@dblimp/core@^2.0.0` and compatible package peer
  versions; register components via `appCtrl.init({ components })`.
- **Breaking:** removed legacy `Group`, `CardGroup`, `GridGroup` usage.
- Vitest integration and English README.

### Fixed

- `ArticlesList` link clicks no longer crash with `info.name.match is not a
  function`; navigation uses the normalized id/name, syncs `location` props and
  the demo/link route falls back to `article.name ?? article.id ?? index`.
- `BlogPost` renders injected children only once (template slot owns them).
- `CalendarField` hour-selector floating panel now has an opaque card style,
  spacing and aligned radio options.
- `CardNavigation` defaults to a `row g-2` grid with responsive column widths
  and no unresolved `$props/*` class names.
- `CmsTemplate` supports single-section custom `view` objects, renders the
  `children` slot once, and resolves `_templateArrayProp` items.
- Schema template reactivity and component dependency registration.

## [0.0.2] - 2026-09-03

### Added

- Initial port of the `cms-dbl-components` JSON-template components to
  TypeScript as `@dblimp/cms`.
- 11 template components: `ArticlesList`, `BlogPost`, `CalendarField`,
  `CardNavigation`, `CardPanelNavigation`, `CardPlans`, `CardService`,
  `CmsTemplate`, `EndpointLoader`, `HeaderBlog`, `Notifications`,
  `OpeningHours`.
- `Image` higher-order component (`withSrc`) that rewrites `/assets` URLs
  based on the current environment.
- `registerCmsComponents()` bootstraps the Goat component registry with the
  CMS component types via `addComponents`.
- `utils/assets` and `utils/find-scrollable-parent` helpers.

[2.0.0]: https://github.com/joneldiablo/dblimp/releases/tag/v2.0.0
[0.0.2]: https://github.com/joneldiablo/dblimp/releases/tag/v0.0.2
