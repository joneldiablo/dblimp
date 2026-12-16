import TemplateEditor from "./editor";
import TemplateEditorField from "./field";

export { default as TemplateEditor } from "./editor";
export {
  TemplateEditorField,
  type TemplateEditorFieldProps,
  type TemplateEditorFieldState,
} from "./field";
export type {
  MediaUploadContext,
  MediaUploader,
  MediaUploadResult,
  TemplateEditorChangeDetail,
  TemplateEditorProps,
  TemplateEditorState,
  TemplateUploadDetail,
  TemplateUploadFileInfo,
  TemplateVariable,
  TemplateVariableInput,
  TemplateVariableOption,
  TemplateVariableSyntax,
} from "./editor";
export {
  extractVariableKeysFromHtml,
  extractVariableKeysFromJson,
  formatVariableToken,
  getVariableDelimiters,
  hydrateTemplateHtml,
  matchesAccept,
  normalizeVariables,
  serializeTemplateHtml,
} from "./html-utils";
export { VariableNode } from "./variable-node";

export const editorComponents = {
  TemplateEditor,
  TemplateEditorField,
};

export default editorComponents;
