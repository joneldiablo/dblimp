import { CalendarField } from "@dblimp/cms";

import "../register";

export const events = ["calendarField", "update.calendarField-hours"];

export default function CalendarFieldStory() {
  return (
    <div data-testid="story-cms" className="p-3">
      <h5>CalendarField</h5>
      <p className="text-body-secondary small">
        Selecciona un día hábil para abrir el selector de horario.
      </p>
      <CalendarField
        name="calendarField"
        calendarProps={{}}
        _props={{ "data-testid": "cms-calendar-field" }}
      />
    </div>
  );
}
