# Token-efficiency claim — analysis and benchmark design

> **Status: design only, not measured.** No token counts have been produced yet.
> This document defines the hypothesis, the experiment, and the decision rule
> that will let us *substantiate* (or reject) the claim before we put it in the
> README/SKILL. Keep the wording conditional until `RESULTS.md` exists.

## 1. The claim under test

Original phrasing (ES):

> "dblimp puede ayudar a crear sitios completos gastando menos tokens que
> cualquier otro framework o react limpio."

Taken literally this is **C2**, a universal superlative: fewer tokens than
*every* framework, for *every* complete site. We should not publish C2. It is
almost certainly false for small static sites and for terse competitors such as
Svelte or plain HTML/CSS.

Split it into three testable claims:

| ID | Claim | Verdict before measuring |
| :--- | :--- | :--- |
| **C0** | For repeated / data-driven UI, DBLimp schemas cost fewer generated tokens than equivalent JSX **when the agent already has the skill in context**. | Plausible — mechanism is real (§2). |
| **C1** | For complete sites above a size threshold _n\*_, DBLimp costs fewer total tokens than plain React. | Plausible; _n\*_ must be measured. |
| **C2** | DBLimp costs fewer tokens than **any** framework for **any** complete site. | Reject — contradicted by Svelte/HTML for small sites. |

Target wording to publish **only after** measurement:

> DBLimp reduces LLM token spend for multi-page, data-driven sites compared with
> plain React once the skill is loaded. It is not a universal minimum: for small
> static pages a terse framework can be cheaper. See `RESULTS.md`.

## 2. Why the mechanism is plausible

Savings come from describing the UI once and expanding it many times, not from
JSON being intrinsically shorter than JSX.

| Mechanism | DBLimp form | React equivalent | Scaling |
| :--- | :--- | :--- | :--- |
| Repetition | `definitions` + `ref` + `rules.iterate` define one item, expand over `$state/items` | `.map()` + repeated JSX tree with props/classes | Savings grow with item count |
| State binding | `"title": "$state/hero/title"` | `useState` + handlers + prop threading | Grows with field count |
| Registration | One `appCtrl.init({ components: {...maps} })` | Per-file imports of every widget | Fixed win, but only pays off with many pages |
| Cross-component events | `open="myModal"` → `update.myModal` via `eventHandler` | Callback props / context / refs | Grows with interaction count |
| Responsive layout | `styleContract`, `--dbl-*` tokens, container queries | JS resize logic or utility-class strings | Wins when many breakpoints repeat |

For one-off static markup the advantage disappears: JSON quotes and braces can
cost as much as JSX tags, and the fixed bootstrap is still due.

## 3. Where the tokens leak (the honest counter-case)

Model the total as:

```
T_dblimp(n) = B_d + S_d·n + K_skill + E_d
T_react(n)  = B_r + S_r·n + 0      + E_r
```

- `B_d` — fixed bootstrap: `appCtrl.init` with ~8 spread maps, controllers,
  routes, root schema, `BrowserRouterSchema` wrapper. `B_r ≈ 0`.
- `S_d < S_r` — the marginal saving per page/component (§2). This is the only
  term where DBLimp can win.
- `K_skill` — `SKILL.md` is 22,561 bytes (~5–6k tokens) that the agent must load.
  React/Svelte cost ~0 because they are in pretraining.
- `E_d`, `E_r` — correction rounds. An agent unfamiliar with DBLimp burns more
  tokens on wrong schemas and build errors. In a cold start this dominates.

Crossover point: `n* = (B_d − B_r + K_skill + E_d − E_r) / (S_r − S_d)`.
**We must measure `n*`, not assert it.** If `n*` is high (say > 8 pages), the
marketing claim needs a qualifier; if it is low, C1 is strong.

Additional loss cases:

- Small single-page landing: plain React or static HTML wins.
- Svelte control: terse syntax plus no bootstrap can beat C1 outright.
- Agent reasoning/"thinking" tokens: often larger than code tokens; if we only
  count emitted source we will overstate the advantage. Prefer real session
  `usage` telemetry when available (§4).

## 4. Experiment design (to run later, not executed here)

### 4.1 Fixtures — same spec, three implementations

| ID | Site | Repetition / bindings | Expected winner |
| :--- | :--- | :--- | :--- |
| F1 | Static landing (hero, features, CTA, footer) | Low | React / Svelte |
| F2 | Blog CMS (header, list, post, pagination) | Medium (`cmsComponents`) | Unclear |
| F3 | Dashboard with `AioTable` (filters, sort, selection) | High, data-driven | DBLimp |
| F4 | Multi-step forms (fields, validation, conditional `rules`) | High bindings | DBLimp |
| F5 | Wizard + modals (cross-component `eventHandler`) | High events | DBLimp |
| F6 | 20-product catalogue | Maximum repetition | DBLimp (best case) |

### 4.2 Implementations

- **dblimp** — `@dblimp/core` + `@dblimp/bs6` (+ `@dblimp/cms` where relevant),
  strictly following `SKILL.md` and `docs/GETTING_STARTED.md`.
- **plain React** — Vite + React + TS, same Bootstrap version, no extra UI kit.
- **Svelte** — Vite + Svelte + TS, the terse control.
- Optional: **Next.js** as a representative "framework" baseline.

### 4.3 Controls (without these the comparison is meaningless)

- One shared written spec per fixture, given verbatim to every agent.
- One shared Playwright smoke suite per fixture; all three builds must pass the
  same functional assertions before their token count is admitted.
- Same model, temperature, prompt template and iteration budget.
- Context is reported separately from generation:
  - _loaded-context tokens_: prompt + `SKILL.md` for DBLimp, prompt + a short
    style guide for the others;
  - _generated tokens_: all code authored including fixes.
- 3 runs per cell; report median and spread, not a single lucky run.
- Two modes: **warm** (skill preloaded) and **cold** (agent must discover the
  docs). Cold is the realistic worst case for `E_d`.

### 4.4 Measurement

- Preferred: real `usage` from the agent session (input + output + reasoning).
- Fallback proxy: `tiktoken` `o200k_base` over source files, via a small
  `scripts/count-tokens` helper that walks a fixture directory and emits a
  per-file manifest. Document that this is an approximation of Claude's
  tokenizer and **excludes reasoning tokens**.
- Secondary metrics: LOC, file count, fix rounds, pass rate, wall time.
- Bootstrap CSS/dependency size is shared and excluded.

## 5. Decision rule

| Observation | Publish |
| :--- | :--- |
| DBLimp wins F3–F6, loses F1–F2 | **C1** with threshold `n*` and fixture list. |
| DBLimp loses most cells once `K_skill` is counted | Drop the token claim; switch to "less repeated code / easier iteration". |
| DBLimp wins every cell including vs Svelte, warm and cold | **C2** only for this fixture set — still say "in our benchmark", never "any framework". |
| Spread overlaps between arms | Inconclusive; add fixtures or runs before claiming anything. |

## 6. Publication plan (when the measurement happens)

1. Add fixtures, counting script and raw manifests under
   `docs/benchmark/token-efficiency/`.
2. Write `RESULTS.md` with the table, the computed `n*` and the caveats.
3. Replace any token wording in `README.md` / `SKILL.md` with the measured
   version and link to `RESULTS.md`.
4. Keep the doc under the 1000-line rule and in English, per repo convention.

## 7. Validity risks to guard against

- Cherry-picking fixtures that favour schemas (include F1 and the Svelte arm).
- Counting final source only and ignoring prompts, context and corrections.
- Treating `tiktoken` as exact for Claude.
- Forgetting cold-start `E_d` — the first DBLimp site an agent ever builds is the
  worst case, not the average.
- Comparing builds that do not pass the same acceptance tests.

## 8. Next step

Approve this design → build fixtures → run both warm and cold modes → publish
`RESULTS.md` → then update the public claim. Until then, treat the claim as a
hypothesis.
