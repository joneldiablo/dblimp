export const BOOTSWATCH_THEMES = [
  { id: "default", label: "Default (Bootstrap 6)" },
  { id: "brite", label: "Brite" },
  { id: "cerulean", label: "Cerulean" },
  { id: "cosmo", label: "Cosmo" },
  { id: "cyborg", label: "Cyborg" },
  { id: "darkly", label: "Darkly" },
  { id: "flatly", label: "Flatly" },
  { id: "journal", label: "Journal" },
  { id: "litera", label: "Litera" },
  { id: "lumen", label: "Lumen" },
  { id: "lux", label: "Lux" },
  { id: "materia", label: "Materia" },
  { id: "minty", label: "Minty" },
  { id: "morph", label: "Morph" },
  { id: "pulse", label: "Pulse" },
  { id: "quartz", label: "Quartz" },
  { id: "sandstone", label: "Sandstone" },
  { id: "simplex", label: "Simplex" },
  { id: "sketchy", label: "Sketchy" },
  { id: "slate", label: "Slate" },
  { id: "solar", label: "Solar" },
  { id: "spacelab", label: "Spacelab" },
  { id: "superhero", label: "Superhero" },
  { id: "united", label: "United" },
  { id: "vapor", label: "Vapor" },
  { id: "versa", label: "Versa" },
  { id: "yeti", label: "Yeti" },
  { id: "zephyr", label: "Zephyr" },
] as const;

export type BootswatchThemeId = (typeof BOOTSWATCH_THEMES)[number]["id"];

const themeLoaders: Record<Exclude<BootswatchThemeId, "default">, () => Promise<string>> = {
  brite: () => import("bootswatch6/dist/brite/bootstrap.min.css?url").then((m) => m.default),
  cerulean: () => import("bootswatch6/dist/cerulean/bootstrap.min.css?url").then((m) => m.default),
  cosmo: () => import("bootswatch6/dist/cosmo/bootstrap.min.css?url").then((m) => m.default),
  cyborg: () => import("bootswatch6/dist/cyborg/bootstrap.min.css?url").then((m) => m.default),
  darkly: () => import("bootswatch6/dist/darkly/bootstrap.min.css?url").then((m) => m.default),
  flatly: () => import("bootswatch6/dist/flatly/bootstrap.min.css?url").then((m) => m.default),
  journal: () => import("bootswatch6/dist/journal/bootstrap.min.css?url").then((m) => m.default),
  litera: () => import("bootswatch6/dist/litera/bootstrap.min.css?url").then((m) => m.default),
  lumen: () => import("bootswatch6/dist/lumen/bootstrap.min.css?url").then((m) => m.default),
  lux: () => import("bootswatch6/dist/lux/bootstrap.min.css?url").then((m) => m.default),
  materia: () => import("bootswatch6/dist/materia/bootstrap.min.css?url").then((m) => m.default),
  minty: () => import("bootswatch6/dist/minty/bootstrap.min.css?url").then((m) => m.default),
  morph: () => import("bootswatch6/dist/morph/bootstrap.min.css?url").then((m) => m.default),
  pulse: () => import("bootswatch6/dist/pulse/bootstrap.min.css?url").then((m) => m.default),
  quartz: () => import("bootswatch6/dist/quartz/bootstrap.min.css?url").then((m) => m.default),
  sandstone: () => import("bootswatch6/dist/sandstone/bootstrap.min.css?url").then((m) => m.default),
  simplex: () => import("bootswatch6/dist/simplex/bootstrap.min.css?url").then((m) => m.default),
  sketchy: () => import("bootswatch6/dist/sketchy/bootstrap.min.css?url").then((m) => m.default),
  slate: () => import("bootswatch6/dist/slate/bootstrap.min.css?url").then((m) => m.default),
  solar: () => import("bootswatch6/dist/solar/bootstrap.min.css?url").then((m) => m.default),
  spacelab: () => import("bootswatch6/dist/spacelab/bootstrap.min.css?url").then((m) => m.default),
  superhero: () => import("bootswatch6/dist/superhero/bootstrap.min.css?url").then((m) => m.default),
  united: () => import("bootswatch6/dist/united/bootstrap.min.css?url").then((m) => m.default),
  vapor: () => import("bootswatch6/dist/vapor/bootstrap.min.css?url").then((m) => m.default),
  versa: () => import("bootswatch6/dist/versa/bootstrap.min.css?url").then((m) => m.default),
  yeti: () => import("bootswatch6/dist/yeti/bootstrap.min.css?url").then((m) => m.default),
  zephyr: () => import("bootswatch6/dist/zephyr/bootstrap.min.css?url").then((m) => m.default),
};

export const bootswatchThemeLabel = (id: BootswatchThemeId | string): string =>
  BOOTSWATCH_THEMES.find((theme) => theme.id === id)?.label ?? String(id);

/** Resolves a Bootswatch 6 theme CSS URL; `"default"` uses base Bootstrap 6 CSS. */
export async function loadBootswatchTheme(
  theme: BootswatchThemeId | string
): Promise<string | null> {
  if (!theme || theme === "default") return null;
  const loader = themeLoaders[theme as Exclude<BootswatchThemeId, "default">];
  if (!loader) return null;
  return loader();
}
