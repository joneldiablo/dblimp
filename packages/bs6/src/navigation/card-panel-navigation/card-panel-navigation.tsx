import {
  Container,
  GridContainer,
  JsonRenderComponent,
  JsonRenderComponentProps,
  JsonRenderComponentState,
  defineStyleContract,
  offEvent,
  onEvent,
} from "@dblimp/core";

import CardNavigation from "../card-navigation/card-navigation";
import Navigation from "../navigation";
import { styleFromContract } from "../helpers/style";
import schema from "./card-panel-navigation.json";
import "./style.scss";

export interface CardPanelNavigationProps extends JsonRenderComponentProps {
  location?: any;
  basePath?: string;
  menu?: any[] | Record<string, any>;
}

export interface CardPanelNavigationState extends JsonRenderComponentState {
  size: any;
  location?: { pathname?: string };
}

/**
 * Schema-first navigation panel switching between a card grid and a route
 * panel with list navigation. Responsiveness is CSS/container-query driven;
 * no JS resize measurement toggles layout.
 */
export default class CardPanelNavigation extends JsonRenderComponent<
  CardPanelNavigationProps,
  CardPanelNavigationState
> {
  static override jsClass = "CardPanelNavigation";
  static override template = schema as any;
  static dependencies = { CardNavigation, Container, GridContainer, Navigation };
  static slots: string[] = [];

  static events = {
    change: {
      description: "Active route/basePath changed inside the panel navigation",
      payload: { pathname: "string", basePath: "string" },
    },
  };

  static override styleContract = defineStyleContract({
    container: "inline-size",
    tokens: {
      "card-panel-gap": "0.75rem",
      "card-panel-sticky-top": "120px",
    },
    slots: ["root", "listCards", "panelRoutes", "listNav", "content"],
  });

  static override defaultProps: Partial<CardPanelNavigationProps> = {
    ...JsonRenderComponent.defaultProps,
    name: "card-panel-navigation",
    basePath: "/",
    menu: [],
    childrenIn: undefined,
  };

  constructor(props: CardPanelNavigationProps) {
    super(props);
    Object.assign(this.state, {
      size: {},
      location: props.location,
    });
    const contract =
      (this.constructor as typeof CardPanelNavigation).styleContract ??
      CardPanelNavigation.styleContract!;
    this.style = {
      ...styleFromContract(contract, props.name || "card-panel-navigation"),
      ...this.style,
    };
  }

  override componentDidMount(): void {
    super.componentDidMount();
    onEvent("location", this.handleGlobalLocation, this.name);
  }

  override componentDidUpdate(prevProps: CardPanelNavigationProps): void {
    if (
      prevProps.menu !== this.props.menu ||
      prevProps.definitions !== this.props.definitions
    ) {
      this.evalTemplate();
    }
    if (
      prevProps.location?.pathname !== this.props.location?.pathname ||
      prevProps.basePath !== this.props.basePath
    ) {
      if (
        this.props.location &&
        this.state.location?.pathname !== this.props.location.pathname
      ) {
        this.setState({ location: this.props.location }, () => {
          this.emit("change", {
            pathname: this.currentPathname(),
            basePath: this.props.basePath,
          });
        });
      } else {
        this.forceUpdate();
        this.emit("change", {
          pathname: this.currentPathname(),
          basePath: this.props.basePath,
        });
      }
    }
  }

  override componentWillUnmount(): void {
    offEvent("location", this.name);
    super.componentWillUnmount();
  }

  protected handleGlobalLocation = (payload: any): void => {
    const location = payload?.location ?? payload;
    const previous = this.currentPathname();
    if (location && typeof location.pathname === "string") {
      this.setState({ location }, () => {
        if (location.pathname !== previous) {
          this.emit("change", {
            pathname: location.pathname,
            basePath: this.props.basePath,
          });
        }
      });
    } else {
      this.forceUpdate();
    }
  };

  get childrenIn(): any {
    return [this.props.name, "children"].join("-");
  }

  protected currentPathname(): string {
    return (
      this.state?.location?.pathname ?? this.props.location?.pathname ?? ""
    );
  }

  protected override onEvent(e: Event): void {
    if (e.type === "click") return;
  }

  onResize(data: any): void {
    this.setState({ size: data });
  }

  protected sectionId(name: string): string {
    const prefix = `${this.props.name}-`;
    return name.startsWith(prefix) ? name.slice(prefix.length) : name;
  }

  override mutations(name: string, conf: any): any {
    const id = this.sectionId(name);
    switch (id) {
      case "listCards": {
        return {
          active: this.props.basePath === this.currentPathname(),
        };
      }
      case "panelRoutes": {
        return {
          active: this.props.basePath !== this.currentPathname(),
        };
      }
      default:
        break;
    }
    return super.mutations(name, conf);
  }
}
