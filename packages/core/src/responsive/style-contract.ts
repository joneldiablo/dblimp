import type { CSSProperties } from "react";

import {
  BREAKPOINT_ORDER,
  Breakpoint,
  BreakpointMap,
  DEFAULT_BREAKPOINTS,
} from "./breakpoints";

export type ContainerType = "inline-size" | "size";

export interface StyleContractInput {
  /** Enables a CSS query container on the component root. */
  container?: ContainerType | false;
  /** Explicit container name; defaults to `dbl-<componentName>`. */
  containerName?: string;
  /** Breakpoint overrides, in px. */
  breakpoints?: Partial<BreakpointMap>;
  /** Design tokens exposed as CSS custom properties (`--dbl-*`). */
  tokens?: Record<string, string | number | undefined>;
  /** Named style slots exposed by the component (e.g. `root`, `header`, `body`). */
  slots?: string[];
}

export interface StyleContract {
  container: ContainerType | false;
  containerName?: string;
  breakpoints: BreakpointMap;
  tokens: Record<string, string | number>;
  slots: string[];
}

const normalizeTokenName = (token: string): string =>
  token.startsWith("--")
    ? token
    : `--dbl-${token.replace(/^dbl-/, "")}`;

export const sanitizeContainerName = (name: string): string => {
  const sanitized = name.replace(/[^a-zA-Z0-9_-]/g, "-");
  return /^[0-9]/.test(sanitized) ? `dbl-${sanitized}` : sanitized;
};

/**
 * Declares the responsive/style contract for a schema-driven component.
 * Actual responsive CSS is authored with container queries; this metadata
 * documents tokens/slots/breakpoints and gives runtime helpers a single source.
 *
 * @example
 * static styleContract = defineStyleContract({
 *   container: "inline-size",
 *   tokens: { "card-pad": "1rem" },
 *   slots: ["root", "header", "body"],
 * });
 */
export const defineStyleContract = (
  input: StyleContractInput = {}
): StyleContract => {
  const tokens: Record<string, string | number> = {};
  Object.entries(input.tokens ?? {}).forEach(([key, value]) => {
    if (value !== undefined) tokens[normalizeTokenName(key)] = value;
  });

  return {
    container: input.container ?? "inline-size",
    containerName: input.containerName
      ? sanitizeContainerName(input.containerName)
      : undefined,
    breakpoints: {
      ...DEFAULT_BREAKPOINTS,
      ...(input.breakpoints ?? {}),
    },
    tokens,
    slots: input.slots?.length ? [...input.slots] : ["root"],
  };
};

/** Props that turn an element into a query container for its style contract. */
export const containerStyle = (
  contract: StyleContract,
  instanceName = "component"
): CSSProperties => {
  if (contract.container === false) return {};
  const containerName = sanitizeContainerName(
    contract.containerName ?? `dbl-${instanceName}`
  );
  return {
    containerType: contract.container,
    containerName,
  } as CSSProperties;
};

/** Converts a token map to inline CSS custom properties. */
export const tokenStyle = (
  tokens: Record<string, string | number | undefined>
): CSSProperties => {
  const style: Record<string, string | number> = {};
  Object.entries(tokens).forEach(([key, value]) => {
    if (value !== undefined) style[normalizeTokenName(key)] = value;
  });
  return style as CSSProperties;
};

export type ResponsiveStyleMap = Partial<Record<Breakpoint, CSSProperties>>;

const UNITLESS_PROPERTIES = new Set([
  "animation-iteration-count",
  "aspect-ratio",
  "border-image-slice",
  "border-image-width",
  "box-flex",
  "box-flex-group",
  "box-ordinal-group",
  "column-count",
  "columns",
  "flex",
  "flex-grow",
  "flex-positive",
  "flex-shrink",
  "flex-negative",
  "flex-order",
  "font-weight",
  "grid-area",
  "grid-column",
  "grid-row",
  "line-clamp",
  "line-height",
  "opacity",
  "order",
  "orphans",
  "tab-size",
  "widows",
  "z-index",
  "zoom",
]);

const toKebabCase = (property: string): string =>
  property.startsWith("--")
    ? property
    : property.replace(/[A-Z]/g, (char) => `-${char.toLowerCase()}`);

const serializeDeclarations = (style: CSSProperties): string =>
  Object.entries(style)
    .filter(([, value]) => value !== undefined && value !== null)
    .map(([property, value]) => {
      const cssProperty = toKebabCase(property);
      const cssValue =
        typeof value === "number" && !UNITLESS_PROPERTIES.has(cssProperty)
          ? `${value}px`
          : String(value);
      return `${cssProperty}:${cssValue};`;
    })
    .join("");

/**
 * Generates scoped CSS for responsive styles using native container queries.
 * `xs` is emitted as the base rule; remaining breakpoints emit
 * `@container (width >= Npx)` blocks.
 *
 * @example
 * responsiveCss(".card", {
 *   xs: { padding: 8 },
 *   md: { padding: 16 },
 * });
 */
export const responsiveCss = (
  selector: string,
  styles: ResponsiveStyleMap,
  contract: Partial<StyleContract> = {}
): string => {
  const breakpoints = {
    ...DEFAULT_BREAKPOINTS,
    ...(contract.breakpoints ?? {}),
  };
  const containerName = contract.containerName
    ? sanitizeContainerName(contract.containerName)
    : undefined;
  const rules: string[] = [];

  if (styles.xs) {
    rules.push(`${selector}{${serializeDeclarations(styles.xs)}}`);
  }

  BREAKPOINT_ORDER.forEach((breakpoint) => {
    if (breakpoint === "xs") return;
    const style = styles[breakpoint];
    if (!style) return;
    const query = `@container ${containerName ? `${containerName} ` : ""}(width >= ${breakpoints[breakpoint]}px)`;
    rules.push(`${query}{${selector}{${serializeDeclarations(style)}}}`);
  });

  return rules.join("\n");
};
