# @dblimp/cms

High-level schema-driven CMS components built on `@dblimp/core` JSON templates.

## Installation

```bash
yarn add @dblimp/cms @dblimp/core @dblimp/bs5 @dblimp/icomoon @dblimp/floating @dblimp/splide
```

## Registration

```ts
import { appCtrl, coreComponents } from "@dblimp/core";
import { bs5Components } from "@dblimp/bs5";
import { cmsComponents } from "@dblimp/cms";
import { icomoonComponents } from "@dblimp/icomoon";

appCtrl.init({
  components: {
    ...coreComponents,
    ...bs5Components,
    ...cmsComponents,
    ...icomoonComponents,
  },
});
```

`cmsComponents` is the canonical map (`CMS_COMPONENTS` alias kept for
backwards compatibility). `registerCmsComponents()` is deprecated; register via
`appCtrl`.

## Components

`ArticlesList`, `BlogPost`, `CalendarField`, `CardNavigation`,
`CardPanelNavigation`, `CardPlans`, `CardService`, `CmsTemplate`,
`EndpointLoader`, `HeaderBlog`, `Image`, `Notifications`, `OpeningHours`.

Each component has a co-located `.json` template and declares
`static dependencies` for template components. Example: `HeaderBlog` depends on
`GridContainer`, `Image`, `SlideContainer`; registering it fills missing
dependencies automatically.

## Contracts

- Templates use `$props`, `$state`, `$definitions`, `$data`.
- Events via `eventHandler` (`docs/architecture/ADR-004-event-contract.md`).
- See root `README.md` for agent rules and schema examples.
