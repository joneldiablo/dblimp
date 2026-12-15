import { DateRangeField } from "@dblimp/bs6";

import "./_register";
import { emitUpdate, useFieldValue, ValuePreview } from "./_helpers";

const INITIAL: [string, string] = ["2026-01-01", "2026-01-31"];

export default function DateRangeFieldStory() {
  const value = useFieldValue("range", INITIAL);
  return (
    <div data-testid="story-date-range" className="p-2">
      <DateRangeField
        name="range"
        label="Date range"
        default={INITIAL}
        message="Inputs use names range and range-end (data-dbl-part start/end)."
      />
      <button
        type="button"
        className="btn btn-outline-secondary btn-sm mt-3"
        data-testid="update-date-range"
        onClick={() =>
          emitUpdate("range", { value: ["2026-02-01", "2026-02-28"] })
        }
      >
        Update range
      </button>
      <ValuePreview testId="date-range-value" value={value} />
    </div>
  );
}
