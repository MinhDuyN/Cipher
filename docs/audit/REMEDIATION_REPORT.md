# REMEDIATION REPORT — CIPHER (STAGE 0 & STAGE 1)

- **Project:** Cipher (`D:\Cipher`)
- **Remediation Scope:** Stage 0 & Stage 1 findings permitted within the frontend/contract/validation/security boundary (zero Stage 2 database/Supabase changes, zero canon changes, zero new npm dependencies).
- **Summary:** **4 of 8 findings remediated and verified (`1` P1, `2` P2, `1` P3)**; **4 findings (`1` P2, `3` P3) intentionally kept OPEN / DEFERRED** because they belong to Stage 2 (`B1` Database Design) or Phase B backend/hosting provisioning.

---

## 1. Remediated Findings (`4` Fixed)

### 1.1. Finding `F-02` (`P1 — High`) — Client-Controlled `LOCKED` Evidence Unlock & Unvalidated Board/Async Boundary
- **Modules:** A3 (Async Boundary), A4 (Player Integration), A5 (Runtime Validation), A6 (Client Trust)
- **Files Changed:**
  - `src/services/playerSessionRepository.ts`
  - `src/pages/RoomPreviewPage.tsx`
  - `src/services/caseRepository.ts`
  - `src/services/__tests__/playerSessionRepository.test.ts`
- **Root Cause:**
  1. `mockPlayerSessionRepository.updateSessionBoardState(sessionId, nextState)` cloned and saved client-provided `evidenceStates` directly into `inMemoryBoardStates` without validating `sessionId`, `boardPosition` finite numbers, connection endpoints/labels, or authoritative lock state.
  2. `buildPlayerEvidenceDTOs(boardState)` computed `const stateStatus = boardState.evidenceStates[item.id]?.status ?? item.status;` before checking `if (stateStatus === 'LOCKED')`, meaning a client call mutating `prev-08`/`prev-09` from `'LOCKED'` to `'VIEWED'` could cause `startOrLoadPreviewSession` to return the unlocked DTO (`title`, `summary`, `contentMarkdown`).
  3. `RoomPreviewPage.tsx` fired `updateSessionBoardState` and `resetPreviewSessionBoard` promises without unmount tracking (`isMountedRef`), operation ordering (`boardOpSeqRef`), or `.catch(...)` error handling, and `caseRepository.getCaseBySlug` lacked a runtime `typeof slug === 'string'` guard.
- **Solution Implemented:**
  - Enforced `item.status === 'LOCKED'` unconditionally in `buildPlayerEvidenceDTOs` so authoritative locked items can never project unlocked fields.
  - Added `assertValidSessionId` and `validateAndNormalizeBoardState` in `playerSessionRepository.ts`: rejects `LOCKED -> unlocked` tampering (`RepositoryError('business', 'FORBIDDEN_EVIDENCE_UNLOCK')`), unknown/missing `evidenceId`s, `NaN`/`Infinity` `boardPosition` values, self/duplicate/locked connections, and connection labels exceeding `120` chars — with **zero mutation** of `inMemoryBoardStates` on failure.
  - Validated `caseSlug` in `startOrLoadPreviewSession` (`INVALID_CASE_SLUG`) and guarded non-string/whitespace `slug` in `caseRepository.getCaseBySlug`.
  - Added `isMountedRef`, monotonic `boardOpSeqRef`, and `.catch(...)` alert banner (`boardSyncWarning`) in `RoomPreviewPage.tsx`.
- **New Regression Tests & Result:** Added `3` integration/unit test cases in `src/services/__tests__/playerSessionRepository.test.ts` (`lines 124–247`) -> **PASS (`6/6` tests in file)**.

---

### 1.2. Finding `F-01` (`P2 — Medium`) — Runtime `TypeError` on Malformed Publish Payloads & Missing Minimum Entity Count Checks
- **Modules:** A2 (Versioning & Publication), A5 (Runtime Validation)
- **Files Changed:**
  - `src/validation/publicationValidator.ts`
  - `src/validation/unlockRuleValidator.ts`
  - `src/validation/__tests__/publicationValidator.test.ts`
- **Root Cause:**
  - `canMutateVersion(status)` and `validateVersionTransition(from, to)` indexed `PUBLICATION_LIFECYCLE_RULES[status]` without verifying `Object.prototype.hasOwnProperty`, throwing `TypeError` if given an invalid runtime `PublicationStatus` string.
  - `validateVersionLabelUniqueness`, `validateCloneToDraftInvariants`, `validateCaseVersionForPublish`, and `validateUnlockRulesForCaseVersion` assumed runtime objects and arrays (`input`, `caseVersion`, `caseMetadata`, `publicBriefing`, `missions`, `evidenceItems`, `assetIds`, `answerKeys`, `expectedSuspectIds`, `expectedEvidenceCodes`, `assets`, `unlockRules`) matched compile-time TypeScript interfaces, throwing `TypeError` on malformed JSON/import inputs instead of returning structured validation issues.
  - Empty `missions: []` or `evidenceItems: []` were not flagged with `STRUCT_MIN_ENTITY_COUNTS`.
- **Solution Implemented:**
  - Added `isValidPublicationStatus` using `VALID_PUBLICATION_STATUSES` + `Object.prototype.hasOwnProperty.call(PUBLICATION_LIFECYCLE_RULES, value)`.
  - Hardened `validateVersionLabelUniqueness`, `validateCloneToDraftInvariants`, `validateCaseVersionForPublish`, and `validateUnlockRulesForCaseVersion` with `isPlainObject` / `Array.isArray` / identifier guards at every nesting level, eliminated all `as unknown as` casts in `publicationValidator.ts`, and enforced `STRUCT_MIN_ENTITY_COUNTS` (`missions.length >= 1`, `evidenceItems.length >= 1`) and `INVALID_RELEASE_TARGET`.
- **New Regression Tests & Result:** Added `F-01 regression` test in `src/validation/__tests__/publicationValidator.test.ts` (`lines 340–404`) covering unknown status strings, `null` inputs, empty `missions`, and non-array nested fields -> **PASS (`8/8` tests in file)**.

---

### 1.3. Finding `F-03` (`P2 — Medium`) — Unreferenced Pre-A4 `roomPreviewRepository.ts` Retained Unsanitized `LOCKED` Items
- **Modules:** A1 (Domain Contracts), A3 (Async Boundary)
- **Files Changed:**
  - `src/services/roomPreviewRepository.ts`
  - `src/services/__tests__/playerSessionRepository.test.ts`
- **Root Cause:** `roomPreviewRepository.ts` was superseded in A4 by `playerSessionRepository.ts` (`0` callers in `src/`, already blocked from Player bundle by PA3 `PLAYER_ALLOWED_MODULES`), but still returned raw `INITIAL_PREVIEW_EVIDENCE` entries with `title` and `summary` populated on `LOCKED` items.
- **Solution Implemented:** Per `AGENTS.md` non-deletion rules, retained the file for history, added explicit `@deprecated` JSDoc notices pointing to `playerSessionRepository.ts`, and sanitized `LOCKED` items inside `mockRoomPreviewRepository.loadPreviewRoom` (`title: 'Chứng cứ chưa mở khóa'`, `summary: 'Chứng cứ chưa được mở khóa ở chặng hiện tại.'`, `previewContent: []`).
- **New Regression Tests & Result:** Verified in `src/services/__tests__/playerSessionRepository.test.ts` (`lines 239–246`) -> **PASS**.

---

### 1.4. Finding `F-05` (`P3 — Low`) — Missing `.env.example` Security Boundary Template
- **Modules:** Stage 0 (`T0.3`), A6 (Security Baseline)
- **File Created:** `.env.example`
- **Root Cause:** `.gitignore` whitelisted `!.env.example`, yet no template existed to instruct developers on the strict separation between public `VITE_*` variables and server-only `SUPABASE_SERVICE_ROLE_KEY` secrets.
- **Solution Implemented:** Created `.env.example` with commented non-secret placeholders and explicit security warnings against placing service-role keys, database URIs, or JWT secrets in client `.env` files.
- **Verification:** Confirmed `0` secret scanner hits and clean `pnpm run security:check`.

---

## 2. Before vs After Verification Summary

| Metric | Before Stage 0/1 Remediation | After Stage 0/1 Remediation |
|---|---:|---:|
| Open `P0` / `P1` findings | `1` (`F-02` P1) | **`0`** |
| Vitest unit & integration tests passing | `128 / 128` (`8` files) | **`132 / 132` (`8` files)** |
| `as any` / `: any` / `as unknown` in non-test `src/` | `0` | **`0`** |
| `pnpm run typecheck` | PASS (`exit 0`) | **PASS (`exit 0`)** |
| `pnpm run build` | PASS (`exit 0`) | **PASS (`exit 0`)** |
| `pnpm run security:check` (`imports` + `bundle`) | PASS (`58/58` modules, `0` leaks) | **PASS (`58/58` modules, `0` leaks)** |
| Browser smoke test (`/`, `/cases`, `/cases/case-001`, `/room-preview`) | PASS | **PASS (`0` console/page/network errors)** |

---

## 3. Open / Deferred Findings & Remaining Risks (Out of Stage 0/1 Scope)

| ID | Severity | Status | Reason Not Modified in Stage 1 & Required Next Action |
|---|---|---|---|
| `F-04` | **P2 — Medium** | **OPEN (Stage 2 `B1`–`B3`)** | Defining `ScorePolicy`, `Hint`, `GuestClaim`, `OwnerPreviewSession`, and `CompletedCaseReview` contracts requires Stage 2 database/API schema approval (`Master Task §2 & §9` strictly prohibit starting Stage 2). |
| `F-06` | **P3 — Low** | **OPEN (Stage 2 `B1`)** | `PublicCharacterProfile` keeps `assetNote` and `isCanonPendingSync` for current `/cases/case-001` placeholder cards; already stripped by `projectPublishedCharacterProfile` and blocked by `validatePublishedPublicSnapshot`. Separate into authoring-only DB columns in `B1`. |
| `F-07` | **P3 — Low** | **OPEN (Tooling/Docs)** | `package.json` has no `lint` script (no fake script added per `T0.4`); `src/validation/*` uses zero-dependency pure TS instead of `Zod` pending Edge Function/Deno evaluation in Phase B. |
| `F-08` | **P3 — Low** | **OPEN (Phase B Hosting/Backend)** | Live Cloudflare Pages CSP headers (`img-src`, `connect-src`) and server-side Auth, RLS, Edge Functions, and `DEC-003` signed URLs cannot be verified until Phase B backend/hosting provisioning is approved by the Product Owner. |
