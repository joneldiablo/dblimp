# BS5 → BS6 Compatibility and Migration Guide

This guide is the practical companion to ADR-002 (D-07): swap
`bs5Components` for `bs6Components` with the smallest possible change to
schemas and app code.

## 1. Install and load styles

```bash
yarn add @dblimp/bs6@0.1.0-alpha.1 @dblimp/core@^2.0.0 \
  @dblimp/icomoon@^2.0.0 @dblimp/floating@^2.0.0 \
  bootstrap@6.0.0-alpha.2
```

```ts
import "bootstrap/dist/css/bootstrap.css"; // Bootstrap 6 alpha 2
```

## 2. Swap registration in `app-ctrl.ts`

```ts
// before
import { bs5Components } from "@dblimp/bs5";
// after
import { bs6Components } from "@dblimp/bs6";

appCtrl.init({
  components: {
    ...coreComponents,
    ...bs6Components,
    ...icomoonComponents,
    ...floatingComponents,
    ...projectComponents,
  },
  // controllers, schema, routes unchanged
});
```

`bs6Components` covers every public key of `bs5Components` (enforced by
`packages/bs6/src/__tests__/compatibility.test.ts`) and adds `AioTable` /
`DataTable`.

## 3. Component mapping

### Actions
| BS5 | BS6 |
| --- | --- |
| `Action` | `Action` |

### Containers
| BS5 | BS6 | Notes |
| --- | --- | --- |
| `Container`, `GridContainer`, `ScrollContainer` | same names | CSS query containers; no JS layout measurement; `responsive`/`styleContract` and tokens drive breakpoints |
| `CardContainer`, `FooterContainer`, `TabsContainer`, `PanelContainer` | same names | schema-first templates |
| `AlertContainer` | `AlertContainer` | schema-first template |
| `ModalContainer` | `ModalContainer` | native `<dialog>` + Bootstrap 6 `Dialog` (`dialog.js`); markup/selectors differ from BS5 modal |
| `OffcanvasContainer` | `OffcanvasContainer` | `<dialog class="drawer">` + Bootstrap 6 `Drawer` (`drawer.js`) |
| `DropdownContainer`, `DropdownButtonContainer` | same names | `.menu`/`.menu-item` + Bootstrap 6 `Menu` (`menu.js`) |
| `ModalButtonContainer` | `ModalButtonContainer` | triggers dialog |
| `SlideContainer` | `SlideContainer` | template-backed slider |

Legacy `xsClasses…xxlClasses` props are accepted for compatibility where
practical, but real responsiveness should use `responsive`/CSS container
queries (`ADR-003`).

### Forms & controls (`bs6Fields`)
All BS5 fields are present with the same names: `AutocompleteField`,
`CheckboxField`, `DateRangeField`, `DropFileField`, `Field`, `FileButtonField`,
`FileField`, `GroupField`, `HiddenField`, `NewPasswordField`, `NoWrapField`,
`PaginationField`, `RadioField`, `RangeField`, `SelectField`, `SwitchField`,
`TextareaField`, plus aliases `checkbox`, `radio`, `select`, `hidden`.

BS6-only forms from alpha 2: `ComboboxField` (single/multiple chips),
`DatepickerField` (single/multiple/range calendar), `OTPInputField` (groups/mask/
`complete` event) and `PasswordStrengthField` (native strength meter). Their
plugins require `@floating-ui/dom` and `vanilla-calendar-pro` peers.

`JsonEditorField` is BS6-only: it was removed from BS5 where it was only an
unimplemented placeholder. In BS6 it is a working native textarea JSON editor
with live validation, Format/Minify actions and `change`/`update`/`invalid`
events.

- Every field is schema-first on `FieldBase` (`JsonRenderComponent`), emits
  `change.<name>`, `update.<name>`, `invalid.<name>`, `focus.<name>`,
  `ready.<name>` through `eventHandler` (envelope `{ [name]: detail }`), and
  keeps a debounced raw `<name>` channel for legacy `Form` compatibility.
- Removed by D-06/ADR-001: `Group`, `CardGroup`, `GridGroup`. `GroupField`
  remains.
- Default classes follow Bootstrap 6 (`check`, `radio`, `switch`, prefixed
  `md:col-*`), keep props/schema classes configurable.

### Display (`bs6Display`, BS6-only)
`Avatar`, `AvatarGroup` (`.avatar-stack`), `Chip` and `Stepper` cover Bootstrap 6
alpha 2 surfacing components not present in BS5. They follow the same
schema-first metadata triple (`template`, `dependencies`, `events`,
`styleContract`) and are included in `bs6Components`.

### Navigation (`bs6Navigation`)
Same public names: `BrandNavigation`, `CardListNavigation`, `CardsNavigation`,
`CardNavigation`, `CardPanelNavigation`, `HeaderNavigation`, `MenuItem`,
`Navbar`, `Navigation`, `SideNavigation`. All schema-first; Collapse uses
`bootstrap/js/dist/collapse.js`; events `open`/`close`/`select`/`change` go
through `eventHandler`; responsiveness uses container queries.

### Tables (`bs6Tables`)
| BS5 | BS6 | Notes |
| --- | --- | --- |
| `Table` | `Table` | schema-first shell (`JsonRenderComponent` + template), same public props, events `order`/`filter`/`filterClear`/`cell`/`refresh`/`change`/`ready` |
| — | `AioTable` (alias `DataTable`) | Kreditor AioTable port: toolbar/footer slots, page-size, refresh, column/header filters, pagination, ordering, search/omnisearch, row selection, columns selector, loading/error/empty, row actions, fetch queue + debounce, formatters, custom slots |

## 4. Behavioural differences to check during migration

1. **Bootstrap 6 alpha plugin names**: import `bootstrap/js/dist/collapse.js`,
   `dialog.js`, `drawer.js`, `menu.js` with extension. There is no
   `modal.js`, `dropdown.js` or `offcanvas.js` in `6.0.0-alpha.2`.
2. **Class prefixes**: BS6 uses Tailwind-style prefixes (`md:d-none`,
   `lg:col-6`, `md:col-4`) instead of BS5 infixes (`d-md-none`, `col-lg-6`).
3. **Theme variants**: BS6 uses `.theme-*` classes/tokens instead of
   `.btn-primary`, `.alert-primary`, `.table-primary` patterns; prefer
   `--dbl-*`/`--bs-*` tokens.
4. **Responsive**: replace JS resize/breakpoint logic with `@container`,
   `styleContract`, `containerStyle`, `tokenStyle`, `responsiveCss`.
5. **Events**: cross-component communication uses `eventHandler` channels
   `<event>.<name>` and payload `{ [name]: detail }`; declare `static events`.
6. **Tables**: `AioTable` uses canonical public events; child field updates use
   `update.<fieldName>` with plain `{ value | reset }` payloads. Legacy-specific
   body transformations (`progress_value`, `created_at`) are exposed through
   `transformBody` instead of hardcoded logic.
7. **Container children**: `GridContainer`/`CardContainer` templates in BS6
   need `childrenIn: true` in the schema when rendering children inside their
   slot (see `packages/seed-bs6`); revisit in a future cleanup if defaults can
   be made transparent.

## 5. Reference pilot in this monorepo

`packages/seed-bs6` is the validated swap pilot: it uses
`coreComponents + bs6Components + icomoonComponents + floatingComponents +
DemoBadge`, schemas for `Navbar`, `GridContainer`, `CardContainer`, `Action`,
`Field`, `SelectField`, `CheckboxField`, `AioTable`, and a project
schema-first component. Build and 6 integration tests pass.

## 6. External project pilot checklist (requires project approval)

1. Install/fetch `@dblimp/bs6@0.1.0-alpha.1`, `@dblimp/core@^2.0.0` + `bootstrap@6.0.0-alpha.2` in the
   target app and import Bootstrap 6 CSS.
2. Replace `bs5Components` with `bs6Components` in `app-ctrl.ts`.
3. Run `validateSchemaComponents` for all route/root schemas against apps'
   registered map; fix missing/renamed names.
4. Update BS5 class prefixes/theme classes/tokens and replace JS breakpoint
   logic with container queries.
5. Verify modals/drawers/menus use native dialog/drawer/menu markup and events.
6. Run visual/a11y regression on the route; compare migrations component by
   component until all routes pass.
