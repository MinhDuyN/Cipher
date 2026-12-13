# Frontend-only cleanup report

## Verdict

Frontend-only cleanup completed locally. The application no longer uses the former Supabase/backend runtime and is ready for frontend review. A replacement backend and CMS are intentionally deferred.

## Architecture

Before: React/Vite frontend plus Supabase Auth, API/Edge Function, storage, migrations and Owner CMS code.

After: React + TypeScript + Vite + Tailwind single-player frontend. Catalogue, case detail and investigation UI use local repository boundaries and local content. `CASE_001` remains an internal identifier; the public title is **Hồ sơ P.1204**.

## Kept

- Homepage, catalogue, case detail and 404 routing.
- Evidence Board Studio, evidence/document viewer interactions, drag/drop, zoom, pan and pinning.
- Local player-session repository, gameplay UI and CASE_001-compatible public resources.

## Removed or disconnected

- Supabase client/Auth, API adapters, Edge Functions, migrations, storage configuration and backend environment files.
- Owner CMS and player registration/account/guest authentication flows.
- Frontend proxy/network calls to `/api`.

## Main files changed

- `src/routes/AppRouter.tsx`
- `src/services/caseRepository.ts`
- `src/services/playerSessionRepository.ts` consumer path and player start panel
- `src/features/case-detail/InvestigationStartPanel.tsx`
- `src/data/mockCases.ts`
- `vite.config.ts`, `package.json`, `pnpm-lock.yaml`
- `src/security/importBoundaryAnalyzer.ts`
- `README.md`

The complete pre-cleanup source, including untracked files, is backed up at `D:\Cipher_BACKUP_FRONTEND_ONLY_20261213`.

## Validation

- Tests: **PASS — 8 files, 132 tests** using the locally installed Vitest binary.
- Typecheck: **PASS** using the locally installed TypeScript binary.
- Production build: **PASS** using Vite; `dist` generated successfully.
- Security import boundary: **PASS**.
- Production bundle leak scan: **PASS — no Owner-only or secret leaks**.

`pnpm run` was not usable for the final commands because its lockfile supply-chain check could not resolve `registry.npmjs.org` (DNS/network limitation). The equivalent local binaries completed the checks successfully; the lockfile may still contain orphaned package entries from the previous backend installation and should be regenerated when registry access is available.

## Git

Commit and push are pending final diff review in this workspace.
