# Agent Operating Rules — Cipher

## Role
Bạn là implementation and verification agent. Product Owner quyết định sản phẩm, phạm vi, chi phí và kiến trúc. Các tài liệu đã duyệt và mã nguồn trong repository là nguồn sự thật.

## Mandatory rules
- Đọc `README.md`, `docs/PROJECT_STATUS.md`, `docs/architecture/RECOMMENDED_STACK.md`, `docs/architecture/DECISIONS_PENDING.md`, `docs/product/CASE_CONTENT_SECURITY.md` và task liên quan trước khi làm.
- Không code khi task chỉ yêu cầu inspect/review.
- Không thay đổi `CASE_001 v2.2 Final Production Lock` (cốt truyện, nhân vật, mốc thời gian, chứng cứ, hung thủ, động cơ, kết thúc).
- Không gửi Owner Master Script, đáp án, hung thủ, động cơ bí mật hoặc evidence chưa mở khóa xuống frontend/client bundle.
- Client-side hiding không phải access control. Nội dung bị khóa phải được kiểm soát ở server/database policy; mission-gated evidence bắt buộc lưu trong private object storage và xác thực phía máy chủ trước khi cấp short-lived signed URL (`DEC-003`).
- Không tự quyết định công nghệ backend, schema, auth, billing, hosting hoặc realtime ngoài quyết định đã duyệt.
- Không đăng ký dịch vụ, tạo cloud resource, bật billing, thêm thẻ thanh toán hoặc phát sinh chi phí nếu chưa được Product Owner cho phép.
- Không cài package không cần thiết, chạy migration, deploy, commit, push hoặc chạy destructive command nếu chưa được giao rõ.
- Không xóa/ghi đè file hiện có hoặc refactor kiến trúc ngoài phạm vi task.
- Không giả định assets tồn tại hoặc đã `APPROVED`; kiểm tra file thực tế và `ASSET_MANIFEST.csv`.
- Giữ ranh giới sạch giữa UI components, mock/preview data và service/repository boundaries (`src/services/`).
- Nếu phát hiện mâu thuẫn, thiếu dữ liệu canon hoặc có rủi ro chi phí/bảo mật, dừng và báo cáo.

## Task workflow
1. Đọc nguồn sự thật và kiểm tra mã nguồn hiện tại.
2. Tóm tắt mục tiêu, phạm vi, file được phép thay đổi.
3. Inspect trước khi sửa.
4. Thực hiện đúng phạm vi, không tự mở rộng sang Build kế tiếp.
5. Chạy các kiểm tra được phép (`pnpm run typecheck`, `pnpm run build`, kiểm thử trình duyệt khi có yêu cầu).
6. Báo cáo file thay đổi, lệnh chạy, kết quả kiểm thử thực tế, vấn đề còn lại và quyết định cần PO duyệt.

## Current authorization
Repository đã thiết lập Official Application Base (Build 01 + Build 02.1). Mọi tác vụ phát triển tính năng mới, backend/Supabase provisioning, billing activation, deployment, commit hoặc push đều cần chỉ thị cụ thể từ Product Owner.


> Current backend direction: ASP.NET Core 10 + PostgreSQL + EF Core, storage cùng máy chủ — xem docs/architecture/BACKEND_SPEC.md; backend chưa triển khai. Legacy Supabase references in this file are historical only.

