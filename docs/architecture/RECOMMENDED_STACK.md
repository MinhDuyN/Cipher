# Recommended Stack — Cipher

Status: Frontend base (`React + TypeScript + Vite + Tailwind + pnpm`) is implemented locally. Backend, hosting, storage provider, and cloud provisioning remain PROPOSED — requires Product Owner approval before provisioning.

## Recommendation

| Layer | Recommended choice | Why |
|---|---|---|
| Frontend | React + TypeScript + Vite | Large ecosystem, easy AI-assisted coding, fast local development, simple static deployment |
| Styling | Tailwind CSS | Fast iteration and consistent responsive UI |
| UI components | Custom lightweight components / shadcn/ui selectively | Keep bundle lean; avoid adopting a heavy component runtime unnecessarily |
| Backend platform | Backend chưa triển khai, đang thiết kế lại | Sẽ chọn kiến trúc backend mới khi bắt đầu giai đoạn backend |
| Database | Backend chưa triển khai, đang thiết kế lại | Sẽ chốt schema và database cùng thiết kế backend mới |
| Frontend hosting | Cloudflare Pages | Static hosting and CI/CD with a useful free tier |
| Media | Public catalogue/UI assets: static hosting. Mission-gated evidence: Backend chưa triển khai, đang thiết kế lại (`DEC-003`). | Enforces spoiler protection; do not expose locked evidence in public static hosting |
| Contracts | TypeScript | Shared validation at UI/service boundaries |
| Source control | Git + GitHub | Standard workflow and easy integration with Antigravity |
| Package manager | pnpm | Efficient dependency management |

## Backend direction
Backend chưa triển khai, đang thiết kế lại. Business rules that protect progression, answers and spoiler content must run in trusted server-side code, not only in the browser. Do not build microservices prematurely.

## Free-tier reality check (checked 12 Dec 2026; quotas can change)
- Cloudflare Pages Free currently lists up to 500 builds/month and one concurrent build. Confirm current file and request limits before launch.
- Cloudflare R2 currently includes 10 GB-month Standard storage, 1 million Class A operations and 10 million Class B operations per month, with no egress fee. Usage beyond free allowances can cost money.
- Vercel Hobby is free for personal non-commercial use; it is not the first recommendation because its Hobby terms are limited to personal/non-commercial use and the project may later be community-facing or monetized.

Official references:
- Cloudflare Pages limits: https://developers.cloudflare.com/pages/platform/limits/
- Cloudflare R2 pricing: https://developers.cloudflare.com/r2/pricing/
- Cloudflare Workers limits: https://developers.cloudflare.com/workers/platform/limits/
- Vercel Hobby plan: https://vercel.com/docs/plans/hobby

## Cost-control rules
1. Target $0/month at first; never assume a free tier is unlimited.
2. Do not attach a payment card or enable paid billing without explicit approval.
3. Set usage alerts/budgets where available before enabling any usage-based service.
4. Keep public media optimized (WebP/AVIF, responsive sizes, lazy loading); avoid video/audio streaming in MVP unless essential.
5. Avoid storing large binary media blobs directly inside relational tables.
6. Use static hosting/CDN only for approved public catalogue and UI assets. Mission-gated evidence protection: Backend chưa triển khai, đang thiết kế lại (`DEC-003`).
7. Do not use paid email/SMS, paid analytics, paid AI APIs or paid realtime services in MVP.
8. Keep local frontend development possible without external backend dependencies.
9. Never place mission-gated evidence in a public static directory, public bucket, public CDN path, or frontend build output.

## Scale and migration strategy
- Use one shared game engine and data-driven case definitions; do not create a separate app/database per case.
- Each case has a stable `case_slug`, version and publication status.
- Keep player-safe case content separate from owner-only authoring/answer content.
- Put progression validation and answer checking on the trusted server side when backend is implemented.
- Keep application code behind service/repository modules (`src/services/`) and provider adapters.
- Use a simple modular monolith. Split services only when measurable load/team/operational needs justify it.
- Add a billing/entitlement module later (plans, access grants, purchases/subscriptions) without tying payment provider code to core mission/evidence logic.
- Payment provider, tax/legal requirements and paid plan rules are future decisions; do not implement now.

## Important caveats
- Free-tier quotas and terms can change.
- Free tiers do not guarantee SLA, backups or support.
- Before enabling public accounts, review auth email delivery, abuse protection, rate limits, privacy and backup requirements.

> Backend chưa triển khai, đang thiết kế lại. `docs/architecture/BACKEND_SPEC.md` chỉ giữ làm tham chiếu cũ.

