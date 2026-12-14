# @dblimp/tabulator

Tabulator table wrapper for large/interactive datasets.

## Installation

```bash
yarn add @dblimp/tabulator @dblimp/core tabulator-tables
```

## Registration

```ts
import { appCtrl } from "@dblimp/core";
import { tabulatorComponents } from "@dblimp/tabulator";

appCtrl.init({ components: { ...tabulatorComponents } });
```

## Components

- `Tabulator` (map key in `tabulatorComponents`), default export.
- Events follow `docs/architecture/ADR-004-event-contract.md`.
