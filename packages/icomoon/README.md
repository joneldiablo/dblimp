# @dblimp/icomoon

SVG icon component and icon set registration based on `react-icomoon`.

## Installation

```bash
yarn add @dblimp/icomoon react react-dom
```

## Registration

```ts
import { appCtrl } from "@dblimp/core";
import { addIcons, icomoonComponents } from "@dblimp/icomoon";

// fetch/load selection.json then:
addIcons(selectionJson);

appCtrl.init({ components: { ...icomoonComponents } });
```

## Exports

- `Icons` (schema component name `Icons`, map key in `icomoonComponents`).
- `addIcons(newSet)` (merges new icons, skipping duplicate names),
  `getList()`, `searchIcon(icon)`, `setIconSet(set)`.
