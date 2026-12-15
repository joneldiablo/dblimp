import React from "react";
import hash from "object-hash";

import JsonRenderComponent, {
  JsonRenderComponentProps,
  JsonRenderComponentState,
} from "@dblimp/core/json-render-component";
import { deepMerge, resolveRefs } from "@dblimp/core";

import schema from "./_template.json";
import "./_template.scss";

export interface CmsTemplateProps extends JsonRenderComponentProps {
  _templateArrayProp?: any[];
}

export interface CmsTemplateState extends JsonRenderComponentState {}

export default class CmsTemplate<
  TProps extends JsonRenderComponentProps = CmsTemplateProps,
  TState extends JsonRenderComponentState = CmsTemplateState
> extends JsonRenderComponent<CmsTemplateProps, CmsTemplateState> {
  static jsClass = "CmsTemplate";
  static template = schema;
  static slots: string[] = [];
  static defaultProps = {
    ...JsonRenderComponent.defaultProps,
    childrenIn: undefined,
  };

  classes = [];
  style = {};

  constructor(props: TProps) {
    super(props);
    this.state = this.state as TState;
  }

  get childrenIn() {
    return [this.props.name, "children"].join("-");
  }

  hashTemplateArr?: string;

  override componentDidMount(): void {
    super.componentDidMount();
    if (this.props._templateArrayProp?.length) {
      this.buildTemplate();
    }
  }

  componentDidUpdate(preProps: Partial<CmsTemplateProps>, preState: any) {
    if (this.props._templateArrayProp) {
      const hashArray = hash(this.props._templateArrayProp, {
        algorithm: "sha1",
        encoding: "hex",
        unorderedArrays: true,
        respectType: true,
        excludeKeys: (key: string) =>
          !["$$typeof", "__proto__", "ref", "prototype"].includes(key),
      });
      if (hashArray !== this.hashTemplateArr) {
        this.hashTemplateArr = hashArray;
        this.buildTemplate();
      }
    }
  }

  buildTemplate() {
    const definitions = deepMerge(
      (this.constructor as typeof CmsTemplate).template?.definitions || {},
      this.props.definitions
    );
    this.setState(
      {
        _templateArr: this.props._templateArrayProp!.map((a, i) =>
          resolveRefs(definitions._templateArr, {
            props: this.props,
            state: this.state,
            definitions,
            data: { name: i, ...a },
          })
        ),
        _templateArrHasChange: true,
      },
      () => {
        this.state._templateArrHasChange = false;
      }
    );
  }

  protected normalizeView(view: any): any {
    if (!view || typeof view !== "object" || Array.isArray(view)) {
      return view;
    }
    const keys = Object.keys(view);
    const looksLikeSection =
      typeof view.tag !== "undefined" ||
      typeof view.component !== "undefined" ||
      typeof view.content !== "undefined";
    const hasSectionMap = keys.some(
      (key) =>
        view[key] &&
        typeof view[key] === "object" &&
        !Array.isArray(view[key]) &&
        (typeof view[key].tag !== "undefined" ||
          typeof view[key].component !== "undefined" ||
          typeof view[key].name !== "undefined")
    );
    if (!looksLikeSection || hasSectionMap) return view;
    return {
      root: {
        ...view,
        name: view.name ?? ["$props/name", "root"],
      },
    };
  }

  override evalTemplate() {
    if (!this.props.view) {
      super.evalTemplate();
      return;
    }
    const definitions = deepMerge(
      (this.constructor as typeof CmsTemplate).template?.definitions || {},
      this.props.definitions
    );
    this.templateSolved = resolveRefs(this.normalizeView(this.props.view), {
      template: this.theView,
      definitions,
      props: this.props,
      state: this.state,
    });
    this.syncJsonRender();
  }

  override content(children = this.props.children): any {
    if (!this.templateSolved) return null;
    const builded = this.jsonRender.buildContent(this.templateSolved);
    if (!this.childrenIn) {
      return (
        <>
          {builded}
          {children}
        </>
      );
    }
    if (this.props.view && children) {
      return (
        <>
          {builded}
          {children}
        </>
      );
    }
    return builded;
  }

  mutations(name: string, conf: any) {
    const id = name.split("-").pop() as string;
    if (id === "templateArray") {
      const items = (this.state as any)._templateArr || [];
      return {
        active: items.length > 0,
        content: items,
      };
    }
    if ((this.state as any)[id] && (this.state as any)[id + "HasChange"]) {
      return resolveRefs(conf, {
        state: this.state,
      });
    }
    switch (id) {
      default:
        break;
    }
    return super.mutations(name, conf);
  }
}