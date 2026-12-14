# @dblimp/splide

Splide carousel/slider container.

## Installation

```bash
yarn add @dblimp/splide @dblimp/core @splidejs/react-splide @splidejs/splide
```

## Registration

```ts
import { appCtrl } from "@dblimp/core";
import { splideComponents } from "@dblimp/splide";

appCtrl.init({ components: { ...splideComponents } });
```

## Components

- `SlideContainer` (map key in `splideComponents`), default export.
- Canonical `SlideContainer` implementation for DBLimp schemas (used by CMS
  components such as `HeaderBlog`/`BlogPost`).
