# DBLimp Showcase (`dbl-showcase`)

Storybook-like schema-first workbench for browsing and e2e-testing components
from every `@dblimp/*` package and `@dblimp/core`, organized by package folders.

**Live demo/documentation:** <https://dblimp.diablitodevops.com/>

## Structure

- **Shell** (`index.html` → `src/main.tsx`): sidebar with package → folder →
  story tree, search, preview width controls (360/480/768/1024/full), reload,
  and live event bus log (`eventHandler` messages forwarded from the preview).
- **Preview** (`preview.html` → `src/preview.tsx`): isolated iframe per story.
  It loads the right framework CSS only for the active package:
  - `bs6` and `design-system` stories → Bootstrap 6 (`bootstrap6/css`, from
    `@dblimp/bs6`'s pinned `bootstrap@6.0.0-alpha.2`)
  - all other packages → Bootstrap 5 (`bootstrap5/css`)
  This prevents BS5/BS6 CSS collisions while keeping one workbench.
- **Design System / Bootswatch 6 gallery**
  (`design-system/bootswatch/components`): Bootswatch-style component reference
  for Bootstrap 6 with a live theme switcher for all 26 Bootswatch 6 themes
  (`bootswatch@6.0.0-alpha.2`, installed under the `bootswatch6` alias) plus the
  default Bootstrap 6 skin. Sections mirror the Bootswatch component page:
  navbars, buttons, typography, tables, forms, comboboxes, form adorns,
  datepickers, OTP inputs, password strength, navs, stepper, overflow,
  indicators, alerts, badges, chips, avatars, progress, containers, list groups,
  cards, accordions, dialogs, drawers, popovers, tooltips and toasts. It uses
  DBLimp BS6 components for the new alpha 2 families (`Avatar`, `AvatarGroup`,
  `Chip`, `Stepper`, `ComboboxField`, `DatepickerField`, `OTPInputField`,
  `PasswordStrengthField`) and native BS6 alpha 2 markup for the rest.
  `NavOverflow`, `Tooltip` and `Popover` BS6 plugins are initialized inside the
  gallery React sections (and disposed on unmount); the showcase Vite config
  aliases those plugin entry points to the same pinned Bootstrap 6 copy used by
  `@dblimp/bs6` to avoid duplicate data-api listeners.
- **Scroll demos**: `core/containers/scroll-bar` (standalone `ScrollBar` linked
  to arbitrary content), `core/containers/scroll-table` (`ScrollBar` driving a
  transform `ScrollContainer` over sticky header/footer tables, both detached
  and portaled), `bs6/containers/scroll-external` (`ScrollContainer` with an
  external portal bar) and `bs6/tables/aio-table` (bar in sticky footer).
- **Folders** (`src/stories/<package>/...`): each folder has a `catalog.ts`
  exporting `StoryDescriptor[]` metadata with lazy `load` thunks, so the shell
  never imports component code/CSS. Story modules live beside the catalog and
  default-export a React component; they may also export `schema` and `events`.
- **Catalog root** (`src/catalog.ts`): aggregates per-package/per-folder
  catalogs and powers the sidebar tree.

## Story contract

```ts
// catalog.ts
import type { StoryDescriptor } from "../../types";
export default [
  {
    id: "bs6/fields/select",
    package: "bs6",
    folder: "Fields & Controls",
    title: "SelectField",
    description: "Select control with options and change events.",
    tags: ["form", "select"],
    load: () => import("./select.story"),
  },
] satisfies StoryDescriptor[];
```

```tsx
// select.story.tsx
import type { StoryAttribute } from "../../../types";

export const attributes: StoryAttribute[] = [
  { name: "label", type: "string", default: "Role", group: "General" },
  { name: "disabled", type: "boolean", default: false, group: "State" },
  {
    name: "options",
    type: "json",
    default: [{ value: "admin", label: "Administrator" }],
    group: "Data",
  },
];

export default function SelectStory(props: Record<string, any> = {}) {
  const { label = "Role", disabled = false, options = [] } = props;
  return (
    <SelectField
      name="demo"
      label={label}
      disabled={disabled}
      options={options}
    />
  );
}
```

### Editable attributes modal

The shell toolbar has an **Atributos** (Attributes) button (test id `attributes-button`).
It opens a modal (`attributes-modal`) that renders a live form from the
story's exported `attributes` metadata and sends changed values to the preview
iframe as props. Supported field types: `string`, `textarea`, `number`,
`range`, `boolean`, `select`, `json`, `color`. Attribute fields use
`data-testid="attribute-<name>"`; modal actions are `attributes-reset`,
`attributes-close`, `attributes-close-footer` and `attributes-empty`.

## Run

```bash
NODE_ENV=development yarn install
NODE_ENV=development yarn workspace dbl-showcase start   # http://127.0.0.1:4399
NODE_ENV=development yarn workspace dbl-showcase build   # static build (main + preview entries)
```

Story selection is hash-addressable for e2e tests:
`http://127.0.0.1:4399/#bs6/fields/select` (shell) or
`/preview.html?story=bs6/fields/select` (raw preview).

## Deployment (Extensa docs subdomain)

The showcase is published at **https://dblimp.diablitodevops.com/**:

- Extensa static root: `/home/diablo/dblimp-docs/build/` (synced from `packages/showcase/dist/`).
- Extensa `seo-ctrl` (PM2, port 3001) serves the `dblimp` frontend entry in
  `/home/diablo/seo-ctrl/tmp/multisite.json` with metadata from
  `/home/diablo/dblimp-docs/src/schemas/definitions/navigation-schema.json`.
- Extensa Cloudflare tunnel (`dbldevops`) ingress maps
  `dblimp.diablitodevops.com` → `http://localhost:3001`; DNS resolves via the
  existing `*.diablitodevops.com` wildcard CNAME to the tunnel.

Publish a new build:

```bash
NODE_ENV=development yarn workspace dbl-showcase build
rsync -az --delete packages/showcase/dist/ diablo@192.168.0.98:/home/diablo/dblimp-docs/build/
```

## E2E hooks

Stable test attributes:

- Sidebar: `data-testid="showcase-sidebar"`, `package-<id>`,
  `folder-<pkg>-<folder-slug>`, `story-<id-with-dashes>`, `data-story-id`.
- Toolbar: `story-title`, `story-breadcrumb`, `width-360|480|768|1024|full`,
  `reload-preview`, `preview-status[data-ready]`, `preview-error`.
- Stage: `preview-stage`, `preview-frame` (iframe).
- Events: `event-log`, `clear-events`, `event-entry[data-event-name]`.
- Preview document: `[data-testid="story-container"][data-story-id][data-package]`,
  `story-loading`, `story-error`.

## Contracts

Follow the repo ADRs: schema-first components/templates, explicit registration
(`appCtrl`/maps), `static dependencies`, `eventHandler` events, container-query
styles/tokens, files <1000 lines, English agent docs.
