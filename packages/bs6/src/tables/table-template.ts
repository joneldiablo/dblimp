import type { ComponentTemplateSchema } from "@dblimp/core";

/**
 * Schema-first shell for the Table primitive. Dynamic rows, cells and header
 * cells are produced by the Table mutations hook, while the semantic table
 * structure lives in this JSON template.
 */
export const tableTemplate: ComponentTemplateSchema = {
  view: {
    root: {
      name: ["$props/name", "root"],
      tag: false,
      wrapper: false,
      content: {
        table: {
          name: ["$props/name", "table"],
          tag: "table",
          classes: "table",
          content: {
            thead: {
              name: ["$props/name", "thead"],
              tag: "thead",
            },
            tbody: {
              name: ["$props/name", "tbody"],
              tag: "tbody",
            },
            tfoot: {
              name: ["$props/name", "tfoot"],
              tag: "tfoot",
            },
          },
        },
      },
    },
  },
  definitions: {},
};

export default tableTemplate;
