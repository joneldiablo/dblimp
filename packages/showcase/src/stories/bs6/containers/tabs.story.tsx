import { useEffect, useMemo, useState } from "react";

import { offComponentEvent, onComponentEvent } from "@dblimp/core";
import TabsContainer from "@dblimp/bs6/containers/tabs-container";

import type { StoryAttribute } from "../../../types";
import { ControlBar, StoryFrame } from "../actions/story-kit";

const DEFAULT_OVERVIEW_CONTENT =
  "Overview tab content. Selecting a tab emits select.tabsDemo.";

const DEFAULT_TABS = [
  {
    eventKey: "overview",
    label: "Overview",
    content: DEFAULT_OVERVIEW_CONTENT,
  },
  {
    eventKey: "details",
    label: "Details",
    content: "Details tab content with schema-defined panes.",
  },
  {
    eventKey: "disabled",
    label: "Disabled",
    disabled: true,
    content: "Disabled tab content.",
  },
];

interface TabData {
  eventKey: string;
  label: string;
  disabled: boolean;
  content: string;
}

const normalizeTabs = (value: unknown): TabData[] => {
  if (!Array.isArray(value)) {
    return DEFAULT_TABS.map((tab) => ({ ...tab, disabled: !!tab.disabled }));
  }
  return value.map((item, index) => {
    if (!item || typeof item !== "object" || Array.isArray(item)) {
      const eventKey = `tab-${index + 1}`;
      return {
        eventKey,
        label: String(item ?? `Tab ${index + 1}`),
        disabled: false,
        content: "",
      };
    }
    const entry = item as Record<string, any>;
    const eventKey = String(
      entry.eventKey ?? entry.key ?? entry.name ?? `tab-${index + 1}`
    );
    return {
      eventKey,
      label: String(entry.label ?? entry.title ?? eventKey),
      disabled: !!entry.disabled,
      content:
        typeof entry.content === "string"
          ? entry.content
          : entry.content === null || entry.content === undefined
          ? ""
          : String(entry.content),
    };
  });
};

function renderTabContent(tab: TabData) {
  if (tab.eventKey === "overview" && tab.content === DEFAULT_OVERVIEW_CONTENT) {
    return (
      <div data-testid="tab-pane-overview" className="p-2">
        Overview tab content. Selecting a tab emits{" "}
        <code>select.tabsDemo</code>.
      </div>
    );
  }
  return (
    <div data-testid={`tab-pane-${tab.eventKey}`} className="p-2">
      {tab.content}
    </div>
  );
}

export const attributes: StoryAttribute[] = [
  {
    name: "tabs",
    label: "Tabs (JSON)",
    type: "json",
    default: DEFAULT_TABS,
    group: "Contenido",
    description: "Array de tabs { eventKey, label, disabled, content }.",
  },
  {
    name: "activeTab",
    label: "Active tab",
    type: "string",
    default: "overview",
    group: "Estado",
    description: "eventKey de la pestaña activa.",
  },
  {
    name: "classes",
    label: "Clases",
    type: "string",
    default: "p-2 border rounded",
    group: "Estilos",
    description: "Clases del contenedor tabs.",
  },
  {
    name: "navClasses",
    label: "Nav classes",
    type: "string",
    default: "nav nav-tabs mb-3",
    group: "Estilos",
    description: "Clases de la barra de navegación.",
  },
  {
    name: "contentClasses",
    label: "Content classes",
    type: "string",
    default: "tab-content",
    group: "Estilos",
    description: "Clases del contenedor de paneles.",
  },
];

export default function TabsStory(props: Record<string, any> = {}) {
  const {
    tabs: tabsProp = DEFAULT_TABS,
    activeTab: activeTabProp = "overview",
    classes = "p-2 border rounded",
    navClasses = "nav nav-tabs mb-3",
    contentClasses = "tab-content",
  } = props;
  const [activeTab, setActiveTab] = useState(
    typeof activeTabProp === "string" ? activeTabProp : "overview"
  );

  useEffect(() => {
    if (typeof activeTabProp === "string") setActiveTab(activeTabProp);
  }, [activeTabProp]);

  useEffect(() => {
    const owner = "tabsStorySync";
    onComponentEvent(
      "select",
      "tabsDemo",
      (payload: any) => {
        const detail = payload?.tabsDemo ?? payload;
        if (detail?.eventKey) setActiveTab(detail.eventKey);
      },
      owner
    );
    return () => offComponentEvent("select", "tabsDemo", owner);
  }, []);

  const tabsSignature = JSON.stringify(tabsProp);
  const tabs = useMemo(
    () =>
      normalizeTabs(tabsProp).map((tab) => ({
        eventKey: tab.eventKey,
        label: tab.label,
        disabled: tab.disabled,
        content: renderTabContent(tab),
      })),
    // Only rebuild tab nodes when the actual JSON content changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [tabsSignature]
  );

  return (
    <StoryFrame
      testId="story-tabs"
      title="TabsContainer"
      description="Schema-first tabs with disabled entries, select events and activeTab prop control."
    >
      <ControlBar>
        <button
          type="button"
          className="btn btn-sm btn-outline theme-secondary"
          data-testid="activate-tab-overview"
          onClick={() => setActiveTab("overview")}
        >
          Activate Overview
        </button>
        <button
          type="button"
          className="btn btn-sm btn-outline theme-secondary"
          data-testid="activate-tab-details"
          onClick={() => setActiveTab("details")}
        >
          Activate Details
        </button>
        <span className="badge bg-body-tertiary text-body" data-testid="tabs-active-prop">
          activeTab prop: {activeTab}
        </span>
      </ControlBar>

      <TabsContainer
        name="tabsDemo"
        tabs={tabs}
        activeTab={activeTab}
        classes={classes}
        navClasses={navClasses}
        contentClasses={contentClasses}
      />
    </StoryFrame>
  );
}
