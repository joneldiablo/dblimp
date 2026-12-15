# @dblimp/bs5

Legacy Bootstrap 5 component collection for DBLimp schema-first applications.
Will be deprecated in favor of `@dblimp/bs6`; keep it working for existing
projects while new work targets bs6.

## Installation

```bash
yarn add @dblimp/bs5 @dblimp/core @dblimp/icomoon @dblimp/floating bootstrap@^5.3.3
```

## Registration

```ts
import { appCtrl, coreComponents } from "@dblimp/core";
import { bs5Components } from "@dblimp/bs5";
import { icomoonComponents } from "@dblimp/icomoon";

appCtrl.init({
  components: {
    ...coreComponents,
    ...bs5Components,
    ...icomoonComponents,
    ...projectComponents,
  },
});
```

`bs5Components` includes field aliases (`checkbox`, `radio`, `select`,
`hidden`). Generic `Container`, `GridContainer`, `ScrollContainer` are
canonical in `@dblimp/core`, and `SlideContainer` in `@dblimp/splide`; bs5
does not override them in the map.

Subpath imports are available for selective registration:
`import Action from "@dblimp/bs5/actions/action"`.

## Components

- **Actions:** `Action`.
- **Containers:** `AlertContainer`, `CardContainer`, `ModalContainer`,
  `OffcanvasContainer`, `PanelContainer`, `TabsContainer`, `FooterContainer`,
  `ModalButtonContainer`, `DropdownButtonContainer`, `DropdownContainer`
  (+ exported BS5 `Container`, `GridContainer`, `ScrollContainer`,
  `SlideContainer` for compatibility).
- **Fields:** `AutocompleteField`, `CheckboxField`, `DateRangeField`,
  `DropFileField`, `Field`, `FileButtonField`, `FileField`, `GroupField`,
  `HiddenField`, `NewPasswordField`, `NoWrapField`,
  `PaginationField`, `RadioField`, `RangeField`, `SelectField`, `SwitchField`,
  `TextareaField`. `JsonEditorField` was removed from BS5 (unimplemented
  placeholder); use `@dblimp/bs6` for the working JSON editor.
- **Navigation:** `BrandNavigation`, `CardListNavigation`, `CardsNavigation`,
  `CardNavigation`, `CardPanelNavigation`, `HeaderNavigation`, `Navbar`,
  `Navigation`, `SideNavigation`, `MenuItem`.
- **Tables:** `Table`.

## Contracts

- Components are schema-driven (`JsonRenderComponent` / `JsonRenderContainer`)
  or registered imperative wrappers; template dependencies live in
  `static dependencies`.
- Events follow `docs/architecture/ADR-004-event-contract.md`.
- See root `README.md` for schema bindings, registration and agent rules.
