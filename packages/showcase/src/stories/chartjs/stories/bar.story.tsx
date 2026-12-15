import { chartjsComponents } from "@dblimp/chartjs";

import "../chart-setup";

const { BarChartjs } = chartjsComponents;

const data = {
  labels: ["Ene", "Feb", "Mar", "Abr"],
  datasets: [
    {
      label: "Ventas",
      data: [12, 19, 8, 15],
      backgroundColor: "rgba(13, 110, 253, 0.55)",
      borderColor: "#0d6efd",
      borderWidth: 1,
    },
  ],
};

export default function BarChartStory() {
  return (
    <div data-testid="story-chartjs" className="p-3">
      <h5>BarChartjs</h5>
      <div className="border rounded p-2" style={{ maxWidth: 520 }}>
        <BarChartjs
          name="demoBar"
          data={data}
          ratio={0.5}
          options={{ responsive: true, maintainAspectRatio: false }}
        />
      </div>
    </div>
  );
}
