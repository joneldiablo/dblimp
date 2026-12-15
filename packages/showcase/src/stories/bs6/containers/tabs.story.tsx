import { useEffect, useState } from "react";

import { offComponentEvent, onComponentEvent } from "@dblimp/core";
import TabsContainer from "@dblimp/bs6/containers/tabs-container";

import { ControlBar, StoryFrame } from "../actions/story-kit";

const TABS = [
  {
    eventKey: "overview",
    label: "Overview",
    content: (
      <div data-testid="tab-pane-overview" className="p-2">
        Overview tab content. Selecting a tab emits{" "}
        <code>select.tabsDemo</code>.
      </div>
    ),
  },
  {
    eventKey: "details",
    label: "Details",
    content: (
      <div data-testid="tab-pane-details" className="p-2">
        Details tab content with schema-defined panes.
      </div>
    ),
  },
  {
    eventKey: "disabled",
    label: "Disabled",
    disabled: true,
    content: (
      <div data-testid="tab-pane-disabled" className="p-2">
        Disabled tab content.
      </div>
    ),
  },
];

export default function TabsStory() {
  const [activeTab, setActiveTab] = useState("overview");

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

  return (
    <StoryFrame
      testId="story-tabs"
      title="TabsContainer"
      description="Schema-first tabs with disabled entries, select events and activeTab prop control."
    >
      <ControlBar>
        <button
          type="button"
          className="btn btn-sm btn-outline-secondary"
          data-testid="activate-tab-overview"
          onClick={() => setActiveTab("overview")}
        >
          Activate Overview
        </button>
        <button
          type="button"
          className="btn btn-sm btn-outline-secondary"
          data-testid="activate-tab-details"
          onClick={() => setActiveTab("details")}
        >
          Activate Details
        </button>
        <span className="badge text-bg-light" data-testid="tabs-active-prop">
          activeTab prop: {activeTab}
        </span>
      </ControlBar>

      <TabsContainer
        name="tabsDemo"
        tabs={TABS}
        activeTab={activeTab}
        classes="p-2 border rounded"
      />
    </StoryFrame>
  );
}
