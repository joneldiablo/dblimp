# DBLimp Rewrite Roadmap (multi-agent plan)

## Progress snapshot

- **Wave 0 — done:** explicit registration baseline, ADR-001..004, Vitest +
  jsdom, events/style/schema contracts, `useJsonRender`, `Group`/`CardGroup`/
  `GridGroup` removed, `@dblimp/bs6` scaffold, English agent docs, CI workflow.
- **Wave 1/2 — bs6 families done:** Actions, Containers, Forms & Controls,
  Navigation, Tables (`Table` + Kreditor `AioTable`/`DataTable`) implemented in
  `@dblimp/bs6` by 4 legions with Vitest coverage, eventHandler contract,
  container-query/tokens styles and `static dependencies`; `bs6Components`
  covers every `bs5Components` key.
- **E9 seed/demo — done:** `packages/seed-bs6` Vite + React 19 + Bootstrap 6
  demo with schema-driven `Navbar`, `GridContainer`/`CardContainer`,
  `Field`/`SelectField`/`CheckboxField`, `Action`, `AioTable` (static data via
  controller) and project schema component `DemoBadge`; integration tests cover
  registration, schema validation, contracts and render/event flow.
- **E9 compatibility guide — done:** `docs/architecture/BS5_TO_BS6_COMPATIBILITY.md`
  documents the swap mapping, behavioural differences, reference pilot in
  `dbl-seed-bs6` and external migration checklist.
- **E10 showcase + e2e — done:** `packages/showcase` workbench with 168 stories
  organized by package folders, isolated BS5/BS6 preview iframes, width/container
  query controls, live event bus log and editable attributes modal; Playwright
  suite (`yarn e2e`, 29 tests) covers all stories render plus interactive flows,
  including standalone `ScrollBar`, external `ScrollContainer` scrollbars, the Bootswatch 6 theme gallery and new BS6 alpha 2 components (avatars, chips, stepper, combobox, datepicker, OTP inputs, password strength).
All roadmap epics E0–E9 are complete for this monorepo branch (tests and build
passing, committed). Post-roadmap follow-ups outside this repository are tracked
in `BS5_TO_BS6_COMPATIBILITY.md` and require explicit project-owner approval:
external app migration (diablitodevops/atlauhtli) and eventual BS5 deprecation
/ cleanup.

## Epics

| ID | Epic | Main scope | Deliverables |
| --- | --- | --- | --- |
| E0 | Platform & quality | Vitest, CI, exports, build/release, alias/compat, docs/README in English | `yarn build`, `yarn test`, ADRs, agent READMEs |
| E1 | Architecture & contracts | Registration, events, responsive/style, bs5/bs6 strategy | ADR-001..004, core helpers |
| E2 | Core events/registry | `@dblimp/core/events`, registry, schema validation, hooks | tests + docs |
| E3 | Responsive/container queries | breakpoints, SCSS mixins, `styleContract`, container migration | tests + seed demo |
| E4 | `@dblimp/bs6` | fresh copy of bs5, Bootstrap 6 alpha tokens/prefix/ESM/container queries | package alpha + demo |
| E5 | Forms/controls | rewrite to JsonRenderComponent/JsonRenderContainer; remove Group/CardGroup/GridGroup; keep GroupField | forms package/components + tests |
| E6 | Containers | canonical containers, JsonRenderContainer rewrite, no JS resize layout | containers + tests |
| E7 | Table/DataGrid + Kreditor AioTable | port AioTable (pagination/filters/columns/selection/slots/fetch queue), rewrite schema-first | table components + parity tests |
| E8 | Navigation | schema-driven nav/navbar/menu/card nav; container-query responsive | nav components + tests |
| E9 | Seed/docs/migration | demo schemas, English agent docs, pilot migration of diablitodevops/atlauhtli | seed + migration report |

## Multi-agent roles

| Agent | Role | Ownership |
| --- | --- | --- |
| Orchestrator / PM | Project Manager | Olas, integration, merges, dependency resolution |
| Legion Architecture | Product Owner + Tech & Security | ADRs, API review, compatibility, release |
| Legion Core | Tech & Security | `core` runtime, events, responsive contract, tests |
| Legion Forms | UI Expert | forms/controls, Form container, groups cleanup |
| Legion Containers | UI Expert + UX | containers, CSS grid/container queries, tokens |
| Legion Data | Tech & Security + UI | Table + Kreditor AioTable port |
| Legion Navigation | UI Expert | navigation family, accessibility, responsive |
| Legion BS6 | Tech & Security + UI | `@dblimp/bs6` package, Bootstrap 6 tokens/adapters |
| Legion QA/Docs | QA + UX + PM | Vitest, CI, docs, seed demos, release |

Every legion delivery is signed with `Somos Legión`.

## Execution waves

### Wave 0 — Hygiene, contracts, test foundation
- Commit explicit-registration baseline (done).
- ADR-001..004 (done in `docs/architecture/`).
- Vitest + jsdom + setup + core contract tests (done).
- `@dblimp/bs6` scaffold (done).
- English agent-oriented READMEs (done for root/core/packages).
- Remove `Group`, `CardGroup`, `GridGroup` (done), keep `GroupField`.
- `scripts/release.sh` must fail on test/build errors rather than swallowing them.

### Wave 1 — Parallel foundations
- Core: finish events migration on base classes; `useJsonRender`; schema
  validation in CI; JSX-intrinsics + React 19 checks.
- BS6: Bootstrap 6 alpha spike (Sass `@use`, token maps, prefix utilities, ESM
  JS plugin adapter, CSS Grid/container query utilities); copy initial shell
  components.
- Forms: inventory `core/forms/fields` vs `bs5/fields`, dedupe canonical set,
  plan JSON templates; remove stale references.
- Containers: inventory duplicates; design canonical `Container`/`GridContainer`/
  `ScrollContainer` with container queries.
- Data/Table: specification + pure port of Kreditor AioTable utilities
  (`fetch-queue`, formatters, types) with unit tests.
- QA/Docs: CI workflow, coverage baseline, seed smoke checklist.

### Wave 2 — Schema-first rewrites (parallel after contracts frozen)
- Forms & controls → `JsonRenderComponent`/`JsonRenderContainer`, events
  contract, validation, events metadata.
- Containers → `JsonRenderContainer`, container queries, breakpoints contract.
- Navigation → schema-first nav/navbar/menu/card nav, eventHandler bridge.
- Table/Data → Table primitive + AioTable/DataTable schema-first (filters,
  pagination, columns, slots, loading/error, fetch queue).
- BS6 → copy/adapt components using Bootstrap 6 tokens/prefixes/ESM/container
  queries; keep public names aligned with BS5.
- QA → unit/integration tests per family + schema dependency audits.

### Wave 3 — Integration and pilot
- Seed app demos every family with schemas.
- Visual/responsive/a11y tests (bs5 vs bs6).
- Pilot migration of one diablitodevops/atlauhtli route using rewritten
  components; swap compatibility report.
- Release alpha of `@dblimp/bs6` and updated packages.

### Wave 4 — Migration and cleanup
- Migrate remaining routes/projects in batches.
- Deprecate `@dblimp/bs5` code paths, remove duplicates/shim cruft.
- Publish stable docs/changelogs.

## Definition of Done

- Build passes (`yarn build`) and tests pass (`yarn test`).
- Component has schema template, `static dependencies`, `static events` and
  `styleContract` where applicable.
- Events go through `eventHandler` contract; no direct bus bypass.
- Responsive behavior uses container queries/tokens; no JS layout resize.
- Uses JSON schema demo in seed/demo.
- File size under 1000 lines, typed (strict), documented in English README.
- Compatible public name with BS5 when ported to BS6.
