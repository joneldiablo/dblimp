import { addComponents, coreComponents } from "@dblimp/core";
import { bs5Components } from "@dblimp/bs5";
import { cmsComponents } from "@dblimp/cms";
import { floatingComponents } from "@dblimp/floating";
import { icomoonComponents } from "@dblimp/icomoon";
import { splideComponents } from "@dblimp/splide";

let registered = false;

/**
 * Registers core, bs5, icon, floating, splide and CMS component maps so the
 * JSON templates inside CMS stories can resolve every dependency.
 */
export function registerCms(): void {
  if (registered) return;
  registered = true;
  addComponents({
    ...coreComponents,
    ...bs5Components,
    ...icomoonComponents,
    ...floatingComponents,
    ...splideComponents,
  });
  addComponents(cmsComponents as Record<string, any>);
}

registerCms();
