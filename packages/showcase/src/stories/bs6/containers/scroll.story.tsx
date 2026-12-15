import { useRef, useState } from "react";

import ScrollContainer from "@dblimp/bs6/containers/scroll-container";

import { ControlBar, StoryFrame } from "../actions/story-kit";

const INITIAL_ITEMS = Array.from({ length: 12 }, (_, index) => `Item ${index + 1}`);

export default function ScrollStory() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [items, setItems] = useState(INITIAL_ITEMS);

  const getViewport = () =>
    rootRef.current?.querySelector<HTMLElement>(
      ".ScrollContainer [data-dbl-slot]"
    );

  const scrollTo = (edge: "top" | "bottom") => {
    const viewport = getViewport();
    if (!viewport) return;
    viewport.scrollTo({
      top: edge === "top" ? 0 : viewport.scrollHeight,
      behavior: "smooth",
    });
  };

  return (
    <div ref={rootRef}>
      <StoryFrame
        testId="story-scroll"
        title="ScrollContainer"
        description="Overflow container with CSS tokens, max-height and programmatic scroll controls."
      >
        <ControlBar>
          <button
            type="button"
            className="btn btn-sm btn-outline-primary"
            data-testid="scroll-append"
            onClick={() =>
              setItems((current) => [
                ...current,
                `Item ${current.length + 1} (added)`,
              ])
            }
          >
            Append item
          </button>
          <button
            type="button"
            className="btn btn-sm btn-outline-secondary"
            data-testid="scroll-top"
            onClick={() => scrollTo("top")}
          >
            Scroll top
          </button>
          <button
            type="button"
            className="btn btn-sm btn-outline-secondary"
            data-testid="scroll-bottom"
            onClick={() => scrollTo("bottom")}
          >
            Scroll bottom
          </button>
          <span className="badge text-bg-light" data-testid="scroll-count">
            {items.length} items
          </span>
        </ControlBar>

        <ScrollContainer
          key={items.length}
          name="scrollDemo"
          childrenIn="scrollDemo-slot"
          fullWidth
          classes="border rounded p-2 overflow-auto"
          style={{ maxHeight: "180px" }}
        >
          <ul className="list-group list-group-flush" data-testid="scroll-list">
            {items.map((item, index) => (
              <li
                className="list-group-item"
                key={item}
                data-testid={`scroll-item-${index}`}
              >
                {item}
              </li>
            ))}
          </ul>
        </ScrollContainer>
      </StoryFrame>
    </div>
  );
}
