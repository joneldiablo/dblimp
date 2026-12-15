import type { ReactNode } from "react";

import CardContainer from "@dblimp/bs5/containers/card-container";

import { ensureBs5Registered } from "../registry";

ensureBs5Registered();

function CardFlag({
  children,
}: {
  header?: boolean;
  footer?: boolean;
  children?: ReactNode;
}) {
  return <>{children}</>;
}

export default function CardStory() {
  return (
    <div data-testid="story-card" className="p-3">
      <div style={{ maxWidth: 440 }}>
        <CardContainer
          name="bs5CardDemo"
          headerClasses="bg-light"
          bodyClasses=""
          footerClasses="text-muted"
          _props={{ "data-testid": "card-box" }}
        >
          <CardFlag header>
            <h5 className="card-title mb-0">Resumen semanal</h5>
          </CardFlag>
          <CardFlag>
            <p className="card-text mb-2" data-testid="card-body-text">
              CardContainer divides header, body and footer children using the
              container semantics of the bs5 component.
            </p>
            <span className="badge text-bg-primary">Activo</span>
          </CardFlag>
          <CardFlag footer>
            <small data-testid="card-footer-text">Actualizado hace 5 min</small>
          </CardFlag>
        </CardContainer>
      </div>
    </div>
  );
}
