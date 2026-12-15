import { SvgImports, addSvgs } from "@dblimp/core";

import { StoryFrame, registerCore } from "../shared";

registerCore();

addSvgs({
  DemoMark: (props: any) => (
    <svg
      viewBox="0 0 64 64"
      width="64"
      height="64"
      {...props}
      data-testid="svg-imports-rendered"
    >
      <rect x="4" y="4" width="56" height="56" rx="12" fill="#2563eb" />
      <path
        d="M18 34l10 10 18-22"
        fill="none"
        stroke="#fff"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
});

export default function SvgImportsStory() {
  return (
    <StoryFrame
      testId="story-media-svg-imports"
      title="SvgImports"
      description="addSvgs registra componentes SVG por nombre; SvgImports resuelve svg='DemoMark' y aplica name/classes/style/title."
    >
      <div className="d-flex flex-wrap align-items-center gap-3">
        <div className="p-2 border rounded" data-testid="svg-imports-root">
          <SvgImports
            svg="DemoMark"
            name="demo-mark"
            id="demo-mark-svg"
            classes="text-primary"
            title="Demo mark"
          />
        </div>
        <div
          className="p-2 border rounded text-muted small"
          data-testid="svg-imports-missing"
        >
          svg desconocido:{" "}
          <SvgImports svg="NoExiste" />
          (no renderiza)
        </div>
      </div>
    </StoryFrame>
  );
}
