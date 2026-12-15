import { useState } from "react";

import Action from "@dblimp/bs6/actions/action";
import OffcanvasContainer from "@dblimp/bs6/containers/offcanvas/offcanvas";

import { ControlBar, Slot, StoryFrame } from "../actions/story-kit";

type DrawerPosition = "start" | "end" | "top" | "bottom";
const POSITIONS: DrawerPosition[] = ["start", "end", "top", "bottom"];

export default function OffcanvasStory() {
  const [position, setPosition] = useState<DrawerPosition>("end");

  return (
    <StoryFrame
      testId="story-offcanvas"
      title="OffcanvasContainer"
      description="Native Bootstrap 6 Drawer on a <dialog> element with position variants and update events."
    >
      <ControlBar>
        <Action
          name="openDrawerAction"
          open="drawerDemo"
          classes="btn-primary"
          _props={{ "data-testid": "open-drawer" }}
        >
          Open drawer
        </Action>
        <Action
          name="closeDrawerAction"
          close="drawerDemo"
          classes="btn-outline-secondary"
          _props={{ "data-testid": "close-drawer-outside" }}
        >
          Close drawer
        </Action>
      </ControlBar>

      <ControlBar>
        {POSITIONS.map((item) => (
          <button
            key={item}
            type="button"
            className={`btn btn-sm ${
              position === item ? "btn-primary" : "btn-outline-secondary"
            }`}
            data-testid={`drawer-position-${item}`}
            onClick={() => setPosition(item)}
          >
            {item}
          </button>
        ))}
        <span className="badge text-bg-light" data-testid="drawer-position">
          position: {position}
        </span>
      </ControlBar>

      <OffcanvasContainer
        name="drawerDemo"
        label="Drawer demo"
        position={position}
        showClose
        bodyClasses="d-flex flex-column gap-2"
        footerClasses="d-flex justify-content-end gap-2"
        _props={{ "data-testid": "drawer-dialog" }}
      >
        <Slot container="body">
          <p className="mb-0">
            Drawer body content. Opening and closing emits lifecycle events on
            the event bus.
          </p>
          <p className="mb-0 small text-muted">
            Current position: <span data-testid="drawer-position-body">{position}</span>
          </p>
        </Slot>
        <Slot container="footer">
          <Action
            name="drawerFooterCloseAction"
            close="drawerDemo"
            classes="btn-sm btn-outline-secondary"
            _props={{ "data-testid": "close-drawer" }}
          >
            Close drawer
          </Action>
        </Slot>
      </OffcanvasContainer>
    </StoryFrame>
  );
}
