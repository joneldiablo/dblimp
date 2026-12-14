import {
  Controller,
  emitEvent,
  type ControllerProps,
  type ControllerState,
} from "@dblimp/core";

export interface DemoRow {
  id: number;
  name: string;
  family: string;
  status: string;
}

export interface HomeControllerState extends ControllerState {
  name: string;
  role: string;
  subscribed: boolean;
  interactions: number;
  message: string;
  rows: DemoRow[];
}

const INITIAL_ROWS: DemoRow[] = [
  { id: 1, name: "GridContainer", family: "admin", status: "ready" },
  { id: 2, name: "CardContainer", family: "editor", status: "ready" },
  { id: 3, name: "SelectField", family: "viewer", status: "ready" },
  { id: 4, name: "AioTable", family: "admin", status: "ready" },
];

const TABLE_COLUMNS = {
  id: { label: "ID", type: "number", orderable: true },
  name: { label: "Component / value", orderable: true },
  family: { label: "Role", orderable: true },
  status: { label: "Status", orderable: true },
};

const unwrap = (payload: any, key: string): any =>
  payload && typeof payload === "object" && key in payload
    ? payload[key]
    : payload;

/**
 * Example route controller demonstrating state + mutations bound to the
 * schema sections. Components communicate through the canonical eventHandler
 * channels (`change.<field>`, `click.<action>`).
 */
export default class HomeController extends Controller<
  ControllerProps,
  HomeControllerState
> {
  static override jsClass = "HomeController";

  constructor(props: ControllerProps) {
    super(props);
    this.state = {
      ...this.state,
      name: "",
      role: "admin",
      subscribed: true,
      interactions: 0,
      message:
        "Ready. Change the fields or click an action to update schema-bound state.",
      rows: INITIAL_ROWS.map((row) => ({ ...row })),
    };
  }

  override componentDidMount(): void {
    super.componentDidMount();
    this.on("change.demoNameField", this.handleNameChange);
    this.on("change.demoRoleField", this.handleRoleChange);
    this.on("change.demoSubscribedField", this.handleSubscribedChange);
    this.on("click.addRowAction", this.handleAddRow);
    this.on("click.resetAction", this.handleReset);
  }

  protected handleNameChange = (payload: any): void => {
    const value = String(unwrap(payload, "demoNameField") ?? "");
    this.setState((prev) => ({
      name: value,
      interactions: prev.interactions + 1,
      message: `Field demoNameField changed to "${value}".`,
    }));
  };

  protected handleRoleChange = (payload: any): void => {
    const value = String(unwrap(payload, "demoRoleField") ?? "");
    this.setState((prev) => ({
      role: value,
      interactions: prev.interactions + 1,
      message: `SelectField demoRoleField changed to "${value}".`,
    }));
  };

  protected handleSubscribedChange = (payload: any): void => {
    const value = !!unwrap(payload, "demoSubscribedField");
    this.setState((prev) => ({
      subscribed: value,
      interactions: prev.interactions + 1,
      message: `CheckboxField demoSubscribedField is now ${value}.`,
    }));
  };

  protected handleAddRow = (): void => {
    this.setState((prev) => {
      const nextId =
        prev.rows.reduce(
          (max, row) => Math.max(max, Number(row.id) || 0),
          0
        ) + 1;
      const name = prev.name.trim() || `Demo row ${nextId}`;
      const row: DemoRow = {
        id: nextId,
        name,
        family: prev.role || "viewer",
        status: prev.subscribed ? "subscribed" : "muted",
      };
      return {
        rows: [...prev.rows, row],
        interactions: prev.interactions + 1,
        message: `Action clicked: added "${name}" to AioTable.`,
      };
    });
  };

  protected handleReset = (): void => {
    emitEvent("update.demoNameField", { value: "" });
    emitEvent("update.demoRoleField", { value: "admin" });
    emitEvent("update.demoSubscribedField", { value: true });
    this.setState({
      name: "",
      role: "admin",
      subscribed: true,
      interactions: 0,
      message: "Demo state reset through HomeController.",
      rows: INITIAL_ROWS.map((row) => ({ ...row })),
    });
  };

  override mutations(name: string, section: any): { [key: string]: unknown } | void {
    const state = this.state;
    switch (name) {
      case "heroTitle":
        return { content: "Bootstrap 6 components, schema first" };
      case "heroLead":
        return {
          content:
            "A minimal Vite + React 19 application validating @dblimp/bs6 (Bootstrap 6.0.0-alpha.2) through JSON schemas, explicit appCtrl registration maps and runtime mutations.",
        };
      case "demoBadge":
        return {
          label: "Interactions",
          count: state.interactions,
          tone: state.interactions > 0 ? "success" : "info",
          icon: "check-circle",
        };
      case "actionStatus":
        return { content: state.message };
      case "formHint":
        return {
          content: `Controller state → name: "${state.name}" · role: "${state.role}" · subscribed: ${state.subscribed ? "yes" : "no"}`,
        };
      case "stateBadge":
        return {
          label: "Rows",
          count: state.rows.length,
          tone: "secondary",
          icon: "bars",
        };
      case "contractTable":
        return {
          columns: TABLE_COLUMNS,
          data: state.rows,
        };
      case "rowsCounter":
        return {
          content: `${state.rows.length} row(s) rendered from HomeController state`,
        };
      default:
        return super.mutations(name, section);
    }
  }
}
