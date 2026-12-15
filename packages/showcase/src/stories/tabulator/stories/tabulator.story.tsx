import "tabulator-tables/dist/css/tabulator.min.css";

import { Tabulator } from "@dblimp/tabulator";

const columns = [
  { title: "ID", field: "id", width: 80 },
  { title: "Nombre", field: "name" },
  { title: "Rol", field: "role" },
  { title: "Estado", field: "status" },
];

const data = [
  { id: 1, name: "Ana", role: "Admin", status: "Activo" },
  { id: 2, name: "Luis", role: "Editor", status: "Activo" },
  { id: 3, name: "Marta", role: "Viewer", status: "Pausado" },
];

export default function TabulatorStory() {
  return (
    <div data-testid="story-tabulator" className="p-3">
      <h5>Tabulator</h5>
      <p className="text-body-secondary small">
        Instancia DOM de Tabulator con datos locales estáticos.
      </p>
      <div className="border rounded p-2">
        <Tabulator
          name="demoTabulator"
          columns={columns}
          data={data}
          layout="fitColumns"
          _props={{ "data-testid": "tabulator-table" }}
        />
      </div>
    </div>
  );
}
