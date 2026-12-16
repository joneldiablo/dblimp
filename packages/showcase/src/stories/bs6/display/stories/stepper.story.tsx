import { useEffect, useState } from "react";

import { offComponentEvent, onComponentEvent } from "@dblimp/core";
import { Stepper } from "@dblimp/bs6";

import type { StoryAttribute } from "../../../../types";
import "../register";

export const attributes: StoryAttribute[] = [
  {
    name: "activeStep",
    label: "Paso activo",
    type: "number",
    default: 2,
    min: 0,
    max: 3,
    step: 1,
    group: "Stepper",
  },
  {
    name: "horizontal",
    label: "Horizontal",
    type: "boolean",
    default: false,
    group: "Layout",
  },
  {
    name: "colored",
    label: "Colores por paso",
    type: "boolean",
    default: false,
    group: "Estilos",
  },
];

const LABELS = ["Create account", "Confirm email", "Update profile", "Finish"];
const COLORS = ["accent", "success", "danger", null];

export default function StepperStory(props: Record<string, any> = {}) {
  const { activeStep = 2, horizontal = false, colored = false } = props;
  const [active, setActive] = useState(Number(activeStep));
  const [lastSelect, setLastSelect] = useState("—");

  useEffect(() => {
    setActive(Number(activeStep));
  }, [activeStep]);

  useEffect(() => {
    const owner = `story-stepper-${Math.random()}`;
    onComponentEvent(
      "select",
      "stepperDemo",
      (payload) => {
        const detail = payload?.stepperDemo ?? payload;
        if (typeof detail?.index === "number") {
          setActive(detail.index);
          setLastSelect(String(detail.index));
        }
      },
      owner
    );
    return () => offComponentEvent("select", "stepperDemo", owner);
  }, []);

  const items = LABELS.map((label, index) => ({
    label,
    active: index <= active,
    color: colored ? COLORS[index] ?? undefined : undefined,
  }));

  return (
    <div data-testid="story-stepper" className="p-3">
      <Stepper
        name="stepperDemo"
        items={items}
        horizontal={horizontal}
      />
      <p className="small mt-3 mb-0 text-body-secondary" data-testid="stepper-selected">
        Last select index: {lastSelect}
      </p>
    </div>
  );
}
