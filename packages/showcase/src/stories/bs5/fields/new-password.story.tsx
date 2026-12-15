import NewPasswordFieldComp from "@dblimp/bs5/fields/new-password-field";

import type { StoryAttribute } from "../../../types";
import { ensureBs5Registered } from "../registry";

ensureBs5Registered();

const DEFAULT_PATTERNS = [
  { pattern: "^.{8,}$", errorMessage: "Al menos 8 caracteres" },
  { pattern: "[0-9]", errorMessage: "Al menos un número" },
];

export const attributes: StoryAttribute[] = [
  {
    name: "label",
    label: "Etiqueta",
    type: "string",
    default: "Contraseña",
    group: "Contenido",
  },
  {
    name: "labelRepeat",
    label: "Etiqueta repetición",
    type: "string",
    default: "Repetir contraseña",
    group: "Contenido",
  },
  {
    name: "placeholder",
    label: "Placeholder",
    type: "string",
    default: "Escribe una contraseña",
    group: "Contenido",
  },
  {
    name: "placeholderRepeat",
    label: "Placeholder repetición",
    type: "string",
    default: "Repite la contraseña",
    group: "Contenido",
  },
  {
    name: "required",
    label: "Requerido",
    type: "boolean",
    default: true,
    group: "Validación",
  },
  {
    name: "errorMessage",
    label: "Error contraseña",
    type: "string",
    default: "Las contraseñas no coinciden",
    group: "Validación",
  },
  {
    name: "errorMessageRepeat",
    label: "Error repetición",
    type: "string",
    default: "Repetición obligatoria",
    group: "Validación",
  },
  {
    name: "patterns",
    label: "Patrones",
    type: "json",
    default: DEFAULT_PATTERNS,
    group: "Validación",
    description: "Array de { pattern, errorMessage }.",
  },
];

export default function NewPasswordStory(props: Record<string, any> = {}) {
  const {
    label = "Contraseña",
    labelRepeat = "Repetir contraseña",
    placeholder = "Escribe una contraseña",
    placeholderRepeat = "Repite la contraseña",
    required = true,
    errorMessage = "Las contraseñas no coinciden",
    errorMessageRepeat = "Repetición obligatoria",
    patterns = DEFAULT_PATTERNS,
  } = props;
  const patternList = Array.isArray(patterns) ? patterns : DEFAULT_PATTERNS;

  return (
    <div data-testid="story-new-password" className="p-3">
      <div className="col-12 col-md-6" data-testid="new-password-box">
        <NewPasswordFieldComp
          key={JSON.stringify(patternList)}
          name="bs5PasswordDemo"
          type="password"
          label={label}
          labelRepeat={labelRepeat}
          placeholder={placeholder}
          placeholderRepeat={placeholderRepeat}
          required={required}
          errorMessage={errorMessage}
          errorMessageRepeat={errorMessageRepeat}
          patterns={patternList}
        />
        <p className="small text-muted mb-0">
          Inputs: <code>#bs5PasswordDemo</code> y{" "}
          <code>#bs5PasswordDemo-repeat</code>
        </p>
      </div>
    </div>
  );
}
