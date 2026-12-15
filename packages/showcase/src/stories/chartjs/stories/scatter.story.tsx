import { chartjsComponents } from "@dblimp/chartjs";

import "../chart-setup";

const { ScatterChartjs } = chartjsComponents;

const data = {
  datasets: [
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
  ],
};

export default function ScatterChartStory() {
  return (
    <div data-testid="story-chartjs" className="p-3">
      <h5>ScatterChartjs</h5>
      <div className="border rounded p-2" style={{ maxWidth: 520 }}>
        <ScatterChartjs
          name="demoScatter"
          data={data}
          ratio={0.5}
          options={{ responsive: true, maintainAspectRatio: false }}
        />
      </div>
    </div>
  );
}
