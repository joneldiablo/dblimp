import { addComponents } from "@dblimp/core";
import { icomoonComponents } from "@dblimp/icomoon";

let registered = false;

export function registerIcomoon(): void {
  if (registered) return;
  registered = true;
  addComponents({ ...icomoonComponents });
}

registerIcomoon();
