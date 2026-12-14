# ADR-003 — Responsive style contract (container queries + tokens)

- Status: Accepted
- Scope: `@dblimp/core`, all component packages, `@dblimp/bs6`.

## Context

The legacy `Container` measured DOM width with JS (`ResizeSensor`/resize
listeners) and toggled breakpoint classes from React state. CSS now supports
native container queries, and Bootstrap 6 builds CSS Grid and component
responsiveness on `@container`. Components need a single contract for
breakpoints, container names, tokens and slots.

## Decision (D-03)

1. **Breakpoints are shared and aligned with Bootstrap 6**:

   | Name | px |
   | --- | ---: |
   | `xs` | 0 |
   | `sm` | 576 |
   | `md` | 768 |
   | `lg` | 1024 |
   | `xl` | 1280 |
   | `2xl` | 1536 |

   TS source of truth: `packages/core/src/responsive/breakpoints.ts`.
   SCSS source of truth: `packages/core/src/scss/_responsive.scss` (keep both in sync).

2. **Container queries are the default for component responsiveness.** A
   component declares a query container on its root/scope (`container-type:
   inline-size` unless height queries are required: `size`) and authors
   breakpoint rules with the `dbl-container-up/below/between` mixins or native
   `@container`. `@media` is reserved for viewport/page-level layout.

3. **Style contract metadata** via `defineStyleContract`:

   ```ts
   class Card extends JsonRenderComponent<CardProps> {
     static styleContract = defineStyleContract({
       container: "inline-size",
       tokens: { "card-pad": "1rem" },
       slots: ["root", "header", "body"],
     });
   }
   ```

   Runtime helpers: `containerStyle(contract, name)` sets `containerType` /
   `containerName`; `tokenStyle(tokens)` maps tokens to `--dbl-*` custom
   properties; `responsiveCss(selector, { xs, md, ... })` generates scoped CSS
   with `@container` queries for schema-driven overrides.

4. **Tokens are CSS custom properties.** Component tokens use `--dbl-*` for
   framework-agnostic values. `@dblimp/bs6` theme maps them to Bootstrap 6
   `--bs-*` and `.theme-*` tokens. Avoid hard-coded Bootstrap classes where a
   token exists.

5. **No JS layout measurement.** `Container`/`GridContainer` must not toggle
   layout classes in JS. If compatibility requires a `resize` event, use an
   isolated `ResizeObserver` adapter that emits `resize.<name>` through
   `eventHandler` and never drives layout.

6. **Naming and nesting.** Default container name is `dbl-<componentName>`
   sanitized to a valid CSS identifier; explicit names can be provided for
   nested containers. Avoid global/unnamed containers unless intentional.

7. **Accessibility.** Tokens include focus ring/contrast values; responsive
   rules respect reduced motion and maintain logical properties/RTL where
   applicable.

## Testing

- Vitest contract tests for breakpoint values/query strings/style helpers.
- Visual/responsive smoke tests in `dbl-seed` with nested containers.
- Sass compile check for the shared mixins.
