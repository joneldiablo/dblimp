import type { StoryDescriptor } from "../../types";

import actionsCatalog from "./actions/catalog";
import containersCatalog from "./containers/catalog";
import fieldsCatalog from "./fields/catalog";
import navigationCatalog from "./navigation/catalog";
import tablesCatalog from "./tables/catalog";

export default [
  ...actionsCatalog,
  ...containersCatalog,
  ...fieldsCatalog,
  ...navigationCatalog,
  ...tablesCatalog,
] satisfies StoryDescriptor[];
