import { useEffect, useState } from "react";

import Action from "@dblimp/bs6/actions/action";
import CardContainer from "@dblimp/bs6/containers/card-container";

import type { StoryAttribute } from "../../../types";
import { ControlBar, Slot, StoryFrame } from "../actions/story-kit";

const DEFAULT_HEADER_TEXT = "Card header";
const DEFAULT_BODY_TEXT = "Initial body content rendered in the card-body slot.";
const DEFAULT_FOOTER_TEXT = "Footer slot";

export const attributes: StoryAttribute[] = [
  {
    name: "headerText",
    label: "Header",
    type: "string",
    default: DEFAULT_HEADER_TEXT,
    group: "Contenido",
    description: "Texto del slot header de la card.",
  },
  {
    name: "body",
    label: "Body",
    type: "textarea",
    default: DEFAULT_BODY_TEXT,
    group: "Contenido",
    description: "Texto del slot body de la card.",
  },
  {
    name: "footerText",
    label: "Footer",
    type: "string",
    default: DEFAULT_FOOTER_TEXT,
    group: "Contenido",
    description: "Texto del slot footer de la card.",
  },
  {
    name: "showHeader",
    label: "Mostrar header",
    type: "boolean",
    default: true,
    group: "Estado",
    description: "Renderiza o no el slot header.",
  },
  {
    name: "showFooter",
    label: "Mostrar footer",
    type: "boolean",
    default: true,
    group: "Estado",
    description: "Renderiza o no el slot footer.",
  },
  {
    name: "classes",
    label: "Clases",
    type: "string",
    default: "shadow-sm",
    group: "Estilos",
    description: "Clases de la card.",
  },
  {
    name: "headerClasses",
    label: "Header classes",
    type: "string",
    default: "d-flex justify-content-between align-items-center bg-light fw-semibold",
    group: "Estilos",
    description: "Clases del slot header.",
  },
  {
    name: "bodyClasses",
    label: "Body classes",
    type: "string",
    default: "d-flex flex-column gap-2",
    group: "Estilos",
    description: "Clases del slot body.",
  },
];

export default function CardStory(props: Record<string, any> = {}) {
  const {
    headerText = DEFAULT_HEADER_TEXT,
    body = DEFAULT_BODY_TEXT,
    footerText = DEFAULT_FOOTER_TEXT,
    showHeader: showHeaderProp = true,
    showFooter: showFooterProp = true,
    classes = "shadow-sm",
    headerClasses = "d-flex justify-content-between align-items-center bg-light fw-semibold",
    bodyClasses = "d-flex flex-column gap-2",
  } = props;
  const [showHeader, setShowHeader] = useState(!!showHeaderProp);
  const [showFooter, setShowFooter] = useState(!!showFooterProp);
  const [text, setText] = useState(String(body ?? DEFAULT_BODY_TEXT));

  useEffect(() => {
    setShowHeader(!!showHeaderProp);
  }, [showHeaderProp]);

  useEffect(() => {
    setShowFooter(!!showFooterProp);
  }, [showFooterProp]);

  useEffect(() => {
    setText(String(body ?? DEFAULT_BODY_TEXT));
  }, [body]);

  return (
    <StoryFrame
      testId="story-card"
      title="CardContainer"
      description="Card shell that routes children into header, body and footer slots using container markers."
    >
      <ControlBar>
        <button
          type="button"
          className="btn btn-sm btn-outline theme-secondary"
          data-testid="toggle-card-header"
          onClick={() => setShowHeader((value) => !value)}
        >
          Toggle header
        </button>
        <button
          type="button"
          className="btn btn-sm btn-outline theme-secondary"
          data-testid="toggle-card-footer"
          onClick={() => setShowFooter((value) => !value)}
        >
          Toggle footer
        </button>
        <button
          type="button"
          className="btn btn-sm btn-outline theme-primary"
          data-testid="swap-card-body"
          onClick={() =>
            setText((value) =>
              value.startsWith("Initial")
                ? "Updated body content after swapping the slot text."
                : DEFAULT_BODY_TEXT
            )
          }
        >
          Swap body
        </button>
      </ControlBar>

      <CardContainer
        name="cardDemo"
        childrenIn="cardDemo-slot"
        headerClasses={headerClasses}
        bodyClasses={bodyClasses}
        footerClasses="d-flex justify-content-between align-items-center"
        classes={classes}
      >
        {showHeader ? (
          <Slot container="header">
            <span>{headerText}</span>
            <span className="badge bg-primary-subtle text-primary-emphasis">header slot</span>
          </Slot>
        ) : null}
        <Slot container="body">
          <p className="mb-0" data-testid="card-body-text">
            {text}
          </p>
          <span className="small text-body-secondary">Body slot content</span>
        </Slot>
        {showFooter ? (
          <Slot container="footer">
            <span className="small text-body-secondary">{footerText}</span>
            <Action
              name="cardFooterAction"
              value="footer"
              classes="btn-sm btn-outline theme-primary"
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
