/**
 * Shared responsive breakpoints aligned with Bootstrap 6.0 alpha 2.
 * Used by TS contracts and by the SCSS mixins in `@dblimp/core/styles`.
 */
export const DEFAULT_BREAKPOINTS = {
  xs: 0,
  sm: 576,
  md: 768,
  lg: 1024,
  xl: 1280,
  "2xl": 1536,
} as const;

export type Breakpoint = keyof typeof DEFAULT_BREAKPOINTS;
export type BreakpointMap = Record<Breakpoint, number>;

export const BREAKPOINT_ORDER: Breakpoint[] = Object.keys(
  DEFAULT_BREAKPOINTS
) as Breakpoint[];

const minQuery = (value: number): string => `(width >= ${value}px)`;
const maxQuery = (value: number): string => `(width < ${value}px)`;

/** Builds a CSS container query block (optionally scoped to a container name). */
export const containerQuery = (
  condition: string,
  containerName?: string
): string => `@container ${containerName ? `${containerName} ` : ""}${condition}`;

/**
 * Container query for `>= breakpoint`.
 * `xs` (0) produces a condition that matches any width.
 */
export const containerQueryUp = (
  breakpoint: Breakpoint,
  options: { breakpoints?: Partial<BreakpointMap>; containerName?: string } = {}
): string => {
  const value =
    options.breakpoints?.[breakpoint] ?? DEFAULT_BREAKPOINTS[breakpoint];
  return containerQuery(minQuery(value), options.containerName);
};

/**
 * Container query for `< breakpoint` (exclusive upper bound).
 */
export const containerQueryBelow = (
  breakpoint: Breakpoint,
  options: { breakpoints?: Partial<BreakpointMap>; containerName?: string } = {}
): string => {
  const value =
    options.breakpoints?.[breakpoint] ?? DEFAULT_BREAKPOINTS[breakpoint];
  return containerQuery(maxQuery(value), options.containerName);
};

/**
 * Container query between `lower` (inclusive) and `upper` (exclusive).
 */
export const containerQueryBetween = (
  lower: Breakpoint,
  upper: Breakpoint,
  options: { breakpoints?: Partial<BreakpointMap>; containerName?: string } = {}
): string => {
  const min = options.breakpoints?.[lower] ?? DEFAULT_BREAKPOINTS[lower];
  const max = options.breakpoints?.[upper] ?? DEFAULT_BREAKPOINTS[upper];
  return containerQuery(
    `${minQuery(min)} and ${maxQuery(max)}`,
    options.containerName
  );
};
