# Cipher — Community Detective Investigation Platform

Cipher hiện là frontend web game trinh thám single-player, dùng chung một gameplay engine cho nhiều hồ sơ độc lập. **Hồ sơ P.1204** là nội dung đầu tiên; `CASE_001` chỉ là mã nội bộ tương thích.

---

## 1. Tech Stack hiện tại (Official Frontend Base)

- **Framework:** React 19 + TypeScript 5.9 + Vite 6
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Routing & Icons:** `react-router-dom` v7, `lucide-react`
- **Package Manager:** `pnpm`
- **Source Control:** Git + GitHub (`https://github.com/MinhDuyN/Cipher.git`)

---

## 2. Tính năng đã triển khai (Build 01 + Build 02.1)

- **Homepage (`/`):** Hero section, danh mục hồ sơ và quy trình điều tra 4 bước (`#how-to-play`), Header/Footer responsive.
- **Case Catalogue (`/cases`):** Danh sách hồ sơ dạng card với bộ lọc theo trạng thái (`Tất cả hồ sơ`, `Preview`, `Coming Soon`) sử dụng mock data tách biệt qua `src/services/caseRepository.ts`.
- **Case Detail (`/cases/:slug`):** Trang giới thiệu công khai không spoiler cho `CASE_001`, cấu trúc điều tra (`6 nhân vật · 4 nhiệm vụ · 13 chứng cứ EV001–EV013`), 6 khung hồ sơ nhân vật công khai đang hoàn thiện, bảng `Start Investigation` kèm thông báo gameplay đang phát triển.
- **Evidence Board Studio Preview (`/room-preview`):**
  - Không gian điều tra độc lập toàn màn hình (ẩn Header/Footer website chính).
  - Investigation Command Bar làm nổi bật chặng & nhiệm vụ hiện tại.
  - Evidence Board tương tác: kéo thả thẻ chứng cứ, pan bảng, zoom bảng độc lập (wheel / `Ctrl + Wheel` không phóng to trang web), tạo liên kết bằng `Shift + Click`, chỉnh sửa/xóa nhãn liên kết, menu chuột phải đặt lại góc nhìn.
  - Mission Panel (chỉ hiển thị chặng đã hoàn thành & chặng hiện tại; chặng khóa không tiết lộ tiêu đề/mục tiêu).
  - Evidence Library dạng danh mục đóng/mở (7 nhóm, trạng thái `NEW` / `VIEWED` / `PINNED` / `LOCKED`).
  - Document Viewer hỗ trợ zoom, xem trạng thái và ghim/gỡ ghim.
  - Bảng **Thao tác cơ bản**, hướng dẫn toàn màn hình `F11` (có thể đóng và mở lại trong Cài đặt), và luồng **Gửi kết quả điều tra** dạng chọn cấu trúc 2 bước (Preview Only).
- **Fallback 404 (`*`):** Trang điều hướng an toàn khi truy cập đường dẫn không hợp lệ.

---

## 3. Cấu trúc chính

```text
├── src/                  # Mã nguồn ứng dụng React + TypeScript
│   ├── components/       # Layout & UI tái sử dụng
│   ├── data/             # Mock data tách biệt (công khai & Preview Only)
│   ├── features/         # Các module theo tính năng (home, catalogue, case-detail, room-preview)
│   ├── layouts/          # SiteLayout cho các trang công khai
│   ├── pages/            # HomePage, CataloguePage, CaseDetailPage, RoomPreviewPage, NotFoundPage
│   ├── routes/           # AppRouter
│   ├── services/         # Data access boundary (caseRepository)
│   └── types/            # TypeScript types
├── docs/                 # Tài liệu sản phẩm, kiến trúc, thiết kế và vận hành
├── assets/               # Cấu trúc làm việc cho assets theo từng vụ án
├── content/              # Khu vực chuẩn bị nội dung player-facing (tách biệt Owner-only)
└── ASSET_MANIFEST.csv    # Bảng theo dõi nội bộ trạng thái & quyền truy cập assets
```

---

## 4. Cài đặt & Chạy Local

### Yêu cầu môi trường
- Node.js `>= 20` (đã kiểm thử trên Node `v24.15.0`)
- `pnpm` (đã kiểm thử trên pnpm `v11.5.0`)

### Lệnh phát triển
```bash
# Cài đặt dependencies
pnpm install

# Chạy local development server (mặc định http://localhost:5173)
pnpm run dev

# Kiểm tra TypeScript (strict mode)
pnpm run typecheck

# Build production
pnpm run build

# Xem trước bản build production
pnpm run preview
```

---

## 5. Trạng thái hiện tại & Các phần CHƯA triển khai

- **Trạng thái:** Đã thiết lập **Official Application Base** (Build 01 + Build 02.1) trên local và đồng bộ với tài liệu nền tảng.
- **CHƯA triển khai:**
  - Backend, tài khoản người chơi và CMS chưa thuộc phạm vi frontend-only hiện tại.
  - Gameplay chính thức, kiểm định đáp án phía máy chủ và mở khóa chặng thực tế.
  - Lưu trữ tiến trình bền vững (database persistence) và hệ thống phân phối ảnh chứng cứ riêng tư (Signed URL).
  - Admin CMS, thanh toán/billing, chế độ Local Group và Online Co-op.

---

## 6. Định hướng kiến trúc dự kiến

- **Frontend Hosting:** Cloudflare Pages (static hosting cho ứng dụng và public assets).
- **Runtime hiện tại:** frontend độc lập với nội dung cục bộ; backend mới sẽ được thiết kế ở giai đoạn sau.
- **Bảo mật nội dung (`DEC-003`):** Public catalogue/UI assets phục vụ qua static hosting; mission-gated evidence lưu trong private object storage và chỉ cấp short-lived signed URL sau khi máy chủ xác thực quyền truy cập theo phiên.
- **Mục tiêu chi phí ban đầu:** 0 USD/tháng trong giới hạn free tier. Chi tiết tại `docs/architecture/RECOMMENDED_STACK.md` và `docs/PROJECT_STATUS.md`.

---

## 7. Quy tắc vận hành bắt buộc

1. Không sửa canon `CASE_001 v2.2 Final Production Lock` khi chưa có yêu cầu rõ ràng của Product Owner.
2. Tuyệt đối không đưa Owner Master Script, đáp án, hung thủ, động cơ ẩn hoặc chứng cứ bị khóa vào frontend bundle, static assets hoặc public files.
3. Không tạo cloud resource, bật billing hoặc thêm dịch vụ trả phí khi chưa được Product Owner duyệt.
4. Không tự mở rộng phạm vi task hoặc refactor ngoài yêu cầu.

## Setup trên máy mới

- Yêu cầu Node.js và pnpm.
- Chạy `pnpm install`.
- Chạy `pnpm dev` để mở frontend local.
- Chạy `pnpm test`, `pnpm run typecheck` và `pnpm run build` để kiểm tra.
- `MVP/` chứa canon/đáp án và không nằm trong Git; cần sao chép riêng.
- Backend ASP.NET Core 10 + PostgreSQL sẽ được bổ sung sau; xem `docs/architecture/BACKEND_SPEC.md`.
