import type { ComponentType, ReactNode } from "react";

export type PackageId =
  | "core"
  | "bs5"
  | "bs6"
  | "cms"
  | "icomoon"
  | "floating"
  | "splide"
  | "swiper"
  | "dnd"
  | "chartjs"
  | "konva"
  | "react-pdf"
  | "tabulator"
  | "youtube";

export const PACKAGE_LABELS: Record<PackageId, string> = {
  core: "Core",
  bs5: "Bootstrap 5",
  bs6: "Bootstrap 6",
  cms: "CMS",
  icomoon: "IcoMoon",
  floating: "Floating UI",
  splide: "Splide",
  swiper: "Swiper",
  dnd: "Drag & Drop",
  chartjs: "Chart.js",
  konva: "Konva",
  "react-pdf": "React PDF",
  tabulator: "Tabulator",
  youtube: "YouTube",
};

export const PACKAGE_ORDER: PackageId[] = [
  "core",
  "bs6",
  "bs5",
  "cms",
  "icomoon",
  "floating",
  "splide",
  "swiper",
  "dnd",
  "chartjs",
  "konva",
  "react-pdf",
  "tabulator",
  "youtube",
];

export interface StoryModule {
  default?: ComponentType<any>;
  render?: () => ReactNode;
  schema?: unknown;
  events?: string[];
}

export interface StoryDescriptor {
  /** Unique id, e.g. `bs6/fields/field` */
  id: string;
  package: PackageId;
  /** Folder label inside the package, e.g. `Fields & Controls` */
  folder: string;
  title: string;
  description?: string;
  tags?: string[];
  load: () => Promise<StoryModule>;
}
