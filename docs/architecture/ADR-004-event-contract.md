# ADR-004 — Unified event contract through `eventHandler`

- Status: Accepted
- Scope: `@dblimp/core`, all components and app controllers.

## Context

Components currently mix direct callbacks, ad-hoc event names and manual
`eventHandler.subscribe` calls. To make component code look the same everywhere
and keep cross-component interactions decoupled, the app needs one bus contract.

## Decision (D-04)

1. **`eventHandler` is the single bus** for cross-component/app communication.
   Native React/DOM listeners stay internal to a component and are translated
   into bus events.
2. **Canonical channel naming**: `<event>.<componentName>`:
   - Lifecycle: `ready.<name>`, `resize.<name>` (adapter only)
   - Data/input: `change.<name>`, `update.<name>`, `submit.<name>`, `invalid.<name>`
   - UI state: `open.<name>`, `close.<name>`, `select.<name>`
   - App-wide raw channels: `location`, `global.<key>`
3. **Canonical payload envelope**: `{ [componentName]: detail }` via
   `emitComponentEvent(event, name, detail)`. Raw/global channels may carry
   their own payload through `emitEvent`/`onEvent`.
4. **Component metadata**: declare `static events = { change: { description,
   payload } }` for docs/agents and tests.
5. **Base helpers** on `Component`:
   - `protected emit(event, detail)` → `emitComponentEvent`
   - `protected on(event, callback)` → subscribes to `event.<name>` and tracks
     for cleanup; full names containing `.` are subscribed as-is
   - `protected off(event)` → unsubscribes a tracked channel
   - `componentWillUnmount` unsubscribes all tracked `on` subscriptions.
   Subclasses that override `componentWillUnmount` must call
   `super.componentWillUnmount()`.
6. **Rules**:
   - Use a stable owner/id for subscription cleanup; avoid duplicate
     subscriptions under React StrictMode.
   - Do not mix direct callback props and bus events for the same interaction.
   - Bridge third-party plugins (Bootstrap modal/dropdown/offcanvas/drawer,
     Swiper, Splide, Konva) in one adapter per component and dispatch normalized
     events.
   - Keep `eventHandler` wrappers/helpers in `@dblimp/core/events`; do not
     import `dbl-utils/event-handler` directly from new component code.

## Testing

- Unit tests for emit/subscribe/off/unmount cleanup.
- Component tests assert emitted channels and payload envelopes.
- Existing `this.events.push([name, cb])` patterns are legacy; rewrite toward
  helpers or at minimum keep owner cleanup consistent.
