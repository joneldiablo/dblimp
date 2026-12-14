# @dblimp/react-pdf

PDF document components based on `@react-pdf/renderer`.

## Installation

```bash
yarn add @dblimp/react-pdf @dblimp/core @react-pdf/renderer
```

## Registration

```ts
import { appCtrl } from "@dblimp/core";
import { pdfComponents } from "@dblimp/react-pdf";

appCtrl.init({ components: { ...pdfComponents } });
```

## Components

`PdfDocument`, `PdfView`, `PdfText`, `PdfImage`, `PdfLink` (exported map:
`pdfComponents`, also default export). `addPdfComponents(map)` remains for
legacy manual registration.

PDF renderers are imperative widgets wrapped/registered for schema use
(ADR-001 exception D-05).
