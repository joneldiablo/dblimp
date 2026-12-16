# @dblimp/editor

Schema-first HTML template editor for DBLimp, wrapping
[TipTap](https://tiptap.dev/) (ProseMirror). It edits basic HTML templates for
emails/messages with clickable `{variables}` (or `{{variables}}`), media
uploads and normalized `eventHandler` events.

## Installation

```bash
yarn add @dblimp/editor @dblimp/core \
  @tiptap/react @tiptap/core @tiptap/pm @tiptap/starter-kit \
  @tiptap/extension-image @tiptap/extension-placeholder \
  @tiptap/extension-text-align @tiptap/extensions
```

## Registration

```ts
import { appCtrl } from "@dblimp/core";
import { editorComponents } from "@dblimp/editor";

appCtrl.init({ components: { ...editorComponents } });
```

## Components

- `TemplateEditor` — standalone WYSIWYG/HTML source editor.
- `TemplateEditorField` — form field wrapper with label, message, required
  validation and `change`/`update`/`invalid` events.

Both are exposed in `editorComponents` (default export). The imperative widget
is wrapped as a schema-first component with `static template`, `events` and a
`styleContract`; the stylesheet is self-contained and works with Bootstrap 5,
Bootstrap 6 or plain CSS.

## Variables

```tsx
<TemplateEditor
  name="emailBody"
  variables={[
    { key: "customer_name", label: "Cliente" },
    { key: "order_id", label: "Pedido" },
  ]}
  variableSyntax="single" // "{key}" or "double" for "{{key}}"
  value="<p>Hola {customer_name}</p>"
/>
```

Variables render as styled chips in the editor and serialize back to clean
tokens (`{key}`) in the emitted HTML. The variables bar inserts a variable node
at the cursor when clicked.

## Media uploads

```tsx
<TemplateEditor
  name="emailBody"
  mediaUploader={async (file, { onProgress }) => {
    onProgress(25);
    const { url } = await api.upload(file);
    onProgress(100);
    return { url, alt: file.name };
  }}
/>
```

Without `mediaUploader`, images are converted to local data URLs using
`FileReader`. Selecting, dropping or pasting accepted files emits:

- `upload.start.<name>` `{ id, file: { name, size, type } }`
- `upload.progress.<name>` `{ id, progress }` (0–100)
- `upload.end.<name>` `{ id, url, media }`
- `upload.error.<name>` `{ id, error }`

Content changes emit `change.<name>` with `{ html, json, text, variables }`;
inserting a variable emits `insertVariable.<name>` with `{ key, label }`.
Incoming updates listen on `update.<name>` with `{ value | html | reset | clear }`.

## Showcase

- `editor/components/template-editor` — variables, media upload, source mode
  and HTML preview.
- `editor/components/template-editor-field` — form field with required
  validation and external update.
