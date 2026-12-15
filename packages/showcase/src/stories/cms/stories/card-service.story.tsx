import { MemoryRouter, useNavigate } from "react-router-dom";

import { CardService } from "@dblimp/cms";

import { DEMO_IMAGE } from "../fixtures";
import "../register";

export const events = ["servicioDemo"];

function CardServiceDemo() {
  const navigate = useNavigate();
  return (
    <div data-testid="story-cms" className="p-3" style={{ maxWidth: 340 }}>
      <CardService
        name="servicioDemo"
        imgSrc={DEMO_IMAGE}
        icon="support"
        label="Soporte técnico"
        description="Tarjeta de servicio con imagen data URI e icono local."
        list={["Diagnóstico remoto", "Atención prioritaria", "Reporte semanal"]}
        btnContent="Solicitar información"
        ctaTo="/servicios"
        iconClasses="text-primary"
        navigate={navigate}
      />
    </div>
  );
}

export default function CardServiceStory() {
  return (
    <MemoryRouter initialEntries={["/"]}>
      <CardServiceDemo />
    </MemoryRouter>
  );
}
