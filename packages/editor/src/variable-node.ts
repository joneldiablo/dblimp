import { mergeAttributes, Node } from "@tiptap/core";
import type { VariableDelimiters } from "./html-utils";
import { formatVariableToken } from "./html-utils";

export interface VariableNodeOptions {
  delimiters: VariableDelimiters;
}

/**
 * Inline atom node representing a template variable (e.g. `{customer_name}`).
 * It renders as a styled chip inside the editor while serializing/parsing both
 * our `span[data-dbl-variable]` wrapper and plain `{key}` text tokens.
 */
export const VariableNode = Node.create<VariableNodeOptions>({
  name: "variable",
  group: "inline",
  inline: true,
  atom: true,
  selectable: true,
  draggable: false,

  addOptions() {
    return { delimiters: ["{", "}"] };
  },

  addAttributes() {
    return {
      key: {
        default: null,
        parseHTML: (element: HTMLElement) =>
          element.getAttribute("data-dbl-variable") ||
          element.textContent?.trim() ||
          "",
        renderHTML: (attributes: Record<string, any>) =>
          attributes.key ? { "data-dbl-variable": attributes.key } : {},
      },
      label: {
        default: null,
        parseHTML: (element: HTMLElement) =>
          element.getAttribute("data-dbl-variable-label") || null,
        renderHTML: (attributes: Record<string, any>) =>
          attributes.label
            ? { "data-dbl-variable-label": attributes.label }
            : {},
      },
    };
  },

  parseHTML() {
    return [
      {
        tag: "span[data-dbl-variable]",
        getAttrs: (element: HTMLElement) => ({
          key:
            element.getAttribute("data-dbl-variable") ||
            element.textContent?.trim() ||
            "",
          label: element.getAttribute("data-dbl-variable-label") || null,
        }),
      },
    ];
  },

  renderHTML({ node, HTMLAttributes }) {
    const key = String(node.attrs.key ?? "");
    const label = String(node.attrs.label ?? "");
    const token = formatVariableToken(key, this.options.delimiters);
    return [
      "span",
      mergeAttributes(
        {
          class: "dbl-template-variable",
          title: label && label !== key ? `${label} (${token})` : token,
          contenteditable: "false",
        },
        HTMLAttributes
      ),
      token,
    ];
  },

  renderText({ node }) {
    return formatVariableToken(
      String(node.attrs.key ?? ""),
      this.options.delimiters
    );
  },
});

export default VariableNode;
