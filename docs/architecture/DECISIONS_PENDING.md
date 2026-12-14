# Architecture Decisions & Status

## 1. Approved Product Owner Decisions
| ID | Decision | Status |
|---|---|---|
| DEC-001 | MVP supports Solo play for both Guest and Account; Local Group and Online Co-op deferred | APPROVED |
| DEC-002 | Complete CASE_001 first; design reusable engine/data model for ~5–10 cases | APPROVED |
| DEC-003 | Mission-gated evidence phải được bảo vệ phía máy chủ trước khi cấp quyền truy cập (Backend chưa triển khai, đang thiết kế lại) | APPROVED |

## 2. Implemented Frontend Base & Proposed Platform Stack
| Decision | Current choice / recommendation | Status |
|---|---|---|
| Frontend | React + TypeScript + Vite (root application base) | IMPLEMENTED (Local Base) |
| Styling | Tailwind CSS v4 | IMPLEMENTED (Local Base) |
| Package manager | pnpm | IMPLEMENTED (Local Base) |
| Backend platform | Backend chưa triển khai, đang thiết kế lại | PENDING REDESIGN |
| Database & Access Control | Backend chưa triển khai, đang thiết kế lại | PENDING REDESIGN |
| Auth & Guest | Backend chưa triển khai, đang thiết kế lại | PENDING REDESIGN |
| Frontend hosting | Cloudflare Pages | PROPOSED |
| Media storage | Public catalogue/UI: static hosting; Mission-gated evidence: Backend chưa triển khai, đang thiết kế lại (`DEC-003`) | APPROVED POLICY / BACKEND PENDING |
| Shared validation | TypeScript + Zod / custom validators | PROPOSED |
| Realtime | Only when Online Co-op enters scope | DEFERRED |
| Payments | No payment integration in MVP; future entitlement abstraction | DEFERRED |
| Domain | Decide after product/brand validation | DEFERRED |

Do not provision cloud resources, enable billing, or implement backend/production gameplay until explicitly approved by the Product Owner.

> Backend chưa triển khai, đang thiết kế lại. `docs/architecture/BACKEND_SPEC.md` chỉ giữ làm tham chiếu cũ; yêu cầu chống lộ spoiler vẫn giữ nguyên.
