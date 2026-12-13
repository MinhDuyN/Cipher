# GIT CHANGE INVENTORY — CIPHER (STAGE 0 `T0.2` & POST-STAGE-1 STATE)

- **Repository Path:** `D:\Cipher`
- **Remote Origin:** `https://github.com/MinhDuyN/Cipher.git` (fetch & push)
- **Current Branch:** `main` (tracking `origin/main`)
- **Local `HEAD` Commit:** `9e091c9eb98422a670990c2636a6d256770bc69d`
- **Remote `origin/main` Commit:** `d966bf7f0346834474b518e2904390aa3dee2d42`
- **Tracking Divergence:** **Ahead by 1 commit, Behind by 0 commits (`[ahead 1]`)**
- **Git Write Operations Performed During Stage 0 & Stage 1:** **NONE** (`0` commits, `0` pushes, `0` staging operations, `0` resets/cleans).

---

## 1. Complete Commit History (`git log --all`)

| Commit Hash | Ref / Decoration | Author & Date | Message & Scope |
|---|---|---|---|
| `9e091c9eb98422a670990c2636a6d256770bc69d` | `HEAD -> main` *(local only, unpushed)* | `Nguyen Minh Duy <nminhduy2001@gmail.com>` (`2026-12-12`) | `feat: complete A1-A4 player architecture foundation` (`52` files under `src/`, `+2,833 / -431`) |
| `d966bf7f0346834474b518e2904390aa3dee2d42` | `origin/main`, `origin/HEAD` | `Nguyen Minh Duy` (`2026-12-12`) | `feat: establish Cipher application base` (`64` files — Build 01 + Build 02.1) |
| `d55b8c03113eb789ac8114e191f02889f0ab63fe` | Root commit | `Nguyen Minh Duy <duyit@tyxuan.com.vn>` (`2026-12-12`) | `chore: initialize Cipher project foundation` (`23` foundation docs/scaffold files) |

---

## 2. Answers to Mandatory `T0.2` Audit Questions

1. **How does current local source differ from GitHub (`origin/main`)?**
   - Local `main` has **1 unpushed local commit** (`9e091c9`, containing the approved A1–A4 domain contracts, versioning contracts, async hooks/repositories, and Evidence Board runtime alignment) **plus** uncommitted working-tree changes implementing A5 (runtime validation + Vitest), A6 (import boundary guard R1–R7, bundle leak scanner, CSP/security headers), Stage 0/1 remediations (`F-01`, `F-02`, `F-03`, `F-05`), and the 7 `docs/audit/` reports.
2. **Are there local commits not pushed to GitHub?**
   - **Yes:** exactly **1** commit (`9e091c9eb98422a670990c2636a6d256770bc69d`).
3. **Are there uncommitted changes?**
   - **Yes:**
     - **At Stage 0 entry baseline (before Stage 0/1 remediation & audit docs):** `16` modified tracked files + `27` untracked files (`43` files total, `0` staged, `0` deleted).
     - **At Stage 1 completion (after remediations + 7 audit reports):** `19` modified tracked files + `35` untracked files (`54` files total, `0` staged, `0` deleted).
4. **Were any files deleted unintentionally?**
   - **No:** `0` deleted files in working tree and `0` unexpected deletions in `9e091c9` (the only historical deletions were empty monorepo placeholder READMEs `apps/web/README.md` and `packages/shared/README.md` removed when `d966bf7` established the single-root Vite application).
5. **Which files must be retained?**
   - All `19` modified tracked files and all `35` untracked files belong to legitimate A5, A6, and Stage 0/1 deliverables and should be retained for Independent Audit and Product Owner checkpoint review.
6. **Are there any conflicts or changes of unknown origin?**
   - **No:** every modified and untracked file traces directly to A5 (Runtime Validation & Vitest), A6 (Import Boundary Guard R1–R7, Bundle Leak Scanner, CSP/Security Headers), or Stage 0/1 Remediation & Audit Documentation.

---

## 3. Working-Tree Change Summary

| State | Stage 0 Entry Baseline | Post-Stage-1 Final Working Tree | Delta Explained |
|---|---:|---:|---|
| Staged files (`git diff --cached`) | `0` | `0` | Strict no-`git add` rule enforced |
| Modified tracked files (` M`) | `16` | `19` | `+3` tracked files remediated in Stage 1 (`RoomPreviewPage.tsx`, `caseRepository.ts`, `roomPreviewRepository.ts`; `playerSessionRepository.ts` was already in the `16`) |
| Added (staged `A `) | `0` | `0` | Nothing staged |
| Deleted files (` D` / `D `) | `0` | `0` | Zero deletions |
| Untracked files (`??`) | `27` | `35` | `+1` `.env.example` (`F-05`) + `+7` `docs/audit/*.md` reports |
| **Total Pending Files** | **43** | **54** | Ready for Independent Audit prior to PO Git checkpoint decision |

---

## 4. Complete Inventory & Classification of Modified Tracked Files (`19` Files)

| # | Path | Origin Stage | Classification | Purpose of Modification |
|---:|---|---|---|---|
| 1 | `package.json` | A5.1 / A6 | Configuration | Added `vitest` (`^3.2.4`) devDependency and `test`, `test:watch`, `security:imports`, `security:bundle`, `security:check` scripts |
| 2 | `pnpm-lock.yaml` | A5.1 | Configuration | Deterministic lockfile update for `vitest` devDependency tree |
| 3 | `tsconfig.node.json` | A5.1 | Configuration | Included `vitest.config.ts` in Node TypeScript project typecheck |
| 4 | `vite.config.ts` | A6.3 | Security / Config | Added local dev HTTP security headers (`CSP`, `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`, `Permissions-Policy`) without local HSTS |
| 5 | `src/features/room-preview/BoardEvidenceCard.tsx` | A5 R1 / A6.1 | Security / Feature | Switched asset URL consumption to `getValidatedAssetDeliveryUrl` from `playerAssetValidator.ts` |
| 6 | `src/features/room-preview/DocumentViewerModal.tsx` | A5 R1 / A6.1 | Security / Feature | Switched asset URL consumption to `getValidatedAssetDeliveryUrl` from `playerAssetValidator.ts` |
| 7 | `src/pages/RoomPreviewPage.tsx` | **Stage 1 (`F-02`)** | Bug fix / Async | Added `isMountedRef`, `boardOpSeqRef` ordering, and `.catch(...)` alert handling on `commitBoardState` & `handleResetBoard` |
| 8 | `src/services/caseRepository.ts` | **Stage 1 (`F-02`)** | Bug fix / Validation | Guarded `getCaseBySlug` against non-string/whitespace runtime `slug` values |
| 9 | `src/services/playerSessionRepository.ts` | A5 R1 + **Stage 1 (`F-02`)** | Security / Bug fix | Set `assets: []` (no fake signed URLs); added `FORBIDDEN_EVIDENCE_UNLOCK` enforcement, `sessionId`/`caseSlug` identifier validation, and finite board coordinate/connection validation |
| 10 | `src/services/roomPreviewRepository.ts` | **Stage 1 (`F-03`)** | Refactor / Security | Marked `@deprecated` (superseded by `playerSessionRepository`) and sanitized `LOCKED` items (`previewContent: []`) |
| 11 | `src/types/domain/asset.ts` | A5 R1 / A6.1 | Architecture | Discriminated `PlayerAssetRef` (`public_static` vs `private_signed`); moved Owner `AssetRecord` to `ownerContracts.ts` |
| 12 | `src/types/domain/case.ts` | A6.1 | Architecture | Isolated Player-safe case contracts; moved `CaseRecord`/`CaseVersionSummary` to `ownerContracts.ts` |
| 13 | `src/types/domain/character.ts` | A6.1 | Architecture | Isolated `PublicCharacterProfile`; moved `OwnerCharacterProfile` to `ownerContracts.ts` |
| 14 | `src/types/domain/classification.ts` | A6.1 R4 | Architecture | Kept Player-safe `DataClassification` types; moved `DATA_CLASSIFICATION_MATRIX` to `ownerContracts.ts` |
| 15 | `src/types/domain/evidence.ts` | A5 R1 / A6.1 | Architecture | Replaced `assetSignedUrls` with `assets: readonly PlayerAssetRef[]`; moved `EvidenceDefinition` to `ownerContracts.ts` |
| 16 | `src/types/domain/index.ts` | A5 R1 | Architecture | Exported Player-safe `PlayerAssetRef` union variants only |
| 17 | `src/types/domain/mission.ts` | A6.1 | Architecture | Isolated `PlayerMissionDTO`; moved `MissionDefinition` & `OwnerMissionAnswerKey` to `ownerContracts.ts` |
| 18 | `src/types/domain/owner.ts` | A6.1 / R4 | Architecture | Owner-only domain barrel re-exporting from `ownerContracts.ts` |
| 19 | `src/types/domain/snapshot.ts` | A6.1 | Architecture | Updated Owner contract imports to `ownerContracts.ts` |

---

## 5. Complete Inventory & Classification of Untracked Files (`35` Files)

| # | Path | Origin Stage | Classification | Purpose |
|---:|---|---|---|---|
| 1 | `.env.example` | **Stage 0/1 (`F-05`)** | Configuration / Security | Public `VITE_*` vs forbidden server-only `SUPABASE_SERVICE_ROLE_KEY` template |
| 2 | `vitest.config.ts` | A5.1 | Configuration / Test | Vitest test runner configuration with `@` alias resolution |
| 3 | `public/_headers` | A6.3 | Security / Config | Cloudflare Pages production CSP, HSTS, and browser hardening headers |
| 4 | `docs/security/SECURITY_HEADERS.md` | A6.3 | Documentation | Security headers rationale & Phase B origin-tightening notes |
| 5 | `scripts/security/check-import-boundary.mjs` | A6.1 (R1–R7) | Security | CLI entry-point & PA3 exact 58-module Player allowlist gate |
| 6 | `scripts/security/scan-bundle-leaks.mjs` | A6.2 / R7 | Security | CLI production `dist/` chunk attribution & Owner/secret leak gate |
| 7 | `src/types/domain/ownerContracts.ts` | A6.1 / R4 | Architecture | Physically isolated Owner/System-only domain contracts |
| 8 | `src/validation/validationTypes.ts` | A5.1 / A5.1.1 | Architecture | `ValidationIssue`, `ValidationResult<T>`, invariant-enforcing result builders |
| 9 | `src/validation/primitives.ts` | A5.1 / A5.1.1 | Architecture | Pure TS string, identifier, HTTPS URL, plain-object, allowlist, and cycle-safe forbidden-key validators |
| 10 | `src/validation/index.ts` | A5.1 | Architecture | Shared validation foundation barrel |
| 11 | `src/validation/playerAssetValidator.ts` | A5.2 / A6.1 | Security / Validation | Player-safe `validatePlayerAssetRef` & `getValidatedAssetDeliveryUrl` (`DEC-003` TTL check) |
| 12 | `src/validation/assetValidator.ts` | A5.2 / A6.1 | Architecture | Owner/System `AssetRecord` & `DEC-003` storage/approval validator |
| 13 | `src/validation/playerDtoValidator.ts` | A5.4 / A6.1 R2 | Security / Validation | Player-safe `validatePlayerEvidenceDTO` & `validateMissionSubmissionRequest` |
| 14 | `src/validation/ownerDtoProjection.ts` | A5.4 / A6.1 R2 | Security / Validation | `OWNER_FORBIDDEN_FIELDS`, deep detached projections, `validatePublishedPublicSnapshot` |
| 15 | `src/validation/dtoBoundaryValidator.ts` | A6.1 R2 | Architecture | Owner/test compatibility barrel (blocked from Player runtime by PA3 allowlist) |
| 16 | `src/validation/unlockRuleValidator.ts` | A5.3 + **Stage 1 (`F-01`)** | Architecture / Bug fix | Declarative unlock rule AST/depth/cycle/reachability validator + non-array input guard |
| 17 | `src/validation/publicationValidator.ts` | A5.5 + **Stage 1 (`F-01`)** | Architecture / Bug fix | Lifecycle, label uniqueness, Clone-to-Draft, and 5-category pre-publish validator hardened against malformed runtime payloads |
| 18 | `src/validation/owner.ts` | A5.5 / A6.1 | Architecture | Owner-only validation barrel |
| 19 | `src/security/importBoundaryAnalyzer.ts` | A6.1 (R1–R7) | Security | TypeScript Compiler API AST + HTML5 + Vite config PA3 dependency boundary analyzer |
| 20 | `src/security/bundleLeakAnalyzer.ts` | A6.2 / R7 | Security | Production `dist/` chunk attribution, orphan rejection, and secret/Owner marker scanner |
| 21 | `src/validation/__tests__/primitives.test.ts` | A5.1 / A5.1.1 | Test | `33` unit tests for primitive & recursive validators |
| 22 | `src/validation/__tests__/assetValidator.test.ts` | A5.2 / R1 | Test | `9` unit tests for `DEC-003` asset storage & signed URL TTL enforcement |
| 23 | `src/validation/__tests__/unlockRuleValidator.test.ts` | A5.3 / R3 | Test | `16` unit tests for unlock rule bounds, `any_of` cycles vs deadlocks, and reachability |
| 24 | `src/validation/__tests__/dtoBoundaryValidator.test.ts` | A5.4 / R2 | Test | `9` unit tests for deep allowlist projection & unknown-field rejection |
| 25 | `src/validation/__tests__/publicationValidator.test.ts` | A5.5 + **Stage 1 (`F-01`)** | Test | `8` unit tests for lifecycle, Clone-to-Draft, 5-category publish report, and malformed runtime input resilience |
| 26 | `src/services/__tests__/playerSessionRepository.test.ts` | A5 R4 + **Stage 1 (`F-02`/`F-03`)** | Test | `6` integration/repository tests for mission submission, `AbortSignal`, client unlock prevention, and board state validation |
| 27 | `src/security/__tests__/importBoundary.test.ts` | A6.1 (R1–R7) | Test | `46` security regression tests covering PA3 allowlist, specifier resolution, Vite constructs, HTML/Vite inputs, and external deps |
| 28 | `src/security/__tests__/bundleLeakScanner.test.ts` | A6.2 / R7 | Test | `5` security tests covering clean `dist/`, Owner markers, fake secrets, and orphan JS chunks |
| 29–35 | `docs/audit/{SOURCE_AUDIT_REPORT,GIT_CHANGE_INVENTORY,SECURITY_FINDINGS,A1_A6_AUDIT_REPORT,REMEDIATION_REPORT,TEST_RESULTS,FINAL_ACCEPTANCE_REPORT}.md` | **Stage 0 & Stage 1** | Documentation | Mandatory 7 technical audit deliverables |

---

## 6. Files Requiring Product Owner Attention Before Future Git Commit

1. **Line-ending normalization warning (`LF` vs `CRLF`):** Windows Git reports `LF will be replaced by CRLF` on edited TypeScript files and `pnpm-lock.yaml` because `core.autocrlf` is enabled on the host machine; harmless, no action needed unless PO prefers a `.gitattributes` `* text=auto eol=lf` policy in a future chore commit.
2. **Legacy `src/services/roomPreviewRepository.ts`:** Retained and marked `@deprecated` (with `LOCKED` item sanitization) per `AGENTS.md` non-deletion policy; PO may optionally approve deleting it in a future cleanup commit once A1–A6 is checkpointed.
3. **Strict Hold on Commit/Push:** Per Master Task §8, **no files are staged, committed, or pushed**. Checkpoint creation awaits Independent Audit of `Cipher_Source_Stage_0_1.zip` and explicit Product Owner authorization.
