import { CalendarField } from "@dblimp/cms";

import type { StoryAttribute } from "../../../types";
import "../register";

export const events = ["calendarField", "update.calendarField-hours"];

const DEFAULT_DESCRIPTION =
  "Selecciona un día hábil para abrir el selector de horario.";

export const attributes: StoryAttribute[] = [
  {
    name: "calendarProps",
    label: "calendarProps",
    type: "json",
    default: {},
    group: "Calendario",
    description:
      "Props JSON de react-calendar (selectRange, showNeighboringMonth, locale…).",
  },
  {
    name: "classes",
    label: "Clases",
    type: "string",
    default: "",
    group: "Estilos",
    description: "Clases aplicadas al contenedor CalendarField.",
  },
  {
    name: "title",
    label: "Título",
    type: "string",
    default: "CalendarField",
    group: "General",
    description: "Encabezado visible del demo.",
  },
  {
    name: "description",
    label: "Descripción",
    type: "textarea",
    default: DEFAULT_DESCRIPTION,
    group: "General",
    description: "Texto de ayuda bajo el encabezado.",
  },
];

export default function CalendarFieldStory(props: Record<string, any> = {}) {
  const {
    calendarProps = {},
    classes = "",
    title = "CalendarField",
    description = DEFAULT_DESCRIPTION,
  } = props;
  const safeCalendarProps =
    calendarProps && typeof calendarProps === "object" && !Array.isArray(calendarProps)
      ? calendarProps
      : {};

  return (
    <div data-testid="story-cms" className="p-3">
      <h5>{title}</h5>
      <p className="text-body-secondary small">{description}</p>
      <CalendarField
        key={JSON.stringify([safeCalendarProps, classes])}
        name="calendarField"
        classes={classes}
        calendarProps={safeCalendarProps}
        _props={{ "data-testid": "cms-calendar-field" }}
      />
    </div>
  );
}
