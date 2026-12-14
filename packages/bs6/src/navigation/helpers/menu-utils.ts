export interface NamedMenuItem {
  name?: string;
  [key: string]: any;
}

export type MenuInput<T> = T[] | Record<string, T> | null | undefined;

/** Normalizes an array/record menu prop into `[key, item]` entries. */
export const menuEntries = <T extends NamedMenuItem>(
  menu: MenuInput<T>
): Array<[string, T]> => {
  if (!menu) return [];
  if (Array.isArray(menu)) {
    return menu
      .filter(Boolean)
      .map((item, index) => [item?.name ?? String(index), item] as [string, T]);
  }
  return Object.entries(menu).filter(([, item]) => !!item);
};

/** Normalizes an array/record menu prop into a list with stable names. */
export const normalizeMenuList = <T extends NamedMenuItem>(
  menu: MenuInput<T>
): T[] =>
  menuEntries(menu).map(([key, item], index) => ({
    ...(item as T),
    name: (item as T)?.name ?? key ?? String(index),
  }));

/** Returns true when a navigation item has nested items. */
export const hasMenuItems = (item: { menu?: unknown } | null | undefined): boolean => {
  if (!item?.menu) return false;
  if (Array.isArray(item.menu)) return item.menu.length > 0;
  return typeof item.menu === "object" && Object.keys(item.menu as object).length > 0;
};

/** Splits/filter class values into a single DOM class string. */
export const joinClasses = (
  ...values: Array<string | string[] | false | null | undefined>
): string =>
  values
    .flat()
    .filter(Boolean)
    .join(" ")
    .split(/\s+/)
    .filter(Boolean)
    .join(" ");
