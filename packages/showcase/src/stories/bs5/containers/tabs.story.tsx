import TabsContainer from "@dblimp/bs5/containers/tabs-container";
import type { TabItem } from "@dblimp/bs5/containers/tabs-container";

import { ensureBs5Registered } from "../registry";

ensureBs5Registered();

const tabs: TabItem[] = [
  {
    eventKey: "overview",
    label: <span data-testid="tab-overview">Resumen</span>,
    content: (
      <div data-testid="tab-panel-overview">
        <h6>Resumen</h6>
        <p className="mb-0">
          Primer panel de TabsContainer. Las pestañas cambian el panel activo.
        </p>
      </div>
    ),
  },
  {
    eventKey: "details",
    label: <span data-testid="tab-details">Detalles</span>,
    content: (
      <div data-testid="tab-panel-details">
        <h6>Detalles</h6>
        <p className="mb-0">Segundo panel con información extendida.</p>
      </div>
    ),
  },
  {
    eventKey: "activity",
    label: <span data-testid="tab-activity">Actividad</span>,
    content: (
      <div data-testid="tab-panel-activity">
        <h6>Actividad</h6>
        <ul className="mb-0">
          <li>Evento de ejemplo 1</li>
          <li>Evento de ejemplo 2</li>
        </ul>
      </div>
    ),
  },
];

export default function TabsStory() {
  return (
    <div data-testid="story-tabs" className="p-3">
      <TabsContainer
        name="bs5TabsDemo"
        tabs={tabs}
        _props={{ "data-testid": "tabs-container" }}
      />
    </div>
  );
}
