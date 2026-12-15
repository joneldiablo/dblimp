import DateRangeFieldComp from "@dblimp/bs5/fields/date-range-field";

import { ensureBs5Registered } from "../registry";

ensureBs5Registered();

export default function DateRangeStory() {
  return (
    <div data-testid="story-date-range" className="p-3">
      <div className="col-12 col-md-6">
        <div data-testid="date-range-box">
          <DateRangeFieldComp
            name="bs5DateRangeDemo"
            type="date"
            label="Periodo"
            default={["2026-01-01", "2026-01-31"]}
            errorMessage="La fecha inicial debe ser anterior a la final"
            message="Emite el arreglo [inicio, fin] cuando ambas fechas están completas."
          />
        </div>
        <p className="small text-muted mb-0">
          Inputs: <code>#bs5DateRangeDemo</code> y{" "}
          <code>#bs5DateRangeDemo-end</code>
        </p>
      </div>
    </div>
  );
}
