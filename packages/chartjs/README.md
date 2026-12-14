# @dblimp/chartjs

Declarative Chart.js components for DBLimp schemas.

## Installation

```bash
yarn add @dblimp/chartjs @dblimp/core chart.js react-chartjs-2
```

## Registration

```ts
import { appCtrl } from "@dblimp/core";
import { chartjsComponents } from "@dblimp/chartjs";

appCtrl.init({ components: { ...chartjsComponents } });
```

## Components

`Chartjs`, `BarChartjs`, `DoughnutChartjs`, `LineChartjs`, `ScatterChartjs`
(exported map: `chartjsComponents`; default export is the same map).
`addChartComponents(map)` is available for legacy manual registration.

Schemas reference the component names above and pass chart props/data.
