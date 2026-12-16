import { addComponents, coreComponents } from "@dblimp/core";
import { bs6Components } from "@dblimp/bs6";
import { floatingComponents } from "@dblimp/floating";
import { icomoonComponents } from "@dblimp/icomoon";

let registered = false;

export function registerDesignSystem(): void {
  if (registered) return;
  registered = true;
  addComponents({
    ...coreComponents,
    ...bs6Components,
    ...floatingComponents,
    ...icomoonComponents,
  });
}

registerDesignSystem();
