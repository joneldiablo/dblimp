import { MemoryRouter } from "react-router-dom";

import PanelContainer from "@dblimp/bs5/containers/panel-container/panel-container";

import { ensureBs5Registered, LOGO_SVG } from "../registry";

ensureBs5Registered();

const panelMenu = [
  { name: "home", label: "Inicio", icon: "home", to: "/" },
  { name: "catalog", label: "Catálogo", icon: "images", to: "/catalog", badge: "3" },
  { name: "settings", label: "Ajustes", icon: "gear", to: "/settings" },
  {
    name: "reports",
    label: "Reportes",
    icon: "send",
    menu: [
      { name: "daily", label: "Diario", icon: "check", to: "/reports/daily" },
      { name: "monthly", label: "Mensual", icon: "info", to: "/reports/monthly" },
    ],
  },
];

export default function PanelStory() {
  return (
    <div
      data-testid="story-panel"
      className="p-3 border rounded"
      style={{ minHeight: 320, background: "#f8f9fa" }}
    >
      <p className="small text-muted mb-2">
        Pasa el cursor sobre el panel para expandir sus etiquetas y usar el
        botón inferior para fijarlo.
      </p>
      <MemoryRouter initialEntries={["/"]}>
        <PanelContainer
          name="bs5PanelDemo"
          icon={LOGO_SVG}
          logo={LOGO_SVG}
          link="/"
          width={220}
          iconSize={24}
          breakpoint={200}
          type="push"
          menu={panelMenu}
          _props={{ "data-testid": "panel-root" }}
        />
      </MemoryRouter>
    </div>
  );
}
