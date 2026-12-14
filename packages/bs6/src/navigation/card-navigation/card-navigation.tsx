import {
  GridContainer,
  JsonRenderComponent,
  JsonRenderComponentProps,
  JsonRenderComponentState,
  deepMerge,
  defineStyleContract,
} from "@dblimp/core";
import { Icons } from "@dblimp/icomoon";

import { NavigationLink } from "../helpers/router-links";
import { resolveItemSchema } from "../helpers/schema-data";
import { styleFromContract } from "../helpers/style";
import schema from "./card-navigation.json";
import "./style.scss";

export interface CardNavigationProps extends JsonRenderComponentProps {
  title?: any;
  description?: any;
  imageSrc?: string | string[];
  backgroundImageSrc?: string;
  menu?: any[] | Record<string, any>;
  cardClasses?: string | string[];
  containerClasses?: string | string[];
  colClasses?: string | string[];
  iconClasses?: string | string[];
  labelClasses?: string | string[];
}

export interface CardNavigationState extends JsonRenderComponentState {
  menuLinksCards: any[];
}

/**
 * Schema-driven grid of navigation cards rendered from a data menu.
 */
export default class CardNavigation extends JsonRenderComponent<
  CardNavigationProps,
  CardNavigationState
> {
  static override jsClass = "CardNavigation";
  static override template = schema as any;
  static dependencies = { GridContainer, Icons, NavigationLink };
  static slots: string[] = [];

  static events = {
    select: {
      description: "A navigation card was selected",
      payload: { name: "string", to: "string", label: "any" },
    },
  };

  static override styleContract = defineStyleContract({
    container: "inline-size",
    tokens: {
      "card-nav-gap": "1rem",
      "card-nav-bg-opacity": 0.5,
      "card-nav-icon-size": "4rem",
    },
    slots: ["root", "card", "body", "link", "label", "icon"],
  });

  static override defaultProps: Partial<CardNavigationProps> = {
    ...JsonRenderComponent.defaultProps,
    name: "card-navigation",
    menu: [],
    cardClasses: "",
    containerClasses: "",
    colClasses: "",
    iconClasses: "",
    labelClasses: "",
    childrenIn: undefined,
  };

  constructor(props: CardNavigationProps) {
    super(props);
    Object.assign(this.state, {
      menuLinksCards: this.buildCards(),
    });
    const contract =
      (this.constructor as typeof CardNavigation).styleContract ??
      CardNavigation.styleContract!;
    this.style = {
      ...styleFromContract(contract, props.name || "card-navigation"),
      ...this.style,
    };
    this.evalTemplate();
  }

  override componentDidUpdate(prevProps: CardNavigationProps): void {
    if (
      prevProps.menu !== this.props.menu ||
      prevProps.definitions !== this.props.definitions ||
      prevProps.cardClasses !== this.props.cardClasses ||
      prevProps.iconClasses !== this.props.iconClasses ||
      prevProps.labelClasses !== this.props.labelClasses ||
      prevProps.children !== this.props.children
    ) {
      this.state.menuLinksCards = this.buildCards();
      this.evalTemplate();
      this.forceUpdate();
    }
  }

  protected override onEvent(e: Event): void {
    if (e.type === "click") return;
  }

  get childrenIn(): any {
    if (this.props.childrenIn !== undefined) return this.props.childrenIn;
    return [this.props.name, "children"].join("-");
  }

  buildCards(): any[] {
    const { menu } = this.props;
    const definitions = deepMerge(
      schema.definitions || {},
      this.props.definitions || {}
    );
    const template = (definitions as any).card;
    const entries: Array<[string, any]> = Array.isArray(menu)
      ? (menu as any[]).map((item, index) => [
          item?.name ?? String(index),
          item,
        ])
      : Object.entries(menu || {});

    return entries
      .filter(([, item]) => !!item)
      .map(([key, item]) => {
        const data = { ...item, name: item.name ?? key };
        return resolveItemSchema(template, {
          props: this.props,
          data,
          state: this.state,
          eval: {
            classes: data.classes || this.props.cardClasses,
            iconClasses: data.iconClasses || this.props.iconClasses,
            hasIcon: !!data.icon,
          },
        });
      });
  }

  override mutations(name: string, conf: any): any {
    const id = name.split("-").pop();
    switch (id) {
      case "childrenCard": {
        return {
          active: !!this.props.children && this.props.childrenIn === undefined,
        };
      }
      case "card": {
        const style: Record<string, string> = {};
        if (conf.bg) style["--dbl-bg"] = `url("${conf.bg}")`;
        return {
          style,
          _props: {
            onClick: () =>
              this.emit("select", {
                name: conf.dataName,
                to: conf.to,
                label: conf.cardLabelContent,
                background: conf.bg,
              }),
          },
        };
      }
      default:
        break;
    }
    return super.mutations(name, conf);
  }
}
