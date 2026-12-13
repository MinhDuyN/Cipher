# SECURITY FINDINGS & BASELINE REPORT — CIPHER (STAGE 0 `T0.3` & STAGE 1 `A6`)

- **Project:** Cipher (`D:\Cipher`)
- **Audit Scope:** Full Git commit history (`3` commits), all `127` workspace files, production `dist/` bundle output, frontend runtime code, and A1–A6 security boundaries.
- **Unresolved `P0` / `P1` Vulnerabilities in Current Scope:** **`0`** (1 `P1` client-unlock defect in the preview repository boundary was discovered and remediated in Stage 1 — Finding `F-02`).
- **Critical Boundary Notice:** Cipher is currently a **frontend application base with mock repositories**. Backend Authentication, PostgreSQL Row-Level Security (RLS), Supabase Edge Functions, and Private Object Storage signed URL issuance (`DEC-003`) are **NOT YET IMPLEMENTED** (Stage 2 / Phase B) and are explicitly marked **`NOT VERIFIED (Server not yet implemented)`**.

---

## 1. Secret & Credential Audit (`T0.3`)

### 1.1. Scan Coverage & Results

| Target Scanned | Patterns Checked | Result | Evidence |
|---|---|---|---|
| Full Git history (`git log -p --all`: `d55b8c0`, `d966bf7`, `9e091c9`) | `SUPABASE_SERVICE_ROLE`, `service_role`, `sk_live_`, `sk_test_`, `ghp_`, `AKIA[0-9A-Z]{16}`, PEM private keys, JWTs (`eyJhbGciOi...`), `postgres://user:pass@` | **0 matches** | Clean across all 3 historical commits |
| Active workspace (`127` files) | Same pattern set + `.env*`, `*.pem`, `*.key`, `*.pfx`, `*secret*`, `*credential*` file search | **0 real secrets** | No `.env`, `.env.local`, `.env.production`, `.pem`, or `.key` files exist. Only 3 synthetic unit-test fixtures exist in `src/security/__tests__/bundleLeakScanner.test.ts` to test leak detection |
| Production build (`dist/`) | `pnpm run security:bundle` (`scan-bundle-leaks.mjs`) | **0 leaks** | `4` Player artifacts verified (`index.html`, `_headers`, CSS, JS); `0` orphan chunks; `0` secret or Owner markers |

### 1.2. Environment & `.gitignore` Hygiene
- **`.gitignore` (`lines 9–18, 45–49`):** Correctly excludes `.env`, `.env.*`, `*.local`, `secrets/`, `*.pem`, `*.key`, `*.pfx`, `private/`, `owner-only/`, and `case-authoring-private/`, while whitelisting `!.env.example` and `!.dev.vars.example`.
- **Stage 0/1 Remediation (`F-05` — `P3`, FIXED):** Created [`.env.example`](file:///d:/Cipher/.env.example) with commented non-secret placeholders and explicit rules forbidding `SUPABASE_SERVICE_ROLE_KEY`, database credentials, or JWT secrets in any `VITE_*` client variable.

---

## 2. Data Classification & Exposure Matrix (`A1` / `A5` / `A6`)

| Classification | Canonical Examples | Current Location / Contract | Allowed in Player Bundle / Player DTO? | Enforcement Mechanism Verified in Stage 1 |
|---|---|---|---|---|
| `PUBLIC` | Catalogue summaries, public case intro, `NV-01`–`NV-06` public roles, public cover placeholders | `src/data/mockCases.ts`, `PublicCaseSummary`, `PublicCaseDetail`, `PublicPlayerAssetRef` | **Yes** (Published only) | `projectPublishedPublicSnapshot` + `validatePublishedPublicSnapshot` deep allowlist (`ownerDtoProjection.ts`) |
| `USER_PRIVATE` (Gated / Session) | Unlocked evidence content, `PrivatePlayerAssetRef` signed URLs (`DEC-003`), `PlaySession`, `SessionBoardState`, `MissionSubmissionRequest` | `src/types/domain/evidence.ts`, `session.ts`, `playerSessionRepository.ts` | **Only unlocked session-scoped items**; `LOCKED` branch strips `title`, `summary`, `contentMarkdown`, `assets` | `validatePlayerEvidenceDTO` allowlist (`playerDtoValidator.ts`) + authoritative lock enforcement (`playerSessionRepository.ts` `F-02`) |
| `OWNER_ONLY` | `OwnerMasterScript`, `OwnerMissionAnswerKey`, `OwnerCharacterProfile` (`isCulprit`, `hiddenMotive`, `alibiTruth`), `UnlockRuleDefinition`, Draft/Review versions | `src/types/domain/{owner,ownerContracts,ownerScript,unlockRule,versioning}.ts`, `src/validation/{owner,ownerDtoProjection,publicationValidator,unlockRuleValidator,assetValidator}.ts` | **NEVER** | Physically separated modules + PA3 exact 58-module Player allowlist (`security:imports`) + `dist/` bundle marker scanner (`security:bundle`). **Zero real `CASE_001` Owner Master Script or Answer Key files exist in the repo.** |
| `SYSTEM_PRIVATE` | `PublishedCaseSnapshot.serverRuntimePayload`, `AssetRecord.storageKey`/`sourcePath`, internal audit metadata | `src/types/domain/{snapshot,ownerContracts}.ts` | **NEVER** | Blocked by PA3 import boundary guard, `OWNER_FORBIDDEN_FIELDS`, and `validatePlayerAssetRef` raw-storage-key rejection |

---

## 3. Authentication, Authorization, Client Trust & Supabase Readiness

### 3.1. Authentication & Authorization Status
- **Current Implementation:** **Not yet implemented** (no login UI, no `/admin` route, no `@supabase/supabase-js` SDK, no JWT/cookie handling).
- **Design Readiness:** `PlaySession` (`src/types/domain/session.ts`) cleanly distinguishes `GuestSoloPlaySession` (`mode: 'guest_solo'`, opaque non-secret `guestSessionRef`) and `AccountSoloPlaySession` (`mode: 'account_solo'`, `accountId`), both bound to an immutable `caseVersionId`.
- **Verification Status:** **`NOT VERIFIED (Deferred to Phase B2 — Identity & Session Foundation)`**.

### 3.2. Client Trust Analysis
- **Score:** Client contracts contain **zero client-calculated score fields**. `MissionSubmissionRequest` transmits only structured player choices (`suspectId`, `conclusionId`, `evidenceIds`, `optionalNote`, `clientRequestId`); `MissionSubmissionResponse` in preview returns `outcome: 'recorded_preview'` without evaluating canon answers on the client.
- **Evidence Unlock (`F-02` — `P1`, FIXED):** During Stage 1 audit, we identified that `mockPlayerSessionRepository.updateSessionBoardState` previously accepted client-mutated `evidenceStates[id].status` values and `buildPlayerEvidenceDTOs` read `boardState.evidenceStates[item.id]?.status` before checking whether `item.status === 'LOCKED'`. A crafted client call mutating a `LOCKED` item (`prev-08`/`prev-09`) to `'VIEWED'` could therefore unlock preview evidence in memory. **Remediated in Stage 1:** `buildPlayerEvidenceDTOs` now enforces authoritative `LOCKED` status unconditionally, and `updateSessionBoardState` rejects any lock-state tampering with `RepositoryError('business', 'FORBIDDEN_EVIDENCE_UNLOCK')` before mutating state.
- **Browser Storage:** Zero `localStorage` or `sessionStorage` usage anywhere in `src/` — session state cannot be persisted or tampered via DevTools Application Storage.
- **Phase B Requirement:** In Phase B3/B4, Edge Functions and PostgreSQL RLS must treat **all** browser inputs (`sessionId`, `caseVersionId`, `missionId`, `evidenceIds`, board mutations) as untrusted.

### 3.3. Supabase Security Readiness
- `supabase/README.md` is a 3-line reservation file. No Supabase URL, anon key, service-role key, schema, RLS policy, or Edge Function exists yet.
- **Stage 2 (`B1`) Mandatory Guardrails:** Default-deny RLS on all tables; separate `case_owner_scripts` / `mission_answer_keys` tables inaccessible to `anon` and `authenticated` roles; `DEC-003` private bucket for mission-gated evidence assets with short-lived signed URLs issued only by server-verified Edge Functions.

---

## 4. Frontend Application Security Audit

| Control Area | Inspection Evidence | Status |
|---|---|---|
| XSS & Unsafe DOM APIs | Scanned all non-test `src/` files for `dangerouslySetInnerHTML`, `innerHTML`, `outerHTML`, `document.write`, `eval(`, `new Function` -> **`0` occurrences**. All text renders through React JSX auto-escaping. | **PASS** |
| Asset & URL Handling | `BoardEvidenceCard.tsx` (`line 65`) and `DocumentViewerModal.tsx` (`line 66`) render `<img src>` exclusively through `getValidatedAssetDeliveryUrl()`, which enforces HTTPS-only URLs (`validateSafeHttpsUrl`), rejects credentials/control chars/local paths/raw storage keys, and enforces `expiresAt` TTL bounds (`<= 15 min`) on `private_signed` assets. | **PASS** |
| Static Import Boundary (`A6.1 R7`) | `importBoundaryAnalyzer.ts` parses HTML5 entries (`index.html`), resolves effective Vite 6 build inputs via `resolveConfig`, enforces `PLAYER_ALLOWED_MODULES` (exact `58` files, deny-by-default) and `DEFAULT_DECLARED_RUNTIME_DEPENDENCIES` (`4` packages), and fails closed on `/src/...`, traversal, `import.meta.glob*`, computed `import()`, `Worker`/`SharedWorker`, `require()`, and `importScripts()`. Verified by `46` unit tests. | **PASS** |
| Bundle Leak & Orphan Chunk Gate (`A6.2 R7`) | `bundleLeakAnalyzer.ts` attributes every emitted JS/CSS/worker asset in `dist/` back to registered Player HTML entries, rejects orphan chunks, and scans for Owner symbols/field markers and secret tokens (`SUPABASE_SERVICE_ROLE_KEY`, `sk_live_`, `ghp_`, `AKIA...`, PEM keys, JWTs, DB URIs). Verified by `5` unit tests + live `dist/` scan. | **PASS** |
| HTTP Security Headers & CSP (`A6.3`) | `public/_headers` (copied to `dist/_headers`) sets `default-src 'self'; script-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'`, `HSTS`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: DENY`, `Permissions-Policy`. Local dev headers in `vite.config.ts` omit HSTS on HTTP. | **PASS (Config)** / **Live Hosting `NOT VERIFIED` (`F-08`)** |
| Console / Log Leakage | Scanned `src/` for `console.log`/`debug`/`info`/`warn`/`error` -> **`0` occurrences** in application, service, validation, and security modules. | **PASS** |

---

## 5. Consolidated Security & Integrity Findings

| ID | Severity | Module / File | Summary & Exploit/Risk Scenario | Status |
|---|---|---|---|---|
| `F-02` | **P1 — High** | `src/services/playerSessionRepository.ts`, `src/pages/RoomPreviewPage.tsx`, `src/services/caseRepository.ts` | **Client-controlled `LOCKED` evidence unlock & unvalidated board-state/async boundary:** `updateSessionBoardState` previously stored unvalidated client `evidenceStates` and `buildPlayerEvidenceDTOs` trusted `boardState.evidenceStates[id].status` over authoritative `item.status === 'LOCKED'`, allowing a tampered update call to reveal locked preview evidence; `RoomPreviewPage` also lacked unmount/race/rejection guards on board sync/reset. | **FIXED & VERIFIED** (`playerSessionRepository.test.ts`) |
| `F-01` | **P2 — Medium** | `src/validation/publicationValidator.ts`, `src/validation/unlockRuleValidator.ts` | **Uncaught runtime `TypeError` on malformed publish inputs:** Passing an invalid runtime `PublicationStatus`, `null` input, or non-array nested fields threw `TypeError` instead of returning `canPublish: false` in `PublicationValidationReport`; empty `missions`/`evidenceItems` lacked `STRUCT_MIN_ENTITY_COUNTS` enforcement. | **FIXED & VERIFIED** (`publicationValidator.test.ts`) |
| `F-03` | **P2 — Medium** | `src/services/roomPreviewRepository.ts` | **Legacy pre-A4 repository retained unsanitized `LOCKED` fields:** Unreferenced A3 module returned `PreviewEvidenceItem` objects with `title`/`summary` intact on `LOCKED` items. | **FIXED & VERIFIED** (`@deprecated` + `LOCKED` sanitization + excluded by PA3 allowlist) |
| `F-04` | **P2 — Medium** | `src/types/domain/*` | **Phase B MVP domain contracts not yet defined:** `ScorePolicy`, `Hint`, `GuestClaim`, `OwnerPreviewSession`, and `CompletedCaseReview` remain to be specified in Stage 2 (`B1`–`B3`). | **OPEN (Deferred to Stage 2 by scope rule)** |
| `F-05` | **P3 — Low** | `.env.example` | **Missing `.env.example` boundary template:** Whitelisted in `.gitignore` (`!.env.example`) but absent on disk. | **FIXED & VERIFIED** |
| `F-06` | **P3 — Low** | `src/types/domain/character.ts` | **Pre-alpha authoring fields on `PublicCharacterProfile`:** `assetNote` and `isCanonPendingSync` exist on UI type for preview cards (already stripped by `projectPublishedCharacterProfile` and blocked by `validatePublishedPublicSnapshot`). | **OPEN (B1 DB column separation note)** |
| `F-07` | **P3 — Low** | `package.json`, `docs/*` | **No `lint` script & `Zod` vs pure-TS validation doc note:** `lint` is not configured; A5 uses zero-dependency pure-TS validators rather than `Zod`. | **OPEN (Documented)** |
| `F-08` | **P3 — Low** | `public/_headers`, Backend | **Production CSP & Server Security Enforcement not live-verified:** `img-src https:` / `connect-src 'self'` await Cloudflare Pages + Supabase origins; RLS, Auth, Edge Functions, and `DEC-003` signed URLs are not yet implemented. | **OPEN (`NOT VERIFIED` until Phase B)** |

---

## 6. Explicit Security Limitations Statement

1. **Frontend guards are defense-in-depth, NOT access control:** Static import boundary checks (`A6.1`), bundle scans (`A6.2`), and TypeScript runtime validators (`A5`) guarantee that the Player frontend bundle contains zero Owner-only modules/secrets and validates DTO shapes cleanly, **but they cannot substitute for PostgreSQL RLS, server-side authentication/authorization, Edge Function answer/unlock evaluation, or Private Storage signed URL authorization (`DEC-003`)**.
2. **Backend verification gate:** All server-side security controls remain **`NOT VERIFIED`** until Phase B (`B1`–`B7`) is implemented and independently audited.
