import { useEffect, useState } from "react";
import { MemoryRouter, useLocation } from "react-router-dom";

import CardNavigation from "@dblimp/bs5/navigation/card-navigation/card-navigation";

import { BACKGROUND_SVG, ensureBs5Registered } from "../registry";

ensureBs5Registered();

const menu = [
  {
    name: "dashboard",
    to: "/dashboard",
    label: "Dashboard",
    icon: "home",
    background: BACKGROUND_SVG,
  },
  {
    name: "catalog",
    to: "/catalog",
    label: "Catálogo",
    icon: "images",
    background: BACKGROUND_SVG,
  },
  {
    name: "settings",
    to: "/settings",
    label: "Ajustes",
    icon: "gear",
    background: BACKGROUND_SVG,
  },
];

function CardNavigationDemo() {
  const location = useLocation();
  const [tick, setTick] = useState(0);

  // CardNavigation resolves its template in componentDidMount without forcing
  // a render; a parent re-render exposes the resolved cards.
  useEffect(() => {
    const timer = setTimeout(() => setTick((value) => value + 1), 150);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <div
        className="border rounded p-2"
        data-testid="card-navigation-shell"
        data-tick={tick}
      >
        <CardNavigation
          {...({
            name: "bs5CardNavDemo",
            title: "Panel principal",
            description: "Accesos rápidos a las secciones",
            imageSrc: "",
            backgroundImageSrc: "",
            menu,
            cardClasses: "p-3 text-center",
            iconClasses: "text-primary",
            labelClasses: "",
            containerClasses: "g-3",
            colClasses: ["col-12", "col-md-4"],
            location,
          } as any)}
          _props={{ "data-testid": "card-navigation-root" }}
        />
      </div>
      <p className="small text-muted mt-2 mb-0">
        Ruta actual:{" "}
        <code data-testid="card-nav-location">{location.pathname}</code>
      </p>
    </>
  );
}

export default function CardNavigationStory() {
  return (
    <div data-testid="story-card-navigation" className="p-3">
      <MemoryRouter initialEntries={["/"]}>
        <CardNavigationDemo />
      </MemoryRouter>
    </div>
  );
}
