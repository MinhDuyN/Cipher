# Architecture Decisions & Status

## 1. Approved Product Owner Decisions
| ID | Decision | Status |
|---|---|---|
| DEC-001 | MVP supports Solo play for both Guest and Account; Local Group and Online Co-op deferred | APPROVED |
| DEC-002 | Complete CASE_001 first; design reusable engine/data model for ~5–10 cases | APPROVED |
| DEC-003 | Mission-gated evidence uses private object storage + server authorization before issuing short-lived signed URLs | APPROVED |

## 2. Implemented Frontend Base & Proposed Platform Stack
| Decision | Current choice / recommendation | Status |
|---|---|---|
| Frontend | React + TypeScript + Vite (root application base) | IMPLEMENTED (Local Base) |
| Styling | Tailwind CSS v4 | IMPLEMENTED (Local Base) |
| Package manager | pnpm | IMPLEMENTED (Local Base) |
| Backend platform | Supabase (PostgreSQL, Auth, Private Storage, Edge Functions) | PROPOSED (Not provisioned) |
| Database & RLS | PostgreSQL (Supabase) with default-deny on gated tables | PROPOSED |
| Auth & Guest | Supabase Auth; server-backed transient Guest credential mechanism | PROPOSED |
| Frontend hosting | Cloudflare Pages | PROPOSED |
| Media storage | Public catalogue/UI: static hosting; Mission-gated evidence: private object storage + signed URLs (`DEC-003`) | APPROVED POLICY / PROVIDER PROPOSED |
| Shared validation | Zod + TypeScript (verify Deno/Vite compatibility before Edge Functions) | PROPOSED |
| Realtime | Supabase Realtime only when Online Co-op enters scope | DEFERRED |
| Payments | No payment integration in MVP; future entitlement abstraction | DEFERRED |
| Domain | Decide after product/brand validation | DEFERRED |

Do not provision cloud resources, enable billing, or implement backend/production gameplay until explicitly approved by the Product Owner.


> Current backend direction: ASP.NET Core 10 + PostgreSQL + EF Core, storage cùng máy chủ — xem docs/architecture/BACKEND_SPEC.md; backend chưa triển khai. Legacy Supabase references in this file are historical only.
DEC-003 provider decision is superseded by BACKEND_SPEC v1; spoiler protection remains required.
