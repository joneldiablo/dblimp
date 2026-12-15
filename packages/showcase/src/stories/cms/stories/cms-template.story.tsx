import { CmsTemplate } from "@dblimp/cms";

import type { StoryAttribute } from "../../../types";
import "../register";

const DEFAULT_VIEW = {
  tag: "div",
  classes: "alert alert-secondary mb-0",
  content: "$props/label",
};

export const attributes: StoryAttribute[] = [
  {
    name: "view",
    label: "Vista",
    type: "json",
    default: DEFAULT_VIEW,
    group: "Template",
    description: "Estructura JSON de la vista personalizada de CmsTemplate.",
  },
  {
    name: "label",
    label: "Label",
    type: "string",
    default: "CmsTemplate con view personalizada",
    group: "Contenido",
  },
  {
    name: "childrenText",
    label: "Texto children",
    type: "textarea",
    default: "Slot de children.",
    group: "Contenido",
    description: "Contenido inyectado en el slot de children.",
  },
];

export default function CmsTemplateStory(props: Record<string, any> = {}) {
  const {
    view: viewProp = DEFAULT_VIEW,
    label = "CmsTemplate con view personalizada",
    childrenText = "Slot de children.",
  } = props;
  const view =
    viewProp && typeof viewProp === "object" && !Array.isArray(viewProp)
      ? viewProp
      : DEFAULT_VIEW;

  return (
    <div data-testid="story-cms" className="p-3">
      <CmsTemplate
        key={JSON.stringify([view, label, childrenText])}
        name="cmsTemplate"
        view={view}
        label={label}
      >
        <p className="mt-2 mb-0">{childrenText}</p>
      </CmsTemplate>
    </div>
  );
}
