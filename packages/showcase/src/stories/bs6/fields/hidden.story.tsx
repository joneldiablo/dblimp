import { HiddenField } from "@dblimp/bs6";

import type { StoryAttribute } from "../../../types";
import "./_register";
import {
  emitUpdate,
  useFieldPropSync,
  useFieldValue,
  useSyncedState,
  ValuePreview,
} from "./_helpers";

export const attributes: StoryAttribute[] = [
  {
    name: "value",
    label: "Token",
    type: "string",
    default: "secret-token-123",
    group: "Datos",
    description: "Valor del input hidden.",
  },
  {
    name: "id",
    type: "string",
    default: "",
    group: "General",
    description: "Id opcional incluido en el payload de eventos.",
  },
  {
    name: "required",
    label: "Requerido",
    type: "boolean",
    default: false,
    group: "Validación",
  },
  {
    name: "disabled",
    label: "Deshabilitado",
    type: "boolean",
    default: false,
    group: "Estado",
  },
  {
    name: "readOnly",
    label: "Solo lectura",
    type: "boolean",
    default: false,
    group: "Estado",
  },
  {
    name: "controlClasses",
    label: "Clases del control",
    type: "string",
    default: "",
    group: "Estilos",
  },
];

export default function HiddenFieldStory(props: Record<string, any> = {}) {
  const {
    value: initialValue = "secret-token-123",
    id = "",
    required = false,
    disabled = false,
    readOnly = false,
    controlClasses = "",
  } = props;
  const [token, setToken] = useSyncedState(initialValue);
  const emitted = useFieldValue("csrfToken", initialValue);
  useFieldPropSync("csrfToken", { value: initialValue });

  return (
    <div data-testid="story-hidden" className="p-2">
      <HiddenField
        name="csrfToken"
        value={token}
        id={id || undefined}
        required={required}
        disabled={disabled}
        readOnly={readOnly}
        controlClasses={controlClasses}
        _propsControl={{ "data-testid": "hidden-input" }}
      />
      <p className="mb-1 small">
        Hidden input token: <code data-testid="hidden-token">{token}</code>
      </p>
      <button
        type="button"
        className="btn btn-outline theme-secondary btn-sm"
        data-testid="update-hidden"
        onClick={() => {
          const next = `rotated-token-${Date.now() % 1000}`;
          setToken(next);
          emitUpdate("csrfToken", { value: next });
        }}
      >
        Rotate token
      </button>
      <ValuePreview testId="hidden-value" value={emitted} />
    </div>
  );
}
