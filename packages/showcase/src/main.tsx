import React, { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";

import "./showcase.css";
import { stories, storyById } from "./catalog";
import { PACKAGE_LABELS, PACKAGE_ORDER, type PackageId, type StoryDescriptor } from "./types";

type WidthOption = "full" | 360 | 480 | 768 | 1024;
const WIDTH_OPTIONS: WidthOption[] = [360, 480, 768, 1024, "full"];
const slug = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

function getHashStoryId(): string {
  return window.location.hash.replace(/^#\/?/, "");
}

function initialStoryId(): string {
  const fromHash = getHashStoryId();
  return (storyById(fromHash) ? fromHash : stories[0]?.id) || "";
}

interface LogEntry {
  id: number;
  eventName: string;
  payload: string;
}

function ShowcaseApp() {
  const [selectedId, setSelectedId] = useState<string>(initialStoryId);
  const [query, setQuery] = useState("");
  const [width, setWidth] = useState<WidthOption>("full");
  const [reloadKey, setReloadKey] = useState(0);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [previewError, setPreviewError] = useState<string | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const onHashChange = () => {
      const id = getHashStoryId();
      if (storyById(id)) setSelectedId(id);
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  useEffect(() => {
    if (!selectedId) return;
    const target = `#${selectedId}`;
    if (window.location.hash !== target) {
      window.history.replaceState(null, "", target);
    }
  }, [selectedId]);

  useEffect(() => {
    setLogs([]);
    setPreviewError(null);
    setReady(false);
  }, [selectedId, reloadKey]);

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      const data = event.data;
      if (!data || typeof data !== "object" || typeof data.type !== "string") return;
      if (data.type === "dblimp:event") {
        setLogs((prev) => [
          ...prev.slice(-199),
          {
            id: Date.now() + Math.random(),
            eventName: String(data.eventName),
            payload: JSON.stringify(data.payload),
          },
        ]);
      } else if (data.type === "dblimp:error") {
        setPreviewError(String(data.message || "Unknown preview error"));
      } else if (data.type === "dblimp:ready") {
        setReady(true);
      }
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  const grouped = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    const filtered = normalizedQuery
      ? stories.filter((story) =>
          [story.id, story.title, story.folder, story.package, ...(story.tags ?? [])]
            .join(" ")
            .toLowerCase()
            .includes(normalizedQuery)
        )
      : stories;

    return PACKAGE_ORDER.map((packageId) => {
      const packageStories = filtered.filter((story) => story.package === packageId);
      const folders = new Map<string, StoryDescriptor[]>();
      packageStories.forEach((story) => {
        const list = folders.get(story.folder) ?? [];
        list.push(story);
        folders.set(story.folder, list);
      });
      return {
        packageId,
        label: PACKAGE_LABELS[packageId],
        folders: Array.from(folders.entries()),
      };
    }).filter((group) => group.folders.length > 0);
  }, [query]);

  const selectedStory = selectedId ? storyById(selectedId) : undefined;

  const selectStory = (id: string) => {
    setSelectedId(id);
    setReloadKey((n) => n + 1);
  };

  return (
    <div className="showcase-shell">
      <aside className="showcase-sidebar" data-testid="showcase-sidebar">
        <div className="showcase-brand">
          DBLimp Showcase
          <small>Schema-first component workbench · {stories.length} stories</small>
        </div>
        <input
          className="showcase-search"
          type="search"
          placeholder="Search components, folders, tags…"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          data-testid="story-search"
        />
        <div className="showcase-tree">
          {grouped.map(({ packageId, label, folders }) => (
            <details
              key={packageId}
              open
              data-testid={`package-${packageId}`}
              data-package={packageId}
            >
              <summary className="package-summary">
                {label}
                <span>({folders.reduce((total, [, list]) => total + list.length, 0)})</span>
              </summary>
              {folders.map(([folder, folderStories]) => (
                <details
                  key={folder}
                  open
                  data-testid={`folder-${packageId}-${slug(folder)}`}
                >
                  <summary className="folder-summary">{folder}</summary>
                  <ul className="story-list">
                    {folderStories.map((story) => (
                      <li key={story.id}>
                        <button
                          type="button"
                          className={`story-link${story.id === selectedId ? " is-active" : ""}`}
                          data-testid={`story-${story.id.replace(/\//g, "-")}`}
                          data-story-id={story.id}
                          data-package={packageId}
                          onClick={() => selectStory(story.id)}
                        >
                          {story.title}
                        </button>
                      </li>
                    ))}
                  </ul>
                </details>
              ))}
            </details>
          ))}
          {grouped.length === 0 && (
            <div className="showcase-empty">No stories match “{query}”.</div>
          )}
        </div>
      </aside>

      <main className="showcase-main">
        <header className="showcase-toolbar">
          <div className="showcase-story-info">
            {selectedStory && (
              <div className="showcase-breadcrumb" data-testid="story-breadcrumb">
                {PACKAGE_LABELS[selectedStory.package as PackageId]} /{" "}
                {selectedStory.folder}
              </div>
            )}
            <h1 data-testid="story-title">{selectedStory?.title ?? "No story selected"}</h1>
            {selectedStory?.description && <p>{selectedStory.description}</p>}
            {selectedStory?.tags?.length ? (
              <p data-testid="story-tags">Tags: {selectedStory.tags.join(", ")}</p>
            ) : null}
          </div>
          <div className="showcase-actions">
            <div className="showcase-width-group" role="group" aria-label="Preview width">
              {WIDTH_OPTIONS.map((option) => (
                <button
                  key={String(option)}
                  type="button"
                  className={width === option ? "is-active" : ""}
                  data-testid={`width-${String(option)}`}
                  onClick={() => setWidth(option)}
                >
                  {option === "full" ? "Full" : `${option}px`}
                </button>
              ))}
            </div>
            <button
              type="button"
              className="showcase-btn"
              data-testid="reload-preview"
              onClick={() => setReloadKey((n) => n + 1)}
            >
              Reload
            </button>
            {selectedStory && (
              <a
                className="showcase-btn"
                data-testid="open-preview"
                href={`/preview.html?story=${encodeURIComponent(selectedStory.id)}`}
                target="_blank"
                rel="noreferrer"
              >
                Open preview
              </a>
            )}
            <span
              className="showcase-btn"
              data-testid="preview-status"
              data-ready={ready ? "true" : "false"}
            >
              {previewError ? "Error" : ready ? "Ready" : "Loading"}
            </span>
          </div>
        </header>

        {previewError && (
          <div className="showcase-error-banner" data-testid="preview-error">
            {previewError}
          </div>
        )}

        <div className="showcase-stage-wrap">
          {selectedStory ? (
            <div
              className="showcase-stage"
              data-testid="preview-stage"
              style={{
                width: width === "full" ? "100%" : `${width}px`,
                maxWidth: "100%",
              }}
            >
              <iframe
                key={`${selectedStory.id}-${reloadKey}`}
                className="showcase-preview-frame"
                data-testid="preview-frame"
                title={`Preview: ${selectedStory.title}`}
                src={`/preview.html?story=${encodeURIComponent(selectedStory.id)}`}
              />
            </div>
          ) : (
            <div className="showcase-empty">Select a story from the sidebar.</div>
          )}
        </div>

        <section className="showcase-events" data-testid="event-log">
          <div className="showcase-events-header">
            <span>Event bus log ({logs.length})</span>
            <button
              type="button"
              className="showcase-btn"
              data-testid="clear-events"
              onClick={() => setLogs([])}
            >
              Clear
            </button>
          </div>
          <div className="showcase-events-list">
            {logs.length === 0 ? (
              <div className="showcase-empty">No events emitted yet.</div>
            ) : (
              logs.map((entry) => (
                <div
                  key={entry.id}
                  className="showcase-event-entry"
                  data-testid="event-entry"
                  data-event-name={entry.eventName}
                >
                  <code>{entry.eventName}</code>
                  <span>{entry.payload}</span>
                </div>
              ))
            )}
          </div>
        </section>
      </main>
    </div>
  );
}

createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <ShowcaseApp />
  </React.StrictMode>
);
