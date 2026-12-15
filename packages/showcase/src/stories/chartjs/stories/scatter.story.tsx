import { chartjsComponents } from "@dblimp/chartjs";

import type { StoryAttribute } from "../../../types";
import "../chart-setup";

const { ScatterChartjs } = chartjsComponents;

const DEFAULT_DATASETS = [
  {
    label: "Muestras",
    data: [
      { x: 1, y: 12 },
      { x: 2, y: 19 },
      { x: 3, y: 9 },
      { x: 4, y: 22 },
      { x: 5, y: 16 },
    ],
    backgroundColor: "#6f42c1",
  },
];
const DEFAULT_OPTIONS = { responsive: true, maintainAspectRatio: false };

export const attributes: StoryAttribute[] = [
  {
    name: "title",
    label: "Título",
    type: "string",
    default: "ScatterChartjs",
    group: "General",
  },
  {
    name: "datasets",
    label: "Datasets",
    type: "json",
    default: DEFAULT_DATASETS,
    group: "Datos",
    description: "Array JSON de datasets con puntos { x, y }.",
  },
  {
    name: "options",
    label: "Options",
    type: "json",
    default: DEFAULT_OPTIONS,
    group: "Configuración",
  },
  {
    name: "ratio",
    label: "Ratio",
    type: "number",
    default: 0.5,
    step: 0.1,
    min: 0.1,
    max: 2,
    group: "Dimensiones",
  },
  {
    name: "classes",
    label: "Clases",
    type: "string",
    default: "",
    group: "Estilos",
  },
  {
    name: "maxWidth",
    label: "Ancho máximo",
    type: "number",
    default: 520,
    group: "Estilos",
  },
];

export default function ScatterChartStory(props: Record<string, any> = {}) {
  const {
    title = "ScatterChartjs",
    datasets: datasetsProp = DEFAULT_DATASETS,
    options: optionsProp = DEFAULT_OPTIONS,
    ratio = 0.5,
    classes = "",
    maxWidth = 520,
  } = props;
  const datasets = Array.isArray(datasetsProp)
    ? datasetsProp
    : DEFAULT_DATASETS;
  const options =
    optionsProp && typeof optionsProp === "object" && !Array.isArray(optionsProp)
      ? optionsProp
      : DEFAULT_OPTIONS;
  const data = { datasets };

  return (
    <div data-testid="story-chartjs" className="p-3">
      <h5>{title}</h5>
      <div className="border rounded p-2" style={{ maxWidth }}>
        <ScatterChartjs
          key={JSON.stringify([data, options, ratio])}
          name="demoScatter"
          data={data}
          ratio={ratio}
          options={options}
          classes={classes}
        />
      </div>
    </div>
  );
}
