import type { ReactNode } from "react";

import { addComponents } from "@dblimp/core";
import Action from "@dblimp/bs6/actions/action";
import AlertContainer from "@dblimp/bs6/containers/alert-container/alert-container";
import CardContainer from "@dblimp/bs6/containers/card-container";
import Container from "@dblimp/bs6/containers/container";
import DropdownButtonContainer from "@dblimp/bs6/containers/dropdown-button-container";
import DropdownContainer from "@dblimp/bs6/containers/dropdown-container";
import FooterContainer from "@dblimp/bs6/containers/footer-container";
import GridContainer from "@dblimp/bs6/containers/grid-container";
import ModalButtonContainer from "@dblimp/bs6/containers/modal-button-container";
import ModalContainer from "@dblimp/bs6/containers/modal-container";
import OffcanvasContainer from "@dblimp/bs6/containers/offcanvas/offcanvas";
import PanelContainer from "@dblimp/bs6/containers/panel-container/panel-container";
import ScrollContainer from "@dblimp/bs6/containers/scroll-container";
import SlideContainer from "@dblimp/bs6/containers/slide-container";
import TabsContainer from "@dblimp/bs6/containers/tabs-container";

const BS6_STORY_COMPONENTS = {
  Action,
  AlertContainer,
  CardContainer,
  Container,
  DropdownButtonContainer,
  DropdownContainer,
  FooterContainer,
  GridContainer,
  ModalButtonContainer,
  ModalContainer,
  OffcanvasContainer,
  PanelContainer,
  ScrollContainer,
  SlideContainer,
  TabsContainer,
};

let registered = false;

/**
 * Registers the bs6 component map (and its declared template dependencies)
 * before a showcase story mounts. The preview iframe intentionally does not
 * register package components globally, so each lazy story module does it once.
 */
export function registerBs6StoryComponents(): void {
  if (registered) return;
  addComponents(BS6_STORY_COMPONENTS);
  registered = true;
}

registerBs6StoryComponents();

export interface StoryFrameProps {
  testId: string;
  title: string;
  description?: string;
  children: ReactNode;
}

export function StoryFrame({
  testId,
  title,
  description,
  children,
}: StoryFrameProps) {
  return (
    <section
      data-testid={testId}
      className="p-3 d-flex flex-column gap-3"
      style={{ minHeight: "100%" }}
    >
      <header>
        <h2 className="h5 mb-1">{title}</h2>
        {description ? (
          <p className="text-body-secondary mb-0 small">{description}</p>
        ) : null}
      </header>
      {children}
    </section>
  );
}

export function ControlBar({ children }: { children: ReactNode }) {
  return (
    <div
      className="d-flex flex-wrap gap-2 align-items-center"
      role="group"
      aria-label="Story controls"
    >
      {children}
    </div>
  );
}

export type SlotName = "header" | "body" | "footer" | "content" | "slot";

/**
 * Child element with a bs6 `container` slot marker. The marker is read by
 * `splitChildren` from element props, while Slot renders a plain div.
 */
export function Slot({
  container,
  className,
  children,
}: {
  container: SlotName;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <div className={className} data-slot={container}>
      {children}
    </div>
  );
}
