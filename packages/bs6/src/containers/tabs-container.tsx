import React from "react";

import {
  JsonRenderComponent,
  type ComponentTemplateSchema,
  defineStyleContract,
} from "@dblimp/core";

import Container, { type ContainerProps, type ContainerState } from "./container";
import { joinClasses, sectionKey } from "./utils";

export interface TabItem {
  label: React.ReactNode;
  eventKey: string;
  content: React.ReactNode;
  disabled?: boolean;
}

export interface TabsContainerProps extends ContainerProps {
  tabs?: TabItem[];
  navClasses?: string;
  contentClasses?: string;
  activeTab?: string;
}

export interface TabsContainerState extends ContainerState {
  active?: string;
}

/**
 * Schema-first tabs container. Tab selection is emitted through the
 * eventHandler bus as `select.<name>` with the active `eventKey`.
 */
export default class TabsContainer extends Container<
  TabsContainerProps,
  TabsContainerState
> {
  static override jsClass = "TabsContainer";

  static override styleContract = defineStyleContract({
    container: "inline-size",
    tokens: {
      "tabs-gap": "var(--spacer-2, 0.5rem)",
      "tabs-radius": "var(--radius-5, 0.375rem)",
    },
    slots: ["root", "nav", "pane"],
  });

  static override events = {
    ...Container.events,
    select: {
      description: "Emitted when a tab is selected.",
      payload: { eventKey: "string", tab: "object" },
    },
  };

  static override template: ComponentTemplateSchema = {
    view: {
      nav: {
        name: ["$props/name", "nav"],
        tag: "ul",
        classes: "nav nav-tabs mb-3",
        _props: { role: "tablist" },
      },
      panes: {
        name: ["$props/name", "panes"],
        tag: "div",
        classes: "tab-content",
      },
      fallback: {
        name: ["$props/name", "fallback"],
        tag: "div",
      },
    },
    definitions: {},
  };

  static defaultProps: Partial<TabsContainerProps> = {
    ...Container.defaultProps,
    tabs: [],
    navClasses: "nav nav-tabs mb-3",
    contentClasses: "tab-content",
  };

  constructor(props: TabsContainerProps) {
    super(props);
    Object.assign(this.state, {
      active: props.activeTab ?? props.tabs?.[0]?.eventKey,
    });
  }

  override get childrenIn(): string | boolean {
    return true;
  }

  override componentDidUpdate(prevProps: TabsContainerProps): void {
    super.componentDidUpdate(prevProps);
    const { tabs = [], activeTab } = this.props;
    const activeKeys = tabs.map((tab) => tab.eventKey);
    if (
      activeTab !== undefined &&
      activeTab !== prevProps.activeTab &&
      activeTab !== this.state.active
    ) {
      this.setState({ active: activeTab });
      return;
    }
    if (
      tabs !== prevProps.tabs &&
      this.state.active !== undefined &&
      !activeKeys.includes(this.state.active)
    ) {
      this.setState({ active: tabs[0]?.eventKey });
    }
  }

  protected selectTab = (tab: TabItem): void => {
    if (tab.disabled) return;
    this.setState({ active: tab.eventKey });
    this.emit("select", { eventKey: tab.eventKey, tab });
  };

  protected renderNav(tabs: TabItem[]): React.ReactNode {
    const { active } = this.state;
    return tabs.map((tab) => (
      <li className="nav-item" key={tab.eventKey}>
        <button
          type="button"
          role="tab"
          aria-selected={active === tab.eventKey}
          disabled={!!tab.disabled}
          className={joinClasses(
            "nav-link",
            active === tab.eventKey ? "active" : ""
          )}
          onClick={() => this.selectTab(tab)}
        >
          {tab.label}
        </button>
      </li>
    ));
  }

  protected renderPanes(tabs: TabItem[]): React.ReactNode {
    const { active } = this.state;
    return (
      <>
        {tabs.map((tab) => (
          <div
            key={tab.eventKey}
            role="tabpanel"
            className={joinClasses(
              "tab-pane fade",
              active === tab.eventKey ? "show active" : ""
            )}
          >
            {tab.content}
          </div>
        ))}
        {this.props.children}
      </>
    );
  }

  override mutations(sectionName: string, section: any): any {
    const key = sectionKey(sectionName, this.props.name);
    const tabs = this.props.tabs ?? [];
    const hasTabs = tabs.length > 0;
    switch (key) {
      case "nav":
        return {
          ...super.mutations(sectionName, section),
          active: hasTabs,
          classes: joinClasses(
            section?.classes,
            this.props.navClasses
          ),
          content: hasTabs ? this.renderNav(tabs) : null,
        };
      case "panes":
        return {
          ...super.mutations(sectionName, section),
          active: hasTabs,
          classes: joinClasses(
            section?.classes,
            this.props.contentClasses
          ),
          content: hasTabs ? this.renderPanes(tabs) : null,
        };
      case "fallback":
        return {
          ...super.mutations(sectionName, section),
          active: !hasTabs,
          classes: this.props.contentClasses,
          content: this.props.children,
        };
      default:
        return super.mutations(sectionName, section);
    }
  }
}
