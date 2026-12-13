# TEST & VERIFICATION RESULTS — CIPHER (STAGE 0 & STAGE 1)

- **Project:** Cipher (`D:\Cipher`)
- **Execution Date:** `2026-12-13` (UTC+7)
- **Overall Execution Status:** **ALL CONFIGURED CHECKS PASSED (`0` failed tests)**; `lint` is **`NOT CONFIGURED`**; backend server/RLS tests are **`NOT APPLICABLE / NOT VERIFIED (Stage 2+)`**.

---

## 1. Execution Environment

| Property | Verified Value |
|---|---|
| Operating System | Windows 11 (`Build 26300`, Windows PowerShell 5.1) |
| Node.js | `v26.15.0` (`C:\Program Files\nodejs\node.exe`) |
| Package Manager (`pnpm`) | `12.29.0` (`lockfileVersion: '9.0'`) |
| TypeScript (`tsc`) | `5.9.3` (workspace binary; `~5.8.3` declared in `package.json`) |
| Vite | `6.4.6` |
| Vitest | `3.2.4` |

---

## 2. Command-by-Command Verification Matrix

| Check | Command | Where Executed | Exit Code | Result & Concrete Evidence |
|---|---|---|---:|---|
| Clean-Copy Install (`T0.4`) | `pnpm install --frozen-lockfile` | Isolated `scratch\clean_verify` (`node_modules` & `dist` absent beforehand) | `0` | **PASS** — `123` packages resolved & linked in `17.7s`; zero lockfile drift; temp directory deleted cleanly afterward |
| Lint | *(no `lint` script in `package.json`)* | `D:\Cipher` | N/A | **NOT CONFIGURED** — ESLint is not installed; reported transparently per `T0.4` rules |
| Typecheck | `pnpm run typecheck` (`tsc -b --noEmit`) | Clean copy & `D:\Cipher` (post-remediation) | `0` | **PASS** — `0` TypeScript errors across `tsconfig.app.json` and `tsconfig.node.json` |
| Unit & Integration Tests | `pnpm run test` (`vitest run`) | `D:\Cipher` (post-remediation) | `0` | **PASS** — **`8 / 8` test suites, `132 / 132` tests passed, `0` failed, `0` skipped** (`2.08s`) |
| Production Build | `pnpm run build` (`tsc -b && vite build`) | Clean copy & `D:\Cipher` (post-remediation) | `0` | **PASS** — `1687` modules transformed in `3.96s`: `dist/index.html` (`1.09 kB`), `dist/assets/index-CfbCJygG.css` (`52.38 kB`), `dist/assets/index-BtV2fi8o.js` (`427.97 kB`), `dist/_headers` |
| Static Import Boundary Gate | `pnpm run security:imports` | `D:\Cipher` (post-remediation) | `0` | **PASS** — HTML inputs `[index.html]` -> Player entries `[src/main.tsx]` (`Owner entries: [none]`); `58/58` allowlisted Player modules & `4` declared runtime packages verified; `0` violations |
| Production Bundle Leak Gate | `pnpm run security:bundle` | `D:\Cipher` (post-remediation) | `0` | **PASS** — `4` Player artifacts verified against registered HTML entries; `0` orphan chunks; `0` Owner-only or secret leaks |
| Combined Security Gate | `pnpm run security:check` | Clean copy & `D:\Cipher` (post-remediation) | `0` | **PASS** — Both `security:imports` and `security:bundle` exited `0` |

---

## 3. Detailed Unit & Integration Test Breakdown (`132 / 132` Passed)

| Test Suite | Tests | Duration | Scope Covered |
|---|---:|---:|---|
| `src/validation/__tests__/primitives.test.ts` | `33` | `22ms` | `ValidationResult` invariants, non-empty strings, identifiers, safe HTTPS URLs, plain objects, allowlist keys, cycle-safe vs DAG `detectForbiddenKeys` with depth bounds |
| `src/validation/__tests__/assetValidator.test.ts` | `9` | `11ms` | `DEC-003` `mission_gated -> private_object` rule, `catalogue_preview` vs `live_gameplay` approval rules, `PlayerAssetRef` (`public_static` vs `private_signed` TTL `<= 15m`), raw storage key & local path rejection |
| `src/validation/__tests__/unlockRuleValidator.ts` (`unlockRuleValidator.test.ts`) | `16` | `16ms` | Declarative operator allowlist, max depth (`5`), max nodes (`50`), duplicate dependency warnings, `any_of` cycle vs deadlock reachability, required (`error`) vs optional (`warning`) unreachable targets |
| `src/validation/__tests__/dtoBoundaryValidator.test.ts` | `9` | `20ms` | Deep detached projections (`projectPublishedPublicSnapshot`), `LOCKED` vs unlocked `PlayerEvidenceDTO` & `PlayerMissionDTO`, rejection of unknown/brand-new Owner fields, `MissionSubmissionRequest` bounds |
| `src/validation/__tests__/publicationValidator.test.ts` | `8` | `36ms` | Lifecycle transitions, `review_locked` & `published` immutability, case-insensitive `versionLabel` uniqueness, Clone-to-Draft invariants, 5-category pre-publish report, **Stage 1 `F-01` malformed runtime payload & unknown enum resilience** |
| `src/services/__tests__/playerSessionRepository.test.ts` | `6` | `19ms` | Valid `submitMissionAttempt`, invalid request zero-side-effect guarantee, `AbortSignal` cancellation, **Stage 1 `F-02` client `FORBIDDEN_EVIDENCE_UNLOCK` prevention, `NaN`/invalid connection/sessionId rejection, slug guards, and `F-03` deprecated repository `LOCKED` sanitization** |
| `src/security/__tests__/importBoundary.test.ts` | `46` | `112ms` | PA3 exact `58`-module allowlist, comment-in-string AST parsing, `/src/...` & path traversal blocking, `import.meta.glob*`, `Worker`/`SharedWorker`, computed `import()`, HTML5 entry discovery, Vite `rollupOptions.input` discovery, undeclared/dev external package blocking |
| `src/security/__tests__/bundleLeakScanner.test.ts` | `5` | `37ms` | Live `dist/` clean scan, Owner marker detection, fake secret token detection (`sk_live_`, JWT, Postgres URI), and unattributed orphan JS chunk rejection |
| **Total** | **`132`** | **`274ms` test exec (`2.08s` total)** | **`0` failed, `0` skipped** |

---

## 4. Runtime & Browser Smoke Verification (`http://localhost:5174`)

Executed against live local Vite 6 dev server (`pnpm dev --port 5174 --strictPort`) via headless Chromium browser subagent (`host-verified visited_origins: http://localhost:5174`, `blocked_origins: none`):

| Route / Interactive Flow | HTTP Status | Observed Verification Evidence | Verdict |
|---|---:|---|---|
| `/` (Homepage) | `200` | Hero section, Featured `CASE_001 — NGƯỜI ĐƯỢC MỞ CỬA`, Case Catalogue preview (`CASE_001`–`CASE_004`), and 4-step How-to-Play section rendered cleanly | **PASS** |
| `/cases` (Cases Catalogue) | `200` | Filter tabs verified (`Tất cả hồ sơ 4`, `Xem trước 1`, `Sắp ra mắt 3`); `CASE_001` (`THE UNLOCKED DOOR`) and sealed `CASE_002`–`CASE_004` cards rendered cleanly | **PASS** |
| `/cases/case-001` (Case Detail) | `200` | Public non-spoiler briefing, metrics (`6` nhân vật, `4` nhiệm vụ, `13` chứng cứ), `NV-01`–`NV-06` cards, and `Mở phòng điều tra (Xem trước)` CTA rendered cleanly | **PASS** |
| `/room-preview` — Board & Library | `200` | Pinned cards (`PREV-01`, `PREV-02`, `PREV-03`) and SVG threads rendered; `Thư viện chứng cứ` (`7/9 đã mở`) displayed `PREV-08` & `PREV-09` as `ĐÃ KHÓA` with generic locked notice only (zero title/content leaks) | **PASS** |
| `/room-preview` — Document Viewer & Reset Board | `200` | `PREV-01` Document Viewer modal zoom (`100%` -> `115%` -> `85%` -> `100%`) verified; `Cài đặt -> Đặt lại toàn bộ bố cục mẫu` reset board cleanly with `0` sync error banners | **PASS** |
| `/room-preview` — 2-Step Mission Submission | `200` | Selected `ĐT-MẪU-02`, `PREV-01`–`PREV-03`, `KL-MẪU-B` -> Step 2 review -> submitted -> rendered preview confirmation (`Bản xem trước — Không chấm đúng/sai & chưa gửi dữ liệu lên hệ thống thật`) | **PASS** |

- **Browser Console Errors:** `0`
- **Uncaught Page / Runtime Errors:** `0`
- **Failed Network Requests (`HTTP >= 400` or aborted):** `0`

---

## 5. Failed, Unconfigured, and Not-Yet-Applicable Checks

- **Failed Tests:** **`0`**
- **Unconfigured Script:** `lint` (`NOT CONFIGURED` in `package.json` — Finding `F-07`).
- **Not Yet Applicable / Not Verified (Backend Stage 2 / Phase B):** PostgreSQL migration tests, RLS policy tests, Supabase Auth / Guest Claim tests, Edge Function answer/scoring/unlock tests, Private Storage signed URL tests, and live Cloudflare Pages response-header checks (`Finding F-08`).
