import { MemoryRouter, useNavigate } from "react-router-dom";

import { CardPlans } from "@dblimp/cms";

import "../register";

export const events = ["planBasico"];

function CardPlansDemo() {
  const navigate = useNavigate();
  return (
    <div data-testid="story-cms" className="p-3" style={{ maxWidth: 340 }}>
      <CardPlans
        name="planBasico"
        label="Plan Básico"
        price="$199 / mes"
        description="Plan de ejemplo con beneficios estáticos."
        list={["Sitio CMS", "Soporte por correo", "Respaldos diarios"]}
        ctaContent="Elegir plan"
        ctaTo="/planes"
        ctaClasses="btn btn-primary w-100"
        navigate={navigate}
      />
    </div>
  );
}

export default function CardPlansStory() {
  return (
    <MemoryRouter initialEntries={["/"]}>
      <CardPlansDemo />
    </MemoryRouter>
  );
}
