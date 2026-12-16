import hash from "object-hash";
import { Location } from "react-router";

import JsonRenderComponent, {
  JsonRenderComponentProps,
} from "@dblimp/core/json-render-component";
import { deepMerge, resolveRefs, eventHandler } from "@dblimp/core";
import Action from "@dblimp/bs5/actions/action";
import GridContainer from "@dblimp/core/containers/grid-container";
import FormContainer from "@dblimp/core/containers/form-container";

import schema from "./articles-list.json";
import "./style.scss";

export interface ArticlesListProps extends JsonRenderComponentProps {
  articles: any[];
  filterFields: any[];
  basePath: string;
  location: any;
  submitColor: string;
  linkColor: string;
  activeColor: string;
  filterFieldsMutation?: (
    name: string,
    conf: Record<string, any>
  ) => undefined | Record<string, any>;
  status?: string;
  disabled?: boolean;
}

export default class ArticlesList extends JsonRenderComponent<ArticlesListProps> {
  static jsClass = "ArticlesList";
  static template = schema;
  static dependencies = { Action, GridContainer, FormContainer };
  static slots: string[] = [];
  static defaultProps = {
    ...JsonRenderComponent.defaultProps,
    childrenIn: undefined,
    filters: [],
    activeColor: "primary",
    submitColor: "secondary",
    linkColor: "primary",
    basePath: "",
  };

  hashArticles?: string;
  classes = ["container-fluid"];
  style = {};
  ready?: ReturnType<typeof setTimeout>;
  timeoutForm?: ReturnType<typeof setTimeout>;

  constructor(props: ArticlesListProps) {
    super(props);
    this.events.push(
      ["location", this.onChangeLocation.bind(this)],
      [`valid.${this.props.name}-panel`, this.onValidFilter.bind(this)],
      [`invalid.${this.props.name}-panel`, this.onInvalidFilter.bind(this)],
      [`change.${this.props.name}-panel`, this.onChangeFilter.bind(this)],
      [`${this.props.name}-panel`, this.onSubmitFilter.bind(this)],
      [`ready.${this.props.name}-panel`, this.onReadyFormFilter.bind(this)],
      [`${this.props.name}-*-link`, this.onNavigate.bind(this)],
      [`resize.${this.props.name}-gridArticles`, this.onResize.bind(this)],
      [`update.${this.props.name}`, this.onUpdate.bind(this)],
      [this.props.name + "-reloadBtn", this.onRefresh.bind(this)]
    );

    Object.assign(this.state, {
      size: {},
      filterFieldNames: [],
      location: this.props.location,
    });
  }

  get childrenIn() {
    return [this.props.name, "children"].join("-");
  }

  componentDidUpdate(prevProps: Partial<ArticlesListProps>, prevState: any) {
    const hashArray = hash(this.props.articles);
    if (hashArray !== this.hashArticles) {
      this.hashArticles = hashArray;
      this.buildArticlesList();
    }
    if (
      this.props.location &&
      prevProps.location !== this.props.location &&
      this.props.location.pathname !== this.state.location?.pathname
    ) {
      this.setState({ location: this.props.location });
    }
  }

  componentWillUnmount(): void {
    clearTimeout(this.ready);
    clearTimeout(this.timeoutForm);
    super.componentWillUnmount();
  }

  onRefresh() {
    eventHandler.dispatch(`refresh.${this.props.name}`);
  }

  onChangeLocation(location: Location) {
    this.setState({ location });
  }

  onValidFilter(data: any) {
    eventHandler.dispatch(`valid.${this.props.name}`, data);
  }

  onInvalidFilter(data: any) {
    eventHandler.dispatch(`invalid.${this.props.name}`, data);
  }

  onChangeFilter(data: any) {
    eventHandler.dispatch(`change.${this.props.name}`, data);
  }

  onSubmitFilter(data: any) {
    eventHandler.dispatch(`submit.${this.props.name}`, data);
  }

  protected currentPath(): string {
    return (
      this.state.location?.pathname ??
      this.props.location?.pathname ??
      this.props.basePath ??
      ""
    );
  }

  onNavigate(payload: any) {
    if (!payload || typeof payload !== "object") return;
    const raw = payload as Record<string, any>;
    const id =
      typeof raw.id === "string"
        ? raw.id
        : typeof raw[this.props.name] === "string"
          ? raw[this.props.name]
          : undefined;
    const info = id ? raw[id] : undefined;
    const escapedName = String(this.props.name ?? "").replace(
      /[.*+?^${}()|[\]\\]/g,
      "\\$&"
    );
    const match =
      id && escapedName ? id.match(new RegExp(`^${escapedName}-(.*)-link$`)) : null;
    const candidate =
      match?.[1] ??
      (info && info.name !== undefined
        ? String(info.name)
        : info && info.id !== undefined
          ? String(info.id)
          : undefined);
    if (candidate === undefined) return;
    eventHandler.dispatch(`${this.props.name}`, {
      [this.props.name]: candidate,
      id,
      article: info,
    });
  }

  onUpdate({ data }: any) {
    if (data !== undefined)
      eventHandler.dispatch(`update.${this.props.name}-panel`, { data });
  }

  onReadyFormFilter() {
    clearTimeout(this.timeoutForm);
    this.timeoutForm = setTimeout(
      () => eventHandler.dispatch(`ready.${this.props.name}`),
      50
    );
  }

  onResize(data: any) {
    this.setState({ size: data });
  }

  buildArticlesList() {
    if (!Array.isArray(this.props.articles)) return;
    const definitions = deepMerge(
      (this.constructor as typeof ArticlesList).template?.definitions || {},
      this.props.definitions
    );
    const filterFieldNames = Object.entries(this.props.filterFields).map(
      ([key, field]: [string, any]) => field.name || key
    );
    this.setState({
      filterFieldNames,
      articles: this.props.articles.map((a, i) => {
        const fallbackName =
          a && typeof a === "object" && a.name !== undefined
            ? a.name
            : a && typeof a === "object" && a.id !== undefined
              ? a.id
              : i;
        return resolveRefs(definitions.line, {
          props: this.props,
          state: this.state,
          data: { name: fallbackName, ...a },
        });
      }),
    });
  }

  mutations(name: string, conf: any) {
    if (
      typeof this.props.filterFieldsMutation === "function" &&
      this.state.filterFieldNames?.includes(name)
    )
      return this.props.filterFieldsMutation(name, conf);
    const id = name.split("-").pop();
    const pathname = this.currentPath();
    switch (id) {
      case "gridArticles": {
        return {
          colClasses:
            pathname === this.props.basePath
              ? conf.listColClasses
              : conf.articleColClasses,
        };
      }
      case "submitBtn": {
        return {
          status: this.props.status,
          disabled: this.props.disabled,
          classes: [conf.classes, `btn-${this.props.submitColor}`],
        };
      }
      case "panel": {
        return {
          active:
            pathname === this.props.basePath ||
            !["xs", "sm"].includes(this.state.size?.breakpoint),
        };
      }
      case "list": {
        return {
          active:
            pathname === this.props.basePath ||
            !["xs", "sm"].includes(this.state.size?.breakpoint),
          content: this.state.articles,
        };
      }
      case "articleView": {
        return {
          active: pathname !== this.props.basePath,
        };
      }
      case "line": {
        const isActive = pathname.split("/").pop() === String(conf.dataName);

        return {
          classes: [
            conf.classes,
            isActive ? `border-${this.props.activeColor}` : null,
          ],
        };
      }
      case "link": {
        return {
          active: pathname.split("/").pop() !== String(conf.dataName),
          classes: [conf.classes, `btn-${this.props.linkColor}`],
        };
      }
      default:
        break;
    }
    return super.mutations(name, conf);
  }

  render() {
    const r = super.render();
    clearTimeout(this.ready);
    return r;
  }
}