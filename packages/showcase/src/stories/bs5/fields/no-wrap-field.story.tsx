import NoWrapFieldComp from "@dblimp/bs5/fields/no-wrap-field";

import { ensureBs5Registered } from "../registry";

ensureBs5Registered();

export default function NoWrapFieldStory() {
  return (
    <div data-testid="story-no-wrap-field" className="p-3">
      <div className="col-12 col-md-6">
        <NoWrapFieldComp
          name="bs5NoWrapDemo"
          type="text"
          label="Sin wrapper"
          placeholder="Escribe aquí"
          default="Valor inicial"
          message="NoWrapField evita el div contenedor y usa un Fragment."
          _propsControl={{ "data-testid": "nowrap-input" }}
        />
      </div>
    </div>
  );
}
