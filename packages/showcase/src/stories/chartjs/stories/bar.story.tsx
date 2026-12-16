import { chartjsComponents } from "@dblimp/chartjs";

import type { StoryAttribute } from "../../../types";
import "../chart-setup";

const { BarChartjs } = chartjsComponents;

const DEFAULT_LABELS = ["Ene", "Feb", "Mar", "Abr"];
const DEFAULT_DATASETS = [
  {
    label: "Ventas",
    data: [12, 19, 8, 15],
    backgroundColor: "rgba(13, 110, 253, 0.55)",
    borderColor: "#0d6efd",
    borderWidth: 1,
  },
];
const DEFAULT_OPTIONS = { responsive: true, maintainAspectRatio: false };

export const attributes: StoryAttribute[] = [
  {
    name: "title",
    label: "Título",
    type: "string",
    default: "BarChartjs",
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
    description: "Opciones JSON de Chart.js.",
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

export default function BarChartStory(props: Record<string, any> = {}) {
  const {
    title = "BarChartjs",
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
        <BarChartjs
          key={JSON.stringify([data, options, ratio])}
          name="demoBar"
          data={data}
          ratio={ratio}
          options={options}
          classes={classes}
        />
      </div>
    </div>
  );
}
