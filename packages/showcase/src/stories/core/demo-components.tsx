import {
  JsonRenderComponent,
  defineStyleContract,
  type ComponentTemplateSchema,
  type JsonRenderComponentProps,
  type JsonRenderComponentState,
} from "@dblimp/core";

export interface ProjectBadgeProps extends JsonRenderComponentProps {
  text?: string;
  tone?: string;
}

/**
 * Example project component built with the schema-first contract: static JSON
 * template, `$props` interpolation and explicit slot test ids.
 */
export class ProjectBadge extends JsonRenderComponent<ProjectBadgeProps> {
  static override jsClass = "ProjectBadge";

  static override template: ComponentTemplateSchema = {
    view: {
      badge: {
        name: ["$props/name", "badge"],
        tag: "span",
        classes: "badge rounded-pill text-bg-info",
        content: "$props/text",
        _props: { "data-testid": "project-badge" },
      },
    },
    definitions: {},
  };
}

export interface CounterCardProps extends JsonRenderComponentProps {
  title?: string;
  start?: number;
}

export interface CounterCardState extends JsonRenderComponentState {
  count: number;
}

/**
 * Schema-first component with internal state, mutations and event emission.
 */
export class CounterCard extends JsonRenderComponent<
  CounterCardProps,
  CounterCardState
> {
  static override jsClass = "CounterCard";

  static override events = {
    increment: {
      description: "Counter increased by one.",
      payload: { count: "number" },
    },
  };

  static override styleContract = defineStyleContract({
    container: "inline-size",
    tokens: {
      "counter-pad": "1rem",
      "counter-radius": "0.5rem",
    },
    slots: ["root", "title", "count", "action"],
  });

  static override template: ComponentTemplateSchema = {
    view: {
      card: {
        name: ["$props/name", "card"],
        tag: "div",
        classes: "card shadow-sm",
        content: {
          body: {
            tag: "div",
            classes: "card-body",
            content: {
              title: {
                tag: "h5",
                classes: "card-title",
                content: "$props/title",
              },
              hint: {
                tag: "p",
                classes: "text-muted small",
                content:
                  "Plantilla JSON estática + estado interno + evento increment.",
              },
              count: {
                name: ["$props/name", "count"],
                tag: "p",
                classes: "display-6 fw-bold mb-2",
                content: "${state/count}",
                _props: { "data-testid": "jrc-count" },
              },
              action: {
                name: ["$props/name", "action"],
                component: "Component",
                tag: "button",
                classes: "btn btn-primary",
                content: "Incrementar",
                _props: { "data-testid": "jrc-increment", type: "button" },
              },
            },
          },
        },
      },
    },
    definitions: {},
  };

  constructor(props: CounterCardProps) {
    super(props);
    Object.assign(this.state, { count: props.start ?? 0 });
  }

  override evalTemplate(): void {
    if ((this.state as CounterCardState).count === undefined) {
      Object.assign(this.state, {
        count: this.props.start ?? 0,
      });
    }
    super.evalTemplate();
  }

  override render() {
    this.evalTemplate();
    return super.render();
  }

  increment = (): void => {
    const count = (this.state.count ?? 0) + 1;
    this.setState({ count }, () => {
      this.emit("increment", { count });
    });
  };

  override mutations(sectionName: string, section: any): any {
    if (sectionName === `${this.props.name}-action`) {
      return { _props: { onClick: this.increment } };
    }
    return super.mutations(sectionName, section);
  }
}
