# A1–A6 ARCHITECTURE AUDIT REPORT — CIPHER (STAGE 1)

- **Project:** Cipher (`D:\Cipher`)
- **Audit Baseline:** Local `HEAD` `9e091c9eb98422a670990c2636a6d256770bc69d` + A5/A6 working tree + Master MVP Plan v1.0 (`CIPHER_MVP.docx`)
- **Methodology:** Full source-code inspection across all `15` domain contract files, `4` service modules, `2` async hooks, `11` runtime validation modules, `2` security analyzers, `2` CLI security gates, and `38` React routing/layout/page/feature files.

---

## 1. A1 — Domain Contracts & Data Classification

### 1.1. Scope & Files Inspected
- `src/types/domain/{index,classification,case,character,evidence,mission,asset,session}.ts` (Player-safe domain layer)
- `src/types/domain/{owner,ownerContracts,ownerScript,unlockRule,versioning,snapshot,publicationValidation}.ts` (Owner/System-only domain layer)
- `src/types/{case,roomPreview}.ts` (UI adapter aliases & preview room settings)

### 1.2. Evaluation Against Mandatory Questions (1–8)
1. **Business domain alignment:** Core investigation concepts (`Case`, `CaseVersion`, `Character` [Public vs Owner], `Mission` [`stageNumber`/`stageLabel` modeling Chapter/Stage], `Evidence` [discriminated `LOCKED` vs unlocked], `Asset` [`public_static` vs `private_signed`], `UnlockRule`, `OwnerMasterScript`, `PublishedCaseSnapshot`, `PlaySession` [`guest_solo` vs `account_solo`], `SessionEvidenceState`, `SessionBoardState`, `MissionSubmissionRequest`/`Response`) accurately model progressive evidence reveal (`DEC-001`–`DEC-003`). Phase B contracts (`ScorePolicy`, `Hint`, `GuestClaim`, `OwnerPreviewSession`, `CompletedCaseReview`) are not yet created (`Finding F-04`).
2. **Duplicate definitions:** `src/types/case.ts` uses zero-duplication type aliases (`export type CaseSummary = PublicCaseSummary`, etc.) over `src/types/domain/`. Legacy pre-A4 preview types (`PreviewEvidenceItem`, `PreviewMission`) remain in `src/types/roomPreview.ts` solely to type `src/data/roomPreviewMock.ts` before `playerSessionRepository.ts` maps them into `PlayerEvidenceDTO` / `PlayerMissionDTO`.
3. **Cross-module contract consistency:** Entity IDs (`CaseId`, `CaseVersionId`, `CharacterId`, `MissionId`, `EvidenceId`, `AssetId`, `UnlockRuleId`) and business codes (`EV001`, `NV-01`, `CASE_001`) are consistent across A1–A5. Notice that `UnlockCondition` references missions by `missionId` and evidence by `evidenceCode`, which `unlockRuleValidator.ts` (`lines 357–363`) maps deterministically via `evidenceIdToCode` / `evidenceCodeToId`.
4. **Unnecessary `any` usage:** **`0` occurrences** of `: any` or `as any` across all domain, service, validation, security, and UI files.
5. **Unsafe type assertions:** **`0` occurrences** of `as unknown as` in non-test `src/` files (Stage 1 remediation removed the temporary casts in `publicationValidator.ts` in favor of explicit runtime type narrowing).
6. **Public / Gated / Owner-only separation:** Explicitly modeled via `DataClassification` (`PUBLIC`, `USER_PRIVATE`, `OWNER_ONLY`, `SYSTEM_PRIVATE`) and physically split so `src/types/domain/index.ts` exports **zero** `OWNER_ONLY` or `SYSTEM_PRIVATE` types, while all Owner contracts reside in `ownerContracts.ts`, `ownerScript.ts`, `unlockRule.ts`, `versioning.ts`, `snapshot.ts`, `publicationValidation.ts`, and `owner.ts`.
7. **Frontend over-privileged data risk:** `LockedPlayerEvidenceDTO` (`evidence.ts` `lines 26–32`) and `LockedPlayerMissionDTO` (`mission.ts` `lines 22–27`) structurally omit `title`, `summary`, `objective`, `checklist`, `contentMarkdown`, and `assets` at the TypeScript union level and reject extra keys at runtime (`playerDtoValidator.ts`).
8. **Circular dependencies between domain modules:** **None (`0` cycles)** — verified via TypeScript AST dependency graph traversal.

### 1.3. A1 Domain Coverage Matrix

| Domain Concept | Status in `src/types/domain/` | Notes |
|---|---|---|
| `Case` & `CaseCatalogueStatus` | Implemented (`case.ts`, `ownerContracts.ts`) | Separates `PublicCaseSummary`/`PublicCaseDetail` from `CaseRecord` |
| `CaseVersion` & `PublicationStatus` | Implemented (`case.ts`, `versioning.ts`) | `draft` -> `review` -> `published` -> `archived` |
| `Chapter` / Stage | Modeled on `Mission` (`mission.ts`) | `stageNumber` + `stageLabel` (`Chặng 1`..`Chặng 4`) |
| `Character` | Implemented (`character.ts`, `ownerContracts.ts`) | `PublicCharacterProfile` vs `OwnerCharacterProfile` (`Finding F-06` notes `assetNote`/`isCanonPendingSync` stripped on publish) |
| `Mission` & `Interaction` (Checklist / Structured Submission) | Implemented (`mission.ts`, `session.ts`, `ownerContracts.ts`) | `MissionChecklistItem`, `MissionSubmissionRequest`/`Response`, `OwnerMissionAnswerKey` |
| `Evidence` | Implemented (`evidence.ts`, `ownerContracts.ts`) | `PlayerEvidenceDTO` (`LOCKED` vs `NEW`/`VIEWED`/`PINNED`) vs `EvidenceDefinition` |
| `Asset` | Implemented (`asset.ts`, `ownerContracts.ts`) | `PublicPlayerAssetRef` / `PrivatePlayerAssetRef` (`expiresAt`) vs `AssetRecord` |
| `Unlock Rule` | Implemented (`unlockRule.ts`) | Declarative AST (`initial`, `mission_completed`, `evidence_viewed`, `all_of`, `any_of`) — no arbitrary JS |
| `Play Session`, `Progress`, `Board` | Implemented (`session.ts`, `evidence.ts`) | `GuestSoloPlaySession`, `AccountSoloPlaySession`, `SessionEvidenceState`, `SessionBoardState`, `SessionBoardConnection` |
| `Score Policy`, `Hint`, `Guest Claim`, `Owner Preview`, `Replay / Review` | **Deferred to Stage 2 (`B1`–`B3`)** | Documented as `Finding F-04` (`P2`, Open for Stage 2 design) |
| `Room` (Multiplayer / Co-op) | **Deferred by `DEC-001`** | Explicitly out of MVP scope per `DECISIONS_PENDING.md` |

- **A1 Conclusion:** **PASS WITH STAGE-2 INPUT NOTES** (`0` P0/P1 defects; `F-04` [P2] and `F-06` [P3] documented as clean Stage 2 `B1` schema inputs).

---

## 2. A2 — Versioning & Publication

### 2.1. Scope & Files Inspected
- `src/types/domain/{versioning,snapshot,publicationValidation,case,session}.ts`
- `src/validation/{publicationValidator,ownerDtoProjection,unlockRuleValidator,assetValidator}.ts`
- `src/validation/__tests__/publicationValidator.test.ts`

### 2.2. Evaluation Against Mandatory Questions (1–7)
1. **Is every `PlaySession` bound to a fixed `CaseVersion`?** **Yes.** `BasePlaySession` (`session.ts` `lines 27–28`) requires immutable `caseVersionId: string` and `versionLabel: string`, and `MissionSubmissionRequest` (`line 86`) carries `caseVersionId` so submissions always validate against the session's bound version.
2. **Can `Published` content be edited directly?** **No.** `PUBLICATION_LIFECYCLE_RULES.published` (`versioning.ts` `lines 40–45`) enforces `mutationPolicy: 'immutable'`, `canMutateVersion('published') === false`, `canMutateVersion('review') === false` (`review_locked`), and permits only `published -> archived`.
3. **Are active players affected mid-session when Owner edits a case?** **No by contract.** Editing a published case requires `CloneCaseVersionToDraftInput`/`Result` (`versioning.ts` `lines 116–134`), creating a brand-new `DraftCaseVersion` (`newVersionId`, `sourceVersionId`), while active `PlaySession`s remain bound to the immutable `PublishedCaseSnapshot` (`snapshotId` / `caseVersionId`).
4. **Are `Draft` and `Published` strictly distinguished?** **Yes.** `PUBLICATION_LIFECYCLE_RULES` sets `isPlayerDistributable: true` **exclusively** for `'published'` (`false` for `'draft'`, `'review'`, `'archived'`), and `CaseCatalogueStatus` (`coming_soon` | `preview` | `available`) is modeled separately from `PublicationStatus`.
5. **Is version updating controlled?** **Yes.** `validateVersionTransition`, `validateVersionLabelUniqueness` (case-insensitive free-form uniqueness within a Case), and `validateCloneToDraftInvariants` enforce lifecycle transitions and clean lineage.
6. **Does Replay/Review reference the exact version played?** `PlaySession` preserves `caseVersionId` and `versionLabel`, and `ArchivedCaseVersion` retains `snapshotId` (`isImmutable: true`) for historical lookup. Full `CompletedCaseReview` DTOs belong to Phase B3/B6 (`Finding F-04`).
7. **Is Evidence-to-Mission consistency enforced before publish?** **Yes.** `validateCaseVersionForPublish` (`publicationValidator.ts`) verifies mission stage uniqueness, evidence code uniqueness, asset & character portrait references, answer-key mission/suspect/evidence references, unlock reachability (`required unreachable = error`, `optional unreachable = warning`), `DEC-003` asset approval/storage rules, and `PublishedPublicSnapshot` Owner-leakage freedom.

### 2.3. Findings & Fixes in A2
- **`F-01` (`P2 — Medium`, FIXED):** `canMutateVersion`, `validateVersionTransition`, `validateCloneToDraftInvariants`, and `validateCaseVersionForPublish` previously threw runtime `TypeError` if given an invalid runtime `PublicationStatus` or non-array/null fields, and did not enforce `STRUCT_MIN_ENTITY_COUNTS` on empty `missions`/`evidenceItems`. Remediated and verified with new unit tests in `publicationValidator.test.ts`.
- **A2 Conclusion:** **PASS** (Contract & pre-publish validator complete; database trigger/RLS immutability enforcement scheduled for Stage 2 `B1`).

---

## 3. A3 — Async Boundary

### 3.1. Scope & Files Inspected
- `src/services/{asyncTypes,caseRepository,playerSessionRepository,roomPreviewRepository}.ts`
- `src/hooks/{useAsyncQuery,useAsyncMutation}.ts`
- `src/pages/{HomePage,CataloguePage,CaseDetailPage,RoomPreviewPage}.tsx`
- `src/features/room-preview/SubmitInvestigationModal.tsx`

### 3.2. Evaluation Against Mandatory Questions (1–8)
1. **Consistent API error normalization:** `RepositoryError` & `normalizeRepositoryError` (`asyncTypes.ts`) normalize errors into `'network' | 'not_found' | 'unauthorized' | 'business' | 'cancelled' | 'unknown'` with safe Vietnamese `userMessage`s.
2. **State updates after component unmount:** `useAsyncQuery` (`lines 58, 79–80`) aborts its `AbortController` on cleanup and checks `requestId === requestIdRef.current && !controller.signal.aborted`. `useAsyncMutation` (`lines 39–47, 73`) tracks `isMountedRef` and aborts in-flight controllers on unmount without falsifying success. **Finding `F-02`:** `RoomPreviewPage` previously fired raw `playerSessionRepository.updateSessionBoardState` and `resetPreviewSessionBoard` promises without unmount or sequence checks — **FIXED in Stage 1** via `isMountedRef` + `boardOpSeqRef` + `.catch(...)`.
3. **Race conditions:** Query dependency switches increment `requestIdRef` and abort prior requests; board updates/resets in `RoomPreviewPage` now use monotonic `boardOpSeqRef` to ignore stale completions.
4. **Duplicate action prevention:** `useAsyncMutation.execute` (`lines 55–57`) blocks re-entry while `inFlightControllerRef.current !== null`, `SubmitInvestigationModal` disables submit while `isSubmitting`, and `clientRequestId` stays stable across retries until inputs change (`lines 69–76`) to support Phase B server idempotency.
5. **Loading states:** Present on `HomePage`, `CataloguePage`, `CaseDetailPage`, `RoomPreviewPage`, and `SubmitInvestigationModal`.
6. **Timeout / disconnect handling:** `RepositoryErrorKind` supports `'network'` and `'cancelled'`, and retry UI buttons (`Thử lại`) exist on every page and submission modal. Explicit HTTP request timeout wrappers will attach to the Supabase/fetch adapter in Phase B.
7. **Unsafe automatic retries:** **Zero automatic background retries** exist on mutations; retries occur only on explicit user click while preserving the idempotency `clientRequestId`.
8. **Business vs network error distinction:** Explicitly distinguished by `RepositoryError.kind` (`'business'` vs `'network'` vs `'cancelled'`).

### 3.3. Findings & Fixes in A3
- **`F-02` (`P1`/`P2` async portion, FIXED):** Added mount, sequence, and `.catch(...)` alert handling to `RoomPreviewPage.tsx`.
- **`F-03` (`P2 — Medium`, FIXED):** Marked unused `src/services/roomPreviewRepository.ts` `@deprecated` and sanitized its `LOCKED` items.
- **A3 Conclusion:** **PASS**.

---

## 4. A4 — Player Integration

### 4.1. Scope & Files Inspected
- `src/pages/{HomePage,CataloguePage,CaseDetailPage,RoomPreviewPage,NotFoundPage}.tsx`
- `src/features/room-preview/*` (11 components), `src/features/case-detail/*` (4 components), `src/features/catalogue/*` (2 components), `src/features/home/*` (4 components)
- `src/services/{caseRepository,playerSessionRepository}.ts`

### 4.2. Evaluation Against Mandatory Questions (1–9)
1. **Proper domain contract consumption:** All UI components consume `CaseSummary`, `CaseDetail`, `PlaySession`, `PlayerMissionDTO`, `PlayerEvidenceDTO`, `SessionEvidenceState`, `SessionBoardState`, `MissionSubmissionRequest`, and `MissionSubmissionResponse` through `caseRepository` and `playerSessionRepository` (zero direct mock-data imports in pages/components).
2. **Consistent progression:** `MissionPanel` renders `completed` (`Chặng 1`), `current` (`Chặng 2`), and `locked` (`Chặng 3`, `Chặng 4` — generic notice only, zero future title/objective spoilers).
3. **Progressive evidence reveal rules:** `EvidenceLibraryPanel` (`7/9 đã mở`) renders `LOCKED` items (`PREV-08`, `PREV-09`) with only `genericNotice` and no viewer/pin actions; `EvidenceBoard` and `DocumentViewerModal` accept only `UnlockedPlayerEvidenceDTO`.
4. **Is mission/evidence unlock handled arbitrarily on frontend?** Frontend UI never unlocks missions or locked evidence. During Stage 1 audit, **Finding `F-02` (`P1`)** uncovered that `mockPlayerSessionRepository.updateSessionBoardState` did not reject tampered `status` upgrades on `LOCKED` items — **FIXED in Stage 1** (`FORBIDDEN_EVIDENCE_UNLOCK` + unconditional authoritative lock check in `buildPlayerEvidenceDTOs`).
5. **Client score trust:** Zero client score state or calculation exists.
6. **Spoofed progression requests:** In the local preview repository, `submitMissionAttempt` validates the request via `validateMissionSubmissionRequest` and records only `outcome: 'recorded_preview'` without unlocking Stage 3/4 or evaluating real canon answers. Server-side progression enforcement is **NOT YET IMPLEMENTED** (Phase B3).
7. **Guest vs Account differentiation:** Modeled cleanly in `PlaySession` (`GuestSoloPlaySession` vs `AccountSoloPlaySession`) and explained transparently in `InvestigationStartPanel.tsx` (`ĐÃ LÊN KẾ HOẠCH`). Server-side Guest TTL, Account auth, and Guest Claim belong to Phase B2.
8. **Replay & Review history:** Deferred to Phase B3/B6 (`Finding F-04`).
9. **Loading, error, and empty states:** Complete and localized in Vietnamese across `HomePage`, `CataloguePage` (including empty filter state), `CaseDetailPage` (including missing-case fallback), `RoomPreviewPage` (`loading`, `error`, `empty`, and empty-board HUD), and `NotFoundPage`.

- **A4 Conclusion:** **PASS (Frontend Preview & Contract Boundary Verified; Server Gameplay Enforcement Deferred to Phase B)**.

---

## 5. A5 — Runtime Validation

### 5.1. Scope & Files Inspected
- `src/validation/{validationTypes,primitives,playerAssetValidator,assetValidator,playerDtoValidator,ownerDtoProjection,dtoBoundaryValidator,unlockRuleValidator,publicationValidator,index,owner}.ts`
- `src/validation/__tests__/{primitives,assetValidator,unlockRuleValidator,dtoBoundaryValidator,publicationValidator}.test.ts`

### 5.2. Evaluation Against Mandatory Questions (1–6)
1. **Unvalidated inputs found?** `validateMissionSubmissionRequest`, `validatePlayerAssetRef`, `validatePlayerEvidenceDTO`, `validateUnlockRuleDefinition`, and `validatePublishedPublicSnapshot` all enforced strict allowlists. Stage 1 audit identified two gaps: (`F-01`) `publicationValidator.ts` / `unlockRuleValidator.ts` trusted top-level/array shapes and enum keys at runtime, and (`F-02`) `playerSessionRepository.updateSessionBoardState` / `resetPreviewSessionBoard` / `startOrLoadPreviewSession` and `caseRepository.getCaseBySlug` lacked runtime input validation. **Both were remediated in Stage 1.**
2. **Blind API trust:** Avoided — `BoardEvidenceCard` and `DocumentViewerModal` validate asset delivery URLs via `getValidatedAssetDeliveryUrl()` at render boundary, and `ownerDtoProjection` constructs detached deep-cloned DTOs while rejecting any unknown key (`UNEXPECTED_KEY`).
3. **Missing field handling:** `validateAllowlistKeys`, `validateNonEmptyString`, and `validateIdentifier` reject `undefined`, `null`, empty/whitespace strings, control characters, and missing required fields without silent coercion.
4. **Pre-action validation:** `submitMissionAttempt` and `updateSessionBoardState` validate `AbortSignal` and full payload invariants **before** generating results or mutating `inMemoryBoardStates` (proven by state-snapshot tests).
5. **Invalid enum / ID rejection:** All enums (`PublicationStatus`, `EvidenceCategory`, `CaseCatalogueStatus`, `UnlockTargetType`, `PlayerAssetDeliveryType`, `PlayerEvidenceProgressStatus`) and identifiers (`^[A-Za-z0-9][A-Za-z0-9._:-]*$`) are checked against explicit `Set`s and regexes at runtime.
6. **Validation error vs system error distinction:** `ValidationResult<T>` invariants (`validationTypes.ts`) guarantee `valid: true` never coexists with `severity: 'error'` and `valid: false` always contains `>= 1` error issue; repositories map validation failures to `RepositoryError('business', ...)` distinct from `'network'` or `'unknown'`.

- **A5 Conclusion:** **PASS** (`75` dedicated unit tests across 5 validation test suites + `6` repository validation tests all PASS).

---

## 6. A6 — Security Baseline

### 6.1. Scope & Files Inspected
- `src/security/{importBoundaryAnalyzer,bundleLeakAnalyzer}.ts`
- `scripts/security/{check-import-boundary,scan-bundle-leaks}.mjs`
- `src/security/__tests__/{importBoundary,bundleLeakScanner}.test.ts`
- `public/_headers`, `vite.config.ts`, `docs/security/SECURITY_HEADERS.md`, `.gitignore`, `.env.example`

### 6.2. Audit Summary
- **A6.1 Static Dependency & Build Entry Boundary (R7):** Uses TypeScript Compiler API AST + HTML5 tokenizer + Vite `resolveConfig` to verify `index.html -> src/main.tsx`, enforce the exact `58`-module `PLAYER_ALLOWED_MODULES` allowlist (deny-by-default) and `4` declared runtime packages (`react`, `react-dom`, `react-router-dom`, `lucide-react`), and block all Owner modules, `/src/...` bypasses, `import.meta.glob*`, `Worker`/`SharedWorker`, computed `import()`, `require()`, and `importScripts()`. Verified by `46` unit tests and `pnpm run security:imports`.
- **A6.2 Production Bundle Attribution & Leak Gate (R7):** Attributes every emitted `dist/` file to registered HTML entries, rejects orphan JS/worker chunks, and scans for Owner symbols/field markers and secret tokens. Verified by `5` unit tests and `pnpm run security:bundle`.
- **A6.3 Security Headers & CSP:** Configured in `public/_headers` (production) and `vite.config.ts` (dev); live Cloudflare Pages verification and origin tightening (`img-src`, `connect-src`) are tracked under `Finding F-08` for Phase B.
- **A6 Conclusion:** **PASS (Frontend Security Baseline Complete; Backend/Hosting Controls Explicitly Marked `NOT VERIFIED` Until Phase B)**.
