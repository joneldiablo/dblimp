# @dblimp/youtube

YouTube player component based on `react-youtube` and the YouTube IFrame API.

## Installation

```bash
yarn add @dblimp/youtube @dblimp/core react-youtube youtube-player
```

## Registration

```ts
import { appCtrl } from "@dblimp/core";
import { youtubeComponents } from "@dblimp/youtube";

appCtrl.init({ components: { ...youtubeComponents } });
```

## Components

- `YoutubeVideo` (map key in `youtubeComponents`); the class is exported as
  `YoutubeVideoComponent` and as default.
- Uses schema component name `YoutubeVideo`.
- `ratio` sizes both the proportional container and the rendered iframe (the
  player wrapper is forced to 100% width/height).
