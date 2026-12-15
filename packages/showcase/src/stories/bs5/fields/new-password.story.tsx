import NewPasswordFieldComp from "@dblimp/bs5/fields/new-password-field";

import { ensureBs5Registered } from "../registry";

ensureBs5Registered();

export default function NewPasswordStory() {
  return (
    <div data-testid="story-new-password" className="p-3">
      <div className="col-12 col-md-6" data-testid="new-password-box">
        <NewPasswordFieldComp
          name="bs5PasswordDemo"
          type="password"
          label="Contraseña"
          labelRepeat="Repetir contraseña"
          placeholder="Escribe una contraseña"
          placeholderRepeat="Repite la contraseña"
          required
          errorMessage="Las contraseñas no coinciden"
          errorMessageRepeat="Repetición obligatoria"
          patterns={[
            { pattern: "^.{8,}$", errorMessage: "Al menos 8 caracteres" },
            { pattern: "[0-9]", errorMessage: "Al menos un número" },
          ]}
        />
        <p className="small text-muted mb-0">
          Inputs: <code>#bs5PasswordDemo</code> y{" "}
          <code>#bs5PasswordDemo-repeat</code>
        </p>
      </div>
    </div>
  );
}
