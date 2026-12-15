import { useRef } from "react";
import { MemoryRouter } from "react-router-dom";

import Action from "@dblimp/bs6/actions/action";
import PanelContainer from "@dblimp/bs6/containers/panel-container/panel-container";

import { ControlBar, StoryFrame } from "../actions/story-kit";

const svgDataUri = (label: string, background: string) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="120" height="60"><rect width="120" height="60" rx="12" fill="${background}"/><text x="60" y="37" font-family="sans-serif" font-size="18" text-anchor="middle" fill="#ffffff">${label}</text></svg>`
  )}`;

const PANEL_LOGO = svgDataUri("DBLimp", "#0d6efd");
const PANEL_ICON = svgDataUri("D", "#0d6efd");

const PANEL_CSS = `
.PanelContainer {
  width: var(--dbl-panel-width, 220px);
  min-height: 320px;
  height: 320px;
  overflow-y: auto;
  background: var(--dbl-panel-bg, #0d6efd);
  color: var(--dbl-panel-color, #fff);
  border-radius: 0.5rem;
  padding: 0.5rem;
  transition: width 0.15s ease;
}
.PanelContainer.close {
  width: 64px;
}
.PanelContainer .panel-logo-link {
  display: flex;
  justify-content: center;
  padding: 0.25rem 0;
  color: inherit;
  text-decoration: none;
}
.PanelContainer .logo {
  max-width: 100%;
  height: auto;
  object-fit: contain;
}
.PanelContainer .panel-menu-item {
  color: inherit;
  text-decoration: none;
  border-radius: 0.375rem;
}
.PanelContainer .panel-menu-item:hover,
.PanelContainer .panel-menu-item.active {
  background: rgba(255, 255, 255, 0.18);
}
.PanelContainer .panel-menu-label {
  margin-left: 0.5rem;
}
.PanelContainer .im-toggle-fixed {
  width: 100%;
  color: inherit;
  background: transparent;
  border: 0;
  border-top: 1px solid rgba(255, 255, 255, 0.25);
  padding: 0.5rem 0.25rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  cursor: pointer;
}
.PanelContainer .panel-menu-badge {
  margin-left: auto;
}
.panel-slide2open {
  width: 48px;
  height: 320px;
  background: linear-gradient(180deg, #e7f1ff, #ffffff);
  border: 1px dashed #0d6efd;
  border-radius: 0.5rem;
  cursor: pointer;
}
`;

export default function PanelStory() {
  const rootRef = useRef<HTMLDivElement>(null);

  const toggleFixed = () => {
    rootRef.current
      ?.querySelector<HTMLButtonElement>(".PanelContainer .im-toggle-fixed")
      ?.click();
  };

  return (
    <div ref={rootRef}>
      <style>{PANEL_CSS}</style>
      <StoryFrame
        testId="story-panel"
        title="PanelContainer"
        description="Sidebar panel with icon/label menu, hover expansion, pin action and update events."
      >
        <ControlBar>
          <Action
            name="closePanelAction"
            close="panelDemo"
            classes="btn-sm btn-outline-danger"
            _props={{ "data-testid": "close-panel" }}
          >
            Close panel
          </Action>
          <Action
            name="openPanelAction"
            open="panelDemo"
            classes="btn-sm btn-outline-primary"
            _props={{ "data-testid": "open-panel" }}
          >
            Open panel
          </Action>
          <button
            type="button"
            className="btn btn-sm btn-outline-secondary"
            data-testid="toggle-panel-fixed"
            onClick={toggleFixed}
          >
            Toggle pinned
          </button>
        </ControlBar>

        <div className="d-flex align-items-start gap-3">
          <MemoryRouter initialEntries={["/home"]}>
            <PanelContainer
              name="panelDemo"
              logo={PANEL_LOGO}
              icon={PANEL_ICON}
              iconSize={22}
              width={220}
              link="/home"
              breakpoint={0}
              contentTop={{
                label: {
                  tag: "div",
                  classes: "small text-uppercase opacity-75 px-2 pt-2",
                  content: "Workspace",
                },
              }}
              menu={[
                {
                  name: "home",
                  label: "Home",
                  icon: "home",
                  to: "/home",
                  exact: true,
                },
                {
                  name: "components",
                  label: "Components",
                  icon: "images",
                  to: "/components",
                  badge: "4",
                },
                {
                  name: "settings",
                  label: "Settings",
                  icon: "gear",
                  to: "/settings",
                },
              ]}
              _props={{ "data-testid": "panel-root" }}
            />
          </MemoryRouter>

          <div
            className="flex-grow-1 border rounded p-3 bg-light small"
            data-testid="panel-content"
          >
            Hover the panel to expand labels, click the pin control to keep it
            open, or use Close panel / Open panel to toggle its visibility.
          </div>
        </div>
      </StoryFrame>
    </div>
  );
}
