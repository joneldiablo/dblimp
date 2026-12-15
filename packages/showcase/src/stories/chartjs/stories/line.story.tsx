import { chartjsComponents } from "@dblimp/chartjs";

import "../chart-setup";

const { LineChartjs } = chartjsComponents;

const data = {
  labels: ["Lun", "Mar", "Mié", "Jue", "Vie"],
  datasets: [
    {
      label: "Visitas",
      data: [30, 45, 28, 60, 52],
      borderColor: "#198754",
      backgroundColor: "rgba(25, 135, 84, 0.2)",
      fill: true,
      tension: 0.35,
    },
  ],
};

export default function LineChartStory() {
  return (
    <div data-testid="story-chartjs" className="p-3">
      <h5>LineChartjs</h5>
      <div className="border rounded p-2" style={{ maxWidth: 520 }}>
        <LineChartjs
          name="demoLine"
          data={data}
          ratio={0.5}
          options={{ responsive: true, maintainAspectRatio: false }}
        />
      </div>
    </div>
  );
}
