import "@testing-library/jest-dom/vitest";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";

vi.mock("bootstrap/js/dist/collapse.js", () => ({
  default: class {
    static getInstance() {
      return null;
    }
    static getOrCreateInstance() {
      return new this();
    }
    show() {
      return Promise.resolve();
    }
    hide() {
      return Promise.resolve();
    }
    toggle() {
      return Promise.resolve();
    }
    dispose() {}
  },
}));
vi.mock("bootstrap/js/dist/dialog.js", () => ({
  default: class {
    show() {
      return Promise.resolve();
    }
    hide() {
      return Promise.resolve();
    }
    dispose() {}
  },
}));
vi.mock("bootstrap/js/dist/drawer.js", () => ({
  default: class {
    show() {
      return Promise.resolve();
    }
    hide() {
      return Promise.resolve();
    }
    dispose() {}
  },
}));
vi.mock("bootstrap/js/dist/menu.js", () => ({
  default: class {
    show() {}
    hide() {}
    dispose() {}
  },
}));

import {
  BrowserRouterSchema,
  appCtrl,
  getComponents,
  validateSchemaComponents,
} from "@dblimp/core";
import { bs6Components } from "@dblimp/bs6";

import appReady from "../app-ctrl";
import DemoBadge from "../components/demo-badge";
import homeRoute from "../schemas/home-route.json";
import rootSchema from "../schemas/root-schema.json";

beforeEach(async () => {
  await appReady;
});

describe("dbl-seed-bs6 integration contract", () => {
  it("registers core, bs6, icomoon, floating and project maps via appCtrl", async () => {
    await appReady;
    const registry = getComponents();

    expect(registry.GridContainer).toBe(bs6Components.GridContainer);
    expect(registry.CardContainer).toBe(bs6Components.CardContainer);
    expect(registry.Action).toBe(bs6Components.Action);
    expect(registry.Field).toBe(bs6Components.Field);
    expect(registry.SelectField).toBe(bs6Components.SelectField);
    expect(registry.CheckboxField).toBe(bs6Components.CheckboxField);
    expect(registry.Table).toBe(bs6Components.Table);
    expect(registry.AioTable).toBe(bs6Components.AioTable);
    expect(registry.Navbar).toBe(bs6Components.Navbar);
    expect(registry.Icons).toBeTruthy();
    expect(registry.FloatingContainer).toBeTruthy();
    expect(registry.DemoBadge).toBe(DemoBadge);
    expect(registry.HomeController).toBeUndefined();
  });

  it("resolves every schema component reference to a registered component", async () => {
    await appReady;
    const registry = getComponents();
    // Route `view.component` is a controller name, so validate the rendered
    // route content (where every `component` key is a UI component).
    const issues = validateSchemaComponents(
      [rootSchema.view, homeRoute.view.content],
      registry
    );
    expect(issues).toEqual([]);
  });

  it("builds the root schema with nested home route", async () => {
    await appReady;
    expect(appCtrl.rootSchema?.name).toBe("root");
    expect(appCtrl.rootSchema?.routes).toHaveLength(1);
    expect((appCtrl.rootSchema?.routes as any[])[0].name).toBe("home");
  });

  it("renders DemoBadge from its JSON template with metadata contracts", () => {
    expect(DemoBadge.dependencies?.Icons).toBeTruthy();
    expect(DemoBadge.events?.ready).toBeTruthy();
    expect(DemoBadge.styleContract?.container).toBe("inline-size");
    expect(DemoBadge.styleContract?.tokens["--dbl-badge-gap"]).toBeTruthy();

    render(
      <DemoBadge
        name="badge"
        label="Interactions"
        count={3}
        icon="check"
        tone="success"
      />
    );

    expect(screen.getByText("Interactions")).toBeInTheDocument();
    expect(screen.getByText("3")).toBeInTheDocument();
    expect(document.querySelector(".DemoBadge--success")).toBeTruthy();
  });

  it("declares the expected schema families in home route", () => {
    const raw = JSON.stringify(homeRoute);
    [
      "GridContainer",
      "CardContainer",
      "Action",
      '"Field"',
      "SelectField",
      "CheckboxField",
      "AioTable",
      "DemoBadge",
    ].forEach((name) => {
      expect(raw).toContain(name);
    });
  });

  it("renders the home route schema and reacts to schema-bound controller state", async () => {
    await appReady;
    render(<BrowserRouterSchema routes={appCtrl.rootSchema!} />);
    expect(
      screen.getByRole("heading", {
        name: "Bootstrap 6 components, schema first",
      })
    ).toBeInTheDocument();
    expect(screen.getByText("GridContainer")).toBeInTheDocument();
    expect(screen.getByText("AioTable")).toBeInTheDocument();

    const nameInput = screen.getByLabelText("Demo name") as HTMLInputElement;
    fireEvent.change(nameInput, { target: { value: "New demo row" } });
    await waitFor(() =>
      expect(
        screen.getByText(/name: "New demo row"/)
      ).toBeInTheDocument()
    );

    fireEvent.click(screen.getByRole("button", { name: /Add demo row/i }));
    await waitFor(() =>
      expect(
        screen.getByText(/Action clicked: added "New demo row"/)
      ).toBeInTheDocument()
    );
    expect(screen.getAllByText("New demo row").length).toBeGreaterThan(0);
  });
});
