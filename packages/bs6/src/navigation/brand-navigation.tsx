import React from "react";
import { defineStyleContract } from "@dblimp/core";

import Navigation, { NavigationProps } from "./navigation";
import { NavigationNavLink } from "./helpers/router-links";
import schema from "./brand-navigation-schema.json";

export interface BrandNavigationProps extends NavigationProps {
  path?: string;
  logoWidth?: number;
  logoHeight?: number | string;
  exact?: boolean;
  logoSrc?: string;
  brandName?: React.ReactNode;
  brandClasses?: string | string[];
  logoClasses?: string | string[];
  logoStyle?: React.CSSProperties;
  slogan?: React.ReactNode;
}

export default class BrandNavigation extends Navigation {
  static override jsClass = "BrandNavigation";
  static override template = schema as any;
  static override dependencies = { ...Navigation.dependencies, NavigationNavLink };
  static override styleContract = defineStyleContract({
    container: "inline-size",
    tokens: {
      "brand-gap": "0.5rem",
      "brand-logo-size": "40px",
      "brand-line-height": 1,
    },
    slots: ["root", "brand", "logo", "name", "slogan", "items"],
  });

  static override defaultProps: Partial<BrandNavigationProps> = {
    ...Navigation.defaultProps,
    name: "brand-navigation",
    path: "/",
    logoWidth: 40,
    logoHeight: "auto",
    exact: true,
    logoClasses: "",
    brandClasses: "",
  };

  override mutations(name: string, conf: any): any {
    const id = this.sectionId(name);
    switch (id) {
      case "brandLogo": {
        const {
          logoSrc,
          brandName,
          logoWidth,
          logoHeight,
          logoStyle,
        } = this.props as BrandNavigationProps;
        return {
          active: !!logoSrc,
          style: logoStyle,
          _props: {
            src: logoSrc,
            alt: typeof brandName === "string" ? brandName : undefined,
            width: logoWidth,
            height: logoHeight,
          },
        };
      }
      case "brandName": {
        return { content: (this.props as BrandNavigationProps).brandName };
      }
      case "slogan": {
        return { content: (this.props as BrandNavigationProps).slogan };
      }
      case "items": {
        return super.mutations(name, conf);
      }
      default:
        break;
    }
    return super.mutations(name, conf);
  }
}
