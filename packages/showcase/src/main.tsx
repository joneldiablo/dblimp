import React, { useEffect, useMemo, useRef, useState } from "react";
import { createRoot } from "react-dom/client";

import "./showcase.css";
import { stories, storyById } from "./catalog";
import {
  PACKAGE_LABELS,
  PACKAGE_ORDER,
  type PackageId,
  type StoryAttribute,
  type StoryAttributeType,
  type StoryDescriptor,
} from "./types";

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

const inferAttributeType = (attribute: StoryAttribute): StoryAttributeType => {
  if (attribute.type) return attribute.type;
  if (typeof attribute.default === "boolean") return "boolean";
  if (typeof attribute.default === "number") return "number";
  if (
    attribute.default !== null &&
    typeof attribute.default === "object"
  ) {
    return "json";
  }
  return "string";
};

const defaultsFromAttributes = (
  attributes: StoryAttribute[]
): Record<string, any> => {
  const values: Record<string, any> = {};
  attributes.forEach((attribute) => {
    values[attribute.name] = attribute.default;
  });
  return values;
};

interface LogEntry {
  id: number;
  eventName: string;
  payload: string;
}

function JsonAttributeInput({
  id,
  value,
  placeholder,
  onChange,
}: {
  id: string;
  value: any;
  placeholder?: string;
  onChange: (value: any) => void;
}) {
  const [text, setText] = useState(() =>
    JSON.stringify(value ?? null, null, 2)
  );
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setText(JSON.stringify(value ?? null, null, 2));
    setError(null);
  }, [value]);

  return (
    <div className="showcase-attribute-control">
      <textarea
        id={id}
        data-testid={id}
        className="showcase-attribute-textarea"
        rows={5}
        value={text}
        placeholder={placeholder}
        onChange={(event) => {
          const next = event.target.value;
          setText(next);
          try {
            const parsed = JSON.parse(next);
            setError(null);
            onChange(parsed);
          } catch {
            setError("JSON inválido");
          }
        }}
      />
      {error && (
        <small className="showcase-attribute-error" data-testid={`${id}-error`}>
          {error}
        </small>
      )}
    </div>
  );
}

function AttributeField({
  attribute,
  value,
  onChange,
}: {
  attribute: StoryAttribute;
  value: any;
  onChange: (value: any) => void;
}) {
  const id = `attribute-${attribute.name.replace(/[^a-zA-Z0-9_-]/g, "-")}`;
  const type = inferAttributeType(attribute);
  const label = attribute.label || attribute.name;

  return (
    <div className="showcase-attribute-row" data-attribute={attribute.name}>
      <label htmlFor={id} className="showcase-attribute-label">
        <span>{label}</span>
        <code>{attribute.name}</code>
      </label>
      {attribute.description && (
        <p className="showcase-attribute-description">{attribute.description}</p>
      )}
      {type === "boolean" ? (
        <label className="showcase-attribute-checkbox">
          <input
            id={id}
            data-testid={id}
            type="checkbox"
            checked={!!value}
            onChange={(event) => onChange(event.target.checked)}
          />
          <span>{value ? "true" : "false"}</span>
        </label>
      ) : type === "select" ? (
        <select
          id={id}
          data-testid={id}
          className="showcase-attribute-input"
          value={JSON.stringify(value ?? attribute.default ?? null)}
          onChange={(event) => {
            const encoded = event.target.value;
            const matched = attribute.options?.find(
              (option) => JSON.stringify(option.value) === encoded
            );
            if (matched) {
              onChange(matched.value);
              return;
            }
            try {
              onChange(JSON.parse(encoded));
            } catch {
              onChange(encoded);
            }
          }}
        >
          {(attribute.options ?? []).map((option, index) => (
            <option
              key={`${attribute.name}-${index}`}
              value={JSON.stringify(option.value)}
            >
              {option.label}
            </option>
          ))}
        </select>
      ) : type === "json" ? (
        <JsonAttributeInput
          id={id}
          value={value}
          placeholder={attribute.placeholder}
          onChange={onChange}
        />
      ) : type === "textarea" ? (
        <textarea
          id={id}
          data-testid={id}
          className="showcase-attribute-textarea"
          rows={3}
          value={value ?? ""}
          placeholder={attribute.placeholder}
          onChange={(event) => onChange(event.target.value)}
        />
      ) : type === "range" ? (
        <div className="showcase-attribute-range">
          <input
            id={id}
            data-testid={id}
            type="range"
            min={attribute.min ?? 0}
            max={attribute.max ?? 100}
            step={attribute.step ?? 1}
            value={Number(value ?? attribute.default ?? attribute.min ?? 0)}
            onChange={(event) => onChange(Number(event.target.value))}
          />
          <output>{String(value ?? attribute.default ?? "")}</output>
        </div>
      ) : type === "color" ? (
        <div className="showcase-attribute-color">
          <input
            id={id}
            data-testid={id}
            type="color"
            value={typeof value === "string" && value ? value : "#000000"}
            onChange={(event) => onChange(event.target.value)}
          />
          <code>{String(value ?? "")}</code>
        </div>
      ) : (
        <input
          id={id}
          data-testid={id}
          className="showcase-attribute-input"
          type={type === "number" ? "number" : "text"}
          value={value ?? ""}
          placeholder={attribute.placeholder}
          min={attribute.min}
          max={attribute.max}
          step={attribute.step}
          onChange={(event) => {
            if (type === "number") {
              const raw = event.target.value;
              onChange(raw === "" ? undefined : Number(raw));
            } else {
              onChange(event.target.value);
            }
          }}
        />
      )}
    </div>
  );
}

function ShowcaseApp() {
  const [selectedId, setSelectedId] = useState<string>(initialStoryId);
  const [query, setQuery] = useState("");
  const [width, setWidth] = useState<WidthOption>("full");
  const [reloadKey, setReloadKey] = useState(0);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [previewError, setPreviewError] = useState<string | null>(null);
  const [ready, setReady] = useState(false);
  const [attributesOpen, setAttributesOpen] = useState(false);
  const [attributesByStory, setAttributesByStory] = useState<
    Record<string, StoryAttribute[]>
  >({});
  const [valuesByStory, setValuesByStory] = useState<
    Record<string, Record<string, any>>
  >({});
  const valuesByStoryRef = useRef(valuesByStory);
  const frameRef = useRef<HTMLIFrameElement | null>(null);

  useEffect(() => {
    valuesByStoryRef.current = valuesByStory;
  }, [valuesByStory]);

  const sendAttributesToFrame = (
    storyId: string,
    values: Record<string, any>
  ) => {
    frameRef.current?.contentWindow?.postMessage(
      { type: "dblimp:attributes", storyId, values },
      "*"
    );
  };

  const updateStoryAttributes = (
    storyId: string,
    values: Record<string, any>
  ) => {
    const updated = { ...valuesByStoryRef.current, [storyId]: values };
    valuesByStoryRef.current = updated;
    setValuesByStory(updated);
    sendAttributesToFrame(storyId, values);
  };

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
    setAttributesOpen(false);
  }, [selectedId]);

  useEffect(() => {
    setLogs([]);
    setPreviewError(null);
    setReady(false);
  }, [selectedId, reloadKey]);

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      const data = event.data;
      if (!data || typeof data !== "object" || typeof data.type !== "string") {
        return;
      }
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
      } else if (data.type === "dblimp:meta") {
        const storyId = String(data.storyId || "");
        const attributes: StoryAttribute[] = Array.isArray(data.attributes)
          ? data.attributes
          : [];
        setAttributesByStory((prev) => ({ ...prev, [storyId]: attributes }));
        const existing = valuesByStoryRef.current[storyId];
        if (existing) {
          sendAttributesToFrame(storyId, existing);
        } else {
          const defaults = defaultsFromAttributes(attributes);
          const updated = {
            ...valuesByStoryRef.current,
            [storyId]: defaults,
          };
          valuesByStoryRef.current = updated;
          setValuesByStory(updated);
        }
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
      const packageStories = filtered.filter(
        (story) => story.package === packageId
      );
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
  const selectedAttributes = selectedId
    ? attributesByStory[selectedId] ?? []
    : [];
  const selectedValues = selectedId
    ? valuesByStory[selectedId] ?? defaultsFromAttributes(selectedAttributes)
    : {};

  const groupedAttributes = useMemo(() => {
    const groups = new Map<string, StoryAttribute[]>();
    selectedAttributes.forEach((attribute) => {
      const group = attribute.group || "General";
      const list = groups.get(group) ?? [];
      list.push(attribute);
      groups.set(group, list);
    });
    return Array.from(groups.entries());
  }, [selectedAttributes]);

  const selectStory = (id: string) => {
    setSelectedId(id);
    setReloadKey((n) => n + 1);
  };

  return (
    <div className="showcase-shell">
      <aside className="showcase-sidebar" data-testid="showcase-sidebar">
        <div className="showcase-brand">
          DBLimp Showcase
          <small>
            Schema-first component workbench · {stories.length} stories
          </small>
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
                <span>
                  ({folders.reduce((total, [, list]) => total + list.length, 0)})
                </span>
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
            <h1 data-testid="story-title">
              {selectedStory?.title ?? "No story selected"}
            </h1>
            {selectedStory?.description && <p>{selectedStory.description}</p>}
            {selectedStory?.tags?.length ? (
              <p data-testid="story-tags">
                Tags: {selectedStory.tags.join(", ")}
              </p>
            ) : null}
          </div>
          <div className="showcase-actions">
            <button
              type="button"
              className="showcase-btn showcase-btn-primary"
              data-testid="attributes-button"
              onClick={() => setAttributesOpen(true)}
              disabled={!selectedStory}
            >
              Atributos
              {selectedAttributes.length ? ` (${selectedAttributes.length})` : ""}
            </button>
            <div
              className="showcase-width-group"
              role="group"
              aria-label="Preview width"
            >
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
                ref={frameRef}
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

      {attributesOpen && selectedStory && (
        <div
          className="showcase-modal-backdrop"
          data-testid="attributes-modal"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setAttributesOpen(false);
          }}
        >
          <div
            className="showcase-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="attributes-modal-title"
          >
            <div className="showcase-modal-header">
              <div>
                <h2 id="attributes-modal-title">Atributos</h2>
                <p>
                  {selectedStory.title}{" "}
                  <span className="showcase-modal-id">
                    · {selectedStory.id}
                  </span>
                </p>
              </div>
              <button
                type="button"
                className="showcase-modal-close"
                data-testid="attributes-close"
                aria-label="Cerrar atributos"
                onClick={() => setAttributesOpen(false)}
              >
                ×
              </button>
            </div>
            <div
              className="showcase-modal-body"
              data-testid="attributes-modal-body"
            >
              {selectedAttributes.length === 0 ? (
                <div
                  className="showcase-empty"
                  data-testid="attributes-empty"
                >
                  Esta story no declara atributos editables. Exporta{" "}
                  <code>attributes</code> desde el módulo de la story y recibe
                  los valores por props.
                </div>
              ) : (
                groupedAttributes.map(([group, attributes]) => (
                  <section
                    key={group}
                    className="showcase-attribute-group"
                    data-attribute-group={group}
                  >
                    <h3>{group}</h3>
                    {attributes.map((attribute) => (
                      <AttributeField
                        key={attribute.name}
                        attribute={attribute}
                        value={selectedValues[attribute.name]}
                        onChange={(value) =>
                          updateStoryAttributes(selectedId, {
                            ...selectedValues,
                            [attribute.name]: value,
                          })
                        }
                      />
                    ))}
                  </section>
                ))
              )}
            </div>
            <div className="showcase-modal-footer">
              <button
                type="button"
                className="showcase-btn"
                data-testid="attributes-reset"
                onClick={() =>
                  updateStoryAttributes(
                    selectedId,
                    defaultsFromAttributes(selectedAttributes)
                  )
                }
              >
                Restablecer
              </button>
              <span className="showcase-modal-hint">
                Los cambios se aplican en vivo en el preview.
              </span>
              <button
                type="button"
                className="showcase-btn showcase-btn-primary"
                data-testid="attributes-close-footer"
                onClick={() => setAttributesOpen(false)}
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <ShowcaseApp />
  </React.StrictMode>
);
