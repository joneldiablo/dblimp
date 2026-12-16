import type { StoryDescriptor } from "../../types";

export default [
  {
    id: "editor/components/template-editor",
    package: "editor",
    folder: "Components",
    title: "TemplateEditor",
    description:
      "WYSIWYG HTML template editor (TipTap) with clickable {variables}, basic formatting, media upload events and HTML source mode.",
    tags: ["editor", "wysiwyg", "tiptap", "template", "variables", "media"],
    load: () => import("./stories/template-editor.story"),
  },
  {
    id: "editor/components/template-editor-field",
    package: "editor",
    folder: "Components",
    title: "TemplateEditorField",
    description:
      "Form field wrapper with label, message, validation and external update support.",
    tags: ["editor", "wysiwyg", "field", "validation"],
    load: () => import("./stories/template-editor-field.story"),
  },
] satisfies StoryDescriptor[];
