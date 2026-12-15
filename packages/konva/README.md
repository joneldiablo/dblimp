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

`konvaComponents` (alias `kComponents`, also the default export) contains:

- `Trapezoid` — DBLimp parametric trapezoid canvas + form component.
- Wrapped `react-konva` components (`<Name>Konva`):
  `StageKonva`, `LayerKonva`, `FastLayerKonva`, `GroupKonva`, `LabelKonva`,
  `TagKonva`, `RectKonva`, `CircleKonva`, `EllipseKonva`, `WedgeKonva`,
  `StarKonva`, `RingKonva`, `ArcKonva`, `LineKonva`, `ArrowKonva`,
  `PathKonva`, `TextKonva`, `TextPathKonva`, `RegularPolygonKonva`,
  `ShapeKonva`, `TransformerKonva`, `SpriteKonva`, `ImageKonva`.

Wrapper prop mapping for schema use:

- `name` → Konva node `id`
- `classes` (string or array) → Konva node `name`
- `_props` → merged into Konva config
- `active` → `visible`
- `ref` → forwarded to the underlying Konva node (`Stage`, `Layer`, shapes,
  `Transformer`, etc.)

Canvas components are imperative widgets wrapped/registered for schema use
(ADR-001 exception D-05). `StageKonva`/`LayerKonva` have `wrapper = false` so
they can be nested inside `JsonRender` templates without DOM `<section>`
wrappers. For example:

```json
{
  "name": "demoStage",
  "component": "StageKonva",
  "width": 420,
  "height": 220,
  "content": {
    "layer": {
      "name": "demoLayer",
      "component": "LayerKonva",
      "content": {
        "box": {
          "name": "demoBox",
          "component": "RectKonva",
          "x": 20,
          "y": 20,
          "width": 120,
          "height": 70,
          "fill": "#0d6efd"
        }
      }
    }
  }
}
```

## Showcase examples

Live demo: <https://dblimp.diablitodevops.com/>

The showcase includes original-library-style examples with editable attributes:

- `konva/components/trapezoid` — parametric trapezoid component.
- `konva/components/rect-konva` — minimal Rect/Circle/Text scene.
- `konva/examples/basic-shapes` — Rect, Circle, Ellipse, Wedge, Star, Ring,
  Arc, RegularPolygon, Line, Arrow, Path, Text, TextPath, Label/Tag, Group.
- `konva/examples/draggable` — drag & drop with `dragBoundFunc`, snapping and
  drag events.
- `konva/examples/transformer` — select/resize/rotate with `TransformerKonva`.
- `konva/examples/free-drawing` — pointer drawing with `LineKonva` + tension.
- `konva/examples/gradients-shadows` — linear/radial gradients, shadows and
  `globalCompositeOperation` blend modes.
- `konva/examples/animation` — `Konva.Animation` orbit/pulse loop.
- `konva/examples/text-labels` — text layout, TextPath and Label + Tag.
- `konva/examples/custom-shape` — custom `sceneFunc`/`hitFunc` shape.

## Events

Bridge Konva callbacks (`onClick`, `onDragEnd`, `onTransformEnd`, etc.) to
`eventHandler` in project components when cross-component communication is
needed; see `docs/architecture/ADR-004-event-contract.md`.
