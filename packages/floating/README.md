# @dblimp/floating

Floating/popper-style containers based on `@floating-ui/react`.

## Installation

```bash
yarn add @dblimp/floating @dblimp/core @floating-ui/react
```

## Registration

```ts
import { appCtrl } from "@dblimp/core";
import { floatingComponents } from "@dblimp/floating";

appCtrl.init({ components: { ...floatingComponents } });
```

## Components

- `FloatingContainer` (map key in `floatingComponents`), default export.
- Used by CMS components such as `CalendarField`. Events follow
  `docs/architecture/ADR-004-event-contract.md`.
