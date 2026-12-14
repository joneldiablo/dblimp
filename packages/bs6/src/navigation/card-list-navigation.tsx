import React from "react";
import { Icons } from "@dblimp/icomoon";
import {
  JsonRenderComponent,
  JsonRenderComponentProps,
  JsonRenderComponentState,
  defineStyleContract,
} from "@dblimp/core";

import { menuEntries } from "./helpers/menu-utils";
import { NavigationLink } from "./helpers/router-links";
import { resolveItemSchema } from "./helpers/schema-data";
import { styleFromContract } from "./helpers/style";
import schema from "./card-list-navigation-schema.json";
import "./style.scss";

export interface CardListNavigationItem {
  name?: string;
  label?: React.ReactNode;
  description?: React.ReactNode;
  path?: string;
  href?: string;
  icon?: string;
  image?: string;
  title?: React.ReactNode;
  classes?: string | string[];
  itemClasses?: string | string[];
  cardClasses?: string | string[];
  iconClasses?: string | string[];
}

export interface CardListNavigationProps
  extends JsonRenderComponentProps {
  menu?: CardListNavigationItem[] | Record<string, CardListNavigationItem>;
  viewType?: "list" | "cards";
  listClasses?: string | string[];
  rowClasses?: string | string[];
  itemClasses?: string | string[];
  cardClasses?: string | string[];
}

export interface CardListNavigationState extends JsonRenderComponentState {
  type: "list" | "cards";
}

/**
 * Schema-first menu rendered either as a list group or as cards.
 */
export default class CardListNavigation extends JsonRenderComponent<
  CardListNavigationProps,
  CardListNavigationState
> {
  static override jsClass = "CardListNavigation";
  static override template = schema as any;
  static dependencies = { Icons, NavigationLink };
  static slots: string[] = [];

  static events = {
    select: {
      description: "A list/card navigation entry was selected",
      payload: { name: "string", path: "string", label: "any" },
    },
    change: {
      description: "View type changed",
      payload: { viewType: "string" },
    },
  };

  static override styleContract = defineStyleContract({
    container: "inline-size",
    tokens: {
      "card-list-gap": "0.75rem",
      "card-list-icon-size": "1.25rem",
    },
    slots: ["root", "list", "cards", "item", "icon", "label", "card"],
  });

  static override defaultProps: Partial<CardListNavigationProps> = {
    ...JsonRenderComponent.defaultProps,
    name: "card-list-navigation",
    menu: [],
    viewType: "list",
    listClasses: "",
    rowClasses: "",
    itemClasses: "",
    cardClasses: "",
  };

  constructor(props: CardListNavigationProps) {
    super(props);
    Object.assign(this.state, {
      type: props.viewType || "list",
    });
    const contract =
      (this.constructor as typeof CardListNavigation).styleContract ??
      CardListNavigation.styleContract!;
    this.style = {
      ...styleFromContract(contract, props.name || "card-list-navigation"),
      ...this.style,
    };
  }

  override componentDidUpdate(prevProps: CardListNavigationProps): void {
    if (
      prevProps.viewType !== this.props.viewType &&
      this.props.viewType &&
      this.props.viewType !== this.state.type
    ) {
      const next = this.props.viewType;
      this.setState({ type: next }, () =>
        this.emit("change", { viewType: next })
      );
    }
  }

  protected override onEvent(e: Event): void {
    if (e.type === "click") return;
  }

  protected currentType(): "list" | "cards" {
    return this.props.viewType || this.state.type || "list";
  }

  protected buildItems(kind: "list" | "cards"): any[] {
    const constructor = this.constructor as typeof CardListNavigation;
    const definitions = constructor.template?.definitions || {};
    const entries = menuEntries(this.props.menu || []);

    return entries
      .map(([key, item]) => {
        const data = { ...(item || {}), name: item?.name ?? key };
        const isCards = kind === "cards";
        const definition = isCards
          ? definitions.cardItem
          : item?.path
            ? definitions.listLinkItem
            : definitions.listTextItem;
        if (!definition) return null;

        const section = resolveItemSchema(definition, {
          props: this.props,
          state: this.state,
          data,
          eval: {
            hasIcon: !!item.icon,
            hasDescription: !!item.description,
            hasPath: !!item.path,
            chevronIcon: "chevron-right",
            itemClasses:
              item.itemClasses || item.classes || this.props.itemClasses || "",
            cardClasses: item.cardClasses || this.props.cardClasses || "",
            cardStyle: item.image
              ? {
                  backgroundImage: `url(${item.image})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }
              : {},
          },
        });

        if (section && typeof section === "object") {
          section._props = {
            ...(section._props || {}),
            onClick: () =>
              this.emit("select", {
                name: data.name,
                path: item.path,
                href: item.href,
                label: item.label,
                description: item.description,
                icon: item.icon,
                image: item.image,
              }),
          };
        }
        return section;
      })
      .filter(Boolean);
  }

  override mutations(name: string, conf: any): any {
    const id = this.sectionId(name);
    switch (id) {
      case "list":
        return {
          active: this.currentType() === "list",
          content: this.buildItems("list"),
        };
      case "cards":
        return {
          active: this.currentType() !== "list",
        };
      case "cardsGrid":
        return {
          content: this.buildItems("cards"),
        };
      default:
        break;
    }
    return super.mutations(name, conf);
  }

  protected sectionId(name: string): string {
    const prefix = `${this.props.name}-`;
    return name.startsWith(prefix) ? name.slice(prefix.length) : name;
  }
}
