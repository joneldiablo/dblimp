import type { ReactNode } from "react";

import GroupFieldComp from "@dblimp/bs5/fields/group-field";

import { ensureBs5Registered } from "../registry";

ensureBs5Registered();

function Addon({
  position,
  children,
}: {
  position?: "start" | "end";
  children?: ReactNode;
}) {
  return (
    <span
      className={
        position === "start"
          ? "input-group-text"
          : "input-group-text"
      }
    >
      {children}
    </span>
  );
}

export default function GroupFieldStory() {
  return (
    <div data-testid="story-group-field" className="p-3">
      <div className="col-12 col-md-6">
        <GroupFieldComp
          name="bs5GroupDemo"
          type="number"
          label="Monto"
          default="100"
          message="GroupField agrega addons al inicio/fin mediante position."
          _propsControl={{ "data-testid": "group-input" }}
        >
          <Addon position="start">$</Addon>
          <Addon position="end">.00</Addon>
        </GroupFieldComp>
      </div>
    </div>
  );
}
