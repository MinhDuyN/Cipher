# Cipher — Project Foundation v1.1

Cipher là nền tảng web game trinh thám hướng tới cộng đồng, dự kiến phát hành khoảng 5–10 game/case. CASE_001 — NGƯỜI ĐƯỢC MỞ CỬA là case đầu tiên.

## Mục tiêu kỹ thuật
- Ưu tiên công nghệ hiện đại, phù hợp AI-assisted / vibe coding.
- Chi phí vận hành ban đầu mục tiêu: 0 USD/tháng, trong giới hạn free tier.
- Có đường nâng cấp trả phí sau này mà không phải viết lại toàn bộ codebase.
- Một website, một game engine dùng chung, nhiều case độc lập.
- Không microservices ở giai đoạn đầu; ưu tiên modular monolith / managed backend.

## Đề xuất stack (chưa phải quyết định triển khai cuối cùng)
- Frontend: React + TypeScript + Vite.
- UI: Tailwind CSS; shadcn/ui chỉ dùng khi component thực sự cần.
- Backend platform: Supabase (PostgreSQL, Auth, Realtime, Edge Functions).
- Hosting frontend: Cloudflare Pages.
- Media: dùng static assets ban đầu; đánh giá Cloudflare R2 khi dung lượng/băng thông cần thiết.
- Source control: Git + GitHub.
- Package manager: pnpm.
- Validation/shared contracts: Zod + TypeScript types.

Chi tiết, giới hạn free tier và trade-offs: `docs/architecture/RECOMMENDED_STACK.md`.

## Trạng thái
- Phase 0 — Foundation.
- Chưa có source code.
- Chưa tạo GitHub repository.
- Chưa bật dịch vụ cloud hoặc thêm thẻ thanh toán.
- Chưa được phép tự động coding/deploy.
- CASE_001 canon: Version 2.2 — Final Production Lock.

## Quy tắc
1. Không sửa canon CASE_001 v2.2 nếu không có yêu cầu rõ ràng.
2. Owner Master Script, đáp án và spoiler không được gửi xuống frontend.
3. Không chọn thêm dịch vụ trả phí hoặc bật billing nếu chưa được Product Owner duyệt.
4. Không tự cài package, tạo cloud resource, deploy, commit hoặc push nếu chưa được giao.
5. Không tự mở rộng task.
6. Mọi thay đổi phải có tiêu chí nghiệm thu và báo cáo.
