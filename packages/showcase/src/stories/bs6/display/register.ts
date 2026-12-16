import { addComponents, coreComponents } from "@dblimp/core";
import { bs6Display } from "@dblimp/bs6";
import { icomoonComponents } from "@dblimp/icomoon";

let registered = false;

export function registerBs6Display(): void {
  if (registered) return;
  registered = true;
  addComponents({ ...coreComponents, ...icomoonComponents, ...bs6Display });
}

registerBs6Display();
