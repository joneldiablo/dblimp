import type { StoryDescriptor } from "../../types";

export default [
  {
    id: "chartjs/components/bar-chart",
    package: "chartjs",
    folder: "Components",
    title: "BarChartjs",
    description: "Gráfico de barras con dataset estático.",
    tags: ["chart", "bar", "canvas"],
    load: () => import("./stories/bar.story"),
  },
  {
    id: "chartjs/components/line-chart",
    package: "chartjs",
    folder: "Components",
    title: "LineChartjs",
    description: "Gráfico de línea con dataset estático.",
    tags: ["chart", "line", "canvas"],
    load: () => import("./stories/line.story"),
  },
  {
    id: "chartjs/components/doughnut-chart",
    package: "chartjs",
    folder: "Components",
    title: "DoughnutChartjs",
    description: "Gráfico de dona con dataset estático.",
    tags: ["chart", "doughnut", "canvas"],
    load: () => import("./stories/doughnut.story"),
  },
  {
    id: "chartjs/components/scatter-chart",
    package: "chartjs",
    folder: "Components",
    title: "ScatterChartjs",
    description: "Gráfico de dispersión con dataset estático.",
    tags: ["chart", "scatter", "canvas"],
    load: () => import("./stories/scatter.story"),
  },
] satisfies StoryDescriptor[];
