import { useEffect, useState } from "react";
import { MemoryRouter, useLocation, useNavigate } from "react-router-dom";

import { ArticlesList } from "@dblimp/cms";

import { DEMO_ARTICLES } from "../fixtures";
import "../register";

export const events = ["articles", "ready.articles", "submit.articles"];

function ArticlesListDemo() {
  const location = useLocation();
  const navigate = useNavigate();
  const [articles, setArticles] = useState(DEMO_ARTICLES);
  const [refreshKey, setRefreshKey] = useState(0);

  // ArticlesList builds its cards on componentDidUpdate, so trigger one
  // fixture update after mount.
  useEffect(() => {
    const timer = setTimeout(() => setArticles([...DEMO_ARTICLES]), 40);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div data-testid="story-cms" className="p-3">
      <div className="d-flex align-items-center justify-content-between mb-3">
        <h5 className="mb-0">ArticlesList</h5>
        <button
          type="button"
          className="btn btn-sm btn-outline-primary"
          data-testid="articles-refresh-fixture"
          onClick={() => {
            setArticles([...DEMO_ARTICLES]);
            setRefreshKey((k) => k + 1);
          }}
        >
          Recargar fixture ({refreshKey})
        </button>
      </div>
      <div className="border rounded p-2">
        <ArticlesList
          name="articles"
          articles={articles}
          filterFields={[
            {
              name: "search",
              type: "Field",
              label: "Buscar",
              placeholder: "Buscar artículo",
            },
          ]}
          basePath="/blog"
          location={location}
          navigate={navigate}
          submitColor="secondary"
          linkColor="primary"
          activeColor="primary"
        />
      </div>
    </div>
  );
}

export default function ArticlesListStory() {
  return (
    <MemoryRouter initialEntries={["/blog"]}>
      <ArticlesListDemo />
    </MemoryRouter>
  );
}
