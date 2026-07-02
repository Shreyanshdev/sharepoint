# BAT Knowledge Hub — Engineering Plan: Overview, Findings & Decisions

| | |
|---|---|
| **Author** | Solution Architecture (SPFx / React / Design System) |
| **Status** | Planning baseline — **no implementation started** (per instruction) |
| **Scope of this pack** | Requirement analysis → engineering rules → Tailwind/Heft architecture → folder structure → component inventory → sprint plan |
| **Design source of truth** | Figma exports in `references/finalfigmadesign/` + `references/commonsharedcomponent/` (pixel-perfect, no redesign) |
| **Requirements source of truth** | The five `references/BAT-Knowledge-Hub-*.md` documents |

> Read this file first. It records the **critical findings**, the **decisions taken** (with rationale), the **assumptions**, and the **open questions that must be answered before implementation**. The other planning files assume the decisions recorded here.

---

## 0. Document map

| # | File | Purpose |
|---|---|---|
| 00 | `00-overview-and-findings.md` | This file — findings, decisions, assumptions, open questions |
| 01 | `01-requirement-analysis.md` | Screen-by-screen analysis, reusable patterns, gaps, challenges (Phase 1) |
| 02 | `02-engineering-rules.md` | Coding standards, architecture principles, React/SPFx/TS conventions (Phase 2) |
| 03 | `03-tailwind-heft-architecture.md` | **The crux:** Tailwind-in-SPFx-on-Heft integration + SCSS removal + design tokens |
| 04 | `04-project-structure.md` | Complete folder hierarchy, every folder explained (Phase 3) |
| 05 | `05-component-inventory.md` | Pages, layouts, shared components, hooks, services, utils, types (Phase 4) |
| 06 | `06-sprint-plan.md` | 14-sprint delivery plan with DoD and risk per sprint (Phase 5) |
| 07 | `07-permission-model.md` | **Permission model v2** (Owner/Member/Visitor; Insight owner-only) — supersedes old RBAC |

---

## 1. Critical findings (read before anything else)

### F-1 — This is **greenfield** — no repo, starter, or existing code exists ✅ Confirmed by user
This working directory contains **only** `references/` (5 markdown specs + 116 Figma SVGs). Everything the specs reference — `spfx/`, `PROJECT.md`, `provisioning/*.ps1`, `.module.scss`, `tokens.ts`, the `khChrome`/`khHome` implementations — **does not exist**. The user has confirmed: *"I don't have any starter or repo yet; we need to start from scratch."*

**Implication (this is good news for styling).** The five reference docs describe an *intended/aspirational* baseline ("Sprint 2 complete", "khChrome live") that was never actually built — they are a **specification to build toward**, not a description of running code. Therefore:
- There is **no SCSS to migrate and nothing to "remove."** We scaffold a fresh SPFx solution and wire Tailwind **SCSS-free from day one** (see doc 03 §4, reframed).
- The folder structure in doc 04 is now the **build target**, not a reconciliation target.
- The SPFx generator (`yo @microsoft/sharepoint`) emits `.module.scss` by default; the very first task is to strip those and replace with the Tailwind pipeline before any feature work.

### F-2 — The reference specs' **stack choices are superseded** by the Tailwind-first direction ✅
The reference specs mandate SCSS modules + Fluent-first and list Tailwind as "not used." Because we are greenfield, this is **not a migration/reversal of live code** — it is simply choosing the stack for a new build:

| Aspect | Reference spec (aspirational) | This build (your direction) |
|---|---|---|
| Styling | SCSS modules; "Tailwind not used" | **Tailwind only, SCSS-free from the start** |
| Component lib | Fluent UI 8 first-class | **Fluent only when absolutely required** for SharePoint functionality |
| Inline styles | Allowed via tokens | **Never**, unless technically unavoidable |

Everything else in the specs (SPFx 1.23.1 / React 17 / TS / PnPjs v3 / Heft, the data model, RBAC, CMS framework, provisioning, deployment runbook) is **adopted as the requirements baseline** for the new build.

### F-3 — Tailwind on SPFx + **Heft** is genuinely non-trivial 🟠 The defining technical challenge
SPFx 1.23.1 builds with **Heft** (Rushstack), not Gulp. The Heft/webpack rig compiles `.module.scss` through its own SASS + CSS-modules loader and injects styles at runtime via `loadStyles` / `@microsoft/loader-load-themed-styles`. **There is no PostCSS/Tailwind step in the default rig.** Naively adding Tailwind causes: (a) no utilities emitted, or (b) Tailwind's Preflight resetting SharePoint's own DOM (breaking the suite bar, panels, command bars), or (c) SharePoint global styles overriding un-scoped Tailwind. This must be solved deliberately. **The full design + trade-offs are in `03-tailwind-heft-architecture.md`.** This is the single most important doc in the pack.

### F-4 — Figma has internal inconsistencies that need a **canonical decision** 🟡
Observed across frames (Figma is source of truth, but it contradicts itself in places):

| Element | Variants seen in Figma | Needs |
|---|---|---|
| Nav labels | `SME Finder` / `SME Finders` / `SME FINDER`; `Insights` / `INSIGHT`; `Edit` / `EDIT` | One canonical label set + casing rule (CMS-overridable per `KhChromeConfig.navItems`) |
| Header treatment | (a) light band with square "B" logo + "Confidential"; (b) full-bleed **navy** header with BAT wordmark ("A BETTER TOMORROW") | Confirm which is Phase-1 chrome (full-page composites use **light band**) |
| SME filters | Specs say `EXPERTISE`; Figma SME page shows **`CAPABILITIES`** | Adopt Figma (`CAPABILITIES`) as the label; keep `KhExpertise` as the data field |
| Logo asset | square "B" tile vs BAT wordmark | Both are CMS `LogoUrl`-overridable; ship both as bundled fallbacks |

Resolution rule adopted: **Figma wins for pixels; the SRS wins for behavior/data; nav labels are data (CMS), not hardcoded.** See `01-requirement-analysis.md` §Gaps.

### F-5 — **No mobile or tablet Figma frames exist** 🟡
The 375 px-wide `Component 41/43/78/79/80.svg` are **"Dev Note" annotation callouts** (e.g. the role-based Create-or-Upload rules), *not* responsive screens. Only desktop (1600 px canvas) frames are provided. Yet NFR-RWD-1 requires verified layouts at **1920 / 1366 / 1024 / 768 / 375**. **Responsive behavior below 1024 px is therefore undefined by Figma and must be derived** (collapse rules proposed in `01`). "Pixel-perfect" is only literally satisfiable at the desktop breakpoint; mobile/tablet will be *design-system-consistent* reflows requiring sign-off. See open question **Q-3**.

---

## 2. Decisions taken (with rationale)

These are the decisions in force. **D-1, D-4, D-8 and the chrome scope are user-confirmed** (see §4). The rest proceed on defaults with rationale.

| ID | Decision | Rationale |
|---|---|---|
| **D-8** ✅ | **Greenfield build from scratch.** Scaffold a new SPFx 1.23.1 solution (Yeoman `@microsoft/sharepoint` generator, Heft), strip generated `.module.scss`, wire Tailwind before any feature code. No migration. | User confirmed no repo/starter exists (F-1). |
| D-1 ✅ | **Tailwind integration = PostCSS injected into the Heft pipeline via a `heft.json` task + webpack `postcss-loader`, Tailwind `prefix: 'kh-'`, `corePlugins.preflight: false`, and all utilities scoped under a single root class (`.kh-root`).** | Emits utilities without a second build system; the `kh-` prefix + disabled Preflight + `.kh-root` scope prevent bidirectional style bleed with SharePoint. No Gulp. **User-confirmed.** Full design in doc 03. |
| D-2 | **Keep a *thin* Fluent UI surface** only where SharePoint coupling is real: `Panel` (detail/CMS slide-outs can be custom, but people/date/dialog primitives), `PeoplePicker`/Graph people control, `DatePicker`, and `Dialog` for destructive confirms. Everything visual is Tailwind. | Matches "Fluent only when absolutely required." Rebuilding accessible people-search/date-picker from scratch is waste and risk. |
| D-3 | **Design tokens are authored once in `tailwind.preset.js` (from the Figma-extracted BAT palette) and re-exported as TS constants** for the rare non-class case (charts, inline SVG fills). No SCSS token files are ever created. | Single source of truth; charts (pie/bar) render to SVG and need JS color values, so tokens must exist in both CSS and TS. |
| D-4 ✅ | **Charts = Microsoft Fluent UI charting (`@fluentui/react-charting`), token-driven.** | Microsoft-native, D3-based, strong accessibility, matches the SPFx/Fluent ecosystem (aligns with the thin Fluent surface, D-2). Colors injected from `tokens.ts`. **User-confirmed** (changed from Recharts). ⚠️ Fidelity note: Fluent charting's default label/legend styling needs overrides to match Figma's leader-line pie + gradient-fill bars; budget styling time in Sprint 9 (C-INS-1). |
| D-9 ✅ | **Custom chrome extends to all four pages** (Home, Library, SME, Insights), not Home-only. | Matches the Figma composites (custom chrome on every page); consistent branding. **User-confirmed.** Supersedes CON-3 for this build. |
| D-5 | **State: React Context + hooks per feature; TanStack Query (or a thin `useAsync`) for server cache.** No Redux. | SPFx web parts are independent React trees; global store is overkill. The existing `CmsContext` pattern already uses Context. Data is read-mostly with clear cache keys. |
| D-6 | **The five web parts + one extension keep their bundle boundaries** (`khChrome`, `khHome`, `khLibrary`, `khSme`, `khInsights`); Tailwind is compiled per-bundle from a shared preset so each `.sppkg` bundle carries only the CSS it uses. | Preserves SPFx packaging + the documented component inventory; avoids one giant CSS blob. |
| D-7 | **Responsive strategy = mobile-first Tailwind breakpoints aligned to the Figma/NFR set**, chrome collapses to hamburger ≤768 px (FR-CHR-7), grids reflow 3→2→1, right rails move below content ≤1024 px. | Only desktop is drawn; these are the minimum defensible reflow rules, documented for sign-off. |

---

## 3. Assumptions

1. **A-1** — The documented target structure (SRS §14.2) reflects the real repo closely enough to plan against; deviations will be reconciled once the repo is provided (F-1).
2. **A-2** — SPFx **1.23.1 / React 17 / TypeScript ~5.8 / PnPjs v3 / Heft 1.2.17** remain fixed (Tech-Stack §15). We are changing **styling**, not the framework.
3. **A-3 (revised for greenfield)** — App Catalog, Public CDN, the 12 SharePoint lists/libraries, and the 3 RBAC groups **do not exist yet** and are **provisioned in the Sprint 0 Ops track** (PnP PowerShell `01–08` + CDN). Backend is **built, not assumed**. Node/tenant-admin access are prerequisites.
4. **A-4** — SCSS-free from day one: no `.module.scss`, no global `.scss`, no SASS token files — Tailwind + a TS token export only.
5. **A-5** — Pixel-perfect is assessed **at desktop (1600/1920)**; other breakpoints are design-system-consistent reflows (F-5).
6. **A-6** — English-only, Phase-1 scope (four pages + chrome) per SRS §4.1; no Power BI / Copilot / Power Automate.
7. **A-7 (revised v2)** — Permissions follow **`07-permission-model.md`** (new source: `Knowledge_Platform_Requirements.md`), which **supersedes** the old `Admin/Contributor/Reader` model. Standard SharePoint **Owner/Member/Visitor** groups (Full Control/Contribute/Read); **Insight is Owner-only**; native SharePoint enforces (client gating = UX only). Built new: Layer 1 (standard groups + config-list & Insight inheritance breaks) in S0 provisioning; Layer 2 (frontend gating: `permissions.ts` + `useRole`/`useCan` + `<PermissionGate>`) in S2 Track B.

---

## 4. Questions — resolved & remaining

**Resolved by user:**
- **Q-1 ✅** No repo/starter — **build greenfield from scratch** (→ D-8).
- **Q-2 ✅** Tailwind = **prefix `kh-` + Preflight-off + `.kh-root` scope** (→ D-1); charts = **Microsoft Fluent UI charting `@fluentui/react-charting`** (→ D-4).
- **Q-4 (chrome scope) ✅** **Extend custom chrome to all four pages** (→ D-9).

**Still open (defaults in force; confirm at leisure — none block starting the scaffold):**

| # | Question | Why it matters | Default in force |
|---|---|---|---|
| **Q-3** | For sub-1024 px, is **design-system-consistent reflow with your sign-off** acceptable given no mobile Figma frames (F-5)? | "Pixel-perfect" cannot mean "match a frame that doesn't exist." | Yes — reflow rules in doc 01 §5, signed off per breakpoint. |
| **Q-4b** | Confirm canonical nav labels + header treatment (F-4). | Prevents rework on chrome, the most-reused component. | `HOME · LIBRARY · SME FINDER · INSIGHTS · EDIT`; light-band header; labels CMS-driven. |
| **Q-5** | Is Fluent retained for people-picker/date-picker/dialog (**D-2**), or must it be 100% removed? | Full removal adds real a11y-sensitive rebuild work. | Keep the thin Fluent surface. |

---

## 5. How "pixel-perfect" is enforced in this plan
- Tokens are **extracted from the SVGs**, not invented (see doc 03 §Design tokens).
- Each page has a **Figma frame → component** trace in doc 05.
- QA-8 pixel-diff gate per section (SRS §18) is kept; a Storybook + visual-diff step is added in the sprint plan (doc 06, Sprint 2).
- Deviations require a logged design decision (F-4/F-5) — never silent "improvements."
