# SOURCE AUDIT REPORT — CIPHER (STAGE 0 BASELINE)

- **Project:** Cipher — Multi-Case Web Investigation Platform
- **Workspace Root:** `D:\Cipher`
- **Audit Timestamp:** `2026-12-13` (UTC+7)
- **Stage 0 Verdict:** **PASS** (Source inventory, Git integrity, secret hygiene, and isolated clean-copy `--frozen-lockfile` install/test/build/security verification all succeeded; backend/cloud components are intentionally unimplemented prior to Stage 2).

---

## 1. Source Hierarchy & Truth Verification

Per Master Task §1.4, this audit cross-referenced the active workspace against all authoritative sources in strict priority order:

1. **Active Workspace (`D:\Cipher`):** Build 01 + Build 02.1 + A1–A4 committed foundation (`9e091c9`) + A5 runtime validation + A6.1–A6.3 (through R7) security baseline + Stage 0/1 targeted remediations.
2. **Git History & Remote (`https://github.com/MinhDuyN/Cipher.git`):** Branch `main`, local `HEAD` `9e091c9eb98422a670990c2636a6d256770bc69d` (`ahead 1` of `origin/main` `d966bf7f0346834474b518e2904390aa3dee2d42`).
3. **Master MVP Plan (`C:\Users\minhd\Downloads\CIPHER_MVP.docx`):** Version 1.0 (`13/12/2026`, 644 lines) — defines Phase A (A1–A6), Phase B (B1–B7), Identity modes (`Guest Solo`, `Account Solo`, `Owner Preview`), and `CASE_001 v2.2` MVP definition.
4. **Approved Repository Docs:** `AGENTS.md`, `README.md`, `docs/PROJECT_STATUS.md`, `docs/architecture/RECOMMENDED_STACK.md`, `docs/architecture/DECISIONS_PENDING.md`, `docs/architecture/PLATFORM_DESIGN.md`, `docs/product/CASE_CONTENT_SECURITY.md`, `docs/security/SECURITY_HEADERS.md`.

### Official Canon Verification (`CASE_001`)
- **Canon Lock:** `CASE_001 — NGƯỜI ĐƯỢC MỞ CỬA (THE UNLOCKED DOOR)`, `v2.2 — Final Production Lock` (`6` characters `NV-01`–`NV-06`, `4` missions, `13` evidence items `EV001`–`EV013`).
- **Verification:** Confirmed intact in `src/data/mockCases.ts` (public non-spoiler introduction only) and isolated from `src/data/roomPreviewMock.ts` (synthetic preview placeholders `PREV-01`–`PREV-09` with zero canon plot spoilers, culprit identity, or answer keys).

---

## 2. Project Structure & Inventory (`T0.1`)

### 2.1. Directory Tree (Post-Remediation, Excluding Generated `node_modules/` & `dist/`)

```text
D:\Cipher\
├── .env.example                                  # Public-vs-server env boundary template (added Stage 0/1)
├── .gitignore                                    # Excludes .env*, secrets, private/, node_modules/, dist/
├── AGENTS.md                                     # Mandatory operating rules & security boundaries
├── ASSET_MANIFEST.csv                            # Internal asset tracking header (0 asset rows populated yet)
├── README.md                                     # Project overview & local development commands
├── index.html                                    # Single registered Player HTML entry -> /src/main.tsx
├── package.json                                  # Scripts & dependencies (4 runtime, 8 dev)
├── pnpm-lock.yaml                                # Lockfile v9.0 (verified deterministic with --frozen-lockfile)
├── pnpm-workspace.yaml                           # Workspace root config
├── tsconfig.json                                 # Solution-style TS project references
├── tsconfig.app.json                             # Strict browser/React TypeScript config (@/* -> src/*)
├── tsconfig.node.json                            # Strict Node/Vite/Vitest TypeScript config
├── vite.config.ts                                # Vite 6 + React + Tailwind v4 + dev security headers
├── vitest.config.ts                              # Vitest 3 node test runner config
├── assets/
│   ├── README.md
│   └── cases/CASE_001/{audio,characters,evidence,scenes,ui}/.gitkeep
├── content/
│   └── cases/CASE_001/README.md                  # Reserved player-facing content staging note
├── docs/
│   ├── PROJECT_STATUS.md
│   ├── architecture/{DECISIONS_PENDING,PLATFORM_DESIGN,RECOMMENDED_STACK}.md
│   ├── audit/                                    # 7 Stage 0 & Stage 1 audit deliverables
│   ├── design/ASSET_GUIDELINES.md
│   ├── operations/{ANTIGRAVITY_TASK_TEMPLATE,WORKFLOW}.md
│   ├── product/{CASE_CONTENT_SECURITY,PRODUCT_OVERVIEW}.md
│   └── security/SECURITY_HEADERS.md
├── public/
│   └── _headers                                  # Production CSP & HTTP security headers (Cloudflare Pages)
├── scripts/
│   └── security/
│       ├── check-import-boundary.mjs             # CLI gate: HTML/Vite input + PA3 58-module allowlist
│       └── scan-bundle-leaks.mjs                 # CLI gate: dist/ chunk attribution + Owner/secret leak scan
├── src/
│   ├── main.tsx                                  # Sole Player runtime entry point
│   ├── App.tsx                                   # BrowserRouter shell
│   ├── index.css                                 # Tailwind CSS v4 theme tokens & board textures
│   ├── vite-env.d.ts
│   ├── routes/AppRouter.tsx                      # /, /cases, /cases/:slug, /room-preview, *
│   ├── layouts/SiteLayout.tsx                    # Public website Header/Footer layout (excluded on /room-preview)
│   ├── pages/                                    # HomePage, CataloguePage, CaseDetailPage, RoomPreviewPage, NotFoundPage
│   ├── components/
│   │   ├── layout/{Header,Footer}.tsx
│   │   └── ui/{DocumentaryPlaceholder,SectionHeader,StatusBadge}.tsx
│   ├── features/
│   │   ├── home/                                 # HeroSection, FeaturedCaseSection, CaseCataloguePreviewSection, HowToPlaySection
│   │   ├── catalogue/                            # CaseCard, CaseFilterBar
│   │   ├── case-detail/                          # CaseDetailHero, CaseBriefSection, PublicCharactersSection, InvestigationStartPanel
│   │   └── room-preview/                         # CommandBar, EvidenceBoard, BoardEvidenceCard, EvidenceLibraryPanel,
│   │                                             # MissionPanel, DocumentViewerModal, ConnectionEditorModal,
│   │                                             # SubmitInvestigationModal, SettingsPopover, BasicOperationsPanel, FullscreenOnboardingBanner
│   ├── constants/evidenceCategories.ts
│   ├── data/{howToPlay,mockCases,roomPreviewMock}.ts
│   ├── hooks/{useAsyncQuery,useAsyncMutation}.ts
│   ├── services/
│   │   ├── asyncTypes.ts                         # RepositoryError, RequestOptions, AbortSignal helpers
│   │   ├── caseRepository.ts                     # Public catalogue & case detail async boundary
│   │   ├── playerSessionRepository.ts            # Player session, board state & mission attempt async boundary
│   │   ├── roomPreviewRepository.ts              # @deprecated A3 legacy adapter (excluded from Player allowlist)
│   │   └── __tests__/playerSessionRepository.test.ts
│   ├── types/
│   │   ├── case.ts                               # UI aliases over Player-safe domain contracts
│   │   ├── roomPreview.ts                        # Room UI settings & preview option types
│   │   └── domain/
│   │       ├── index.ts                          # Player-safe barrel ONLY (zero Owner-only exports)
│   │       ├── classification.ts                 # DataClassification ('PUBLIC' | 'USER_PRIVATE' | 'OWNER_ONLY' | 'SYSTEM_PRIVATE')
│   │       ├── case.ts, character.ts, evidence.ts, mission.ts, asset.ts, session.ts
│   │       └── owner.ts, ownerContracts.ts, ownerScript.ts, unlockRule.ts, versioning.ts, snapshot.ts, publicationValidation.ts
│   ├── validation/
│   │   ├── index.ts                              # Shared foundation barrel (validationTypes + primitives)
│   │   ├── validationTypes.ts, primitives.ts     # Pure TS runtime validators & ValidationResult invariants
│   │   ├── playerAssetValidator.ts               # Player-safe asset ref & HTTPS deliveryUrl validation
│   │   ├── playerDtoValidator.ts                 # Player-safe evidence & mission submission request validation
│   │   ├── owner.ts, assetValidator.ts, ownerDtoProjection.ts, unlockRuleValidator.ts, publicationValidator.ts
│   │   └── __tests__/{primitives,assetValidator,unlockRuleValidator,dtoBoundaryValidator,publicationValidator}.test.ts
│   └── security/
│       ├── importBoundaryAnalyzer.ts             # TypeScript AST + HTML5 + Vite config PA3 boundary guard
│       ├── bundleLeakAnalyzer.ts                 # Production dist/ artifact & secret/Owner marker scanner
│       └── __tests__/{importBoundary,bundleLeakScanner}.test.ts
└── supabase/
    └── README.md                                 # Placeholder directory; zero migrations or Edge Functions yet
```

### 2.2. File Count & Category Breakdown

| Category | Count | Details |
|---|---:|---|
| Root config & manifests | 14 | `.env.example`, `.gitignore`, `AGENTS.md`, `ASSET_MANIFEST.csv`, `README.md`, `index.html`, `package.json`, `pnpm-lock.yaml`, `pnpm-workspace.yaml`, `tsconfig*.json` (3), `vite.config.ts`, `vitest.config.ts` |
| Application UI & routing (`src/` TSX/CSS) | 38 | Entry/router/layout (4), pages (5), shared components (5), feature components (23), `index.css` (1) |
| Domain & UI TypeScript contracts (`src/types/`) | 17 | `case.ts`, `roomPreview.ts`, and 15 modules in `src/types/domain/` (8 Player-safe + 7 Owner/System-only) |
| Data, constants, hooks & services (`src/`) | 10 | `evidenceCategories.ts` (1), mock data (3), async hooks (2), repositories/async types (4) |
| Runtime validation (`src/validation/`) | 11 | Shared/Player-safe validators (5) + Owner/System validators & barrels (6) |
| Security analyzers & CLI gates | 4 | `src/security/*.ts` (2) + `scripts/security/*.mjs` (2) |
| Automated Vitest test suites (`__tests__/`) | 8 | `primitives` (33), `assetValidator` (9), `unlockRuleValidator` (16), `dtoBoundaryValidator` (9), `publicationValidator` (8), `playerSessionRepository` (6), `importBoundary` (46), `bundleLeakScanner` (5) -> **132 tests** |
| Static hosting headers (`public/`) | 1 | `public/_headers` |
| Asset/content/Supabase placeholders | 8 | `assets/README.md`, 5 `.gitkeep` files, `content/cases/CASE_001/README.md`, `supabase/README.md` |
| Product, architecture, security & audit docs (`docs/`) | 16 | 9 existing docs + 7 Stage 0/1 audit reports in `docs/audit/` |
| **Total Repository Files (excluding `.git`, `node_modules`, `dist`)** | **127** | (`119` baseline files + `1` `.env.example` + `7` `docs/audit/*.md` reports) |

### 2.3. Generated / Ignored Directories Present Locally

| Directory | Status | Notes |
|---|---|---|
| `node_modules/` | Git-ignored (`line 20`) | Local pnpm virtual store; excluded from Git and delivery ZIP |
| `dist/` | Git-ignored (`line 21`) | Generated by `pnpm run build` (`index.html`, `_headers`, 1 CSS bundle, 1 JS bundle); excluded from Git and delivery ZIP |
| `.git/` | VCS metadata | Local Git object database; untouched by any write commands and excluded from delivery ZIP |

---

## 3. Dependencies & Configurations (`T0.1` & `T0.4`)

### 3.1. Runtime Dependencies (`package.json` `dependencies`)

| Package | Declared Range | Locked Version (`pnpm-lock.yaml`) | Role |
|---|---|---|---|
| `react` | `^19.0.0` | `19.2.5` | Core UI rendering |
| `react-dom` | `^19.0.0` | `19.2.5` | DOM mounting |
| `react-router-dom` | `^7.5.0` | `7.14.0` | Client-side routing (`/`, `/cases`, `/cases/:slug`, `/room-preview`, `*`) |
| `lucide-react` | `^0.511.0` | `0.511.0` | UI iconography |

### 3.2. Development Dependencies (`package.json` `devDependencies`)

| Package | Declared Range | Verified CLI / Locked Version | Role |
|---|---|---|---|
| `typescript` | `~5.8.3` | `5.9.3` (workspace binary) / `5.8.3` | Strict static typechecking & Compiler API AST security guard |
| `vite` | `^6.3.5` | `6.4.6` | Dev server & production bundler |
| `@vitejs/plugin-react` | `^4.4.1` | `4.7.0` | React Fast Refresh & JSX build transform |
| `tailwindcss` | `^4.1.7` | `4.2.2` | Utility styling engine |
| `@tailwindcss/vite` | `^4.1.7` | `4.2.2` | Vite v6 Tailwind CSS v4 integration |
| `vitest` | `^3.2.4` | `3.2.4` | Unit & integration test runner |
| `@types/react` | `^19.1.2` | `19.2.14` | React type definitions |
| `@types/react-dom` | `^19.1.2` | `19.2.3` | React DOM type definitions |

### 3.3. Configuration Audit
- **`tsconfig.app.json` & `tsconfig.node.json`:** `strict: true`, `noUnusedLocals: true`, `noUnusedParameters: true`, `noFallthroughCasesInSwitch: true`, `noUncheckedSideEffectImports: true`, `moduleResolution: "bundler"`. Path alias `@/* -> src/*` configured in `tsconfig.app.json`, `vite.config.ts`, and `vitest.config.ts`.
- **`package.json` scripts:** `dev`, `build` (`tsc -b && vite build`), `typecheck` (`tsc -b --noEmit`), `test` (`vitest run`), `test:watch` (`vitest`), `security:imports`, `security:bundle`, `security:check`, `preview`.
- **Missing `lint` script (`F-07`):** No `lint` script or ESLint dependency is configured. Per T0.4 rules, no fake `lint` script was fabricated.

---

## 4. Isolated Clean-Copy Verification (`T0.4`)

An isolated copy of `D:\Cipher` (excluding `.git`, `node_modules`, and `dist`) was created in `scratch\clean_verify`, verified clean (`has node_modules: False`, `has dist: False`), tested end-to-end, and deleted afterward:

| Step | Command | Exit Code | Evidence Summary |
|---|---|---:|---|
| 1. Lockfile install | `pnpm install --frozen-lockfile` | `0` | Resolved & linked `123` packages in `17.7s`; lockfile 100% in sync |
| 2. Lint | *(none in `package.json`)* | N/A | **NOT CONFIGURED** (no ESLint configured yet — Finding `F-07`) |
| 3. Typecheck | `pnpm run typecheck` | `0` | `tsc -b --noEmit` — `0` errors |
| 4. Unit & integration tests | `pnpm run test` | `0` | Baseline `128/128` passed (`132/132` post-Stage-1 remediation) across `8` test files |
| 5. Production build | `pnpm run build` | `0` | `1687` modules transformed; emitted `dist/index.html`, `dist/_headers`, CSS & JS bundles |
| 6. Security gate | `pnpm run security:check` | `0` | `security:imports` (`58/58` Player modules) + `security:bundle` (`4` artifacts, `0` leaks) PASS |
| 7. Runtime & browser check | `pnpm dev` + headless browser | `0` | `/`, `/cases`, `/cases/case-001`, `/room-preview` all HTTP 200, `0` console/page/network errors |

---

## 5. Missing Components vs Full MVP (`CIPHER_MVP.docx`) & Known Limitations

The following components belong to **Phase B (Stage 2+)** and are confirmed **NOT YET IMPLEMENTED** in the repository:

1. **Database & Migrations (`Stage 2 / B1`):** `supabase/` contains only `README.md`; zero PostgreSQL tables, migrations, seed scripts, or RLS policies exist yet.
2. **Authentication & Identity (`B2`):** No `@supabase/supabase-js` client, no Guest server-backed session token, no Account email registration/login, no Guest-to-Account claim endpoint, and no Owner role authentication.
3. **Server-Authoritative Gameplay Engine (`B3`):** No Edge Functions for server-side mission answer evaluation, score calculation, progressive evidence unlock, or audit logging.
4. **Private Storage & Signed URL Issuance (`B4` / `DEC-003`):** `ASSET_MANIFEST.csv` has headers only (`0` rows), `assets/cases/CASE_001/*` contain `.gitkeep` placeholders, and `PlayerEvidenceDTO.assets` returns `[]` until private bucket signed URLs are implemented.
5. **Owner Admin CMS (`/admin`, `B5`):** Not yet implemented (`AppRouter.tsx` serves Player public & `/room-preview` routes only).
6. **Official `CASE_001` Playable Runtime & Hosting (`B6`–`B7`):** `/room-preview` runs against in-memory synthetic preview data (`roomPreviewMock.ts`); Cloudflare Pages production deployment is not yet provisioned.
