import { useEffect, useState } from "react";

import { OpeningHours } from "@dblimp/cms";

import "../register";

const DEMO_HOURS = [
  { days: ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes"], hours: [9, 18] },
  { days: ["Sábado"], hours: [10, 14], message: " (solo cita)" },
  { days: ["Domingo"], hours: [0, 0], message: " cerrado" },
];

export default function OpeningHoursStory() {
  const [hours, setHours] = useState<typeof DEMO_HOURS>([]);

  // OpeningHours builds its rows on componentDidUpdate, so hydrate after mount.
  useEffect(() => {
    const timer = setTimeout(() => setHours(DEMO_HOURS), 40);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div data-testid="story-cms" className="p-3">
      <OpeningHours
        name="openingHours"
        label="Horario de atención"
        icon="bell"
        iconClasses="text-primary"
        hours={hours}
        interval
      >
        <p className="mb-0 small text-body-secondary">
          Horarios estáticos de demostración.
        </p>
      </OpeningHours>
    </div>
  );
}
