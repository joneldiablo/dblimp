import RadioFieldComp from "@dblimp/bs5/fields/radio-field";

import { ensureBs5Registered } from "../registry";

ensureBs5Registered();

export default function RadioStory() {
  return (
    <div data-testid="story-radio" className="p-3">
      <div data-testid="radio-group" className="col-12 col-md-6">
        <RadioFieldComp
          name="bs5RadioDemo"
          type="radio"
          label="Plan"
          default="beta"
          options={[
            {
              value: "alpha",
              label: <span data-testid="radio-label-alpha">Alfa</span>,
            },
            {
              value: "beta",
              label: <span data-testid="radio-label-beta">Beta</span>,
            },
            {
              value: "gamma",
              label: <span data-testid="radio-label-gamma">Gamma</span>,
            },
          ]}
          message="Al cambiar de opción se emite bs5RadioDemo."
        />
      </div>
    </div>
  );
}
