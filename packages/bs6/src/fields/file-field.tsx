import React from "react";
import bytes from "bytes";
import {
  defineStyleContract,
  extractNodeString,
  JsonRender,
} from "@dblimp/core";

import Field, { FieldProps, FieldState } from "./field";
import { joinClasses } from "./field-base";

export interface FileFieldProps extends FieldProps {}
export interface FileFieldState extends FieldState {}

export default class FileField<
  TProps extends FileFieldProps = FileFieldProps,
  TState extends FileFieldState = FileFieldState
> extends Field<TProps, TState> {
  static jsClass = "FileField";
  static defaultProps: Partial<FileFieldProps> = {
    ...Field.defaultProps,
    multiple: false,
    format: "base64",
    zip: false,
  };
  static events = {
    ...Field.events,
    zipping: {
      description: "File compression progress",
      payload: { status: "start | percentage | end" },
    },
  };
  static styleContract = defineStyleContract({
    container: "inline-size",
    tokens: { "field-file-gap": "0.25rem" },
    slots: ["root", "label", "control", "error", "message"],
  });

  customJsonRender?: JsonRender;

  constructor(props: TProps) {
    super(props);
    if (props.mutations) {
      const { mutations, ...propsSub } = props;
      this.customJsonRender = new JsonRender(propsSub, mutations);
    }
  }

  get type(): string {
    return "file";
  }

  protected get componentProps(): Record<string, any> | undefined {
    return {
      ...super.componentProps,
      onDragEnter: this.onDragEnter,
      onDragLeave: this.onDragLeave,
      onDrop: this.onDrop,
      onDragOver: this.onDragOver,
      ...(this.props._props || {}),
    };
  }

  onDragOver(e: Event): void {
    e.preventDefault();
    e.stopPropagation();
    this.deleteClasses("drag-over");
  }

  onDragEnter(e: Event): void {
    e.preventDefault();
    e.stopPropagation();
    this.addClasses("drag-over");
  }

  onDragLeave(e: Event): void {
    e.preventDefault();
    e.stopPropagation();
    this.deleteClasses("drag-over");
  }

  onDrop(e: Event): void {
    e.preventDefault();
    e.stopPropagation();
    this.deleteClasses("drag-over");
    const dragEvent = e as unknown as React.DragEvent<HTMLDivElement>;
    const files = dragEvent.dataTransfer?.files;
    const input = this.input.current as HTMLInputElement | null;
    if (files && input) {
      try {
        input.files = files;
      } catch (_error) {
        // Ignore read-only FileList environments.
      }
      this.onChange({
        target: Object.assign(input, {
          files,
          value: Array.from(files)
            .map((file) => file.name)
            .join(", "),
        }),
      } as React.ChangeEvent<HTMLInputElement>);
    }
  }

  isInvalid(value: any = this.state.value): boolean {
    const current = this.input.current as HTMLInputElement | null;
    if (this.props.maxSize && current?.files) {
      const files = Array.from(current.files);
      const error = files.some(
        (file) => file.size > Number(bytes(this.props.maxSize as any, { unit: "B" }))
      );
      if (error) {
        current.setCustomValidity(
          extractNodeString(this.props.errorMessage) || "File too large"
        );
        return true;
      }
    }
    return super.isInvalid(value);
  }

  async onChange(e: React.ChangeEvent<HTMLInputElement>): Promise<void> {
    const { value, files } = e.target;
    const arrayFiles = Array.from(files ?? []);
    const error = this.isInvalid(value);
    if (!arrayFiles.length || error) {
      this.setState(
        { value: [], error, pristine: false, dirty: true } as any,
        () => this.returnData(null)
      );
      return;
    }
    const entries: Array<{ name: string; file: any }> = [];
    const finalResults = await Promise.all(
      arrayFiles.map(async (file) => {
        const readFile = await this.readAs(file, this.props.format);
        entries.push({ name: file.name, file: readFile });
        return readFile;
      })
    );
    this.setState(
      {
        value: entries,
        error,
        pristine: false,
        dirty: true,
      } as any,
      () =>
        this.returnData(
          this.props.multiple ? finalResults : finalResults[0]
        )
    );
  }

  readAs(file: File, format = "base64"): Promise<any> {
    if (!file) return Promise.resolve(null);
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      switch (format) {
        case "base64":
          reader.readAsDataURL(file);
          break;
        case "text":
          reader.readAsText(file);
          break;
        case "zip":
          reader.readAsArrayBuffer(file);
          break;
        case "arrayBuffer":
          reader.readAsArrayBuffer(file);
          break;
        case "blob":
          resolve(file);
          return;
        default:
          reader.readAsText(file);
          break;
      }
      const emitZip = (detail: any) => this.emit("zipping", detail);
      const onFinish = (result: any, error?: Error) => {
        emitZip("end");
        if (error) reject(error);
        else resolve(result);
      };
      const onPercentage = (percentage: number) => emitZip(percentage);
      reader.onload = () => {
        if (format !== "zip") {
          resolve(reader.result);
          return;
        }
        emitZip("start");
        const array = new Uint8Array(reader.result as ArrayBuffer);
        const mode = typeof this.props.zip === "number" ? this.props.zip : 9;
        // Lazy-load lzma only when zip compression is requested; the package
        // entry uses Node-only require/__dirname and breaks browser bundles
        // when imported eagerly.
        import("lzma")
          .then((mod: any) => {
            const lzma = mod.default ?? mod;
            lzma.compress(array, mode, onFinish, onPercentage);
          })
          .catch((error) => {
            emitZip("end");
            reject(error);
          });
      };
      reader.onerror = (error) => reject(error);
    });
  }

  get inputProps(): Record<string, any> {
    const ip = super.inputProps;
    const value = this.state.value;
    const empty = Array.isArray(value) ? !value.length : !value;
    ip.required = ip.required && empty;
    delete ip.value;
    return ip;
  }

  get inputNode(): React.ReactNode {
    const { inline, disabled, readOnly } = this.props;
    const value = this.state.value;
    const links = [value]
      .flat()
      .map((l: any, i: number) => {
        if (!l) return false;
        let nameFile: string;
        if (typeof l === "string") {
          nameFile =
            l.split(/[/\\]/).pop()?.split("?")[0] || l;
        } else {
          nameFile = l.name;
        }
        if (this.customJsonRender) {
          return this.customJsonRender.buildContent({
            name: `${this.props.name}.file.${i}`,
            tag: "span",
            value: l,
            content: nameFile,
          });
        }
        if (typeof l === "string") {
          return React.createElement(
            "a",
            {
              key: `${i}-${nameFile}`,
              href: l,
              target: "_blank",
              rel: "noopener noreferrer",
              className: "dbl-field-file-link",
            },
            nameFile
          );
        }
        return React.createElement(
          "span",
          { key: `${i}-${nameFile}`, className: "dbl-field-file-name" },
          nameFile
        );
      })
      .filter((l) => !!l);

    const inputNode = React.createElement(
      React.Fragment,
      {},
      !(value && (disabled || readOnly))
        ? React.createElement("input", { ...this.inputProps })
        : React.createElement(
            "p",
            { className: "form-control mb-1 disabled" },
            ...links
          ),
      value &&
        !(disabled || readOnly) &&
        React.createElement(
          "p",
          { className: "text-end my-1" },
          React.createElement("small", {}, ...links)
        )
    );
    return inline
      ? React.createElement(
          "div",
          { className: joinClasses("col-auto") },
          inputNode
        )
      : inputNode;
  }

  protected mutateSection(id: string, section: any): any {
    if (id === "root") {
      return {
        _props: {
          onDragEnter: this.onDragEnter,
          onDragLeave: this.onDragLeave,
          onDrop: this.onDrop,
          onDragOver: this.onDragOver,
          ...this.props._props,
        },
      };
    }
    return {};
  }
}
