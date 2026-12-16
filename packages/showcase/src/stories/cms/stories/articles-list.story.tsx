import { useEffect, useState } from "react";
import { MemoryRouter, useLocation, useNavigate } from "react-router-dom";

import { ArticlesList } from "@dblimp/cms";

import type { StoryAttribute } from "../../../types";
import { DEMO_ARTICLES } from "../fixtures";
import "../register";

export const events = ["articles", "ready.articles", "submit.articles"];

const COLOR_OPTIONS = [
  { label: "Primary", value: "primary" },
  { label: "Secondary", value: "secondary" },
  { label: "Success", value: "success" },
  { label: "Danger", value: "danger" },
  { label: "Warning", value: "warning" },
  { label: "Info", value: "info" },
  { label: "Dark", value: "dark" },
];

const DEFAULT_FILTER_FIELDS = [
  {
    name: "search",
    type: "Field",
    label: "Buscar",
    placeholder: "Buscar artículo",
  },
];

export const attributes: StoryAttribute[] = [
  {
    name: "title",
    label: "Título",
    type: "string",
    default: "ArticlesList",
    group: "General",
    description: "Encabezado visible del demo.",
  },
  {
    name: "articles",
    label: "Artículos",
    type: "json",
    default: DEMO_ARTICLES,
    group: "Datos",
    description: "Listado de artículos (id, label, description).",
  },
  {
    name: "filterFields",
    label: "Campos de filtro",
    type: "json",
    default: DEFAULT_FILTER_FIELDS,
    group: "Datos",
    description: "Definición JSON de los campos del formulario de filtro.",
  },
  {
    name: "basePath",
    label: "Ruta base",
    type: "string",
    default: "/blog",
    group: "Navegación",
    description: "Ruta base usada para listar o abrir un artículo.",
  },
  {
    name: "submitColor",
    label: "Color submit",
    type: "select",
    default: "secondary",
    options: COLOR_OPTIONS,
    group: "Estilos",
    description: "Color Bootstrap del botón de búsqueda.",
  },
  {
    name: "linkColor",
    label: "Color enlace",
    type: "select",
    default: "primary",
    options: COLOR_OPTIONS,
    group: "Estilos",
    description: "Color Bootstrap de los enlaces de artículo.",
  },
  {
    name: "activeColor",
    label: "Color activo",
    type: "select",
    default: "primary",
    options: COLOR_OPTIONS,
    group: "Estilos",
    description: "Color Bootstrap del borde del artículo activo.",
  },
];

function ArticlesListDemo(props: Record<string, any>) {
  const {
    title = "ArticlesList",
    articles: articlesProp = DEMO_ARTICLES,
    filterFields: filterFieldsProp = DEFAULT_FILTER_FIELDS,
    basePath = "/blog",
    submitColor = "secondary",
    linkColor = "primary",
    activeColor = "primary",
  } = props;

  const location = useLocation();
  const navigate = useNavigate();
  const articlesSource = Array.isArray(articlesProp)
    ? articlesProp
    : DEMO_ARTICLES;
  const filterFields = Array.isArray(filterFieldsProp)
    ? filterFieldsProp
    : DEFAULT_FILTER_FIELDS;
  const articlesKey = JSON.stringify(articlesSource);
  const filterFieldsKey = JSON.stringify(filterFields);
  const [articles, setArticles] = useState<any[]>(() => [...articlesSource]);
  const [refreshKey, setRefreshKey] = useState(0);
  const slug = decodeURIComponent(
    location.pathname.split("/").filter(Boolean).pop() ?? ""
  );
  const selectedIndex = articlesSource.findIndex((article: any, index: number) => {
    const key = String(article?.name ?? article?.id ?? index);
    return key === slug || String(index) === slug;
  });
  const selectedArticle =
    selectedIndex >= 0 ? articlesSource[selectedIndex] : null;

  // ArticlesList builds its cards on componentDidUpdate, so trigger one
  // fixture update after mount / attribute changes.
  useEffect(() => {
    const timer = setTimeout(() => setArticles([...articlesSource]), 40);
    return () => clearTimeout(timer);
  }, [articlesKey, filterFieldsKey]);

  return (
    <div data-testid="story-cms" className="p-3">
      <div className="d-flex align-items-center justify-content-between mb-3">
        <h5 className="mb-0">{title}</h5>
        <button
          type="button"
          className="btn btn-sm btn-outline-primary"
          data-testid="articles-refresh-fixture"
          onClick={() => {
            setArticles([...articlesSource]);
            setRefreshKey((k) => k + 1);
          }}
        >
          Recargar fixture ({refreshKey})
        </button>
      </div>
      <div className="border rounded p-2">
        <ArticlesList
          key={filterFieldsKey}
          name="articles"
          articles={articles}
          filterFields={filterFields}
          basePath={basePath}
          location={location}
          navigate={navigate}
          submitColor={submitColor}
          linkColor={linkColor}
          activeColor={activeColor}
        >
          {selectedArticle ? (
            <div className="p-2" data-testid="article-view-content">
              <h4 className="mb-2">{selectedArticle.label}</h4>
              <p className="mb-0 text-body-secondary">
                {selectedArticle.description}
              </p>
            </div>
          ) : null}
        </ArticlesList>
      </div>
    </div>
  );
}

export default function ArticlesListStory(props: Record<string, any> = {}) {
  return (
    <MemoryRouter initialEntries={["/blog"]}>
      <ArticlesListDemo {...props} />
    </MemoryRouter>
  );
}
