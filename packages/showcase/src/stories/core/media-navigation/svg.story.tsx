import { Svg } from "@dblimp/core";

import { StoryFrame, registerCore } from "../shared";

registerCore();

export default function SvgStory() {
  return (
    <StoryFrame
      testId="story-media-svg"
      title="Svg"
      description="Svg renderiza <svg><use href=…/></svg>; el símbolo se define inline para no depender de assets externos."
    >
      <svg
        width={0}
        height={0}
        style={{ position: "absolute" }}
        aria-hidden="true"
      >
        <defs>
          <symbol id="demo-star" viewBox="0 0 24 24">
            <path
              fill="currentColor"
              d="M12 2.5l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.4 6.2 20.4l1.1-6.5L2.6 9.3l6.5-.9L12 2.5z"
            />
          </symbol>
          <symbol id="demo-check" viewBox="0 0 24 24">
            <path
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4 12.5l5 5L20 6.5"
            />
          </symbol>
        </defs>
      </svg>

      <div className="d-flex flex-wrap align-items-center gap-3">
        <div
          className="p-2 border rounded text-primary"
          data-testid="svg-star-wrapper"
        >
          <Svg
            href="#demo-star"
            width={48}
            height={48}
            classes="text-primary"
            aria-label="Estrella demo"
          />
        </div>
        <div
          className="p-2 border rounded text-success"
          data-testid="svg-check-wrapper"
        >
          <Svg
            href="#demo-check"
            width={32}
            height={32}
            inline={false}
            classes="text-success"
            aria-label="Check demo"
          />
        </div>
        <code className="small">{"<Svg href=\"#demo-star\" width={48} height={48} />"}</code>
      </div>
    </StoryFrame>
  );
}
