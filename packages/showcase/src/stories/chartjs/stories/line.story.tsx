import { chartjsComponents } from "@dblimp/chartjs";

import type { StoryAttribute } from "../../../types";
import "../chart-setup";

const { LineChartjs } = chartjsComponents;

const DEFAULT_LABELS = ["Lun", "Mar", "Mié", "Jue", "Vie"];
const DEFAULT_DATASETS = [
  {
    label: "Visitas",
    data: [30, 45, 28, 60, 52],
    borderColor: "#198754",
    backgroundColor: "rgba(25, 135, 84, 0.2)",
    fill: true,
    tension: 0.35,
  },
];
const DEFAULT_OPTIONS = { responsive: true, maintainAspectRatio: false };

export const attributes: StoryAttribute[] = [
  {
    name: "title",
    label: "Título",
    type: "string",
    default: "LineChartjs",
    group: "General",
  },
  {
    name: "labels",
    label: "Labels",
    type: "json",
    default: DEFAULT_LABELS,
    group: "Datos",
    description: "Etiquetas JSON del eje X.",
  },
  {
    name: "datasets",
    label: "Datasets",
    type: "json",
    default: DEFAULT_DATASETS,
    group: "Datos",
    description: "Array JSON de datasets de Chart.js.",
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

export default function LineChartStory(props: Record<string, any> = {}) {
  const {
    title = "LineChartjs",
    labels: labelsProp = DEFAULT_LABELS,
    datasets: datasetsProp = DEFAULT_DATASETS,
    options: optionsProp = DEFAULT_OPTIONS,
    ratio = 0.5,
    classes = "",
    maxWidth = 520,
  } = props;
  const labels = Array.isArray(labelsProp) ? labelsProp : DEFAULT_LABELS;
  const datasets = Array.isArray(datasetsProp)
    ? datasetsProp
    : DEFAULT_DATASETS;
  const options =
    optionsProp && typeof optionsProp === "object" && !Array.isArray(optionsProp)
      ? optionsProp
      : DEFAULT_OPTIONS;
  const data = { labels, datasets };

  return (
    <div data-testid="story-chartjs" className="p-3">
      <h5>{title}</h5>
      <div className="border rounded p-2" style={{ maxWidth }}>
        <LineChartjs
          key={JSON.stringify([data, options, ratio])}
          name="demoLine"
          data={data}
          ratio={ratio}
          options={options}
          classes={classes}
        />
      </div>
    </div>
  );
}
