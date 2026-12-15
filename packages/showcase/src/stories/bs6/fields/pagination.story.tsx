import { PaginationField } from "@dblimp/bs6";

import type { StoryAttribute } from "../../../types";
import "./_register";
import {
  emitUpdate,
  useFieldPropSync,
  useFieldValue,
  ValuePreview,
} from "./_helpers";

export const attributes: StoryAttribute[] = [
  {
    name: "total",
    label: "Total de páginas",
    type: "range",
    default: 5,
    min: 1,
    max: 20,
    step: 1,
    group: "Datos",
  },
  {
    name: "page",
    label: "Página inicial",
    type: "number",
    default: 1,
    min: 1,
    max: 20,
    step: 1,
    group: "Datos",
  },
  {
    name: "firstBtn",
    label: "Botón primera",
    type: "boolean",
    default: true,
    group: "Controles",
  },
  {
    name: "previusBtn",
    label: "Botón anterior",
    type: "boolean",
    default: true,
    group: "Controles",
  },
  {
    name: "nextBtn",
    label: "Botón siguiente",
    type: "boolean",
    default: true,
    group: "Controles",
  },
  {
    name: "lastBtn",
    label: "Botón última",
    type: "boolean",
    default: true,
    group: "Controles",
  },
  {
    name: "controlClasses",
    label: "Clases del control",
    type: "string",
    default: "",
    group: "Estilos",
  },
  {
    name: "message",
    type: "textarea",
    default: "Use arrows or the page input; nav.returnData clamps to 1..total.",
    group: "General",
  },
];

export default function PaginationFieldStory(
  props: Record<string, any> = {}
) {
  const {
    total = 5,
    page: pageDefault = 1,
    firstBtn = true,
    previusBtn = true,
    nextBtn = true,
    lastBtn = true,
    controlClasses = "",
    message = "Use arrows or the page input; nav.returnData clamps to 1..total.",
  } = props;
  const page = useFieldValue("page", pageDefault);
  useFieldPropSync("page", { value: pageDefault, total });

  return (
    <div data-testid="story-pagination" className="p-2">
      <PaginationField
        name="page"
        total={total}
        default={pageDefault}
        firstBtn={firstBtn}
        previusBtn={previusBtn}
        nextBtn={nextBtn}
        lastBtn={lastBtn}
        controlClasses={controlClasses}
        message={message}
        _propsControl={{ "data-testid": "pagination-input" }}
      />
      <div className="d-flex gap-2 mt-3">
        <button
          type="button"
          className="btn btn-outline theme-secondary btn-sm"
          data-testid="update-page"
          onClick={() => emitUpdate("page", { value: 3 })}
        >
          Go to page 3
        </button>
        <button
          type="button"
          className="btn btn-outline theme-secondary btn-sm"
          data-testid="update-pagination-total"
          onClick={() => emitUpdate("page", { total: 8 })}
        >
          Set total 8
        </button>
      </div>
      <ValuePreview testId="pagination-value" value={page} />
    </div>
  );
}
