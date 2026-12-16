import "tabulator-tables/dist/css/tabulator.min.css";

import { Tabulator } from "@dblimp/tabulator";

import type { StoryAttribute } from "../../../types";

const DEFAULT_COLUMNS = [
  { title: "ID", field: "id", width: 80 },
  { title: "Nombre", field: "name" },
  { title: "Rol", field: "role" },
  { title: "Estado", field: "status" },
];

const DEFAULT_DATA = [
  { id: 1, name: "Ana", role: "Admin", status: "Activo" },
  { id: 2, name: "Luis", role: "Editor", status: "Activo" },
  { id: 3, name: "Marta", role: "Viewer", status: "Pausado" },
];

export const attributes: StoryAttribute[] = [
  {
    name: "columns",
    label: "Columnas",
    type: "json",
    default: DEFAULT_COLUMNS,
    group: "Datos",
    description: "Definiciones JSON de columnas de Tabulator.",
  },
  {
    name: "data",
    label: "Datos",
    type: "json",
    default: DEFAULT_DATA,
    group: "Datos",
    description: "Filas JSON de la tabla.",
  },
  {
    name: "options",
    label: "Options",
    type: "json",
    default: {},
    group: "Configuración",
    description: "Opciones JSON adicionales de Tabulator.",
  },
  {
    name: "layout",
    label: "Layout",
    type: "select",
    default: "fitColumns",
    options: [
      { label: "fitColumns", value: "fitColumns" },
      { label: "fitData", value: "fitData" },
      { label: "fitDataFill", value: "fitDataFill" },
      { label: "fitDataStretch", value: "fitDataStretch" },
    ],
    group: "Configuración",
  },
  {
    name: "height",
    label: "Alto",
    type: "number",
    default: 0,
    min: 0,
    group: "Dimensiones",
    description: "Alto en píxeles; 0 usa el alto automático.",
  },
  {
    name: "classes",
    label: "Clases",
    type: "string",
    default: "",
    group: "Estilos",
  },
];

export default function TabulatorStory(props: Record<string, any> = {}) {
  const {
    columns: columnsProp = DEFAULT_COLUMNS,
    data: dataProp = DEFAULT_DATA,
    options: optionsProp = {},
    layout = "fitColumns",
    height = 0,
    classes = "",
  } = props;
  const columns = Array.isArray(columnsProp) ? columnsProp : DEFAULT_COLUMNS;
  const data = Array.isArray(dataProp) ? dataProp : DEFAULT_DATA;
  const baseOptions =
    optionsProp &&
    typeof optionsProp === "object" &&
    !Array.isArray(optionsProp)
      ? optionsProp
      : {};
  const mergedOptions = {
    ...baseOptions,
    ...(Number(height) > 0 ? { height: Number(height) } : {}),
  };

  return (
    <div data-testid="story-tabulator" className="p-3">
      <h5>Tabulator</h5>
      <p className="text-body-secondary small">
        Instancia DOM de Tabulator con datos locales estáticos.
      </p>
      <div className="border rounded p-2">
        <Tabulator
          key={JSON.stringify([columns, data, mergedOptions, layout])}
          name="demoTabulator"
          columns={columns}
          data={data}
          layout={layout as any}
          options={mergedOptions}
          classes={classes}
          _props={{ "data-testid": "tabulator-table" }}
        />
      </div>
    </div>
  );
}
