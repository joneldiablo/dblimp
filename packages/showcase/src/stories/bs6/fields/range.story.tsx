import { RangeField } from "@dblimp/bs6";

import "./_register";
import { emitUpdate, useFieldValue, ValuePreview } from "./_helpers";

const INITIAL: [number, number] = [10, 20];

export default function RangeFieldStory() {
  const value = useFieldValue("amount", INITIAL);
  return (
    <div data-testid="story-range" className="p-2">
      <RangeField
        name="amount"
        label="Amount"
        default={INITIAL}
        from={{ placeholder: "From" }}
        to={{ placeholder: "To" }}
        divisor="–"
        message="Inputs use names amount-fromControl and amount-toControl."
      />
      <button
        type="button"
        className="btn btn-outline-secondary btn-sm mt-3"
        data-testid="update-range"
        onClick={() => emitUpdate("amount", { value: [5, 15] })}
      >
        Update range
      </button>
      <ValuePreview testId="range-value" value={value} />
    </div>
  );
}
