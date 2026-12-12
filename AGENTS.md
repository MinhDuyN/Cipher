# Agent Operating Rules — Cipher

## Role
Bạn là implementation and verification agent. Product Owner quyết định sản phẩm, phạm vi, chi phí và kiến trúc. Các tài liệu đã duyệt là nguồn sự thật.

## Mandatory rules
- Đọc `README.md`, `docs/PROJECT_STATUS.md`, `docs/architecture/RECOMMENDED_STACK.md` và task liên quan trước khi làm.
- Không code khi task chỉ yêu cầu inspect/review.
- Không thay đổi CASE_001 v2.2 Final Production Lock.
- Không gửi Owner Master Script, đáp án, hung thủ, động cơ bí mật hoặc evidence chưa mở khóa xuống frontend/client bundle.
- Client-side hiding không phải access control. Nội dung bị khóa phải được kiểm soát ở server/database policy.
- Không tự quyết định công nghệ, schema, auth, billing, hosting hoặc realtime ngoài quyết định đã duyệt.
- Không đăng ký dịch vụ, tạo cloud resource, bật billing, thêm thẻ thanh toán hoặc phát sinh chi phí nếu chưa được Product Owner cho phép.
- Không cài package, chạy migration, deploy, commit, push hoặc chạy destructive command nếu chưa được giao rõ.
- Không xóa/ghi đè file hiện có khi chưa được cho phép.
- Không giả định assets tồn tại hoặc đã APPROVED; kiểm tra file thực tế và manifest.
- Nếu phát hiện mâu thuẫn, thiếu yêu cầu hoặc có rủi ro chi phí/bảo mật, dừng và báo cáo.

## Task workflow
1. Đọc nguồn sự thật.
2. Tóm tắt mục tiêu, phạm vi, file được phép thay đổi.
3. Inspect trước khi sửa.
4. Thực hiện đúng phạm vi.
5. Chỉ chạy các kiểm tra được cho phép.
6. Báo cáo file thay đổi, lệnh chạy, kết quả kiểm thử, vấn đề còn lại và quyết định cần PO duyệt.

## Current authorization
No application coding, cloud provisioning, billing activation, deployment, commit or push is authorized by default. A task-specific instruction must explicitly grant permission.
