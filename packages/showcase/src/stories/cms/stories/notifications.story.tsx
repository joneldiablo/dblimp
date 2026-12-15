import { Notifications } from "@dblimp/cms";

import "../register";

export const events = ["demoNotification"];

export default function NotificationsStory() {
  return (
    <div data-testid="story-cms" className="p-3">
      <h5>Notifications</h5>
      <Notifications
        name="demoNotification"
        open
        type="success"
        label="Operación completada"
        icon="check-circle"
        error="Detalle de error de ejemplo (solo cuando error está presente)."
      >
        El aviso se renderiza desde el template CMS; el botón cerrar emite
        eventos.
      </Notifications>
    </div>
  );
}
