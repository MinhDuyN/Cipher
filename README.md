# Cipher — Frontend Detective Investigation Platform

Cipher là nền tảng web game trinh thám single-player chạy độc lập trên frontend React + TypeScript + Vite bằng mock/local data. **Hồ sơ P.1204** (`CASE_001`) là hồ sơ mở đầu trong hệ thống nhiều vụ án dùng chung một engine.

## Tính năng hiện có (Frontend Only)
- **Homepage (`/`):** Giới thiệu nền tảng, danh mục hồ sơ và quy trình điều tra 4 bước (`#how-to-play`).
- **Case Catalogue (`/cases`):** Danh sách hồ sơ dạng card kèm bộ lọc trạng thái (`Tất cả hồ sơ`, `Preview`, `Coming Soon`) qua `src/services/caseRepository.ts`.
- **Case Detail (`/cases/:slug`):** Trang giới thiệu công khai không spoiler cho `CASE_001`, khung hồ sơ nhân vật công khai và bảng `Start Investigation`.
- **Evidence Board Studio (`/room-preview`):** Bảng điều tra toàn màn hình độc lập hỗ trợ kéo thả thẻ chứng cứ, pan/zoom độc lập, nối/sửa/xóa liên kết (`Shift + Click`), Mission Panel chống lộ chặng khóa, Evidence Library 7 danh mục, Document Viewer, bảng Thao tác cơ bản, hướng dẫn `F11` và luồng nộp kết quả cấu trúc (Preview Only).
- **404 Fallback (`*`):** Điều hướng an toàn cho đường dẫn không hợp lệ.

## Tech Stack
- React 19, TypeScript 5.9, Vite 6, Tailwind CSS v4, React Router v7, Vitest, pnpm.

## Cài đặt & Chạy Local
Yêu cầu Node.js `>= 20` và `pnpm`.

```bash
pnpm install
pnpm dev              # Mở frontend local (http://localhost:5173)
pnpm test             # Chạy unit & security boundary tests
pnpm run typecheck    # Kiểm tra TypeScript strict
pnpm run build        # Build production
pnpm run security:check
```

## Trạng thái & Lưu ý quan trọng
- **Backend sẽ thiết kế lại sau:** Repo hiện chỉ gồm frontend độc lập với dữ liệu mock/local; chưa triển khai backend, database, auth hay persistence.
- **Thư mục `MVP/`:** Chứa tài liệu canon và ảnh gốc, **không nằm trong Git** (gitignored) — cần sao chép riêng khi thiết lập trên máy mới.
- **Bảo mật & Canon:** Không sửa canon `CASE_001 v2.2 Final Production Lock`; không đưa Owner Master Script, đáp án hoặc nội dung khóa vào frontend bundle.
