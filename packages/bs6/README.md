# @dblimp/bs6

Bootstrap 6 alpha component package for DBLimp schema-first applications.

## Status

Alpha (`0.1.0-alpha.0`), pinned to `bootstrap@6.0.0-alpha.2`. This package is a
fresh, independent implementation of the `@dblimp/bs5` component surface so it
can evolve with Bootstrap 6 tokens, prefixes (`md:d-none`), CSS Grid and
container queries without carrying Bootstrap 5 constraints.

## Installation

```bash
yarn add @dblimp/bs6 @dblimp/core @dblimp/icomoon @dblimp/floating \
  bootstrap@6.0.0-alpha.2 @floating-ui/dom vanilla-calendar-pro
```

Import Bootstrap 6 CSS in your app entry:

```ts
import "bootstrap/dist/css/bootstrap.css";
```

## Registration (`appCtrl`)

`bs6Components` mirrors `@dblimp/bs5` public names; swapping is transparent for
schemas:

```ts
// before: import { bs5Components } from "@dblimp/bs5";
import { appCtrl, coreComponents } from "@dblimp/core";
import { bs6Components } from "@dblimp/bs6";
import { icomoonComponents } from "@dblimp/icomoon";
import { floatingComponents } from "@dblimp/floating";

appCtrl.init({
  components: {
    ...coreComponents,
    ...bs6Components,
    ...icomoonComponents,
    ...floatingComponents,
    ...projectComponents,
  },
});
```

Subpath imports are available for selective registration, e.g.
`import GridContainer from "@dblimp/bs6/containers/grid-container"` or
`import { AioTable } from "@dblimp/bs6/tables"`.

## Component families

### Actions
- `Action`

### Display (`bs6Display`)
`Avatar`, `AvatarGroup` (`.avatar-stack`), `Chip` (icon/image/dismiss/action/link)
and `Stepper` (active/color steps, horizontal variant, `select.<name>` event).

### Containers
`AlertContainer`, `CardContainer`, `Container`, `DropdownButtonContainer`,
`DropdownContainer`, `FooterContainer`, `GridContainer`,
`ModalButtonContainer`, `ModalContainer`, `OffcanvasContainer`,
`PanelContainer`, `ScrollContainer`, `SlideContainer`, `TabsContainer`.

All are schema-first (`JsonRenderComponent`/`JsonRenderContainer` with JSON
templates), expose `static dependencies`, `static events` and
`static styleContract`. Layout containers are CSS query containers and use
container queries/tokens (`--dbl-*`) instead of JS layout measurement.

`ScrollContainer` supports arbitrary content and two scrollbar modes:
`scrollBarMode="native"` (default, browser scrollbar on the root viewport) and
`scrollBarMode="external"` with `scrollBarTarget` (hides the root native bar on
`scrollBarOrientation` and portals a synced native `ScrollBar` into any target
element, e.g. a sticky footer). `AioTable` already uses this to keep its
horizontal scrollbar in the sticky footer next to the pagination controls.

`scrollBehavior="smooth"` is the default and enables CSS
`scroll-behavior: smooth` for programmatic jumps (opt out with `scrollBehavior="auto"`);
the external `ScrollBar` bridge uses instant offsets to keep drag sync exact.

Schema example (target may be an id, component name, selector or name array
resolved with `-`):

```json
{
  "name": "myScroll",
  "component": "ScrollContainer",
  "scrollBarMode": "external",
  "scrollBarTarget": "${props/name}-barSlot",
  "scrollBarOrientation": "horizontal",
  "content": { "...": "arbitrary schema content" }
},
{
  "name": "myScroll-barSlot",
  "tag": "div",
  "classes": "sticky-bottom",
  "_props": { "id": "myScroll-barSlot" }
}
```

### Forms & controls (`bs6Fields`)
`AutocompleteField`, `CheckboxField`, `ComboboxField`, `DateRangeField`,
`DatepickerField`, `DropFileField`, `Field`, `FileButtonField`, `FileField`,
`GroupField`, `HiddenField`, `JsonEditorField`, `NewPasswordField`,
`NoWrapField`, `OTPInputField`, `PaginationField`, `PasswordStrengthField`,
`RadioField`, `RangeField`, `SelectField`, `SwitchField`, `TextareaField`,
plus aliases `checkbox`, `radio`, `select`, `hidden`.

New BS6 alpha 2 form plugins:
- `ComboboxField`: single `.combobox` and multiple `.combobox-control` with
  chips; options menu rendered from `options`; emits `change`/`update`.
- `DatepickerField`: `datepicker.js` + `vanilla-calendar-pro` inside an adorned
  `.form-control.form-adorn` input; `selectionMode` supports `single`,
  `multiple`, `multiple-ranged`/`range`; emits `change`/`update`/`open`/`close`.
- `OTPInputField`: `otp-input.js` slots with `length`, `groups`, `mask`,
  `separator`, `otpType` and `complete.<name>` event.
- `PasswordStrengthField`: `strength.js` meter (`.strength`, segments,
  `.strength-text`) with `strength.<name>` event and pass-through
  `strengthOptions`.

`JsonEditorField` is a complete native JSON editor (monospace textarea with
live parsing/validation, Format/Minify actions and `change`/`update`/`invalid`
events). Valid values are emitted as parsed JSON. It is BS6-only; BS5 removed
its unimplemented placeholder.

`Group`, `CardGroup` and `GridGroup` are intentionally removed (ADR-001);
`GroupField` remains.

### Navigation (`bs6Navigation`)
`BrandNavigation`, `CardListNavigation`, `CardsNavigation`, `CardNavigation`,
`CardPanelNavigation`, `HeaderNavigation`, `MenuItem`, `Navbar`, `Navigation`,
`SideNavigation`.

### Tables (`bs6Tables`)
- `Table`: schema-first table primitive compatible with BS5 public props.
- `AioTable` (alias `DataTable`): complete port of Kreditor AioTable with
  toolbar slots, page-size selector, refresh, column/header filters, pagination,
  sorting, selection, columns selector, loading/error/empty states, row actions,
  `apiService` fetch queue, debounce, formatters and custom slots.

Table events use canonical `eventHandler` channels (`order.<name>`,
`filter.<name>`, `filterClear.<name>`, `cell.<name>`, `refresh.<name>`,
`load.<name>`, `loaded.<name>`, `error.<name>`, `page.<name>`, `limit.<name>`,
`select.<name>`, `columns.<name>`, `change.<name>`, `ready.<name>`).

## Bootstrap 6 alpha plugin mapping

`bootstrap@6.0.0-alpha.2` does not ship `modal.js`, `dropdown.js` or
`offcanvas.js`; it ships ESM-only modules `collapse.js`, `dialog.js`,
`drawer.js`, `menu.js` (import with `.js`). BS6 adapters map:

| BS5 concept | BS6 implementation |
| --- | --- |
| `ModalContainer` | native `<dialog>` + Bootstrap `Dialog` |
| `OffcanvasContainer` | `<dialog class="drawer">` + `Drawer` |
| `Dropdown*` | `.menu`/`.menu-item` + `Menu` |
| Navbar collapse | `Collapse` from `bootstrap/js/dist/collapse.js` |
| `ComboboxField` | native `.combobox`/`.combobox-control` + `Combobox` (`combobox.js`) |
| `DatepickerField` | native datepicker input + `Datepicker` (`datepicker.js`) |
| `OTPInputField` | `.otp`/`.otp-input` + `OtpInput` (`otp-input.js`) |
| `PasswordStrengthField` | `.strength` + `Strength` (`strength.js`) |

## Contracts

- **Schema-first:** templates use `$props`, `$state`, `$definitions`, `$data`.
- **Dependencies:** every template component name is declared in
  `static dependencies`.
- **Events:** `eventHandler` contract (`ADR-004`): `<event>.<name>` with
  `{ [name]: detail }`.
- **Responsive:** container queries + shared breakpoints
  (`xs 0, sm 576, md 768, lg 1024, xl 1280, 2xl 1536`) per `ADR-003`; no
  `@import "~bootstrap"`.
- **Compatibility:** `bs6Components` covers every key of `bs5Components`; see
  `packages/bs6/src/__tests__/compatibility.test.ts`. Extra BS6 table names:
  `AioTable`, `DataTable`.
- **Legacy props:** BS5 responsive class props are accepted where practical,
  but container-query `responsive`/`styleContract` is the recommended path.

## Development

```bash
NODE_ENV=development yarn vitest run packages/bs6/src
NODE_ENV=development yarn workspace @dblimp/bs6 run build
```

See `docs/architecture/ADR-002-bs6-package.md`,
`ADR-003-responsive-style-contract.md` and `ADR-004-event-contract.md`.
