# @dblimp/swiper

Swiper hero/slider components.

## Installation

```bash
yarn add @dblimp/swiper @dblimp/core swiper
```

## Registration

```ts
import { appCtrl } from "@dblimp/core";
import { swiperComponents } from "@dblimp/swiper";

appCtrl.init({ components: { ...swiperComponents } });
```

## Components

- `HeroContainer` (default export, map key in `swiperComponents`).
- `Hero` (map key in `swiperComponents`).
- Bridge Swiper events into `eventHandler` per
  `docs/architecture/ADR-004-event-contract.md`.
