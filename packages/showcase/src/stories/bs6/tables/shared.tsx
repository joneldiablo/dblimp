import "./browser-shim";
import { addComponents, setLang } from "@dblimp/core";
import { coreComponents } from "@dblimp/core";
import { floatingComponents } from "@dblimp/floating";
import { icomoonComponents } from "@dblimp/icomoon";
import { bs6Components } from "@dblimp/bs6";

let registered = false;

/**
 * Registers the full BS6 component map (plus core/icomoon/floating helpers)
 * in the isolated preview iframe. Stories only call this on demand; packages
 * themselves never self-register as an import side-effect.
 */
export function registerBs6Tables(): void {
  if (registered) return;
  registered = true;
  // dbl-utils defaults its locale to "_default", which makes
  // Number.toLocaleString throw inside currency/date table formatters.
  setLang("en-US");
  addComponents(coreComponents);
  addComponents(floatingComponents);
  addComponents(icomoonComponents);
  addComponents(bs6Components);
}

const tableIconCss = `
.dbl-table-container .Icons,
.dbl-aio-table .Icons {
  width: 1em;
  height: 1em;
  vertical-align: -0.125em;
}
.dbl-table-container [role="button"],
.dbl-aio-table [role="button"] {
  cursor: pointer;
}
.dbl-table-container .filter-order-container > span[role="button"],
.dbl-aio-table .filter-order-container > span[role="button"] {
  display: inline-flex;
  align-items: center;
}
`;

/**
 * IcoMoon's SVG has no intrinsic width/height; the showcase preview does not
 * load icomoon styles, so table sort/filter/refresh icons would collapse to
 * 0px. This story-scoped CSS restores a 1em clickable icon size.
 */
export function TableIconStyles() {
  return <style>{tableIconCss}</style>;
}
