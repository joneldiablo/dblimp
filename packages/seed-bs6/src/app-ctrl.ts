import { appCtrl, coreComponents } from "@dblimp/core";
import { bs6Components } from "@dblimp/bs6";
import { floatingComponents } from "@dblimp/floating";
import { icomoonComponents } from "@dblimp/icomoon";

import DemoBadge from "./components/demo-badge";
import HomeController from "./controllers/home-controller";
import homeRoute from "./schemas/home-route.json";
import rootSchema from "./schemas/root-schema.json";

/**
 * Explicit component surface (ADR-001, D-07).
 *
 * Swapping `bs5Components` for `bs6Components` here is the only change needed
 * to move the schema surface from Bootstrap 5 to Bootstrap 6. Project entries
 * spread last so they can override package components deterministically.
 * Default icons from `@dblimp/icomoon` are bundled, so `addIcons` is not needed.
 */
const componentMap = {
  ...coreComponents,
  ...bs6Components,
  ...icomoonComponents,
  ...floatingComponents,
  DemoBadge,
};

appCtrl.init({
  components: componentMap,
  controllers: {
    HomeController,
  },
  schema: rootSchema,
  routes: [homeRoute],
  api: "/",
  lang: "en",
  dictionary: {
    en: {
      Home: "Home",
      Controls: "Controls",
    },
  },
  initialState: {
    seedBs6: {
      app: "dbl-seed-bs6",
      bootstrap: "6.0.0-alpha.2",
    },
  },
});

export const appReady: Promise<void> = Promise.resolve();

export default appCtrl;
