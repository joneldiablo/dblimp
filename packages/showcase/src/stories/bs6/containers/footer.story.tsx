import { useState } from "react";

import FooterContainer from "@dblimp/bs6/containers/footer-container";

import { ControlBar, StoryFrame } from "../actions/story-kit";

export default function FooterStory() {
  const [year, setYear] = useState(2026);

  return (
    <StoryFrame
      testId="story-footer"
      title="FooterContainer"
      description="Semantic footer container rendered as a <footer> with CSS-token styling."
    >
      <ControlBar>
        <button
          type="button"
          className="btn btn-sm btn-outline-secondary"
          data-testid="footer-next-year"
          onClick={() => setYear((value) => value + 1)}
        >
          Increment year
        </button>
      </ControlBar>

      <FooterContainer
        key={year}
        name="footerDemo"
        childrenIn="footerDemo-slot"
        fullWidth
        classes="border rounded p-3 bg-light"
      >
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-2">
          <div>
            <strong>DBLimp</strong>{" "}
            <span className="text-muted small">
              schema-first Bootstrap 6 footer
            </span>
          </div>
          <div className="small text-muted" data-testid="footer-year">
            © {year} DBLimp Showcase
          </div>
        </div>
      </FooterContainer>
    </StoryFrame>
  );
}
