import { addComponents, coreComponents } from "@dblimp/core";
import { icomoonComponents } from "@dblimp/icomoon";
import { bs6Fields, bs6Navigation } from "@dblimp/bs6";

// Each story runs in its own isolated preview iframe, so explicit
// registration here keeps every story self-contained.
addComponents({
  ...coreComponents,
  ...icomoonComponents,
  ...bs6Fields,
  ...bs6Navigation,
});
