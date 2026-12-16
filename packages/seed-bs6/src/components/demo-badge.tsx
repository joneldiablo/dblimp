import {
  JsonRenderComponent,
  containerStyle,
  defineStyleContract,
  tokenStyle,
  type ComponentTemplateSchema,
  type JsonRenderComponentProps,
  type JsonRenderComponentState,
} from "@dblimp/core";
import { Icons } from "@dblimp/icomoon";

import demoBadgeSchema from "./demo-badge.json";

export type DemoBadgeTone = "info" | "success" | "warning" | "secondary";

export interface DemoBadgeProps extends JsonRenderComponentProps {
  count?: number | string;
  icon?: string;
  label?: string;
  tone?: DemoBadgeTone;
}

export type DemoBadgeState = JsonRenderComponentState;

const sectionKey = (sectionName: string, componentName: string): string => {
  const prefix = `${componentName}-`;
  return sectionName.startsWith(prefix)
    ? sectionName.slice(prefix.length)
    : sectionName;
};

const joinClasses = (...values: unknown[]): string =>
  values
    .flat()
    .filter((value): value is string => typeof value === "string" && !!value)
    .join(" ")
    .replace(/\s+/g, " ")
    .trim();

/**
 * Project-level schema-first component example.
 *
 * Demonstrates the metadata triple expected from every schema component:
 * `static dependencies`, `static events` and `static styleContract`.
 */
export default class DemoBadge extends JsonRenderComponent<
  DemoBadgeProps,
  DemoBadgeState
> {
  static override jsClass = "DemoBadge";

  static dependencies = { Icons };

  static override template: ComponentTemplateSchema =
    demoBadgeSchema as ComponentTemplateSchema;

  static override events = {
    ready: {
      description: "DemoBadge mounted and resolved its JSON template.",
      payload: { label: "string", tone: "string" },
    },
    update: {
      description: "Props for the badge were updated through schema mutations.",
      payload: { label: "string", count: "number | string" },
    },
  };

  static override styleContract = defineStyleContract({
    container: "inline-size",
    tokens: {
      "badge-gap": "0.4rem",
      "badge-pad-x": "0.65rem",
      "badge-pad-y": "0.3rem",
      "badge-radius": "999px",
      "badge-font-size": "0.85rem",
    },
    slots: ["root", "body", "icon", "label", "count"],
  });

  static override defaultProps: Partial<DemoBadgeProps> = {
    ...JsonRenderComponent.defaultProps,
    icon: "",
    label: "",
    tone: "info",
  };

  constructor(props: DemoBadgeProps) {
    super(props);
    const contract = (this.constructor as typeof DemoBadge).styleContract;
    if (contract) {
      this.style = {
        ...this.style,
        ...containerStyle(contract, props.name),
        ...tokenStyle(contract.tokens),
      };
    }
  }

  override componentDidMount(): void {
    super.componentDidMount();
    this.emit("ready", {
      label: this.props.label ?? "",
      tone: this.props.tone ?? "info",
    });
  }

  /** Re-evaluate the JSON template when controller mutations change props. */
  override render() {
    this.evalTemplate();
    return super.render();
  }

  override mutations(sectionName: string, section: any): any {
    const key = sectionKey(sectionName, this.props.name);
    switch (key) {
      case "root":
        return {
          classes: joinClasses(
            "DemoBadge",
            `DemoBadge--${this.props.tone ?? "info"}`
          ),
        };
      case "icon":
        return { active: !!this.props.icon };
      case "label":
        return {
          active:
            this.props.label !== undefined &&
            this.props.label !== null &&
            this.props.label !== "",
        };
      case "count":
        return {
          active:
            this.props.count !== undefined &&
            this.props.count !== null &&
            this.props.count !== "",
          content: String(this.props.count ?? ""),
        };
      default:
        return super.mutations(sectionName, section);
    }
  }
}
