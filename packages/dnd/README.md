# @dblimp/dnd

Drag-and-drop sortable list container based on `react-beautiful-dnd`.

## Installation

```bash
yarn add @dblimp/dnd @dblimp/core react-beautiful-dnd
```

## Registration

```ts
import { appCtrl } from "@dblimp/core";
import { dndComponents } from "@dblimp/dnd";

appCtrl.init({ components: { ...dndComponents } });
```

## Components

- `DndListContainer` (map key in `dndComponents`), default export.
- Events should follow the `eventHandler` contract
  (`docs/architecture/ADR-004-event-contract.md`).
