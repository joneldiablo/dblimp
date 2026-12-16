import PaginationFieldComp from "@dblimp/bs5/fields/pagination-field";

import type { StoryAttribute } from "../../../types";
import { ensureBs5Registered } from "../registry";

ensureBs5Registered();

const DEFAULT_TEXTS = {
  first: "Primer página",
  previus: "Página Anterior",
  next: "Siguiente página",
  last: "Última página",
  pages: "Páginas",
  goto: "Ir a la página...",
};

export const attributes: StoryAttribute[] = [
  {
    name: "total",
    label: "Total de páginas",
    type: "number",
    default: 6,
    min: 1,
    max: 100,
    group: "Datos",
  },
  {
    name: "default",
    label: "Página inicial",
    type: "number",
    default: 1,
    min: 1,
    max: 100,
    group: "Datos",
  },
  {
    name: "message",
    label: "Mensaje",
    type: "textarea",
    default:
      "Navega con los botones o escribe una página; se emite bs5PaginationDemo.",
    group: "General",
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
    name: "texts",
    label: "Textos",
    type: "json",
    default: DEFAULT_TEXTS,
    group: "Textos",
    description: "Mapa { first, previus, next, last, pages, goto }.",
  },
];

export default function PaginationStory(props: Record<string, any> = {}) {
  const {
    total = 6,
    default: pageDefault = 1,
    message = "Navega con los botones o escribe una página; se emite bs5PaginationDemo.",
    firstBtn = true,
    previusBtn = true,
    nextBtn = true,
    lastBtn = true,
    texts = DEFAULT_TEXTS,
  } = props;
  const paginationTexts =
    texts && typeof texts === "object" ? { ...DEFAULT_TEXTS, ...texts } : DEFAULT_TEXTS;

  return (
    <div data-testid="story-pagination" className="p-3">
      <PaginationFieldComp
        key={`${Number(total)}-${Number(pageDefault)}`}
        name="bs5PaginationDemo"
        type="number"
        total={Number(total)}
        default={Number(pageDefault)}
        message={message}
        firstBtn={firstBtn}
        previusBtn={previusBtn}
        nextBtn={nextBtn}
        lastBtn={lastBtn}
        texts={paginationTexts}
        _propsControl={{ "data-testid": "pagination-input" }}
      />
    </div>
  );
}
