# DBLimp Showcase (`dbl-showcase`)

Storybook-like schema-first workbench for browsing and e2e-testing components
from every `@dblimp/*` package and `@dblimp/core`, organized by package folders.

## Structure

- **Shell** (`index.html` → `src/main.tsx`): sidebar with package → folder →
  story tree, search, preview width controls (360/480/768/1024/full), reload,
  and live event bus log (`eventHandler` messages forwarded from the preview).
- **Preview** (`preview.html` → `src/preview.tsx`): isolated iframe per story.
  It loads the right framework CSS only for the active package:
  - `bs6` stories → Bootstrap 6 (`bootstrap6/css`, from `@dblimp/bs6`'s
    pinned `bootstrap@6.0.0-alpha.2`)
  - all other packages → Bootstrap 5 (`bootstrap5/css`)
  This prevents BS5/BS6 CSS collisions while keeping one workbench.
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
export default function SelectStory() {
  return <SelectField name="demo" label="Role" options={[...]} />;
}
```

## Run

```bash
NODE_ENV=development yarn install
NODE_ENV=development yarn workspace dbl-showcase start   # http://127.0.0.1:4399
NODE_ENV=development yarn workspace dbl-showcase build   # static build (main + preview entries)
```

Story selection is hash-addressable for e2e tests:
`http://127.0.0.1:4399/#bs6/fields/select` (shell) or
`/preview.html?story=bs6/fields/select` (raw preview).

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
