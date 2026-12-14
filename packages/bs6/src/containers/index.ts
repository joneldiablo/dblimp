import AlertContainer from "./alert-container/alert-container";
import CardContainer from "./card-container";
import Container from "./container";
import ModalContainer from "./modal-container";
import OffcanvasContainer from "./offcanvas/offcanvas";
import PanelContainer from "./panel-container/panel-container";
import GridContainer from "./grid-container";
import TabsContainer from "./tabs-container";
import ScrollContainer from "./scroll-container";
import SlideContainer from "./slide-container";
import FooterContainer from "./footer-container";
import ModalButtonContainer from "./modal-button-container";
import DropdownButtonContainer from "./dropdown-button-container";
import DropdownContainer from "./dropdown-container";

/**
 * Bootstrap 6 container component map, aligned with the bs5 container names
 * so apps can swap `bs5Components` for `bs6Components`. `Action` lives in the
 * actions subpath and is intentionally excluded from this map.
 */
export const bs6Containers = {
  AlertContainer,
  CardContainer,
  Container,
  ModalContainer,
  OffcanvasContainer,
  PanelContainer,
  GridContainer,
  TabsContainer,
  ScrollContainer,
  SlideContainer,
  FooterContainer,
  ModalButtonContainer,
  DropdownButtonContainer,
  DropdownContainer,
};

export {
  AlertContainer,
  CardContainer,
  Container,
  ModalContainer,
  OffcanvasContainer,
  PanelContainer,
  GridContainer,
  TabsContainer,
  ScrollContainer,
  SlideContainer,
  FooterContainer,
  ModalButtonContainer,
  DropdownButtonContainer,
  DropdownContainer,
};

export type { AlertContainerProps, AlertContainerState } from "./alert-container/alert-container";
export type { CardContainerProps, CardContainerState } from "./card-container";
export type {
  Bs6ContainerProps,
  Bs6ResizeResponse,
} from "./container-base";
export type { ContainerProps, ContainerState } from "./container";
export type { GridContainerProps, GridContainerState } from "./grid-container";
export type { ModalContainerProps, ModalContainerState } from "./modal-container";
export type {
  OffcanvasContainerProps,
  OffcanvasContainerState,
} from "./offcanvas/offcanvas";
export type {
  PanelContainerProps,
  PanelContainerState,
  PanelMenuEntry,
} from "./panel-container/panel-container";
export type {
  PanelMenuItemProps,
  PanelMenuItemState,
} from "./panel-container/panel-menu-item";
export type { TabsContainerProps, TabsContainerState, TabItem } from "./tabs-container";
export type { ScrollContainerProps, ScrollContainerState } from "./scroll-container";
export type { SlideContainerProps, SlideContainerState } from "./slide-container";
export type { FooterContainerProps, FooterContainerState } from "./footer-container";
export type {
  ModalButtonContainerProps,
  ModalButtonContainerState,
} from "./modal-button-container";
export type {
  DropdownButtonContainerProps,
  DropdownButtonContainerState,
} from "./dropdown-button-container";
export type {
  DropdownContainerProps,
  DropdownContainerState,
} from "./dropdown-container";
export type { DropdownItem } from "./dropdown/dropdown-base";

export default bs6Containers;
