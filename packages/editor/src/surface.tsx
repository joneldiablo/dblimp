import React, {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { EditorContent, useEditor, type Editor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";
import Placeholder from "@tiptap/extension-placeholder";
import TextAlign from "@tiptap/extension-text-align";

import {
  extractVariableKeysFromHtml,
  extractVariableKeysFromJson,
  formatVariableToken,
  getVariableDelimiters,
  hydrateTemplateHtml,
  matchesAccept,
  readFileAsDataUrl,
  serializeTemplateHtml,
  type MediaUploader,
  type TemplateEditorChangeDetail,
  type TemplateUploadDetail,
  type TemplateVariable,
  type TemplateVariableSyntax,
  type VariableDelimiters,
} from "./html-utils";
import { getFilesFromList, joinClasses, toCssSize } from "./utils";
import VariableNode from "./variable-node";

export interface TemplateEditorSurfaceProps {
  name: string;
  value: string;
  variables: TemplateVariable[];
  variableSyntax: TemplateVariableSyntax;
  mediaUploader?: MediaUploader;
  accept: string;
  multiple: boolean;
  placeholder: string;
  disabled: boolean;
  readOnly: boolean;
  minHeight?: number | string;
  maxHeight?: number | string;
  toolbar: boolean;
  variableBar: boolean;
  allowSourceMode: boolean;
  toolbarClasses?: string;
  contentClasses?: string;
  editorClasses?: string;
  onChange: (detail: TemplateEditorChangeDetail) => void;
  onUploadEvent: (detail: TemplateUploadDetail) => void;
  onInsertVariable: (variable: TemplateVariable) => void;
  onReady?: (editor: Editor | null) => void;
  onFocus?: () => void;
}

type UploadState = {
  phase: "idle" | "uploading" | "done" | "error";
  filename?: string;
  progress?: number;
  error?: string;
};

export function TemplateEditorSurface({
  name,
  value,
  variables,
  variableSyntax,
  mediaUploader,
  accept,
  multiple,
  placeholder,
  disabled,
  readOnly,
  minHeight,
  maxHeight,
  toolbar,
  variableBar,
  allowSourceMode,
  toolbarClasses,
  contentClasses,
  editorClasses,
  onChange,
  onUploadEvent,
  onInsertVariable,
  onReady,
  onFocus,
}: TemplateEditorSurfaceProps) {
  const delimiters: VariableDelimiters = getVariableDelimiters(variableSyntax);
  const delimitersRef = useRef(delimiters);
  delimitersRef.current = delimiters;
  const variablesRef = useRef(variables);
  variablesRef.current = variables;
  const mediaUploaderRef = useRef(mediaUploader);
  mediaUploaderRef.current = mediaUploader;
  const acceptRef = useRef(accept);
  acceptRef.current = accept;
  const callbacksRef = useRef({
    onChange,
    onUploadEvent,
    onInsertVariable,
    onReady,
    onFocus,
  });
  callbacksRef.current = {
    onChange,
    onUploadEvent,
    onInsertVariable,
    onReady,
    onFocus,
  };
  const editorRef = useRef<Editor | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const lastEmittedHtmlRef = useRef<string>("");
  const applyingExternalRef = useRef(false);
  const [sourceMode, setSourceMode] = useState(false);
  const [sourceValue, setSourceValue] = useState(value);
  const [linkPanelOpen, setLinkPanelOpen] = useState(false);
  const [linkUrl, setLinkUrl] = useState("");
  const [uploadState, setUploadState] = useState<UploadState>({ phase: "idle" });

  const emitUpload = (
    phase: TemplateUploadDetail["phase"],
    id: string,
    file: File,
    extra: Partial<TemplateUploadDetail> = {}
  ) => {
    callbacksRef.current.onUploadEvent({
      phase,
      id,
      file: { name: file.name, size: file.size, type: file.type },
      ...extra,
    });
  };

  const uploadFile = useCallback(async (file: File) => {
    const id = `${name}-media-${Date.now()}-${Math.random()
      .toString(36)
      .slice(2, 7)}`;
    emitUpload("start", id, file);
    setUploadState({
      phase: "uploading",
      filename: file.name,
      progress: 0,
    });
    try {
      const uploader = mediaUploaderRef.current;
      let result: any;
      if (uploader) {
        result = await uploader(file, {
          fileName: file.name,
          onProgress: (percent) => {
            const progress = Math.max(0, Math.min(100, Math.round(percent)));
            setUploadState({
              phase: "uploading",
              filename: file.name,
              progress,
            });
            emitUpload("progress", id, file, { progress });
          },
        });
      } else {
        result = { url: await readFileAsDataUrl(file), alt: file.name };
      }
      const media =
        typeof result === "string"
          ? { url: result, alt: file.name }
          : result;
      if (!media || !media.url) {
        throw new Error("Media uploader did not return a URL");
      }
      const editor = editorRef.current;
      if (editor) {
        editor
          .chain()
          .focus()
          .setImage({
            src: media.url,
            alt: media.alt ?? file.name,
            title: media.title,
            width: typeof media.width === "number" ? media.width : undefined,
            height: typeof media.height === "number" ? media.height : undefined,
          })
          .run();
      }
      setUploadState({
        phase: "done",
        filename: file.name,
        progress: 100,
      });
      emitUpload("end", id, file, { url: media.url, media });
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      setUploadState({
        phase: "error",
        filename: file.name,
        error: message,
      });
      emitUpload("error", id, file, { error: message });
    }
  }, [name]);

  const uploadFiles = useCallback(
    async (files: File[]) => {
      for (const file of files) {
        // eslint-disable-next-line no-await-in-loop
        await uploadFile(file);
      }
    },
    [uploadFile]
  );

  const editor = useEditor(
    {
      editable: !disabled && !readOnly,
      content: hydrateTemplateHtml(value, delimiters, variables),
      extensions: [
        StarterKit.configure({
          heading: { levels: [1, 2, 3] },
          link: { openOnClick: false, autolink: true },
        }),
        Image.configure({ inline: false, allowBase64: true }),
        TextAlign.configure({ types: ["heading", "paragraph"] }),
        Placeholder.configure({ placeholder }),
        VariableNode.configure({ delimiters }),
      ],
      shouldRerenderOnTransaction: true,
      editorProps: {
        attributes: {
          class: joinClasses(
            "dbl-template-editor-content",
            editorClasses,
            contentClasses
          ),
          "data-testid": `${name}-content`,
          role: "textbox",
          "aria-multiline": "true",
          "aria-label": "Template editor",
          spellcheck: "false",
        },
        handleDrop: (_view, event) => {
          const files = getFilesFromList(event.dataTransfer?.files).filter(
            (file) => matchesAccept(file, acceptRef.current)
          );
          if (!files.length) return false;
          event.preventDefault();
          void uploadFiles(files);
          return true;
        },
        handlePaste: (_view, event) => {
          const files = getFilesFromList(event.clipboardData?.files).filter(
            (file) => matchesAccept(file, acceptRef.current)
          );
          if (!files.length) return false;
          event.preventDefault();
          void uploadFiles(files);
          return true;
        },
      },
      onCreate: ({ editor: current }) => {
        editorRef.current = current;
        const html = serializeTemplateHtml(
          current.getHTML(),
          delimitersRef.current
        );
        lastEmittedHtmlRef.current = html;
        setSourceValue(html);
        callbacksRef.current.onReady?.(current);
      },
      onUpdate: ({ editor: current }) => {
        if (applyingExternalRef.current) return;
        const html = serializeTemplateHtml(
          current.getHTML(),
          delimitersRef.current
        );
        const json = current.getJSON();
        lastEmittedHtmlRef.current = html;
        setSourceValue(html);
        callbacksRef.current.onChange({
          html,
          json,
          text: current.getText(),
          variables: extractVariableKeysFromJson(json),
        });
      },
      onFocus: () => callbacksRef.current.onFocus?.(),
    },
    [variableSyntax, placeholder]
  );

  useEffect(() => {
    if (editor) {
      editorRef.current = editor;
      editor.setEditable(!disabled && !readOnly);
    }
  }, [editor, disabled, readOnly]);

  useEffect(() => {
    if (!editor) return;
    if (sourceMode) {
      if (value !== lastEmittedHtmlRef.current) {
        lastEmittedHtmlRef.current = value;
        setSourceValue(value);
      }
      return;
    }
    if (value === lastEmittedHtmlRef.current) {
      setSourceValue(value);
      return;
    }
    const current = serializeTemplateHtml(
      editor.getHTML(),
      delimitersRef.current
    );
    if (current === value) {
      lastEmittedHtmlRef.current = value;
      setSourceValue(value);
      return;
    }
    applyingExternalRef.current = true;
    editor.commands.setContent(
      hydrateTemplateHtml(value, delimitersRef.current, variablesRef.current),
      { emitUpdate: false }
    );
    applyingExternalRef.current = false;
    lastEmittedHtmlRef.current = value;
    setSourceValue(value);
  }, [editor, value, sourceMode]);

  const canEdit = !!editor && !disabled && !readOnly;
  const sourceVisible = allowSourceMode && sourceMode;

  const insertVariable = (variable: TemplateVariable) => {
    if (!canEdit || !editor || sourceVisible) return;
    editor
      .chain()
      .focus()
      .insertContent({
        type: "variable",
        attrs: { key: variable.key, label: variable.label ?? variable.key },
      })
      .run();
    callbacksRef.current.onInsertVariable(variable);
  };

  const handleSourceChange = (next: string) => {
    setSourceValue(next);
    lastEmittedHtmlRef.current = next;
    callbacksRef.current.onChange({
      html: next,
      json: editorRef.current?.getJSON() ?? null,
      text: extractVariableKeysFromHtml(next, delimitersRef.current).join(" "),
      variables: extractVariableKeysFromHtml(next, delimitersRef.current),
    });
  };

  const toggleSourceMode = () => {
    if (!allowSourceMode || !editor || !canEdit) return;
    if (!sourceMode) {
      const html = serializeTemplateHtml(
        editor.getHTML(),
        delimitersRef.current
      );
      lastEmittedHtmlRef.current = html;
      setSourceValue(html);
      setSourceMode(true);
      return;
    }
    applyingExternalRef.current = true;
    editor.commands.setContent(
      hydrateTemplateHtml(
        sourceValue,
        delimitersRef.current,
        variablesRef.current
      ),
      { emitUpdate: false }
    );
    applyingExternalRef.current = false;
    setSourceMode(false);
    const html = serializeTemplateHtml(
      editor.getHTML(),
      delimitersRef.current
    );
    const json = editor.getJSON();
    lastEmittedHtmlRef.current = html;
    setSourceValue(html);
    callbacksRef.current.onChange({
      html,
      json,
      text: editor.getText(),
      variables: extractVariableKeysFromJson(json),
    });
  };

  const openLinkPanel = () => {
    if (!canEdit || !editor) return;
    setLinkUrl(editor.getAttributes("link").href || "");
    setLinkPanelOpen((open) => !open);
  };

  const applyLink = () => {
    if (!canEdit || !editor) return;
    const url = linkUrl.trim();
    if (!url) return;
    if (editor.state.selection.empty) {
      editor
        .chain()
        .focus()
        .insertContent({
          type: "text",
          text: url,
          marks: [{ type: "link", attrs: { href: url } }],
        })
        .run();
    } else {
      editor
        .chain()
        .focus()
        .extendMarkRange("link")
        .setLink({ href: url })
        .run();
    }
    setLinkPanelOpen(false);
  };

  const removeLink = () => {
    if (!canEdit || !editor) return;
    editor.chain().focus().extendMarkRange("link").unsetLink().run();
    setLinkPanelOpen(false);
    setLinkUrl("");
  };

  const handleFileInput = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const files = getFilesFromList(event.target.files);
    event.target.value = "";
    if (!files.length) return;
    await uploadFiles(multiple ? files : files.slice(0, 1));
  };

  const run = (fn: (chain: any) => any) => {
    if (!canEdit || !editor) return;
    const chain = (editor.chain().focus() as any);
    fn(chain).run();
  };

  const blockValue = editor?.isActive("heading", { level: 1 })
    ? "h1"
    : editor?.isActive("heading", { level: 2 })
      ? "h2"
      : editor?.isActive("heading", { level: 3 })
        ? "h3"
        : "p";

  const surfaceStyle: React.CSSProperties = {
    ["--dbl-editor-min-height" as any]: toCssSize(minHeight),
    ["--dbl-editor-max-height" as any]: toCssSize(maxHeight),
  };

  const buttonDisabled = !canEdit || sourceVisible;

  const toolbarButton = (
    action: string,
    label: string,
    content: React.ReactNode,
    onClick: () => void,
    active = false,
    title?: string,
    disabledOverride?: boolean
  ) => (
    <button
      key={action}
      type="button"
      className={joinClasses(
        "dbl-template-editor-toolbar-button",
        active ? "is-active" : ""
      )}
      data-testid={`${name}-toolbar-${action}`}
      aria-label={title || label}
      title={title || label}
      aria-pressed={active || undefined}
      disabled={disabledOverride ?? buttonDisabled}
      onMouseDown={(event) => event.preventDefault()}
      onClick={onClick}
    >
      {content}
    </button>
  );

  return (
    <div
      className={joinClasses(
        "dbl-template-editor-surface",
        disabled ? "is-disabled" : "",
        readOnly ? "is-readonly" : "",
        sourceVisible ? "is-source-mode" : ""
      )}
      style={surfaceStyle}
      data-testid={`${name}-surface`}
    >
      {toolbar && (
        <div
          className={joinClasses(
            "dbl-template-editor-toolbar",
            toolbarClasses
          )}
          data-testid={`${name}-toolbar`}
        >
          <select
            className="dbl-template-editor-block-select"
            aria-label="Block type"
            data-testid={`${name}-block`}
            value={blockValue}
            disabled={buttonDisabled}
            onChange={(event) => {
              const next = event.target.value;
              if (next === "p") {
                run((chain) => chain.setParagraph());
              } else {
                run((chain) =>
                  chain.toggleHeading({
                    level: Number(next.slice(1)) as 1 | 2 | 3,
                  })
                );
              }
            }}
          >
            <option value="p">Paragraph</option>
            <option value="h1">Heading 1</option>
            <option value="h2">Heading 2</option>
            <option value="h3">Heading 3</option>
          </select>
          {toolbarButton(
            "bold",
            "Bold",
            <strong>B</strong>,
            () => run((chain) => chain.toggleBold()),
            !!editor?.isActive("bold")
          )}
          {toolbarButton(
            "italic",
            "Italic",
            <em>I</em>,
            () => run((chain) => chain.toggleItalic()),
            !!editor?.isActive("italic")
          )}
          {toolbarButton(
            "underline",
            "Underline",
            <u>U</u>,
            () => run((chain) => chain.toggleUnderline()),
            !!editor?.isActive("underline")
          )}
          {toolbarButton(
            "strike",
            "Strikethrough",
            <s>S</s>,
            () => run((chain) => chain.toggleStrike()),
            !!editor?.isActive("strike")
          )}
          {toolbarButton(
            "code",
            "Inline code",
            "‹›",
            () => run((chain) => chain.toggleCode()),
            !!editor?.isActive("code")
          )}
          {toolbarButton(
            "bullet-list",
            "Bullet list",
            "• List",
            () => run((chain) => chain.toggleBulletList()),
            !!editor?.isActive("bulletList")
          )}
          {toolbarButton(
            "ordered-list",
            "Ordered list",
            "1. List",
            () => run((chain) => chain.toggleOrderedList()),
            !!editor?.isActive("orderedList")
          )}
          {toolbarButton(
            "blockquote",
            "Blockquote",
            "❝",
            () => run((chain) => chain.toggleBlockquote()),
            !!editor?.isActive("blockquote")
          )}
          {toolbarButton(
            "code-block",
            "Code block",
            "Code",
            () => run((chain) => chain.toggleCodeBlock()),
            !!editor?.isActive("codeBlock")
          )}
          {toolbarButton(
            "horizontal-rule",
            "Horizontal rule",
            "―",
            () => run((chain) => chain.setHorizontalRule())
          )}
          {toolbarButton(
            "align-left",
            "Align left",
            "↤",
            () => run((chain) => chain.setTextAlign("left")),
            !!editor?.isActive({ textAlign: "left" })
          )}
          {toolbarButton(
            "align-center",
            "Align center",
            "↔",
            () => run((chain) => chain.setTextAlign("center")),
            !!editor?.isActive({ textAlign: "center" })
          )}
          {toolbarButton(
            "align-right",
            "Align right",
            "↦",
            () => run((chain) => chain.setTextAlign("right")),
            !!editor?.isActive({ textAlign: "right" })
          )}
          {toolbarButton("link", "Link", "Link", openLinkPanel, linkPanelOpen)}
          {toolbarButton(
            "image",
            "Insert image",
            "Image",
            () => {
              if (!buttonDisabled) fileInputRef.current?.click();
            }
          )}
          {toolbarButton(
            "undo",
            "Undo",
            "↶",
            () => run((chain) => chain.undo())
          )}
          {toolbarButton(
            "redo",
            "Redo",
            "↷",
            () => run((chain) => chain.redo())
          )}
          {allowSourceMode &&
            toolbarButton(
              "source",
              sourceVisible ? "Visual mode" : "HTML source",
              sourceVisible ? "Visual" : "HTML",
              toggleSourceMode,
              sourceVisible,
              undefined,
              !canEdit
            )}
        </div>
      )}

      {linkPanelOpen && (
        <div
          className="dbl-template-editor-link-panel"
          data-testid={`${name}-link-panel`}
        >
          <input
            type="url"
            className="dbl-template-editor-link-input"
            data-testid={`${name}-link-input`}
            aria-label="Link URL"
            placeholder="https://..."
            value={linkUrl}
            onChange={(event) => setLinkUrl(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                event.preventDefault();
                applyLink();
              } else if (event.key === "Escape") {
                setLinkPanelOpen(false);
              }
            }}
          />
          <button
            type="button"
            className="dbl-template-editor-link-apply"
            data-testid={`${name}-link-apply`}
            onClick={applyLink}
          >
            Aplicar
          </button>
          <button
            type="button"
            className="dbl-template-editor-link-remove"
            data-testid={`${name}-link-remove`}
            onClick={removeLink}
          >
            Quitar
          </button>
          <button
            type="button"
            className="dbl-template-editor-link-cancel"
            onClick={() => setLinkPanelOpen(false)}
          >
            Cancelar
          </button>
        </div>
      )}

      {variableBar && variables.length > 0 && (
        <div
          className="dbl-template-editor-variables"
          data-testid={`${name}-variables`}
          aria-label="Template variables"
        >
          <span className="dbl-template-editor-variables-label">Variables</span>
          <div className="dbl-template-editor-variable-list">
            {variables.map((variable) => (
              <button
                key={variable.key}
                type="button"
                className="dbl-template-editor-variable-chip"
                data-testid={`${name}-variable-${variable.key}`}
                data-variable-key={variable.key}
                title={variable.description || variable.label || variable.key}
                disabled={buttonDisabled}
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => insertVariable(variable)}
              >
                <span>{variable.label || variable.key}</span>
                <code>{formatVariableToken(variable.key, delimiters)}</code>
              </button>
            ))}
          </div>
        </div>
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept={accept}
        multiple={multiple}
        className="dbl-template-editor-file-input"
        data-testid={`${name}-media-input`}
        onChange={handleFileInput}
      />

      <div
        className={joinClasses(
          "dbl-template-editor-mount",
          sourceVisible ? "d-none" : ""
        )}
      >
        {editor ? <EditorContent editor={editor} /> : null}
      </div>

      {sourceVisible && (
        <textarea
          className="dbl-template-editor-source"
          data-testid={`${name}-source`}
          aria-label="HTML source"
          spellCheck={false}
          disabled={disabled || readOnly}
          value={sourceValue}
          onChange={(event) => handleSourceChange(event.target.value)}
        />
      )}

      {uploadState.phase !== "idle" && (
        <div
          className={joinClasses(
            "dbl-template-editor-upload-status",
            `is-${uploadState.phase}`
          )}
          data-phase={uploadState.phase}
          data-testid={`${name}-upload-status`}
          role={uploadState.phase === "error" ? "alert" : "status"}
        >
          {uploadState.phase === "uploading" &&
            `Subiendo ${uploadState.filename ?? "archivo"}… ${
              uploadState.progress ?? 0
            }%`}
          {uploadState.phase === "done" &&
            `Media cargada: ${uploadState.filename ?? ""}`}
          {uploadState.phase === "error" &&
            `Error al subir ${uploadState.filename ?? "archivo"}: ${
              uploadState.error ?? ""
            }`}
        </div>
      )}
    </div>
  );
}
