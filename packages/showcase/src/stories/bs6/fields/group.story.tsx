import type { ReactNode } from "react";
import { GroupField } from "@dblimp/bs6";

import "./_register";
import { emitUpdate, useFieldValue, ValuePreview } from "./_helpers";

function Addon({
  position,
  children,
}: {
  position: "start" | "end";
  children: ReactNode;
}) {
  return (
    <span className="input-group-text" data-position={position}>
      {children}
    </span>
  );
}

export default function GroupFieldStory() {
  const value = useFieldValue("price", "99");
  return (
    <div data-testid="story-group" className="p-2">
      <GroupField
        name="price"
        label="Price"
        default="99"
        message="Children with position=start/end render as input-group addons."
        _propsControl={{ "data-testid": "group-price" }}
      >
        <Addon key="start" position="start">
          $
        </Addon>
        <Addon key="end" position="end">
          USD
        </Addon>
      </GroupField>
      <button
        type="button"
        className="btn btn-outline-secondary btn-sm mt-3"
        data-testid="update-group"
        onClick={() => emitUpdate("price", { value: "123" })}
      >
        Update value
      </button>
      <ValuePreview testId="group-value" value={value} />
    </div>
  );
}
