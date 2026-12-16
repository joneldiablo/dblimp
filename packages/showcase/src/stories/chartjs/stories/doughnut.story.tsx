import { chartjsComponents } from "@dblimp/chartjs";

import type { StoryAttribute } from "../../../types";
import "../chart-setup";

const { DoughnutChartjs } = chartjsComponents;

const DEFAULT_LABELS = ["Directo", "Buscadores", "Redes"];
const DEFAULT_DATASETS = [
  {
    label: "Tráfico",
    data: [45, 35, 20],
    backgroundColor: ["#0d6efd", "#198754", "#ffc107"],
  },
];
const DEFAULT_OPTIONS = { responsive: true, maintainAspectRatio: false };

export const attributes: StoryAttribute[] = [
  {
    name: "title",
    label: "Título",
    type: "string",
    default: "DoughnutChartjs",
    group: "General",
  },
  {
    name: "labels",
    label: "Labels",
    type: "json",
    default: DEFAULT_LABELS,
    group: "Datos",
    description: "Etiquetas JSON de las porciones.",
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
    default: 0.6,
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
    default: 420,
    group: "Estilos",
  },
];

export default function DoughnutChartStory(props: Record<string, any> = {}) {
  const {
    title = "DoughnutChartjs",
    labels: labelsProp = DEFAULT_LABELS,
    datasets: datasetsProp = DEFAULT_DATASETS,
    options: optionsProp = DEFAULT_OPTIONS,
    ratio = 0.6,
    classes = "",
    maxWidth = 420,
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
        <DoughnutChartjs
          key={JSON.stringify([data, options, ratio])}
          name="demoDoughnut"
          data={data}
          ratio={ratio}
          options={options}
          classes={classes}
        />
      </div>
    </div>
  );
}
