import { deepMerge, resolveRefs } from "@dblimp/core";
import JsonRenderComponent, {
  JsonRenderComponentProps,
  JsonRenderComponentState,
} from "@dblimp/core/json-render-component";
import Link from "@dblimp/core/navigation/react-router-link";
import CardContainer from "@dblimp/bs5/containers/card-container";
import GridContainer from "@dblimp/core/containers/grid-container";
import { Icons } from "@dblimp/icomoon";

import { resolveSrc } from "../../utils/assets";

import "./style.scss";

import schema from "./card-navigation.json";

export interface CardNavigationProps extends JsonRenderComponentProps {
  title: any;
  description: any;
  imageSrc: string | string[];
  backgroundImageSrc: string;
  menu: any[];
  cardClasses: string | string[];
  iconClasses: string | string[];
  labelClasses: string | string[];
  containerClasses?: string | string[];
  colClasses?: string | string[];
}

export interface CardNavigationState extends JsonRenderComponentState {
  menuLinksCards: string[];
}

export default class CardNavigation extends JsonRenderComponent<
  CardNavigationProps,
  CardNavigationState
> {
  static jsClass = "CardNavigation";
  static template = schema;
  static dependencies = { CardContainer, GridContainer, Icons, Link };
  static slots: string[] = [];
  static defaultProps = {
    ...JsonRenderComponent.defaultProps,
    cardClasses: "",
    iconClasses: "",
    labelClasses: "",
    containerClasses: "g-2",
    colClasses: "col-12 col-sm-6 col-md-4 col-lg-4 col-xl-3",
    childrenIn: undefined,
  };

  constructor(props: CardNavigationProps) {
    super(props);
    Object.assign(this.state, {
      menuLinksCards: this.buildCards(),
    });
  }

  get childrenIn() {
    if (this.props.childrenIn !== undefined) return this.props.childrenIn;
    return [this.props.name, "children"].join("-");
  }

  buildCards() {
    const { menu } = this.props;
    const definitions = deepMerge(
      schema.definitions || {},
      this.props.definitions
    );
    const template = definitions.card;
    return menu.map((item) =>
      resolveRefs(template, {
        props: this.props,
        data: item,
        state: this.state,
        eval: {
          classes: item.classes || this.props.cardClasses,
          iconClasses: item.iconClasses || this.props.iconClasses,
        },
      })
    );
  }

  mutations(name: string, conf: any) {
    const id = name.split("-").pop();
    switch (id) {
      case "childrenCard": {
        return {
          active: !!this.props.children && this.props.childrenIn === undefined,
        };
      }
      case "card": {
        const background =
          typeof conf.bg === "string" ? resolveSrc(conf.bg) : conf.bg;
        return {
          style: {
            ...(background ? { "--dbl-bg": `url("${background}")` } : {}),
          },
        };
      }
      default:
        break;
    }
    return super.mutations(name, conf);
  }
}