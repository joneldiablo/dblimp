import Action from "./actions/action";
import BrandNavigation from "./navigation/brand-navigation";
import CardListNavigation from "./navigation/card-list-navigation";
import CardsNavigation from "./navigation/cards-navigation";
import CardNavigation from "./navigation/card-navigation/card-navigation";
import CardPanelNavigation from "./navigation/card-panel-navigation/card-panel-navigation";
import HeaderNavigation from "./navigation/header-navigation";
import Navbar from "./navigation/navbar";
import Navigation from "./navigation/navigation";
import SideNavigation from "./navigation/side-navigation";
import MenuItem from "./navigation/menu-item/menu-item";
import Table from "./tables/table";
import containers from "./containers";
import fields from "./fields";

const {
  Container: _Bs5Container,
  GridContainer: _Bs5GridContainer,
  ScrollContainer: _Bs5ScrollContainer,
  SlideContainer: _Bs5SlideContainer,
  ...bs5BaseContainers
} = containers;

/**
 * Bootstrap 5 component map ready to spread into `appCtrl.init({ components })`.
 * Includes field aliases (`checkbox`, `radio`, `select`, `hidden`).
 *
 * Generic `Container`, `GridContainer`, `ScrollContainer` live in
 * `@dblimp/core` and `SlideContainer` in `@dblimp/splide`; they are omitted
 * here to avoid overriding the canonical implementations.
 */
export const bs5Components = {
  Action,
  BrandNavigation,
  CardListNavigation,
  CardsNavigation,
  CardNavigation,
  CardPanelNavigation,
  HeaderNavigation,
  Navbar,
  Navigation,
  SideNavigation,
  MenuItem,
  Table,
  ...bs5BaseContainers,
  ...fields,
};

export { Action, BrandNavigation, CardListNavigation, CardsNavigation };
export { CardNavigation, CardPanelNavigation };
export { containers, fields };
export { HeaderNavigation, Navbar, Navigation, SideNavigation, MenuItem, Table };

export * from "./containers";
export * from "./fields";
export * from "./navigation/brand-navigation";
export * from "./navigation/card-list-navigation";
export * from "./navigation/cards-navigation";
export * from "./navigation/card-navigation/card-navigation";
export * from "./navigation/card-panel-navigation/card-panel-navigation";
export * from "./navigation/header-navigation";
export * from "./navigation/navbar";
export * from "./navigation/navigation";
export * from "./navigation/side-navigation";
export * from "./navigation/menu-item/menu-item";
export * from "./tables/table";
