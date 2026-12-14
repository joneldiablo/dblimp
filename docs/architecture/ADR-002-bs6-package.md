# ADR-002 — Bootstrap 6 package strategy

- Status: Accepted
- Package: `@dblimp/bs6`
- Bootstrap peer: `6.0.0-alpha.2` (pinned during alpha)

## Context

Bootstrap 6 is in alpha (current package `bootstrap@6.0.0-alpha.2`) and changes
foundational assumptions compared to Bootstrap 5:

- Sass module system (`@use`/`@forward`), token maps and CSS variables.
- ESM-only JavaScript plugins with new export paths.
- Tailwind-style responsive prefixes (`md:d-none`, `.md:col-6`).
- CSS Grid enabled with container-query responsive columns.
- Native container queries and `.contains-inline` / `.contains-size` utilities.
- New/renamed components (`dialog`, `drawer`, `combobox`, `datepicker`,
  `otp-input`, `stepper`, `chip`, `banner`, etc.).
- Updated breakpoints: `sm 576`, `md 768`, `lg 1024`, `xl 1280`, `2xl 1536`.
- Browser floor: Chrome/Edge 130, Firefox 132, Safari 18 (no legacy fallbacks).

Bootstrap 5 must keep working for existing projects, but will eventually be
deprecated.

## Decision (D-01, D-02, D-07)

1. **Duplicate, do not fork-share.** Copy the `@dblimp/bs5` source into
   `@dblimp/bs6` and let it evolve freely. This allows rewriting some components
   from scratch and dropping BS5 compatibility constraints immediately.
2. **Package versioning.** `@dblimp/bs6` starts at `0.1.0-alpha.x` and pins its
   peer `bootstrap` to `6.0.0-alpha.2`. Alpha API churn is isolated to this
   package; `@dblimp/core` must not depend on Bootstrap APIs.
3. **Swap compatibility.** Keep public component names, export names and
   `bs6Components` map keys aligned with `@dblimp/bs5` so an app can swap:

   ```ts
   // before
   import { bs5Components } from "@dblimp/bs5";
   // after
   import { bs6Components } from "@dblimp/bs6";
   ```

   Both are spread into `appCtrl.init({ components })`. Breaking changes that
   cannot be hidden in the adapter must be documented in a migration table.
4. **ESM-only aware.** `@dblimp/bs6` exports ESM/CJS builds, but adapters for
   Bootstrap 6 plugins import from the new ESM export map with `.js` extension
   and normalize events into `eventHandler`.
   - In `bootstrap@6.0.0-alpha.2` the plugin modules are `collapse.js`,
     `dialog.js`, `drawer.js` and `menu.js`.
   - The BS5 names `modal.js`, `dropdown.js` and `offcanvas.js` do not exist in
     BS6 alpha.2. Use the compatibility mapping:
     `ModalContainer` → native `<dialog>` + `Dialog`;
     `OffcanvasContainer` → `<dialog class="drawer">` + `Drawer`;
     `Dropdown*` → `.menu`/`.menu-item` + `Menu`.
5. **Container-query native.** Grid/containers/nav/forms/table in bs6 use CSS
   container queries as defined in ADR-003 instead of JS `ResizeSensor`
   breakpoint logic.

## Non-goals

- No automatic registration from package imports.
- No new features backported to `@dblimp/bs5`.
- No dependency of `@dblimp/core` on `bootstrap` 5 or 6.

## Migration checklist (per component)

- [ ] Public name matches `@dblimp/bs5` (or documented rename).
- [ ] Registered in `bs6Components` and exported at the package root/subpath.
- [ ] Rewritten with `JsonRenderComponent` / `JsonRenderContainer` where it has UI/composition.
- [ ] `static dependencies` declared for every component used in its template.
- [ ] Events emitted/supported via `eventHandler` contract.
- [ ] `styleContract` + `@container` CSS instead of JS measurement.
- [ ] Uses BS6 tokens/prefix syntax and `.theme-*` where applicable.
- [ ] Tests + schema demo in `dbl-seed`.
