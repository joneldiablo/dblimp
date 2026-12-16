import { useEffect, useState } from "react";

import {
  BOOTSWATCH_THEMES,
  bootswatchThemeLabel,
  loadBootswatchTheme,
} from "../../../bootswatch-themes";
import type { StoryAttribute } from "../../../types";
import "../register";
import "./bootswatch-gallery.css";
import SectionsA from "./bootswatch-sections-a";
import SectionsB from "./bootswatch-sections-b";

const NAV_GROUPS: Array<{
  title: string;
  links: Array<[string, string]>;
}> = [
  {
    title: "Base",
    links: [
      ["navbars", "Navbars"],
      ["buttons", "Buttons"],
      ["typography", "Typography"],
      ["tables", "Tables"],
    ],
  },
  {
    title: "Forms",
    links: [
      ["forms", "Forms"],
      ["forms-combobox", "Comboboxes"],
      ["forms-adorn", "Form adorns"],
      ["forms-datepicker", "Datepickers"],
      ["forms-otp", "OTP inputs"],
      ["forms-strength", "Password strength"],
    ],
  },
  {
    title: "Navigation",
    links: [
      ["navs", "Navs"],
      ["stepper", "Stepper"],
      ["nav-overflow", "Overflow"],
    ],
  },
  {
    title: "Indicators",
    links: [
      ["alerts", "Alerts"],
      ["badges", "Badges"],
      ["chips", "Chips"],
      ["avatars", "Avatars"],
      ["progress", "Progress"],
    ],
  },
  {
    title: "Content",
    links: [
      ["containers", "Containers"],
      ["list-groups", "List groups"],
      ["cards", "Cards"],
      ["accordions", "Accordions"],
    ],
  },
  {
    title: "Overlays",
    links: [
      ["dialogs", "Dialogs & Drawers"],
      ["popovers", "Popovers"],
      ["tooltips", "Tooltips"],
      ["toasts", "Toasts"],
    ],
  },
];

export const attributes: StoryAttribute[] = [
  {
    name: "theme",
    label: "Tema Bootswatch",
    type: "select",
    default: "flatly",
    options: BOOTSWATCH_THEMES.map((theme) => ({
      label: theme.label,
      value: theme.id,
    })),
    group: "Tema",
    description:
      "Carga dinámica del CSS de Bootswatch 6 para el tema seleccionado (o Bootstrap 6 default).",
  },
  {
    name: "showSidebar",
    label: "Navegación lateral",
    type: "boolean",
    default: true,
    group: "Layout",
    description: "Muestra el índice sticky de secciones del gallery.",
  },
];

export default function BootswatchComponentsStory(
  props: Record<string, any> = {}
) {
  const {
    theme: themeProp = "flatly",
    showSidebar = true,
  } = props;
  const [theme, setTheme] = useState<string>(String(themeProp || "flatly"));

  useEffect(() => {
    setTheme(String(themeProp || "flatly"));
  }, [themeProp]);

  useEffect(() => {
    let cancelled = false;
    let link: HTMLLinkElement | null = null;
    loadBootswatchTheme(theme)
      .then((href) => {
        if (cancelled || !href) return;
        document
          .querySelectorAll("link[data-dbl-bootswatch-theme]")
          .forEach((node) => node.remove());
        link = document.createElement("link");
        link.rel = "stylesheet";
        link.href = href;
        link.dataset.dblBootswatchTheme = theme;
        document.head.appendChild(link);
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
      link?.remove();
    };
  }, [theme]);

  const themeLabel = bootswatchThemeLabel(theme);

  return (
    <div
      className="bw-gallery"
      data-testid="bootswatch-gallery"
      data-theme={theme}
    >
      <header className="bw-header" id="top">
        <div className="bw-header-brand">
          <strong>Bootswatch 6</strong>
          <span className="badge badge-subtle theme-primary">
            DBLimp Design System
          </span>
        </div>
        <div className="bw-theme-control">
          <label htmlFor="bw-theme-select" className="small fw-medium">
            Theme
          </label>
          <select
            id="bw-theme-select"
            className="form-control form-control-sm bw-theme-select"
            data-testid="bootswatch-theme-select"
            aria-label="Bootswatch theme"
            value={theme}
            onChange={(event) => setTheme(event.target.value)}
          >
            {BOOTSWATCH_THEMES.map((option) => (
              <option key={option.id} value={option.id}>
                {option.label}
              </option>
            ))}
          </select>
          <span
            className="badge theme-accent"
            data-testid="bootswatch-current-theme"
          >
            {themeLabel}
          </span>
        </div>
      </header>

      <div className="bw-layout">
        {showSidebar && (
          <aside className="bw-sidebar" aria-label="Component sections">
            {NAV_GROUPS.map((group) => (
              <div key={group.title}>
                <div className="bw-sidebar-group">{group.title}</div>
                {group.links.map(([id, label]) => (
                  <a key={id} href={`#${id}`}>
                    {label}
                  </a>
                ))}
              </div>
            ))}
          </aside>
        )}

        <main className="bw-content">
          <div className="bw-hero">
            <div>
              <h1>Bootstrap 6 components with Bootswatch themes</h1>
              <p>
                A Bootswatch-style component gallery rendered with DBLimp BS6
                components and native Bootstrap 6 alpha 2 markup. Switch between
                the 26 Bootswatch themes and the default Bootstrap 6 skin to
                preview every component family live.
              </p>
            </div>
            <div className="bw-hero-badges">
              <span className="badge theme-primary">Bootstrap 6 alpha 2</span>
              <span className="badge theme-accent" data-testid="bw-active-theme">
                {themeLabel}
              </span>
              <span className="badge badge-subtle theme-secondary">
                26 themes + default
              </span>
              <span className="badge badge-outline rounded-pill theme-success">
                DBLimp BS6
              </span>
            </div>
          </div>

          <SectionsA />
          <SectionsB />

          <footer className="bw-footer">
            <p className="mb-1">
              Theme: <strong>{themeLabel}</strong>. CSS loaded dynamically from
              the local <code>bootswatch@6.0.0-alpha.2</code> package; DBLimp BS6
              components include ComboboxField, DatepickerField, OTPInputField,
              PasswordStrengthField, Chip, Avatar, AvatarGroup and Stepper.
            </p>
            <p className="mb-0">
              Inspired by the Bootswatch v6 component reference.{" "}
              <a href="#top">Back to top</a>
            </p>
          </footer>
        </main>
      </div>
    </div>
  );
}
