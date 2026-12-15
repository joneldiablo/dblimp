import {
  addComponents,
  Container,
  GridContainer,
  Link,
  ListContainer,
  NavLink,
} from "@dblimp/core";
import { Icons } from "@dblimp/icomoon";
import Action from "@dblimp/bs5/actions/action";
import AlertContainer from "@dblimp/bs5/containers/alert-container/alert-container";
import CardContainer from "@dblimp/bs5/containers/card-container";
import PanelContainer from "@dblimp/bs5/containers/panel-container/panel-container";
import CheckboxField from "@dblimp/bs5/fields/checkbox-field";
import Field from "@dblimp/bs5/fields/field";
import NoWrapField from "@dblimp/bs5/fields/no-wrap-field";
import CardNavigation from "@dblimp/bs5/navigation/card-navigation/card-navigation";
import CardPanelNavigation from "@dblimp/bs5/navigation/card-panel-navigation/card-panel-navigation";
import MenuItem from "@dblimp/bs5/navigation/menu-item/menu-item";
import Navigation from "@dblimp/bs5/navigation/navigation";

let registered = false;
let stylesInjected = false;

function ensureBs5StoryStyles(): void {
  if (stylesInjected || typeof document === "undefined") return;
  stylesInjected = true;
  const style = document.createElement("style");
  style.setAttribute("data-bs5-stories", "true");
  style.textContent = `
    .Icons { display: inline-block; vertical-align: middle; }
    svg.Icons:not([width]) { width: 1.15em; height: 1.15em; }
    .wrap-collapse-arrow { display: inline-flex; align-items: center; }
    .card-navigation-item { position: relative; }
    .card-navigation-item::before {
      content: "";
      position: absolute;
      inset: 0;
      z-index: 0;
      pointer-events: none;
      opacity: 0.35;
      border-radius: inherit;
      background-image: var(--dbl-bg);
      background-size: cover;
      background-position: center;
      background-repeat: no-repeat;
    }
    .card-navigation-item .card-body { position: relative; z-index: 1; }
  `;
  document.head.appendChild(style);
}

/**
 * Registers the bs5 components used by schema-driven stories (plus their
 * declared dependencies) once per preview document. Imports use per-component
 * subpaths so the registry never evaluates unrelated browser-hostile modules.
 */
export function ensureBs5Registered(): void {
  if (registered) return;
  registered = true;
  ensureBs5StoryStyles();
  addComponents({
    Icons,
    Action,
    AlertContainer,
    CardContainer,
    Container,
    GridContainer,
    Link,
    ListContainer,
    NavLink,
    PanelContainer,
    CardNavigation,
    CardPanelNavigation,
    Navigation,
    MenuItem,
    CheckboxField,
    Field,
    NoWrapField,
  } as Record<string, any>);
}

export const LOGO_SVG =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='48' height='48'%3E%3Crect width='48' height='48' rx='10' fill='%230d6efd'/%3E%3Ctext x='24' y='31' font-size='22' font-family='sans-serif' font-weight='700' text-anchor='middle' fill='white'%3ED%3C/text%3E%3C/svg%3E";

export const BACKGROUND_SVG =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='80'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop stop-color='%230d6efd'/%3E%3Cstop offset='1' stop-color='%236f42c1'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='120' height='80' fill='url(%23g)'/%3E%3C/svg%3E";
