import { RadioField } from "@dblimp/bs6";

import "./_register";
import { useFieldValue, ValuePreview } from "./_helpers";

export default function RadioFieldStory() {
  const size = useFieldValue("size", "m");
  const plan = useFieldValue("plan", "free");
  return (
    <div data-testid="story-radio" className="p-2">
      <div className="card mb-3">
        <div className="card-body">
          <h6 className="card-title">Radio options</h6>
          <RadioField
            name="size"
            label="Size"
            inline
            default="m"
            options={[
              { value: "s", label: "Small" },
              { value: "m", label: "Medium" },
              { value: "l", label: "Large" },
            ]}
            message="RadioField emits change.size on selection."
          />
          <ValuePreview testId="radio-size-value" value={size} />
        </div>
      </div>
      <div className="card">
        <div className="card-body">
          <h6 className="card-title">Button format</h6>
          <RadioField
            name="plan"
            label="Plan"
            format="button"
            default="free"
            options={[
              { value: "free", label: "Free" },
              { value: "basic", label: "Basic" },
              { value: "pro", label: "Pro" },
            ]}
          />
          <ValuePreview testId="radio-plan-value" value={plan} />
        </div>
      </div>
    </div>
  );
}
