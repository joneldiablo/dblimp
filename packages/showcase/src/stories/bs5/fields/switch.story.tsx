import SwitchFieldComp from "@dblimp/bs5/fields/switch-field";

import { ensureBs5Registered } from "../registry";

ensureBs5Registered();

export default function SwitchStory() {
  return (
    <div data-testid="story-switch" className="p-3">
      <SwitchFieldComp
        name="bs5SwitchDemo"
        type="checkbox"
        label="Activar notificaciones"
        default={true}
        message="SwitchField usa CheckboxField con formato switch."
        _propsControl={{ "data-testid": "switch-input" }}
      />
    </div>
  );
}
