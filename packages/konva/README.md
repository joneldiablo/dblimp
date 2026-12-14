# @dblimp/konva

Konva / `react-konva` canvas components for DBLimp schemas.

## Installation

```bash
yarn add @dblimp/konva @dblimp/core konva react-konva
```

## Registration

```ts
import { appCtrl } from "@dblimp/core";
import { konvaComponents } from "@dblimp/konva";

appCtrl.init({ components: { ...konvaComponents } });
```

## Components

- `Trapezoid` plus every capital-case `react-konva` export wrapped as
  `<Name>Konva` (for example `RectKonva`, `CircleKonva`).
- Exports: `konvaComponents` / `kComponents` (same map), default map.
- Canvas components are imperative widgets wrapped/registered for schema use
  (ADR-001 exception D-05).
