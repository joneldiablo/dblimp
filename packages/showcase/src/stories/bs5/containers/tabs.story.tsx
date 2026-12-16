import { useEffect, useRef } from "react";

import TabsContainer from "@dblimp/bs5/containers/tabs-container";
import type { TabItem } from "@dblimp/bs5/containers/tabs-container";

import type { StoryAttribute } from "../../../types";
import { ensureBs5Registered } from "../registry";

ensureBs5Registered();

const DEFAULT_TABS = [
  {
    eventKey: "overview",
    label: "Resumen",
    content:
      "Primer panel de TabsContainer. Las pestañas cambian el panel activo.",
  },
  {
    eventKey: "details",
    label: "Detalles",
    content: "Segundo panel con información extendida.",
  },
  {
    eventKey: "activity",
    label: "Actividad",
    content: "Evento de ejemplo 1\nEvento de ejemplo 2",
  },
];

export const attributes: StoryAttribute[] = [
  {
    name: "tabs",
    label: "Pestañas",
    type: "json",
    default: DEFAULT_TABS,
    group: "Datos",
    description: "Array de { eventKey, label, content }.",
  },
  {
    name: "activeTab",
    label: "Pestaña activa",
    type: "string",
    default: "overview",
    group: "Estado",
    description: "eventKey de la pestaña seleccionada.",
  },
  {
    name: "navClasses",
    label: "Clases nav",
    type: "string",
    default: "nav nav-tabs mb-3",
    group: "Estilos",
  },
  {
    name: "contentClasses",
    label: "Clases contenido",
    type: "string",
    default: "tab-content",
    group: "Estilos",
  },
];

export default function TabsStory(props: Record<string, any> = {}) {
  const {
    tabs: tabsProp = DEFAULT_TABS,
    activeTab = "overview",
    navClasses = "nav nav-tabs mb-3",
    contentClasses = "tab-content",
  } = props;

  const rawTabs =
    Array.isArray(tabsProp) && tabsProp.length ? tabsProp : DEFAULT_TABS;
  const tabsKey = JSON.stringify(rawTabs);
  const tabs: TabItem[] = rawTabs.map((tab: any, index: number) => {
    const eventKey = String(tab?.eventKey ?? `tab-${index + 1}`);
    const label = String(tab?.label ?? eventKey);
    const content = tab?.content;
    return {
      eventKey,
      label: <span data-testid={`tab-${eventKey}`}>{label}</span>,
      content: (
        <div data-testid={`tab-panel-${eventKey}`}>
          <h6>{label}</h6>
          {typeof content === "object" && content !== null ? (
            <p className="mb-0">{JSON.stringify(content)}</p>
          ) : (
            <p className="mb-0" style={{ whiteSpace: "pre-line" }}>
              {String(content ?? "")}
            </p>
          )}
        </div>
      ),
    };
  });

  const tabsRef = useRef<any>(null);
  useEffect(() => {
    const instance = tabsRef.current;
    if (!instance || typeof instance.onSelect !== "function") return;
    const exists = tabs.some((tab) => tab.eventKey === activeTab);
    instance.onSelect(exists ? activeTab : tabs[0]?.eventKey);
  }, [activeTab, tabsKey]);

  return (
    <div data-testid="story-tabs" className="p-3">
      <TabsContainer
        key={tabsKey}
        ref={tabsRef}
        name="bs5TabsDemo"
        tabs={tabs}
        navClasses={navClasses}
        contentClasses={contentClasses}
        _props={{ "data-testid": "tabs-container" }}
      />
    </div>
  );
}
