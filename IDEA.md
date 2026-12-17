# Team-Up Card & Pool 2.0 — HACK@HUSTLY 2026

> **Hướng chọn:** `Enhance` (Cải thiện luồng tìm đồng đội & ghép đội trên hustlyspace, kết hợp vòng lặp tăng trưởng kéo thí sinh từ Facebook/Discord về nền tảng)
> **Mục tiêu demo:** Bỏ hết các tab phụ (`Rounds & submit`, `Announcements`, `Discussion`…), tập trung code **đúng 3 màn hình nối nhau** tạo thành flow khép kín để bấm thử trực tiếp.

---

## 1. Phạm vi sản phẩm — 3 màn hình khép kín

### 1.1. `/create-card` — Tạo Team-Up Card
- **Bản chất:** Canva mini + form nhận đơn dành cho đội đang thiếu người.
- **Đầu vào (5 thông tin nhanh của chủ đội):**
  1. Tên giải đấu
  2. Team hiện có
  3. Vị trí còn thiếu (vai trò / kỹ năng)
  4. Mức cam kết (`Tryhard` / `Trải nghiệm`)
  5. 2 câu hỏi lọc ứng viên
- **Đầu ra tự động:**
  - Xuất **1 ảnh `.png`** đẹp, đủ thông tin để tải về đăng ngay lên Facebook / Discord.
  - Tạo **1 link nhận đơn** dạng `/join/[slug]` đi kèm bài đăng.
  - Đội vừa tạo **tự động xuất hiện** trong danh sách `/pool`.

### 1.2. `/join/[slug]` — Link ứng tuyển (gắn kèm ảnh trên FB/Discord)
- **Mục đích:** Ai bấm link từ Facebook/Discord thấy luôn toàn bộ thông tin đội (giảm cảnh nhắn hỏi lặp đi lặp lại trên Messenger).
- **Luồng thao tác:**
  1. Ứng viên bấm **Ứng tuyển** → tạo tài khoản / đăng nhập nhanh.
  2. Trả lời **2 câu hỏi lọc** của chủ đội.
  3. Đơn gửi thẳng về **bảng duyệt** của chủ đội.
  4. Chủ đội bấm **Chấp nhận** → đội tự động chốt trạng thái `Full` và đóng đơn nhận người.

### 1.3. `/pool` — Pool 2.0 (chỉ làm đúng 1 tab `Teams`)
- **Dữ liệu mô phỏng:** Nạp sẵn ~15 đội giả lập theo đúng bối cảnh `HACK@HUSTLY` (không dùng dữ liệu thật của người dùng hustlyspace).
- **Sửa thẳng 3 lỗi hiện tại của web gốc:**
  1. **Thẻ đội đầy đủ thông tin:** Thẻ đội 2/3 hiển thị rõ vai trò thiếu, kỹ năng cần tìm và mức cam kết (hết cảnh thẻ trống trơn).
  2. **Bộ lọc & bộ đếm đồng bộ:** Bộ lọc `Team size` đúng thể lệ 2–3 người (bỏ nút chết `4/10`), toàn bộ số liệu đếm dùng chung 1 nguồn dữ liệu thống nhất.
  3. **Đồng bộ trạng thái đóng/mở giải:** Có 1 nút gạt mô phỏng *Mở đăng ký ↔ Đóng đăng ký* để demo trực tiếp cho BGK thấy toàn bộ slot trống ảo tự tắt sạch và các đội `Full` tự đẩy xuống cuối danh sách.

---

## 2. Đối chiếu nhanh với đề bài & Rubric HACK@HUSTLY 2026

| Hạng mục booklet | Trọng số | Cách ý tưởng đáp ứng | Việc cần bổ sung trước hạn nộp |
| :--- | :---: | :--- | :--- |
| **Tính thực tế** | 25% | Gắn trực tiếp vào luồng ghép đội hiện có, gọn nhẹ, ship được trong 1–3 tháng | Chốt stack nhẹ, deploy link public sống đến hết 20/12 |
| **Insight** | 20% | Đánh trúng thực tế sinh viên vẫn tìm team qua FB/Discord rồi chốt rời rạc trên Messenger | Gom thêm ảnh chụp/số liệu hoặc phỏng vấn nhanh thí sinh & BTC |
| **Tầm nhìn** | 20% | Growth loop tự nhiên: ảnh Team-Up Card + link `/join/[slug]` kéo user ngoài FB/Discord về tạo tài khoản trên hustlyspace | Nêu rõ mô hình mở rộng sau 6 tháng & ai trả tiền trong Founder Memo |
| **Sáng tạo** | 15% | Biến bài đăng tìm đồng đội thành kênh acquisition + form lọc 1 chạm | Làm nổi bật điểm khác biệt so với form Google / post Facebook thường |
| **Hiểu sản phẩm** | 10% | Chỉ ra đúng 3 lỗi cụ thể của tab Teams (thẻ trống, nút `4/10`, slot ảo) | Chụp màn hình bằng chứng trên hustlyspace ở **cả vai sinh viên lẫn vai BTC** (dùng tk `hustlytest[1-10]`) |
| **Prototype & AI** | 10% | Flow 3 màn hình khép kín, bấm được thật | **Quan trọng:** Chốt rõ vai trò AI chạy thật trong flow (xem mục 3) |

---

## 3. Điểm cần chốt thêm về AI (bắt buộc theo thể lệ)

Booklet yêu cầu giải pháp **dựa trên AI** và rubric mức 5 điểm nêu rõ: *"AI chạy với dữ liệu thật; bỏ AI đi thì ý tưởng không còn"* (tránh làm chatbot gắn thêm). Hiện bản phác thảo 3 màn hình chưa chốt điểm đặt AI — nhóm cần chọn 1–2 chỗ lõi để AI thực sự làm việc thay người:

- **Tại `/create-card`:** Chủ đội chỉ cần dán mô tả thô / chọn nhanh 5 ý → AI tự đề xuất **2 câu hỏi lọc sắc bén** theo đúng vị trí thiếu + viết sẵn **caption đăng Facebook/Discord** chuẩn bài (và tự trích xuất tag kỹ năng chuẩn hóa cho `/pool`).
- **Tại `/join/[slug]` & bảng duyệt:** AI chấm điểm mức độ khớp (`fit score`) + tóm tắt 1 dòng điểm mạnh/rủi ro từ câu trả lời 2 câu lọc để chủ đội duyệt nhanh.
- **Tại `/pool`:** Ứng viên nhập 1 câu giới thiệu kỹ năng + mục tiêu → AI xếp hạng các đội phù hợp nhất thay vì chỉ lọc tay.

---

## 4. Checklist nộp bài (Hạn: 23:59 ngày 19/12/2026)

- [ ] **Prototype live:** Link web bấm thông suốt 3 màn hình `/create-card` → `/join/[slug]` → `/pool`, giữ mở ít nhất đến hết **20/12**.
- [ ] **GitHub Repo (public):** Code viết mới trong thời gian thi (16–19/12), có `README.md` hướng dẫn chạy local, chỉ dùng dữ liệu giả lập/public.
- [ ] **Founder Memo (`FounderMemo.pdf`):** Tối đa **1 trang A4**, dòng đầu ghi `Prototype: https://...` và `Repo: https://github.com/...`, trả lời đủ 5 câu hỏi trang 07 kèm ảnh chụp điểm nghẽn.
- [ ] **Video demo (`Video.mp4`):** Tối đa **3 phút**, đi trọn flow từ tạo card → xuất ảnh → mở link ứng tuyển → chủ đội duyệt chốt `Full` → gạt nút đóng đăng ký trên `/pool`.
- [ ] **Google Drive:** Tạo thư mục `TÊNĐỘI_HACK@HUSTLY_2026` chứa đúng 2 file `FounderMemo.pdf` và `Video.mp4`, bật quyền *"Bất kỳ ai có đường liên kết đều xem được"* rồi nộp qua form trên hustlyspace.
