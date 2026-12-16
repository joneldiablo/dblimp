export interface TemplateVariable {
  key: string;
  label?: string;
  description?: string;
  group?: string;
}

export type TemplateVariableInput = string | TemplateVariable;
export type TemplateVariableSyntax = "single" | "double";
export type VariableDelimiters = [string, string];

export interface TemplateEditorChangeDetail {
  html: string;
  json: any;
  text: string;
  variables: string[];
}

export interface TemplateUploadFileInfo {
  name: string;
  size: number;
  type: string;
}

export interface TemplateUploadDetail {
  phase: "start" | "progress" | "end" | "error";
  id: string;
  file: TemplateUploadFileInfo;
  progress?: number;
  url?: string;
  media?: MediaUploadResult;
  error?: string;
}

export interface MediaUploadResult {
  url: string;
  alt?: string;
  title?: string;
  width?: number | string;
  height?: number | string;
  [key: string]: any;
}

export interface MediaUploadContext {
  onProgress: (percent: number) => void;
  fileName: string;
}

export type MediaUploader = (
  file: File,
  context: MediaUploadContext
) => Promise<MediaUploadResult | string> | MediaUploadResult | string;

export const normalizeVariables = (
  input?: TemplateVariableInput[] | null
): TemplateVariable[] => {
  if (!Array.isArray(input)) return [];
  const seen = new Set<string>();
  const out: TemplateVariable[] = [];
  input.forEach((raw) => {
    const variable: TemplateVariable =
      typeof raw === "string"
        ? { key: raw, label: raw }
        : raw && typeof raw === "object"
          ? { ...raw, key: String(raw.key ?? ""), label: raw.label ?? raw.key }
          : { key: "" };
    if (!variable.key || seen.has(variable.key)) return;
    seen.add(variable.key);
    out.push(variable);
  });
  return out;
};

export const getVariableDelimiters = (
  syntax: TemplateVariableSyntax = "single"
): VariableDelimiters =>
  syntax === "double" ? ["{{", "}}"] : ["{", "}"];

export const formatVariableToken = (
  key: string,
  delimiters: VariableDelimiters = ["{", "}"]
): string => `${delimiters[0]}${key}${delimiters[1]}`;

export const escapeRegExp = (value: string): string =>
  value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const variablePattern = (delimiters: VariableDelimiters): RegExp =>
  new RegExp(
    `${escapeRegExp(delimiters[0])}([A-Za-z0-9_.-]+)${escapeRegExp(
      delimiters[1]
    )}`,
    "g"
  );

export const hydrateTemplateHtml = (
  html: string,
  delimiters: VariableDelimiters = ["{", "}"],
  variables: TemplateVariable[] = []
): string => {
  if (!html) return "";
  const lookup = new Map(variables.map((variable) => [variable.key, variable]));
  if (typeof DOMParser === "undefined") {
    return html.replace(variablePattern(delimiters), (token, key) => {
      const label = lookup.get(key)?.label ?? key;
      return `<span class="dbl-template-variable" data-dbl-variable="${key}" data-dbl-variable-label="${label}">${token}</span>`;
    });
  }
  const parser = new DOMParser();
  const doc = parser.parseFromString(
    `<div id="__dbl_template_root">${html}</div>`,
    "text/html"
  );
  const root = doc.getElementById("__dbl_template_root");
  if (!root) return html;
  const walker = doc.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode(node: Node) {
      const parent = node.parentElement;
      if (!parent) return NodeFilter.FILTER_REJECT;
      if (parent.closest("[data-dbl-variable],script,style")) {
        return NodeFilter.FILTER_REJECT;
      }
      return NodeFilter.FILTER_ACCEPT;
    },
  });
  const textNodes: Text[] = [];
  while (walker.nextNode()) textNodes.push(walker.currentNode as Text);
  textNodes.forEach((node) => {
    const text = node.nodeValue ?? "";
    const regex = variablePattern(delimiters);
    if (!regex.test(text)) return;
    regex.lastIndex = 0;
    const fragment = doc.createDocumentFragment();
    let lastIndex = 0;
    let match: RegExpExecArray | null;
    while ((match = regex.exec(text))) {
      if (match.index > lastIndex) {
        fragment.appendChild(
          doc.createTextNode(text.slice(lastIndex, match.index))
        );
      }
      const key = match[1];
      const token = match[0];
      const span = doc.createElement("span");
      span.className = "dbl-template-variable";
      span.setAttribute("data-dbl-variable", key);
      span.setAttribute("data-dbl-variable-label", lookup.get(key)?.label ?? key);
      span.textContent = token;
      fragment.appendChild(span);
      lastIndex = regex.lastIndex;
    }
    if (lastIndex < text.length) {
      fragment.appendChild(doc.createTextNode(text.slice(lastIndex)));
    }
    node.parentNode?.replaceChild(fragment, node);
  });
  return root.innerHTML;
};

export const serializeTemplateHtml = (
  editorHtml: string,
  delimiters: VariableDelimiters = ["{", "}"]
): string => {
  if (!editorHtml) return "";
  if (typeof DOMParser === "undefined") {
    return editorHtml.replace(
      /<span[^>]*data-dbl-variable="([^"]+)"[^>]*>.*?<\/span>/g,
      (_token, key) => formatVariableToken(key, delimiters)
    );
  }
  const parser = new DOMParser();
  const doc = parser.parseFromString(
    `<div id="__dbl_template_root">${editorHtml}</div>`,
    "text/html"
  );
  const root = doc.getElementById("__dbl_template_root");
  if (!root) return editorHtml;
  root.querySelectorAll("span[data-dbl-variable]").forEach((span) => {
    const key = span.getAttribute("data-dbl-variable") || "";
    span.replaceWith(
      doc.createTextNode(formatVariableToken(key, delimiters))
    );
  });
  return root.innerHTML;
};

export const extractVariableKeysFromJson = (doc: any): string[] => {
  const keys: string[] = [];
  const seen = new Set<string>();
  const visit = (node: any): void => {
    if (!node || typeof node !== "object") return;
    if (node.type === "variable" && node.attrs?.key) {
      const key = String(node.attrs.key);
      if (!seen.has(key)) {
        seen.add(key);
        keys.push(key);
      }
    }
    if (Array.isArray(node.content)) node.content.forEach(visit);
  };
  visit(doc);
  return keys;
};

export const extractVariableKeysFromHtml = (
  html: string,
  delimiters: VariableDelimiters = ["{", "}"]
): string[] => {
  const seen = new Set<string>();
  const regex = variablePattern(delimiters);
  let match: RegExpExecArray | null;
  while ((match = regex.exec(html))) seen.add(match[1]);
  return Array.from(seen);
};

export const readFileAsDataUrl = (file: File): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ""));
    reader.onerror = () => reject(reader.error || new Error("File read error"));
    reader.readAsDataURL(file);
  });

export const matchesAccept = (file: File, accept = "image/*"): boolean => {
  if (!accept || accept === "*/*") return true;
  return accept.split(",").some((raw) => {
    const rule = raw.trim().toLowerCase();
    if (!rule) return false;
    if (rule.startsWith(".")) return file.name.toLowerCase().endsWith(rule);
    if (rule.endsWith("/*")) {
      return file.type.toLowerCase().startsWith(rule.slice(0, -1));
    }
    return file.type.toLowerCase() === rule;
  });
};
