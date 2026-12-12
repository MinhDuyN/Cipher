# Architecture Decisions

| Decision | Current recommendation | Status |
|---|---|---|
| Frontend | React + TypeScript + Vite | PROPOSED |
| Styling | Tailwind CSS | PROPOSED |
| Backend platform | Supabase | PROPOSED |
| Database | PostgreSQL (Supabase) | PROPOSED |
| Auth | Supabase Auth; Guest session behavior to be designed | PROPOSED |
| Realtime | Supabase Realtime only when online co-op enters scope | DEFERRED |
| Frontend hosting | Cloudflare Pages | PROPOSED |
| Media storage | Static optimized assets first; R2 later if justified | PROPOSED |
| Shared validation | Zod + TypeScript | PROPOSED |
| Monorepo | pnpm workspace | PROPOSED |
| Payments | No payment integration in MVP; future entitlement abstraction | DEFERRED |
| Domain | Decide after product/brand validation | DEFERRED |

No application implementation should begin until the Product Owner approves the stack and MVP scope.
