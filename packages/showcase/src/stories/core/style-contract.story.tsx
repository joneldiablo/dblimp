import { useEffect, useRef, useState } from "react";

import {
  containerQueryBelow,
  containerQueryBetween,
  containerQueryUp,
  containerStyle,
  defineStyleContract,
  responsiveCss,
  tokenStyle,
} from "@dblimp/core";

import type { StoryAttribute } from "../../types";
import { StoryFrame, registerCore } from "./shared";

registerCore();

const DEFAULT_TOKENS = {
  "card-pad": "12px",
  "card-gap": "8px",
  "card-accent": "#2563eb",
  "card-bg": "#eff6ff",
};

const DEFAULT_BREAKPOINTS = { sm: 400, md: 680 };
const DEFAULT_SLOTS = ["root", "header", "body", "meta"];

export const attributes: StoryAttribute[] = [
  {
    name: "containerName",
    label: "containerName",
    type: "string",
    default: "showcase-card",
    group: "Contrato",
  },
  {
    name: "containerType",
    label: "container",
    type: "select",
    default: "inline-size",
    options: [
      { label: "inline-size", value: "inline-size" },
      { label: "size", value: "size" },
      { label: "normal", value: "normal" },
    ],
    group: "Contrato",
  },
  {
    name: "breakpoints",
    label: "Breakpoints",
    type: "json",
    default: DEFAULT_BREAKPOINTS,
    group: "Contrato",
  },
  {
    name: "tokens",
    label: "Tokens",
    type: "json",
    default: DEFAULT_TOKENS,
    group: "Tokens",
    description: "CSS custom properties expuestas por el style contract.",
  },
  {
    name: "slots",
    label: "Slots",
    type: "json",
    default: DEFAULT_SLOTS,
    group: "Contrato",
  },
];

export default function StyleContractStory(props: Record<string, any> = {}) {
  const {
    containerName = "showcase-card",
    containerType = "inline-size",
    breakpoints = DEFAULT_BREAKPOINTS,
    tokens = DEFAULT_TOKENS,
    slots = DEFAULT_SLOTS,
  } = props;
  const breakpointMap =
    breakpoints && typeof breakpoints === "object"
      ? (breakpoints as Record<string, number>)
      : DEFAULT_BREAKPOINTS;
  const tokenMap =
    tokens && typeof tokens === "object"
      ? (tokens as Record<string, string>)
      : DEFAULT_TOKENS;
  const slotList = Array.isArray(slots) ? slots.map(String) : DEFAULT_SLOTS;
  const contract = defineStyleContract({
    container: containerType,
    containerName,
    breakpoints: breakpointMap,
    tokens: tokenMap,
    slots: slotList,
  });

  const breakpointOptions = {
    breakpoints: contract.breakpoints,
    containerName: contract.containerName,
  };

  const queryUpSm = containerQueryUp("sm", breakpointOptions);
  const queryUpMd = containerQueryUp("md", breakpointOptions);
  const queryBelowMd = containerQueryBelow("md", breakpointOptions);
  const queryBetween = containerQueryBetween("sm", "md", breakpointOptions);

  const generatedCss = responsiveCss(
    ".cq-generated",
    {
      xs: { padding: 6, borderWidth: 1 },
      md: { padding: 14, borderWidth: 3 },
    },
    {
      breakpoints: contract.breakpoints,
      containerName: contract.containerName,
    }
  );

  const css = `
.cq-card {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--dbl-card-gap);
  padding: var(--dbl-card-pad);
  border: 2px solid var(--dbl-card-accent);
  border-radius: 12px;
  background: var(--dbl-card-bg);
}
.cq-label--medium, .cq-label--wide { display: none; }
${queryUpSm} {
  .cq-card { grid-template-columns: 1fr 1fr; background: #e0f2fe; }
  .cq-label--compact { display: none; }
  .cq-label--medium { display: inline-flex; }
}
${queryUpMd} {
  .cq-card { grid-template-columns: repeat(3, 1fr); background: #dcfce7; }
  .cq-label--medium { display: none; }
  .cq-label--wide { display: inline-flex; }
}
${generatedCss}
.cq-generated { border: 1px solid var(--dbl-card-accent); border-radius: 8px; }
`;

  const probeRef = useRef<HTMLDivElement | null>(null);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const element = probeRef.current;
    if (!element || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver((entries) => {
      const nextWidth = entries[0]?.contentRect.width ?? 0;
      setWidth(Math.round(nextWidth));
    });
    observer.observe(element);
    setWidth(Math.round(element.getBoundingClientRect().width));
    return () => observer.disconnect();
  }, []);

  const style = {
    ...containerStyle(contract, "story"),
    ...tokenStyle(contract.tokens),
  };

  return (
    <StoryFrame
      testId="story-contracts-style-contract"
      title="Style contract & container queries"
      description="defineStyleContract + containerStyle/tokenStyle + responsiveCss. Usa la toolbar de ancho del shell (360/480/768/1024/full) para ver cambiar el layout por container query."
    >
      <style>{css}</style>
      <div
        ref={probeRef}
        style={style}
        data-testid="cq-container"
        className="cq-generated"
      >
        <div className="d-flex flex-wrap align-items-center gap-2 mb-2">
          <span
            className="cq-label--compact badge text-bg-secondary"
            data-testid="cq-label-compact"
          >
            Compact
          </span>
          <span
            className="cq-label--medium badge text-bg-info"
            data-testid="cq-label-medium"
          >
            Medium ≥ 400px
          </span>
          <span
            className="cq-label--wide badge text-bg-success"
            data-testid="cq-label-wide"
          >
            Wide ≥ 680px
          </span>
          <span className="badge text-bg-light" data-testid="cq-width">
            ancho contenedor: {width}px
          </span>
        </div>
        <div className="cq-card" data-testid="cq-card">
          <div data-testid="cq-slot-root">
            <strong>root</strong>
            <div className="small">padding token</div>
          </div>
          <div data-testid="cq-slot-header">
            <strong>header</strong>
            <div className="small">grid adaptativo</div>
          </div>
          <div data-testid="cq-slot-body">
            <strong>body</strong>
            <div className="small">1 → 2 → 3 columnas</div>
          </div>
          <div data-testid="cq-slot-meta">
            <strong>meta</strong>
            <div className="small">
              {contract.slots.join(" · ")}
            </div>
          </div>
        </div>
      </div>

      <div className="row g-2 mt-3 small">
        <div className="col-12 col-lg-6">
          <div className="card h-100">
            <div className="card-header fw-semibold">Contrato</div>
            <div className="card-body">
              <div data-testid="cq-container-type">
                container: {String(contract.container)} · name:{" "}
                {contract.containerName}
              </div>
              <div>breakpoints: {JSON.stringify(contract.breakpoints)}</div>
              <div data-testid="cq-contract-tokens">
                tokens: {JSON.stringify(contract.tokens)}
              </div>
              <div data-testid="cq-contract-slots">
                slots: {contract.slots.join(", ")}
              </div>
            </div>
          </div>
        </div>
        <div className="col-12 col-lg-6">
          <div className="card h-100">
            <div className="card-header fw-semibold">Queries generadas</div>
            <div className="card-body">
              <pre
                className="small mb-1 text-break"
                data-testid="cq-query-up"
              >
                {queryUpSm}
              </pre>
              <pre className="small mb-1 text-break" data-testid="cq-query-md">
                {queryUpMd}
              </pre>
              <pre
                className="small mb-1 text-break"
                data-testid="cq-query-below"
              >
                {queryBelowMd}
              </pre>
              <pre
                className="small mb-0 text-break"
                data-testid="cq-query-between"
              >
                {queryBetween}
              </pre>
            </div>
          </div>
        </div>
      </div>
    </StoryFrame>
  );
}
