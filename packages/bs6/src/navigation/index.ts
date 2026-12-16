import BrandNavigation from "./brand-navigation";
import CardListNavigation from "./card-list-navigation";
import CardsNavigation from "./cards-navigation";
import CardNavigation from "./card-navigation/card-navigation";
import CardPanelNavigation from "./card-panel-navigation/card-panel-navigation";
import HeaderNavigation from "./header-navigation";
import MenuItem from "./menu-item/menu-item";
import Navbar from "./navbar";
import Navigation from "./navigation";
import SideNavigation from "./side-navigation";

/**
 * Bootstrap 6 navigation component map.
 * Public keys mirror `@dblimp/bs5` navigation exports.
 */
export const bs6Navigation = {
  BrandNavigation,
  CardListNavigation,
  CardsNavigation,
  CardNavigation,
  CardPanelNavigation,
  HeaderNavigation,
  MenuItem,
  Navbar,
  Navigation,
  SideNavigation,
} as const;

export {
  BrandNavigation,
  CardListNavigation,
  CardsNavigation,
  CardNavigation,
  CardPanelNavigation,
  HeaderNavigation,
  MenuItem,
  Navbar,
  Navigation,
  SideNavigation,
};

export * from "./brand-navigation";
export * from "./card-list-navigation";
export * from "./cards-navigation";
export * from "./card-navigation/card-navigation";
export * from "./card-panel-navigation/card-panel-navigation";
export * from "./header-navigation";
export * from "./menu-item/menu-item";
export * from "./navbar";
export * from "./navigation";
export * from "./side-navigation";

export default bs6Navigation;
