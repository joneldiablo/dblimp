import type { ComponentType, ReactNode } from "react";

export type PackageId =
  | "core"
  | "bs5"
  | "bs6"
  | "design-system"
  | "cms"
  | "editor"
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
  "design-system": "Design System",
  cms: "CMS",
  editor: "Template Editor",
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
  "design-system",
  "bs5",
  "cms",
  "editor",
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

export type StoryAttributeType =
  | "string"
  | "textarea"
  | "number"
  | "range"
  | "boolean"
  | "select"
  | "json"
  | "color";

export interface StoryAttributeOption {
  label: string;
  value: unknown;
}

/**
 * Editable property exposed in the shell "Atributos" modal.
 * Stories receive the current values as props on their default component.
 */
export interface StoryAttribute {
  name: string;
  label?: string;
  type?: StoryAttributeType;
  default?: unknown;
  options?: StoryAttributeOption[];
  min?: number;
  max?: number;
  step?: number;
  placeholder?: string;
  description?: string;
  group?: string;
}

export type StoryProps = Record<string, any>;

export interface StoryModule {
  default?: ComponentType<any>;
  render?: (props: StoryProps) => ReactNode;
  schema?: unknown;
  events?: string[];
  attributes?: StoryAttribute[];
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
