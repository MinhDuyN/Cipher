# Recommended Stack — Cipher

Status: Frontend base (`React + TypeScript + Vite + Tailwind + pnpm`) is implemented locally. Backend, hosting, storage provider, and cloud provisioning remain PROPOSED — requires Product Owner approval before provisioning.

## Recommendation

| Layer | Recommended choice | Why |
|---|---|---|
| Frontend | React + TypeScript + Vite | Large ecosystem, easy AI-assisted coding, fast local development, simple static deployment |
| Styling | Tailwind CSS | Fast iteration and consistent responsive UI |
| UI components | Custom lightweight components / shadcn/ui selectively | Keep bundle lean; avoid adopting a heavy component runtime unnecessarily |
| Backend platform | Supabase | Managed PostgreSQL, Auth, Private Storage, Realtime and Edge Functions in one platform |
| Database | PostgreSQL via Supabase | Relational model fits cases, evidence, missions, accounts, sessions and progress |
| Frontend hosting | Cloudflare Pages | Static hosting and CI/CD with a useful free tier |
| Media | Public catalogue/UI assets: static hosting. Mission-gated evidence: private object storage with server-authorized short-lived signed URLs (`DEC-003`). | Enforces spoiler protection from the first implementation; do not trade security for simpler static hosting |
| Contracts | TypeScript + Zod | Shared validation at UI/API boundaries (verify Deno/Vite compatibility before Edge Functions) |
| Source control | Git + GitHub | Standard workflow and easy integration with Antigravity |
| Package manager | pnpm | Efficient dependency management |

## Why not start with a separate custom backend server?
For a personal/community project with a strict $0 starting budget, a separately hosted Node/.NET API introduces another deployment, monitoring and hosting concern. Supabase can provide the first backend platform while PostgreSQL remains a standard relational database.

Business rules that protect progression, answers and spoiler content must run in trusted server-side code (Edge Functions or appropriately secured database functions/RLS), not only in the browser.

If later requirements outgrow Supabase Edge Functions, add a separate API service behind the same domain and preserve the database and API contracts. Do not build microservices now.

## Free-tier reality check (checked 12 Dec 2026; quotas can change)
- Supabase Free currently lists 500 MB database per project, 1 GB file storage, 5 GB egress, 50,000 MAU and 500,000 Edge Function invocations. Free projects pause after one week of inactivity and the plan allows two active projects. This is suitable for early testing/small community traffic, not a promise of permanent production availability.
- Cloudflare Pages Free currently lists up to 500 builds/month and one concurrent build. Confirm current file and request limits before launch.
- Cloudflare R2 currently includes 10 GB-month Standard storage, 1 million Class A operations and 10 million Class B operations per month, with no egress fee. Usage beyond free allowances can cost money.
- Vercel Hobby is free for personal non-commercial use; it is not the first recommendation because its Hobby terms are limited to personal/non-commercial use and the project may later be community-facing or monetized.
- Neon Free is a valid PostgreSQL alternative, but would require separately choosing/authenticating/hosting backend services. Supabase is the more integrated starting point for this project.

Official references:
- Supabase pricing: https://supabase.com/pricing
- Supabase billing/free project behavior: https://supabase.com/docs/guides/platform/billing-on-supabase
- Supabase Edge Function limits: https://supabase.com/docs/guides/functions/limits
- Cloudflare Pages limits: https://developers.cloudflare.com/pages/platform/limits/
- Cloudflare R2 pricing: https://developers.cloudflare.com/r2/pricing/
- Cloudflare Workers limits: https://developers.cloudflare.com/workers/platform/limits/
- Vercel Hobby plan: https://vercel.com/docs/plans/hobby
- Neon plans: https://neon.com/docs/introduction/plans

## Cost-control rules
1. Target $0/month at first; never assume a free tier is unlimited.
2. Do not attach a payment card or enable paid billing without explicit approval.
3. Set usage alerts/budgets where available before enabling any usage-based service.
4. Keep public media optimized (WebP/AVIF, responsive sizes, lazy loading); store mission-gated evidence only in private object storage. Avoid video/audio streaming in MVP unless essential.
5. Avoid storing large image files in PostgreSQL.
6. Use static hosting/CDN only for approved public catalogue and UI assets. Mission-gated evidence must use private object storage from the first implementation (`DEC-003`).
7. Do not use paid email/SMS, paid analytics, paid AI APIs or paid realtime services in MVP.
8. Keep local development possible with documented environment variables and seed data.
9. Never place mission-gated evidence in a public static directory, public bucket, public CDN path, or frontend build output.

## Scale and migration strategy
- Use one shared game engine and data-driven case definitions; do not create a separate app/database per case.
- Each case has a stable `case_slug`, version and publication status.
- Keep player-safe case content separate from owner-only authoring/answer content.
- Put progression validation and answer checking on the trusted server side.
- Use PostgreSQL migrations as the source of truth for schema.
- Keep application code behind service/repository modules (`src/services/`) and provider adapters for auth, storage and realtime.
- Use a simple modular monolith. Split services only when measurable load/team/operational needs justify it.
- Add a billing/entitlement module later (plans, access grants, purchases/subscriptions) without tying payment provider code to core mission/evidence logic.
- Payment provider, tax/legal requirements and paid plan rules are future decisions; do not implement now.

## Important caveats
- Free-tier quotas and terms can change.
- Supabase inactivity pausing is a real operational limitation. For a public launch, monitor availability and decide whether to pay or migrate hosting when usage justifies it.
- Free tiers do not guarantee SLA, backups or support.
- Before enabling public accounts, review auth email delivery, abuse protection, rate limits, privacy and backup requirements.


> Current backend direction: ASP.NET Core 10 + PostgreSQL + EF Core, storage cùng máy chủ — xem docs/architecture/BACKEND_SPEC.md; backend chưa triển khai. Legacy Supabase references in this file are historical only.

