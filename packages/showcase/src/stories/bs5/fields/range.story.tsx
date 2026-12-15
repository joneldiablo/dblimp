import RangeFieldComp from "@dblimp/bs5/fields/range-field";

import { ensureBs5Registered } from "../registry";

ensureBs5Registered();

export default function RangeStory() {
  return (
    <div data-testid="story-range" className="p-3">
      <div className="col-12 col-md-6">
        <RangeFieldComp
          name="bs5RangeDemo"
          type="number"
          label="Rango"
          default={[1, 10]}
          from={{ _propsControl: { "data-testid": "range-from" } }}
          to={{ _propsControl: { "data-testid": "range-to" } }}
          message="Emite [min, max] cuando ambos valores son números válidos."
        />
      </div>
    </div>
  );
}
