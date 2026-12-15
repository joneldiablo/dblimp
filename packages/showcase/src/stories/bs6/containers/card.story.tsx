import { useState } from "react";

import Action from "@dblimp/bs6/actions/action";
import CardContainer from "@dblimp/bs6/containers/card-container";

import { ControlBar, Slot, StoryFrame } from "../actions/story-kit";

export default function CardStory() {
  const [showHeader, setShowHeader] = useState(true);
  const [showFooter, setShowFooter] = useState(true);
  const [text, setText] = useState("Initial body content rendered in the card-body slot.");

  return (
    <StoryFrame
      testId="story-card"
      title="CardContainer"
      description="Card shell that routes children into header, body and footer slots using container markers."
    >
      <ControlBar>
        <button
          type="button"
          className="btn btn-sm btn-outline-secondary"
          data-testid="toggle-card-header"
          onClick={() => setShowHeader((value) => !value)}
        >
          Toggle header
        </button>
        <button
          type="button"
          className="btn btn-sm btn-outline-secondary"
          data-testid="toggle-card-footer"
          onClick={() => setShowFooter((value) => !value)}
        >
          Toggle footer
        </button>
        <button
          type="button"
          className="btn btn-sm btn-outline-primary"
          data-testid="swap-card-body"
          onClick={() =>
            setText((value) =>
              value.startsWith("Initial")
                ? "Updated body content after swapping the slot text."
                : "Initial body content rendered in the card-body slot."
            )
          }
        >
          Swap body
        </button>
      </ControlBar>

      <CardContainer
        name="cardDemo"
        childrenIn="cardDemo-slot"
        headerClasses="d-flex justify-content-between align-items-center bg-light fw-semibold"
        bodyClasses="d-flex flex-column gap-2"
        footerClasses="d-flex justify-content-between align-items-center"
        classes="shadow-sm"
      >
        {showHeader ? (
          <Slot container="header">
            <span>Card header</span>
            <span className="badge text-bg-primary">header slot</span>
          </Slot>
        ) : null}
        <Slot container="body">
          <p className="mb-0" data-testid="card-body-text">
            {text}
          </p>
          <span className="small text-muted">Body slot content</span>
        </Slot>
        {showFooter ? (
          <Slot container="footer">
            <span className="small text-muted">Footer slot</span>
            <Action
              name="cardFooterAction"
              value="footer"
              classes="btn-sm btn-outline-primary"
              _props={{ "data-testid": "card-footer-action" }}
            >
              Emit footer click
            </Action>
          </Slot>
        ) : null}
      </CardContainer>
    </StoryFrame>
  );
}
