import FooterContainer from "@dblimp/bs5/containers/footer-container";

import type { StoryAttribute } from "../../../types";
import { ensureBs5Registered } from "../registry";

ensureBs5Registered();

export const attributes: StoryAttribute[] = [
  {
    name: "classes",
    label: "Clases",
    type: "string",
    default: "footer bg-light py-3 border-top rounded",
    group: "Estilos",
  },
  {
    name: "label",
    label: "Etiqueta",
    type: "string",
    default: "© 2026 DBLimp",
    group: "Contenido",
  },
  {
    name: "note",
    label: "Nota",
    type: "string",
    default: "FooterContainer · Bootstrap 5",
    group: "Contenido",
  },
];

export default function FooterStory(props: Record<string, any> = {}) {
  const {
    classes = "footer bg-light py-3 border-top rounded",
    label = "© 2026 DBLimp",
    note = "FooterContainer · Bootstrap 5",
  } = props;
  return (
    <div data-testid="story-footer" className="p-3">
      <FooterContainer
        name="bs5FooterDemo"
        classes={classes}
        _props={{ "data-testid": "footer-box" }}
      >
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-2">
          <span data-testid="footer-label">{label}</span>
          <span className="small text-muted">{note}</span>
        </div>
      </FooterContainer>
    </div>
  );
}
