import { chartjsComponents } from "@dblimp/chartjs";

import "../chart-setup";

const { DoughnutChartjs } = chartjsComponents;

const data = {
  labels: ["Directo", "Buscadores", "Redes"],
  datasets: [
    {
      label: "Tráfico",
      data: [45, 35, 20],
      backgroundColor: ["#0d6efd", "#198754", "#ffc107"],
    },
  ],
};

export default function DoughnutChartStory() {
  return (
    <div data-testid="story-chartjs" className="p-3">
      <h5>DoughnutChartjs</h5>
      <div className="border rounded p-2" style={{ maxWidth: 420 }}>
        <DoughnutChartjs
          name="demoDoughnut"
          data={data}
          ratio={0.6}
          options={{ responsive: true, maintainAspectRatio: false }}
        />
      </div>
    </div>
  );
}
