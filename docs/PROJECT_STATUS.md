# Project Status

## Current phase
Official Application Base Established — Build 01 (Website Foundation & Homepage) and Build 02.1 (Evidence Board Studio UX Preview at `/room-preview`) are implemented locally on React + TypeScript + Vite + Tailwind CSS.

## Confirmed product direction & approved decisions
- Website/platform name: Cipher (working name).
- Community-oriented web detective games; target catalogue ~5–10 cases.
- **DEC-001 (Approved):** MVP supports Solo play for Guest and Account; Local Group and Online Co-op are deferred.
- **DEC-002 (Approved):** Complete CASE_001 first; design a reusable engine/data model for ~5–10 cases.
- **DEC-003 (Approved):** Mission-gated evidence uses private object storage; server authorization is required before issuing a short-lived signed URL.
- Initial operating cost target: $0/month within free-tier quotas. Future monetization must be additive (entitlements/plans) without rewriting core game logic.

## Canon
CASE_001 — NGƯỜI ĐƯỢC MỞ CỬA (THE UNLOCKED DOOR), v2.2 — Final Production Lock (PO-confirmed structure: 6 characters, 4 missions, 13 evidence items `EV001`–`EV013`, official ending `Case Closed`). Do not change story facts, characters, timeline, evidence, culprit, motive or ending without explicit approval.

## Implemented in Official Base (Local Frontend Only)
- Public pages: Homepage (`/`), Case Catalogue (`/cases`), Case Detail (`/cases/:slug`), 404 fallback.
- Standalone room preview: Evidence Board Studio (`/room-preview`) using independent preview mock data.
- Clean repository boundary (`src/services/caseRepository.ts`) ready for future backend integration.

## Not yet implemented / Pending approval
- Backend platform provisioning (Supabase PostgreSQL, Auth, Private Storage, Edge Functions).
- Database schema, RLS policies, and API contracts.
- Production gameplay engine, server-side answer validation, and mission unlock execution.
- Guest session credential mechanism, expiry/cleanup, and Account history persistence.
- Official CASE_001 canon data mapping and approved visual assets.
- Cloudflare Pages deployment, custom domain, and branch/PR policy.
- Billing/payment integration, Local Group, Online Co-op, and Realtime (deferred).

## Repository snapshot
- Remote: `https://github.com/MinhDuyN/Cipher.git` (Private), branch `main`.
- No cloud resources provisioned; no billing enabled.


> Current backend direction: ASP.NET Core 10 + PostgreSQL + EF Core, storage cùng máy chủ — xem docs/architecture/BACKEND_SPEC.md; backend chưa triển khai. Legacy Supabase references in this file are historical only.

