# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.1.0-alpha.1] - 2026-12-16

### Added

- New Bootstrap 6 alpha 2 display components: `Avatar`, `AvatarGroup`
  (avatars stack), `Chip` and `Stepper`, exported in `bs6Display` and
  `bs6Components`.
- New BS6 form fields backed by native plugins: `ComboboxField`
  (`combobox.js`, single + multiple chips), `DatepickerField`
  (`datepicker.js` + `vanilla-calendar-pro`, single/multiple/range modes),
  `OTPInputField` (`otp-input.js`, groups/mask/types + `complete` event) and
  `PasswordStrengthField` (`strength.js` meter + `strength` event).
- Optional peers `@floating-ui/dom` and `vanilla-calendar-pro` aligned with
  `bootstrap@6.0.0-alpha.2`.
- Vitest coverage for all new display components and fields.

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
- Complete native `JsonEditorField` with validation, Format/Minify and
  `change`/`update`/`invalid` events.
- IcoMoon base icon styles, `PanelContainer` component stylesheet and full
  navigation/menu/card-list styling.

### Fixed

- `RangeField` input-group joins and compact divisor addon; `NoWrapField` root
  no longer emits a wrapper section.
- `GroupField` no longer duplicates addons/children; `FileButtonField` applies
  button classes to the inner button with proper markup/styles.
- `RadioField`/`CheckboxField` option alignment and BS6 `btn-check` button
  format (inputs hidden inside the button label).
- `PanelContainer` hover expansion stabilization and responsive width styles.
- Navigation icon fallbacks/caret sizing, `MenuItem` intrinsic width and badge
  layout, `CardListNavigation` chevron/icon fixes, `Navbar` expanded collapse.
- Table/AioTable filter popovers are sized, positioned and visible; AioTable
  toolbar/filters/footer layout uses BS6 theme button classes.

[0.1.0-alpha.1]: https://github.com/joneldiablo/dblimp/releases/tag/v2.0.1
[0.1.0-alpha.0]: https://github.com/joneldiablo/dblimp/releases/tag/v2.0.0
