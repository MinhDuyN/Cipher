Tham chiếu cũ — sẽ được thay khi thiết kế lại backend

# TRINH THÁM — BACKEND, DATABASE & ADMIN SPECIFICATION
**Phiên bản:** 1.0  
**Mục đích:** Làm tài liệu nguồn để triển khai Backend + Database + Admin cho game điều tra một người chơi.  
**Nguyên tắc:** Đủ chức năng để chơi hoàn chỉnh như trải nghiệm website tham khảo; ưu tiên đơn giản, dễ nhập nội dung và dễ mở rộng. Không xây hệ thống phức tạp khi chưa cần.

---

## 1. Quyết định sản phẩm đã chốt

- **Chế độ chơi:** Single Player only. Không multiplayer, co-op hay realtime.
- **Người chơi:** Không bắt buộc đăng ký, không có tài khoản người chơi.
- **Admin:** Một tài khoản quản trị duy nhất, đăng nhập bằng email + mật khẩu.
- **Công nghệ:** ASP.NET Core 10 Web API + PostgreSQL + EF Core.
- **Frontend:** Giữ frontend React + TypeScript + Vite hiện có; thay dữ liệu mock bằng API thật.
- **Lưu file:** Lưu ảnh/tài liệu/audio/video trên cùng máy chủ website trong thư mục storage riêng; database chỉ lưu metadata và đường dẫn.
- **Quản trị nội dung:** Admin tự nhập nội dung vụ án, nhân vật, hồ sơ, chứng cứ, nhiệm vụ, luật mở khóa và chính sách điểm. Có nhập liệu kết hợp upload file.
- **Không thuộc phạm vi:** Multiplayer, player account, payment, chat realtime, microservices, cloud storage bên ngoài, CMS tổng quát, workflow duyệt nhiều cấp.

## 2. Trải nghiệm người chơi cần có

### 2.1 Luồng tổng thể
1. Vào trang chủ, xem danh sách vụ án.
2. Mở trang giới thiệu vụ án và bắt đầu chơi.
3. Xem phần dẫn nhập/tình huống ban đầu.
4. Điều tra theo từng Chapter.
5. Trong Chapter, người chơi được tự do mở các hồ sơ và chứng cứ đã được mở khóa; có thể quay lại xem bất cứ lúc nào.
6. Hoàn thành các Mission bắt buộc để mở Chapter tiếp theo.
7. Hoàn thành vụ án, xem kết luận, kết quả và tổng điểm.
8. Có thể xem lại nội dung đã mở và diễn biến đã xảy ra trong phiên chơi.

### 2.2 Quy tắc tiến trình
- Mô hình **Hybrid**: tự do điều tra bên trong Chapter, nhưng phải hoàn thành nhiệm vụ bắt buộc để đi tiếp.
- Nội dung chưa mở phải hiển thị trạng thái khóa và điều kiện mở nếu phù hợp.
- Nội dung mới mở có nhãn **MỚI**.
- Không tự mở nội dung chỉ vì người chơi đã xem một nội dung khác, trừ khi có Unlock Rule quy định.
- Backend là nơi xác nhận câu trả lời, điểm, trạng thái Mission và điều kiện mở khóa; frontend không tự quyết định kết quả cuối cùng.

### 2.3 Các chức năng gameplay
- Danh sách Chapter và trạng thái tiến trình.
- Dossier Library: danh sách hồ sơ điều tra, phân nhóm chứng cứ.
- Evidence Viewer: xem nội dung chứng cứ phù hợp với từng loại.
- Evidence Board: xem và liên kết các chứng cứ phục vụ suy luận.
- Mission: câu hỏi/trắc nghiệm, chọn nhân vật, đối chất kéo-thả chứng cứ; có thể bổ sung dạng ghép cặp/timeline/kết luận bằng cấu hình.
- Hint: xem gợi ý và bị trừ điểm theo Score Policy.
- Chấm đúng/sai, trừ điểm khi trả lời sai, ghi nhận kết quả.
- Story Event sau câu trả lời hoặc hành động: lời dẫn, hội thoại, mốc thời gian, địa điểm, highlight và nội dung được mở.
- Kết thúc vụ án: kết luận, diễn biến giải thích, tổng điểm và đánh giá kết quả.
- Replay/Review: xem lại nội dung, sự kiện và kết quả đã ghi nhận trong phiên.

---

## 3. Mô hình nội dung

### 3.1 Phân biệt Dossier và Evidence
- **Dossier (Hồ sơ):** Nhóm/tập hợp nội dung điều tra, ví dụ hồ sơ pháp y, hồ sơ nhân sự, hồ sơ camera.
- **Evidence (Chứng cứ):** Một tài liệu hoặc vật chứng cụ thể nằm trong một Dossier.
- Một Dossier có nhiều Evidence. Evidence có thể được liên kết với nhiều nhân vật, Mission hoặc Evidence khác.

### 3.2 Các loại Evidence cần hỗ trợ
Thiết kế theo hướng thêm loại mới được mà không phải sửa toàn bộ hệ thống:

| Loại | Dữ liệu chính | Cách hiển thị |
|---|---|---|
| Document | Tiêu đề, nội dung có cấu trúc, file đính kèm tùy chọn | Giao diện tài liệu |
| Image | Một hoặc nhiều ảnh, chú thích | Gallery / image viewer |
| Chat | Danh sách người tham gia và các tin nhắn có thời gian | Giao diện chat giả lập |
| Testimony | Người khai, nội dung, thời điểm, ghi chú | Giao diện biên bản/lời khai |
| Audio | File audio, transcript tùy chọn | Audio player + transcript |
| Video | File video, transcript/mốc thời gian tùy chọn | Video player |
| PDF/File | File gốc, tên, mô tả | Trình xem hoặc tải/mở file |

**Lưu ý:** Nội dung có cấu trúc phải lưu thành dữ liệu, không chỉ chụp thành ảnh. Ví dụ Zalo/chat phải lưu participants + messages + timestamps để frontend dựng giao diện chat. File ảnh/PDF/audio/video lưu trong Storage và được Evidence tham chiếu.

### 3.3 Nội dung vụ án
- Case: thông tin vụ án, tiêu đề, mô tả, ảnh đại diện, trạng thái xuất bản.
- CaseVersion: phiên bản nội dung có thể khóa để tránh sửa nhầm bản đang phát hành.
- Chapter: các chặng điều tra theo thứ tự.
- Character: nhân vật, hồ sơ mô tả, ảnh chân dung và vai trò trong vụ án.
- Dossier: nhóm hồ sơ.
- Evidence: chứng cứ và nội dung tương ứng loại.
- Mission: nhiệm vụ cần người chơi giải quyết.
- StoryEvent: nội dung diễn biến được phát tại một thời điểm/điều kiện.
- Hint: gợi ý cho Mission.
- UnlockRule: điều kiện mở Chapter, Dossier, Evidence, Mission, StoryEvent hoặc kết luận.
- ScorePolicy: điểm thưởng/phạt và chi phí gợi ý.

---

## 4. Thiết kế Database mức triển khai

Dùng PostgreSQL + EF Core. Thiết kế quan hệ rõ ràng, không tạo quá nhiều bảng phụ. Các bảng cốt lõi:

| Bảng | Mục đích / dữ liệu chính |
|---|---|
| AdminUsers | Email, password hash, trạng thái tài khoản |
| Cases | Mã vụ án, tiêu đề, mô tả, cover, trạng thái |
| CaseVersions | Case, version, trạng thái Draft/Review/Locked/Published |
| Chapters | CaseVersion, thứ tự, tiêu đề, nội dung mở đầu |
| Characters | CaseVersion, mã nhân vật, tên, mô tả, ảnh |
| Dossiers | CaseVersion, mã hồ sơ, tiêu đề, mô tả, thứ tự |
| Evidence | Dossier, mã chứng cứ, loại, tiêu đề, mô tả, payload JSON, trạng thái |
| EvidenceRelations | Liên kết Evidence với Evidence/Character/Mission khi cần |
| Missions | Chapter, mã nhiệm vụ, loại, nội dung, cấu hình câu hỏi |
| MissionOptions | Các lựa chọn/đáp án có cấu trúc cho Mission |
| Hints | Mission, thứ tự, nội dung, chi phí điểm |
| StoryEvents | Chapter/Mission, điều kiện kích hoạt, nội dung diễn biến |
| UnlockRules | Đối tượng cần mở, loại điều kiện, cấu hình điều kiện |
| ScorePolicies | Quy tắc điểm theo CaseVersion |
| Assets | Tên file, đường dẫn tương đối, MIME type, dung lượng, checksum |
| PlaySessions | Mã phiên ẩn danh, CaseVersion, trạng thái, thời gian bắt đầu/kết thúc |
| PlayerProgress | Tiến độ Chapter, Mission, Evidence đã mở/đã xem của phiên |
| MissionAttempts | Câu trả lời, đúng/sai, điểm thay đổi, thời điểm |
| SessionEvents | StoryEvent đã phát, Hint đã dùng, nội dung đã mở |

### Quy tắc dữ liệu
- Dùng ID nội bộ dạng UUID; các mã hiển thị như `CASE_001`, `EV001`, `CHAR_01` là mã nghiệp vụ riêng và unique trong phạm vi phiên bản vụ án.
- `Evidence.PayloadJson` chứa dữ liệu đặc thù theo loại Evidence; cấu trúc payload phải được validate theo Evidence Type ở Backend.
- File thật nằm trong thư mục storage; bảng Assets chỉ quản lý metadata và đường dẫn tương đối.
- Có khóa ngoại, unique constraints và index cho các trường tra cứu thường dùng.
- Không lưu password dạng rõ; chỉ lưu password hash.
- Không cho phép xóa cứng nội dung đã được Published nếu có phiên chơi tham chiếu; ưu tiên ngừng phát hành hoặc tạo version mới.
- Lưu thời gian theo UTC; frontend hiển thị theo múi giờ phù hợp.

### Phiên chơi không cần tài khoản
- Khi bấm bắt đầu, Backend tạo PlaySession với mã phiên ngẫu nhiên khó đoán.
- Frontend giữ session token để tiếp tục phiên; không yêu cầu đăng ký/đăng nhập.
- Backend lưu tiến trình và kết quả theo PlaySession để refresh trang không mất tiến độ.
- Phiên chơi không gắn danh tính cá nhân. Có thể đặt thời hạn lưu phiên để dọn dữ liệu cũ.
- Chỉ cho phép truy cập dữ liệu phiên khi có session token hợp lệ.

---

## 5. Backend API cần có

API chia thành hai nhóm đơn giản: Public Game API và Admin API.

### 5.1 Public Game API
- `GET /api/cases` — danh sách vụ án đã Published.
- `GET /api/cases/{caseCode}` — thông tin giới thiệu vụ án.
- `POST /api/cases/{caseCode}/sessions` — bắt đầu phiên chơi.
- `GET /api/sessions/{sessionId}` — lấy trạng thái phiên và tiến trình.
- `GET /api/sessions/{sessionId}/chapters/{chapterId}` — dữ liệu Chapter được phép truy cập.
- `GET /api/sessions/{sessionId}/dossiers` — danh sách hồ sơ đã mở.
- `GET /api/sessions/{sessionId}/evidence/{evidenceId}` — nội dung Evidence đã mở.
- `POST /api/sessions/{sessionId}/evidence/{evidenceId}/view` — ghi nhận đã xem.
- `GET /api/sessions/{sessionId}/missions/{missionId}` — lấy Mission và trạng thái.
- `POST /api/sessions/{sessionId}/missions/{missionId}/submit` — gửi câu trả lời, Backend chấm và trả kết quả/điểm/unlock/story event.
- `POST /api/sessions/{sessionId}/missions/{missionId}/hints/{hintId}` — dùng gợi ý và trừ điểm.
- `GET /api/sessions/{sessionId}/timeline` — lịch sử sự kiện đã xảy ra.
- `GET /api/sessions/{sessionId}/result` — kết quả và kết luận khi hoàn thành.

API chỉ trả dữ liệu mà phiên chơi được phép xem. Không gửi đáp án đúng, đáp án ẩn hoặc điều kiện mở khóa bí mật xuống frontend trước khi người chơi hoàn thành điều kiện.

### 5.2 Admin API
- Đăng nhập/đăng xuất và lấy thông tin phiên Admin.
- CRUD Case, CaseVersion, Chapter, Character, Dossier, Evidence, Mission, Hint, StoryEvent, UnlockRule, ScorePolicy.
- Upload/list/delete asset an toàn.
- Validate CaseVersion: kiểm tra dữ liệu bắt buộc, tham chiếu hỏng, thiếu asset, Mission không có đáp án, Unlock Rule không hợp lệ.
- Chuyển trạng thái Draft → Review → Locked → Published.
- Xem trước nội dung theo góc nhìn người chơi.
- Xem danh sách phiên chơi và kết quả ở mức phục vụ kiểm tra lỗi; không cần dashboard phân tích phức tạp.

---

## 6. Admin CMS — chức năng cần làm

Admin là công cụ để chủ dự án tự nhập và quản lý nội dung, không cần sửa SQL thủ công.

### 6.1 Đăng nhập
- Một tài khoản Admin.
- Đăng nhập bằng email + mật khẩu.
- Mật khẩu lưu dạng hash.
- Session/JWT hoặc cookie bảo mật; refresh trang vẫn duy trì đăng nhập hợp lệ.
- Có chức năng đăng xuất.

### 6.2 Quản lý nội dung
- Tạo Case và CaseVersion.
- Tạo/sắp xếp Chapter.
- CRUD Character.
- CRUD Dossier.
- CRUD Evidence; chọn loại Evidence và hiển thị form phù hợp với loại đó.
- Với Chat: nhập người tham gia và từng tin nhắn.
- Với Document/Testimony: nhập tiêu đề, nội dung, trường thông tin và upload file nếu cần.
- Với Image/Audio/Video/PDF: upload file, nhập chú thích/transcript/mốc thời gian nếu có.
- CRUD Mission và cấu hình dạng câu hỏi/interaction.
- Nhập đáp án đúng và phản hồi đúng/sai.
- CRUD Hint và chi phí điểm.
- Nhập StoryEvent và chọn điều kiện/kết quả kích hoạt.
- Cấu hình UnlockRule và ScorePolicy.
- Sắp xếp thứ tự hiển thị.

### 6.3 Kiểm tra và phát hành
- **Validate:** kiểm tra thiếu dữ liệu, mã trùng, liên kết sai, file thiếu, Mission thiếu đáp án, điều kiện mở khóa không thể đạt.
- **Preview:** xem thử Case/Chapter/Evidence/Mission như người chơi.
- **Lock:** khóa phiên bản nội dung đã kiểm tra để tránh chỉnh sửa nhầm.
- **Publish:** chỉ phát hành phiên bản đã Validate và đủ điều kiện.
- Nội dung đang Published không bị sửa trực tiếp; tạo version mới khi cần cập nhật.

### 6.4 Quản lý file
- Upload file qua Admin.
- Kiểm tra loại file, dung lượng và tên file; đổi tên lưu trữ an toàn.
- Không cho phép upload file thực thi.
- File được lưu trong thư mục riêng, không cho truy cập đường dẫn hệ thống tùy ý.
- Có thể xem trước ảnh và các định dạng trình duyệt hỗ trợ.

---

## 7. Quy tắc Mission, điểm và mở khóa

### 7.1 Mission
Một Mission cần có:
- Mã, tiêu đề, mô tả/hướng dẫn.
- Loại interaction.
- Dữ liệu câu hỏi và lựa chọn/đáp án.
- Đáp án hoặc điều kiện chấm ở Backend.
- Phản hồi khi đúng/sai.
- Điểm thưởng/phạt.
- StoryEvent và UnlockRule liên quan.

Các loại cần hỗ trợ trước:
1. Trắc nghiệm/chọn đáp án.
2. Chọn nhân vật.
3. Đối chất: kéo thả/chọn chứng cứ để bác bỏ lời khai.
4. Ghép chứng cứ/cặp quan hệ.
5. Timeline hoặc sắp xếp sự kiện.
6. Kết luận cuối vụ án.

Không cần làm tất cả thành một engine tổng quát phức tạp. Tạo các interaction type rõ ràng, dùng cấu hình dữ liệu và component tương ứng ở frontend.

### 7.2 Score Policy
Điểm phải cấu hình theo CaseVersion, không hard-code rải rác trong frontend. Hỗ trợ:
- Điểm trả lời đúng.
- Điểm trả lời sai.
- Chi phí sử dụng Hint.
- Điểm tối đa/tối thiểu hoặc giới hạn điểm âm nếu vụ án quy định.
- Tổng điểm và đánh giá cuối vụ án.

Giá trị điểm cụ thể của từng Mission sẽ được nhập theo thiết kế nội dung đã duyệt; không tự đặt lại luật điểm khi chưa có dữ liệu chốt.

### 7.3 Unlock Rule
Hỗ trợ các điều kiện thường dùng:
- Hoàn thành Mission.
- Xem/thu thập Evidence.
- Đạt một trạng thái tiến trình.
- Hoàn thành toàn bộ Mission bắt buộc trong Chapter.
- Kết hợp nhiều điều kiện AND/OR ở mức đơn giản.

Khi điều kiện đạt, Backend ghi nhận mở khóa và trả về danh sách nội dung mới mở cùng StoryEvent cần hiển thị.

---

## 8. Bảo mật và vận hành tối thiểu

- Public API chỉ đọc nội dung Published.
- Admin API bắt buộc xác thực và phân quyền Admin.
- Validate dữ liệu đầu vào; chống upload file nguy hiểm; giới hạn dung lượng và loại file.
- Không để đáp án đúng, secret hoặc rule nội bộ trong response dành cho người chơi.
- Session token phải khó đoán; kiểm tra quyền truy cập theo phiên.
- CORS chỉ cho domain frontend chính thức.
- Có logging lỗi và request quan trọng; không ghi password/token vào log.
- Có migration EF Core và hướng dẫn backup PostgreSQL + thư mục Storage.
- Có cấu hình môi trường riêng; không commit secret vào Git.

---

## 9. Phạm vi triển khai và thứ tự ưu tiên

### Phase 1 — Nền tảng chạy được
- ASP.NET Core 10 API, PostgreSQL, EF Core.
- Admin login/session.
- Database và migration cốt lõi.
- Asset upload/storage.
- Case/Version/Chapter/Character/Dossier/Evidence CRUD.
- Public API đọc danh sách vụ án và nội dung đã Published.

### Phase 2 — Gameplay thật
- PlaySession ẩn danh.
- Progress và trạng thái mở khóa.
- Mission, submit answer, server-side scoring.
- Hint, StoryEvent, timeline.
- Kết luận, kết quả và review/replay trong phiên.

### Phase 3 — Hoàn thiện Admin và tích hợp
- Validate, Preview, Lock, Publish.
- CRUD Mission/Hint/UnlockRule/ScorePolicy/StoryEvent đầy đủ.
- Thay mock repositories trên frontend bằng API thật.
- Kiểm thử xuyên suốt từ Admin nhập nội dung → Publish → người chơi vào chơi → hoàn thành → xem kết quả.

Không triển khai multiplayer, player accounts, payment, analytics nâng cao hoặc kiến trúc microservices trong các phase này.

---

## 10. Dữ liệu nghiệm thu bắt buộc

Dùng **Hồ sơ P.1204** làm Case đầu tiên để kiểm thử end-to-end. Giữ `CASE_001` làm internal code nếu cần.

- Giữ nguyên canon CASE_001 Version 2.2: 6 nhân vật, 4 Mission, 13 Evidence (EV001–EV013), cốt truyện, logic và đáp án đã khóa. Không tự viết lại nội dung.
- Admin có thể nhập toàn bộ dữ liệu Case, upload/link assets, Validate, Preview, Lock và Publish mà không cần thao tác SQL thường ngày.
- Người chơi không cần đăng ký; có thể bắt đầu phiên chơi và refresh trang mà tiến trình vẫn còn.
- Người chơi có thể xem hồ sơ/chứng cứ đã mở theo thứ tự tùy chọn trong Chapter.
- Chứng cứ mới mở hiển thị MỚI; chứng cứ chưa đủ điều kiện vẫn bị khóa.
- Mission được chấm ở Backend; câu trả lời đúng/sai trả về phản hồi và điểm chính xác.
- Dùng Hint bị trừ điểm đúng chính sách.
- Hoàn thành Mission bắt buộc mở Chapter tiếp theo.
- StoryEvent xuất hiện đúng điều kiện và có thể xem lại trong phiên.
- Hoàn thành vụ án hiển thị kết luận, tổng điểm và kết quả.
- Evidence Board liên kết được các loại chứng cứ khác nhau.
- Không lộ đáp án hoặc nội dung khóa qua API trước khi đủ điều kiện.
- Build, typecheck, test và luồng chơi end-to-end đều đạt.

---

## 11. Những điều không tự ý thay đổi

1. Không đổi frontend đã được duyệt ngoài phần cần tích hợp API.
2. Không đổi tên hiển thị **Hồ sơ P.1204**.
3. Không đổi canon CASE_001 v2.2, nhân vật, nội dung, timeline, chứng cứ hoặc đáp án.
4. Không thêm đăng ký/tài khoản người chơi.
5. Không thêm multiplayer/co-op/realtime.
6. Không tạo Admin nhiều tài khoản hoặc workflow duyệt nhiều cấp.
7. Không làm kiến trúc cầu kỳ; ưu tiên Modular Monolith đơn giản, dễ bảo trì.
8. Nếu dữ liệu nghiệp vụ chưa rõ, đánh dấu cần xác nhận; không tự bịa nội dung vụ án.

**Tiêu chí thành công:** Admin nhập và phát hành được một vụ án; người chơi mở website, bắt đầu chơi ngay không cần đăng ký, tự điều tra hồ sơ/chứng cứ, giải Mission, mở khóa các chặng, nhận điểm và xem kết luận — toàn bộ chạy bằng dữ liệu Backend/Database thật, không còn phụ thuộc mock gameplay.
