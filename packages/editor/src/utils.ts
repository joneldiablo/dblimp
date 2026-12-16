/** Shared private helpers for the @dblimp/editor package. */
export const joinClasses = (...parts: any[]): string => {
  const out: string[] = [];
  const add = (value: any) => {
    if (!value) return;
    if (typeof value === "string") out.push(...value.split(/\s+/).filter(Boolean));
    else if (Array.isArray(value)) value.forEach(add);
    else if (typeof value === "object") {
      Object.entries(value).forEach(([key, active]) => {
        if (active) add(key);
      });
    }
  };
  parts.forEach(add);
  return Array.from(new Set(out)).join(" ");
};

export const toCssSize = (value?: number | string): string | undefined => {
  if (value === undefined || value === null || value === "") return undefined;
  return typeof value === "number" ? `${value}px` : String(value);
};

export const getFilesFromList = (
  list: FileList | null | undefined
): File[] => {
  if (!list) return [];
  return Array.from(list).filter((file): file is File => file instanceof File);
};

export const stripHtml = (html: string): string => {
  if (!html) return "";
  if (typeof DOMParser !== "undefined") {
    const doc = new DOMParser().parseFromString(
      `<div id="__dbl_field_root">${html}</div>`,
      "text/html"
    );
    return doc.getElementById("__dbl_field_root")?.textContent ?? "";
  }
  return html.replace(/<[^>]*>/g, " ");
};
