import { defineStyleContract } from "@dblimp/core";

import Navigation, { NavigationProps } from "./navigation";

export interface HeaderNavigationProps extends NavigationProps {}

export default class HeaderNavigation extends Navigation {
  static override jsClass = "HeaderNavigation";
  static override styleContract = defineStyleContract({
    container: "inline-size",
    tokens: {
      "header-gap": "0.25rem",
      "header-pad-x": "0.75rem",
    },
    slots: ["root", "items", "item", "link"],
  });
  protected override tag: any = "header";

  static override defaultProps: Partial<HeaderNavigationProps> = {
    ...Navigation.defaultProps,
    name: "header-navigation",
  };
}
