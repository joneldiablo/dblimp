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
import schema from "./cards-navigation-schema.json";
import "./style.scss";

export interface CardsNavigationItem {
  name?: string;
  label?: React.ReactNode;
  description?: React.ReactNode;
  path?: string;
  href?: string;
  icon?: string;
  image?: string;
  title?: React.ReactNode;
  classes?: string | string[];
  colClasses?: string | string[];
  itemClasses?: string | string[];
  cardClasses?: string | string[];
  iconClasses?: string | string[];
}

export interface CardsNavigationProps
  extends JsonRenderComponentProps {
  closestId?: number | string;
  menu?: CardsNavigationItem[] | Record<string, CardsNavigationItem>;
  colClasses?: string | string[];
  rowClasses?: string | string[];
  cardClasses?: string | string[];
}

export interface CardsNavigationState extends JsonRenderComponentState {
  rowCols: string;
}

const DEFAULT_COL_CLASSES =
  "col-12 sm:col-6 lg:col-4 xl:col-3 2xl:col-3";

/**
 * Schema-first responsive card navigation grid. Layout uses Bootstrap 6
 * container-query column utilities (`md:col-*`) instead of JS measurement.
 */
export default class CardsNavigation extends JsonRenderComponent<
  CardsNavigationProps,
  CardsNavigationState
> {
  static override jsClass = "CardsNavigation";
  static override template = schema as any;
  static dependencies = { Icons, NavigationLink };
  static slots: string[] = [];

  static events = {
    select: {
      description: "A navigation card was selected",
      payload: { name: "string", path: "string", label: "any" },
    },
  };

  static override styleContract = defineStyleContract({
    container: "inline-size",
    tokens: {
      "cards-nav-gap": "1rem",
      "cards-nav-card-shadow": "var(--bs-box-shadow-sm, 0 .125rem .25rem rgba(0, 0, 0, .075))",
    },
    slots: ["root", "grid", "item", "card", "icon", "label"],
  });

  static override defaultProps: Partial<CardsNavigationProps> = {
    ...JsonRenderComponent.defaultProps,
    name: "cards-navigation",
    menu: [],
    colClasses: DEFAULT_COL_CLASSES,
    rowClasses: "",
    cardClasses: "",
  };

  constructor(props: CardsNavigationProps) {
    super(props);
    Object.assign(this.state, { rowCols: "" });
    const contract =
      (this.constructor as typeof CardsNavigation).styleContract ??
      CardsNavigation.styleContract!;
    this.style = {
      ...styleFromContract(contract, props.name || "cards-navigation"),
      ...this.style,
    };
  }

  protected override onEvent(e: Event): void {
    if (e.type === "click") return;
  }

  protected buildItems(): any[] {
    const constructor = this.constructor as typeof CardsNavigation;
    const definition = constructor.template?.definitions?.cardItem;
    if (!definition) return [];
    const entries = menuEntries(this.props.menu || []);

    return entries
      .map(([key, item]) => {
        const data = { ...(item || {}), name: item?.name ?? key };
        const itemClasses =
          item?.colClasses ||
          item?.itemClasses ||
          item?.classes ||
          this.props.colClasses ||
          DEFAULT_COL_CLASSES;
        const section = resolveItemSchema(definition, {
          props: this.props,
          state: this.state,
          data,
          eval: {
            hasIcon: !!item.icon,
            hasDescription: !!item.description,
            hasPath: !!item.path,
            itemClasses:
              typeof itemClasses === "string"
                ? itemClasses
                : itemClasses.join(" "),
            cardClasses:
              item.cardClasses ||
              this.props.cardClasses ||
              "",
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
    if (id === "grid") {
      return { content: this.buildItems() };
    }
    return super.mutations(name, conf);
  }

  protected sectionId(name: string): string {
    const prefix = `${this.props.name}-`;
    return name.startsWith(prefix) ? name.slice(prefix.length) : name;
  }
}
