import { ScrollBar, ScrollContainer, emitEvent } from "@dblimp/core";

import type { StoryAttribute } from "../../../types";
import { StoryFrame, registerCore } from "../shared";

registerCore();

export const attributes: StoryAttribute[] = [
  {
    name: "rows",
    label: "Filas",
    type: "number",
    default: 24,
    min: 6,
    max: 40,
    step: 1,
    group: "Contenido",
  },
  {
    name: "tableWidth",
    label: "Ancho de tabla (px)",
    type: "number",
    default: 1480,
    min: 900,
    max: 2400,
    step: 20,
    group: "Layout",
  },
  {
    name: "barHeight",
    label: "Alto de barra (px)",
    type: "number",
    default: 18,
    min: 10,
    max: 40,
    step: 2,
    group: "Estilos",
  },
];

interface TableColumn {
  key: string;
  label: string;
  width?: number;
}

const COLUMNS: TableColumn[] = [
  { key: "id", label: "ID", width: 70 },
  { key: "name", label: "Nombre", width: 180 },
  { key: "department", label: "Departamento", width: 160 },
  { key: "status", label: "Estado", width: 130 },
  { key: "email", label: "Correo", width: 250 },
  { key: "phone", label: "Teléfono", width: 160 },
  { key: "city", label: "Ciudad", width: 150 },
  { key: "salary", label: "Salario", width: 130 },
  { key: "joined", label: "Ingreso", width: 130 },
  { key: "notes", label: "Notas", width: 320 },
];

const DEPARTMENTS = ["Ingeniería", "Diseño", "Producto", "Operaciones", "Ventas"];
const STATUSES = ["Activo", "Vacaciones", "Inactivo"];
const CITIES = ["CDMX", "Guadalajara", "Monterrey", "Puebla", "Mérida"];
const NAMES = [
  "Ana Torres",
  "Luis Medina",
  "Sofía Ramírez",
  "Carlos Ruiz",
  "María López",
  "Diego Herrera",
  "Valeria Cruz",
  "Jorge Castillo",
];

interface TableRow {
  id: number;
  name: string;
  department: string;
  status: string;
  email: string;
  phone: string;
  city: string;
  salary: number;
  joined: string;
  notes: string;
}

const buildRows = (count: number): TableRow[] => {
  const total = Math.max(1, Number(count) || 1);
  return Array.from({ length: total }, (_, index) => {
    const id = index + 1;
    const name = NAMES[index % NAMES.length];
    const department = DEPARTMENTS[index % DEPARTMENTS.length];
    return {
      id,
      name: `${name} ${id}`,
      department,
      status: STATUSES[index % STATUSES.length],
      email: `persona${id}@empresa.example`,
      phone: `+52 55 0000 ${String(id).padStart(4, "0")}`,
      city: CITIES[index % CITIES.length],
      salary: 18000 + ((index * 137) % 22000),
      joined: `202${id % 5}-0${(index % 9) + 1}-${String((index % 27) + 1).padStart(2, "0")}`,
      notes: `Nota larga de la fila ${id} para forzar ancho horizontal y probar el scroll con transform.`,
    };
  });
};

const stickyHeadStyle: React.CSSProperties = {
  position: "sticky",
  top: 0,
  zIndex: 3,
  background: "var(--bs-tertiary-bg, #f1f3f5)",
  borderBottom: "1px solid var(--bs-border-color, #dee2e6)",
  padding: "0.5rem 0.75rem",
  textAlign: "left",
  whiteSpace: "nowrap",
};

const stickyFootStyle: React.CSSProperties = {
  position: "sticky",
  bottom: "var(--sticky-bar-offset, 0px)",
  zIndex: 3,
  background: "var(--bs-secondary-bg, #e9ecef)",
  borderTop: "1px solid var(--bs-border-color, #dee2e6)",
  padding: "0.5rem 0.75rem",
  fontWeight: 600,
  whiteSpace: "nowrap",
};

const cellStyle: React.CSSProperties = {
  padding: "0.45rem 0.75rem",
  borderBottom: "1px solid var(--bs-border-color-light, #e9ecef)",
  whiteSpace: "nowrap",
};

interface StickyTableProps {
  rows: TableRow[];
  tableWidth: number;
  testId: string;
}

function StickyTableContent({ rows, tableWidth, testId }: StickyTableProps) {
  const salaryTotal = rows.reduce((sum, row) => sum + row.salary, 0);

  return (
    <table
      data-testid={testId}
      style={{
        width: tableWidth,
        minWidth: tableWidth,
        borderCollapse: "separate",
        borderSpacing: 0,
        fontSize: "0.82rem",
      }}
    >
        <thead>
          <tr>
            {COLUMNS.map((column) => (
              <th
                key={column.key}
                scope="col"
                style={{ ...stickyHeadStyle, width: column.width }}
              >
                {column.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id}>
              <td style={cellStyle}>{row.id}</td>
              <td style={cellStyle}>{row.name}</td>
              <td style={cellStyle}>{row.department}</td>
              <td style={cellStyle}>{row.status}</td>
              <td style={cellStyle}>{row.email}</td>
              <td style={cellStyle}>{row.phone}</td>
              <td style={cellStyle}>{row.city}</td>
              <td style={cellStyle}>${row.salary.toLocaleString("es-MX")}</td>
              <td style={cellStyle}>{row.joined}</td>
              <td style={cellStyle}>{row.notes}</td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <td style={stickyFootStyle}>Total</td>
            <td style={stickyFootStyle}>{rows.length} filas</td>
            <td style={stickyFootStyle} colSpan={5}>
              Footer sticky — el scroll horizontal usa transform, no scrollLeft.
            </td>
            <td style={stickyFootStyle}>
              ${salaryTotal.toLocaleString("es-MX")}
            </td>
            <td style={stickyFootStyle} colSpan={2}>
              Nómina acumulada
            </td>
          </tr>
      </tfoot>
    </table>
  );
}

export default function ScrollTableStory(props: Record<string, any> = {}) {
  const {
    rows: rowsCount = 24,
    tableWidth = 1480,
    barHeight = 18,
  } = props;
  const rows = buildRows(rowsCount);
  const parsedTableWidth = Math.max(900, Number(tableWidth) || 1480);
  const parsedBarHeight = Math.max(10, Number(barHeight) || 18);
  // Footer height = card-footer vertical padding+border (17px) + tallest content.
  const stickyFooterHeight = Math.max(21, parsedBarHeight) + 17;
  const stickyCardStyle = {
    "--sticky-bar-offset": `${stickyFooterHeight}px`,
  } as React.CSSProperties;
  const stickyCardFooterStyle: React.CSSProperties = {
    position: "sticky",
    bottom: 0,
    zIndex: 4,
    backgroundColor: "var(--bs-tertiary-bg, #f8f9fa)",
  };

  return (
    <StoryFrame
      testId="story-scroll-table"
      title="ScrollContainer + ScrollBar — tablas con header y footer sticky"
      description="Dos ejemplos de scroll horizontal con transform y sin scroll vertical interno: el único scroll vertical es el de la página. Al bajar por la página, el thead de cada tabla se detiene arriba del viewport, el tfoot se detiene abajo y el footer con la barra de scroll queda sticky en el bottom hasta llegar al final de su tarjeta. El primero usa un ScrollBar independiente apuntando al ScrollContainer; el segundo usa el ScrollBar nativo del ScrollContainer portaleado a un footer."
    >
      <div
        className="card mb-4"
        data-testid="sticky-table-standalone-example"
        style={stickyCardStyle}
      >
        <div className="card-header d-flex flex-wrap align-items-center justify-content-between gap-2">
          <div>
            <strong>Ejemplo 1 — ScrollBar independiente → ScrollContainer</strong>
            <div className="small text-muted">
              <code>ScrollContainer scrollBarMode="none"</code> +{" "}
              <code>ScrollBar target="stickyTableStandalone"</code>. La barra
              mueve el contenedor por su controlador de transform.
            </div>
          </div>
          <div className="d-flex gap-2">
            <button
              type="button"
              className="btn btn-sm btn-outline-secondary"
              data-testid="sticky-table-standalone-half"
              onClick={() =>
                emitEvent("update.stickyTableStandalone", { percentage: 0.5 })
              }
            >
              Scroll 50%
            </button>
            <button
              type="button"
              className="btn btn-sm btn-outline-secondary"
              data-testid="sticky-table-standalone-reset"
              onClick={() =>
                emitEvent("update.stickyTableStandalone", { percentage: 0 })
              }
            >
              Reset
            </button>
          </div>
        </div>
        <div className="card-body p-0">
          <div
            data-testid="sticky-table-standalone-scroll"
            className="border rounded"
          >
            <ScrollContainer
              name="stickyTableStandalone"
              fullWidth
              scrollBarMode="none"
              scrollBehavior="smooth"
            >
              <StickyTableContent
                rows={rows}
                tableWidth={parsedTableWidth}
                testId="sticky-table-standalone"
              />
            </ScrollContainer>
          </div>
        </div>
        <div
          className="card-footer bg-body-tertiary"
          data-testid="sticky-table-standalone-footer"
          style={stickyCardFooterStyle}
        >
          <div className="d-flex align-items-center gap-2">
            <span className="small text-muted text-nowrap">
              ScrollBar independiente
            </span>
            <div style={{ flex: "1 1 0", minWidth: 0 }}>
              <ScrollBar
                target="stickyTableStandalone"
                orientation="horizontal"
                ariaLabel="Scroll horizontal de tabla con ScrollBar independiente"
                ariaControls="stickyTableStandalone"
                testId="sticky-table-standalone-bar"
                style={{ height: `${parsedBarHeight}px` }}
              />
            </div>
          </div>
        </div>
      </div>

      <div
        className="card"
        data-testid="sticky-table-portal-example"
        style={stickyCardStyle}
      >
        <div className="card-header d-flex flex-wrap align-items-center justify-content-between gap-2">
          <div>
            <strong>
              Ejemplo 2 — ScrollBar nativo del ScrollContainer en footer
            </strong>
            <div className="small text-muted">
              <code>ScrollContainer scrollBarMode="native"</code> +{" "}
              <code>scrollBarTarget="stickyTablePortal-barSlot"</code>. El
              ScrollBar controlado escribe la posición y el contenedor la aplica
              con transform.
            </div>
          </div>
          <div className="d-flex gap-2">
            <button
              type="button"
              className="btn btn-sm btn-outline-secondary"
              data-testid="sticky-table-portal-half"
              onClick={() =>
                emitEvent("update.stickyTablePortal", { percentage: 0.5 })
              }
            >
              Scroll 50%
            </button>
            <button
              type="button"
              className="btn btn-sm btn-outline-secondary"
              data-testid="sticky-table-portal-reset"
              onClick={() =>
                emitEvent("update.stickyTablePortal", { percentage: 0 })
              }
            >
              Reset
            </button>
          </div>
        </div>
        <div className="card-body p-0">
          <div
            data-testid="sticky-table-portal-scroll"
            className="border rounded"
          >
            <ScrollContainer
              name="stickyTablePortal"
              fullWidth
              scrollBarMode="native"
              scrollBarTarget="stickyTablePortal-barSlot"
              scrollBarAriaLabel="Scroll horizontal de tabla con ScrollBar en footer"
              scrollBarStyle={{ height: `${parsedBarHeight}px` }}
              scrollBehavior="smooth"
            >
              <StickyTableContent
                rows={rows}
                tableWidth={parsedTableWidth}
                testId="sticky-table-portal"
              />
            </ScrollContainer>
          </div>
        </div>
        <div
          className="card-footer bg-body-tertiary"
          data-testid="sticky-table-portal-footer"
          style={stickyCardFooterStyle}
        >
          <div className="d-flex align-items-center gap-2">
            <span className="small text-muted text-nowrap">
              Barra en footer
            </span>
            <div
              id="stickyTablePortal-barSlot"
              data-testid="sticky-table-portal-bar-slot"
              style={{ flex: "1 1 0", minWidth: 0 }}
            />
          </div>
        </div>
      </div>

      <div
        className="d-flex align-items-center justify-content-center text-body-secondary small"
        style={{ minHeight: "30vh" }}
        data-testid="sticky-table-end-spacer"
      >
        Fin de las tablas — el único scroll vertical es el de la página.
      </div>
    </StoryFrame>
  );
}
