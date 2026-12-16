import { addComponents, coreComponents } from "@dblimp/core";
import { editorComponents } from "@dblimp/editor";

let registered = false;

export function registerEditor(): void {
  if (registered) return;
  registered = true;
  addComponents({ ...coreComponents, ...editorComponents });
}

registerEditor();
