import { useEffect, useRef, useState } from "react";

import { OpeningHours } from "@dblimp/cms";

import type { StoryAttribute } from "../../../types";
import "../register";

const DEMO_HOURS = [
  { days: ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes"], hours: [9, 18] },
  { days: ["Sábado"], hours: [10, 14], message: " (solo cita)" },
  { days: ["Domingo"], hours: [0, 0], message: " cerrado" },
];

export const attributes: StoryAttribute[] = [
  {
    name: "label",
    label: "Título",
    type: "string",
    default: "Horario de atención",
    group: "Contenido",
  },
  {
    name: "icon",
    label: "Icono",
    type: "string",
    default: "bell",
    group: "Contenido",
  },
  {
    name: "iconClasses",
    label: "Clases del icono",
    type: "string",
    default: "text-primary",
    group: "Estilos",
  },
  {
    name: "hours",
    label: "Horarios",
    type: "json",
    default: DEMO_HOURS,
    group: "Datos",
    description:
      "Lista JSON de bloques { days, hours, message } para construir el horario.",
  },
  {
    name: "interval",
    label: "Intervalo",
    type: "boolean",
    default: true,
    group: "Formato",
    description: "Muestra el separador entre hora de apertura y cierre.",
  },
  {
    name: "content",
    label: "Texto children",
    type: "textarea",
    default: "Horarios estáticos de demostración.",
    group: "Contenido",
  },
];

export default function OpeningHoursStory(props: Record<string, any> = {}) {
  const {
    label = "Horario de atención",
    icon = "bell",
    iconClasses = "text-primary",
    hours: hoursProp = DEMO_HOURS,
    interval = true,
    content = "Horarios estáticos de demostración.",
  } = props;
  const safeHours = Array.isArray(hoursProp) ? hoursProp : DEMO_HOURS;
  const hoursKey = JSON.stringify(safeHours);
  const chromeKey = JSON.stringify([
    label,
    icon,
    iconClasses,
    interval,
    content,
  ]);
  const [hours, setHours] = useState<any[]>([]);

  // OpeningHours builds its rows on componentDidUpdate, so hydrate after mount.
  useEffect(() => {
    const timer = setTimeout(() => setHours([...safeHours]), 40);
    return () => clearTimeout(timer);
  }, [chromeKey]);

  // Reflect JSON edits immediately when chrome props stay untouched.
  const hoursKeyRef = useRef(hoursKey);
  useEffect(() => {
    if (hoursKeyRef.current === hoursKey) return;
    hoursKeyRef.current = hoursKey;
    setHours([...safeHours]);
  }, [hoursKey]);

  return (
    <div data-testid="story-cms" className="p-3">
      <OpeningHours
        key={chromeKey}
        name="openingHours"
        label={label}
        icon={icon}
        iconClasses={iconClasses}
        hours={hours}
        interval={interval}
      >
        <p className="mb-0 small text-body-secondary">{content}</p>
      </OpeningHours>
    </div>
  );
}
