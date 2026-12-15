import React, { Component, ReactNode, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import eventHandler from "dbl-utils/event-handler";

import "./preview-base.css";
import { loadPackageCss } from "./package-styles";
import { storyById, stories } from "./catalog";
import type { StoryAttribute, StoryDescriptor, StoryModule } from "./types";

function postToParent(message: Record<string, unknown>) {
  try {
    window.parent?.postMessage(message, "*");
  } catch {
    // parent may not be available when preview.html is opened directly
  }
}

/**
 * Converts arbitrary event payloads (which may contain functions, React
 * elements, DOM nodes or circular references) into a postMessage-safe value.
 */
function sanitizePayload(value: any, seen = new WeakSet<object>(), depth = 0): any {
  if (value === null || value === undefined) return value;
  if (typeof value === "function") return "[Function]";
  if (typeof value === "symbol") return String(value);
  if (typeof value !== "object") return value;
  if (depth > 4) return "[Object]";
  if (seen.has(value)) return "[Circular]";
  seen.add(value);

  if (typeof Element !== "undefined" && value instanceof Element) {
    return `[Element ${value.tagName}]`;
  }
  if (Array.isArray(value)) {
    return value.slice(0, 30).map((item) => sanitizePayload(item, seen, depth + 1));
  }
  const out: Record<string, any> = {};
  Object.entries(value)
    .slice(0, 40)
    .forEach(([key, item]) => {
      out[key] =
        typeof item === "function"
          ? "[Function]"
          : sanitizePayload(item, seen, depth + 1);
    });
  return out;
}

// Mirror all dispatched events to the showcase shell (and keep normal dispatch).
const originalDispatch = eventHandler.dispatch.bind(eventHandler);
(eventHandler as any).dispatch = (eventName: string, ...args: any[]) => {
  postToParent({
    type: "dblimp:event",
    eventName,
    payload: sanitizePayload(args.length > 1 ? args : args[0]),
  });
  return originalDispatch(eventName, ...args);
};

class PreviewErrorBoundary extends Component<
  { storyId?: string; children: ReactNode },
  { error: Error | null }
> {
  state = { error: null as Error | null };

  static getDerivedStateFromError(error: Error) {
    return { error };
  }

  componentDidCatch(error: Error) {
    postToParent({
      type: "dblimp:error",
      storyId: this.props.storyId,
      message: error.message,
    });
  }

  render() {
    if (this.state.error) {
      return (
        <div className="preview-error" data-testid="story-error">
          {this.state.error.message}
        </div>
      );
    }
    return this.props.children;
  }
}

function PreviewApp() {
  const params = new URLSearchParams(window.location.search);
  const requestedId = params.get("story") || "";
  const descriptor: StoryDescriptor | undefined =
    storyById(requestedId) || stories[0];

  const [state, setState] = useState<{
    status: "loading" | "ready" | "error";
    Component?: React.ComponentType<any>;
    schema?: unknown;
    attributes?: StoryAttribute[];
    error?: string;
  }>({
    status: descriptor ? "loading" : "error",
    error: descriptor ? undefined : "No stories registered",
  });
  const [values, setValues] = useState<Record<string, any>>({});

  useEffect(() => {
    if (!descriptor) return;
    let cancelled = false;
    setState({ status: "loading" });

    loadPackageCss(descriptor.package)
      .then(() => descriptor.load())
      .then((mod: StoryModule) => {
        if (cancelled) return;
        const Comp: React.ComponentType<any> | undefined =
          mod.default ||
          (mod.render
            ? function RenderStory(storyProps: Record<string, any>) {
                return <>{mod.render!(storyProps)}</>;
              }
            : undefined);
        if (!Comp) throw new Error(`Story "${descriptor.id}" has no default component`);
        const attributes = Array.isArray(mod.attributes)
          ? mod.attributes
          : [];
        const defaults: Record<string, any> = {};
        attributes.forEach((attribute) => {
          if (attribute.default !== undefined) {
            defaults[attribute.name] = attribute.default;
          }
        });
        setValues(defaults);
        setState({
          status: "ready",
          Component: Comp,
          schema: mod.schema,
          attributes,
        });
        postToParent({
          type: "dblimp:meta",
          storyId: descriptor.id,
          attributes,
        });
        postToParent({
          type: "dblimp:ready",
          storyId: descriptor.id,
          packageId: descriptor.package,
        });
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        const message = err instanceof Error ? err.message : String(err);
        setState({ status: "error", error: message });
        postToParent({ type: "dblimp:error", storyId: descriptor.id, message });
      });

    return () => {
      cancelled = true;
    };
  }, [descriptor?.id]);

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      const data = event.data;
      if (
        !data ||
        typeof data !== "object" ||
        data.type !== "dblimp:attributes" ||
        data.storyId !== descriptor?.id
      ) {
        return;
      }
      if (data.values && typeof data.values === "object") {
        setValues({ ...data.values });
      }
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [descriptor?.id]);

  if (!descriptor) {
    return (
      <div className="preview-error" data-testid="story-error">
        No stories registered.
      </div>
    );
  }

  if (state.status === "error") {
    return (
      <div className="preview-error" data-testid="story-error">
        {state.error}
      </div>
    );
  }

  if (state.status === "loading" || !state.Component) {
    return (
      <div className="preview-status" data-testid="story-loading">
        Loading {descriptor.id}…
      </div>
    );
  }

  const StoryComponent = state.Component;
  return (
    <div
      data-testid="story-container"
      data-story-id={descriptor.id}
      data-package={descriptor.package}
      data-attributes-count={state.attributes?.length ?? 0}
    >
      <PreviewErrorBoundary storyId={descriptor.id}>
        <StoryComponent {...values} />
      </PreviewErrorBoundary>
    </div>
  );
}

document.documentElement.dataset.showcasePreview = "true";
window.addEventListener("error", (event) => {
  postToParent({
    type: "dblimp:error",
    message: event.message || "Unknown window error",
  });
});
window.addEventListener("unhandledrejection", (event) => {
  postToParent({
    type: "dblimp:error",
    message: String(event.reason?.message || event.reason || "Unhandled rejection"),
  });
});

createRoot(document.getElementById("story-root")!).render(<PreviewApp />);
