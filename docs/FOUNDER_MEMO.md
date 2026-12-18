Prototype: https://hackathon-hustly-2026.vercel.app
Repo: https://github.com/MinhTien-25127155/hackathon-hustly-2026

# FOUNDER MEMO — ĐỘI TAM THÁI TỬ (HACK@HUSTLY 2026)
**Team-Up Card & Pool 2.0 · Hướng 01: Enhance**

---

### 1. Bạn thấy gì khi dùng hustlyspace?
Khi trải nghiệm thật cả 2 vai — thí sinh trên `/pool` của HACK@HUSTLY và BTC ở trang quản trị `/admin` (`Team & conditions`) — tụi mình ghi nhận nghịch lý: **17 thí sinh đi lẻ (solo)** không tìm được đội dù ngay trên cùng trang Pool có **25 đội 2/3** thiếu người và hệ thống hiện tới **59 slot trống ảo**.

**3 lỗi thực tế & nguyên nhân gốc từ 2 phía** *(kèm 2 ảnh chụp `evidence-sv-pool.png` & `evidence-btc-admin.png`)*:
- **(1) Thẻ đội 2/3 trống thông tin:** chỉ có slogan chung, thiếu vai trò thiếu, kỹ năng và mức cam kết vì chủ đội ngại điền form nhiều ô nên bỏ trống rồi ra Facebook/Discord đăng bài nhanh.
- **(2) Bộ lọc `TEAM SIZE` sai thể lệ:** hiện nút `4 people`, `10 people` và `OPEN SPOTS 3+` (thiếu hẳn lọc `2 people`) vì dữ liệu `Min / Max Team Size` ở `Team Settings` của BTC chưa được nối sang `/pool`.
- **(3) Slot trống ảo khi giải đã đóng đăng ký:** dù đã vào `Build Phase` (còn 1 ngày nộp bài), các thẻ vẫn hiện xanh `1 open` do công tắc **`Team matching: On`** ở sidebar quản trị BTC bị khóa cứng (`disabled`), BTC không thể gạt tắt.

---

### 2. Ai đang gặp vấn đề này?
- **Chủ đội 2/3 & thí sinh solo:** tự xoay xở bằng post chữ trơn trên group Facebook/Discord hoặc gắn Google Form rời rạc → bài dễ trôi, chủ đội bị hỏi lặp hàng chục câu trên Messenger, chọn người cảm tính dễ dính đồng đội lệch nhịp/ghost; thí sinh solo phải đọc mò từng thẻ trống và bấm nhầm slot ảo.
- **BTC & Hustlyspace:** BTC không kiểm soát được việc đóng ghép đội, dễ rụng đội trước hạn nộp; còn Hustlyspace mất trắng lượng người dùng mới vốn đang tương tác ngoài Facebook/Discord.

---

### 3. Bạn đề xuất gì?
**Hướng chọn: Enhance — Team-Up Card & Pool 2.0** (khóa gọn đúng 3 màn hình `/create-card` → `/join/[slug]` → `/pool`, bỏ sạch tab phụ). Thay vì ép sinh viên rời Facebook/Discord, tụi mình **tận dụng chính thói quen đăng tin tuyển đội trên MXH**: cấp cho chủ đội công cụ xuất ảnh `.png` đẹp có **mã QR** + link nhận đơn `/join/[slug]` (duyệt xong tự chốt `Full` và đồng bộ sang `/pool`), biến mỗi bài tuyển người thành phễu tự động kéo user mới về Hustlyspace. Đồng thời nâng cấp `/pool` thành **Pool 2.0** đủ vai trò/kỹ năng/cam kết, lọc chuẩn 2–3 người từ 1 nguồn đếm và mở nút gạt **Mở ↔ Đóng đăng ký** tắt sạch slot ảo, đẩy đội `Full` xuống cuối.

---

### 4. AI làm được gì ở đây mà cách cũ không làm được?
Chạy **Gemini API thật** trên đúng **3 điểm chạm xử lý ngôn ngữ tự nhiên** (tuyệt đối không làm chatbot gắn thêm — bỏ AI đi giải pháp tụt về form đăng ký thường):
1. **`/create-card` — Dán 1 câu tin rao thô → Đúc Card & chuẩn hóa `/pool` (cốt lõi nhất):** chủ đội dán 1 câu tự nhiên định đăng FB/Discord → AI tự bóc thành `Team hiện có`, `Vị trí thiếu`, `Tag kỹ năng cho /pool`, mức `Tryhard/Trải nghiệm`, `2 câu lọc sắc bén` và `Caption FB/Discord` — triệt tiêu rào cản lười điền form khiến 25 đội 2/3 trống trơn.
2. **`/join/[slug]` — AI Fit Brief (sàng lọc & chống ghost):** đọc 2 câu trả lời lọc đối chiếu nhu cầu/cam kết của đội → chấm **Fit Score (0–100%)**, tóm tắt 1 dòng điểm mạnh + 1 dòng cảnh báo lệch nhịp để chủ đội duyệt nhanh trong vài giây.
3. **`/pool` — AI Solo Match Top 3:** thí sinh solo gõ 1 câu giới thiệu → AI xếp hạng **Top 3 đội hợp nhất + 1 dòng lý do** thay vì tự lướt từng thẻ trong 73 đội.

---

### 5. Vì sao hustlyspace nên làm nó?
- **Ship trong 1–3 tháng:** cắm trực tiếp lên `/pool`, `Team Settings` và database hiện có; chi phí Gemini Flash chỉ vài trăm nghìn đồng/tháng cho hàng nghìn lượt tạo card & lọc đơn.
- **Vòng lặp tăng trưởng & ai trả tiền:** Sinh viên và `Student Org` dùng **miễn phí 100%** để ảnh `.png` có logo + QR kéo user mới miễn phí từ FB/Discord về Hustlyspace (ứng viên dư ở đội `Full` tiếp tục được dẫn sang `/pool`). Doanh thu đến từ phân khúc **`Company` (BTC doanh nghiệp / nhà tài trợ — đã được phân loại sẵn trong `Host Type`)** mua gói *Smart Team-Up* theo mùa giải: *(1) Branded Team-Up Card* gắn nhận diện nhà tài trợ lên toàn bộ ảnh `.png` lan truyền MXH, *(2) Funnel Analytics* đo lượt quét QR & giảm rụng đội, *(3) AI Talent Filter* lọc thí sinh chất lượng cao phục vụ tuyển dụng sau giải.
- **Sau 6 tháng:** Team-Up Card trở thành định dạng tuyển đồng đội quen thuộc trên các group sinh viên Việt Nam — vừa tạo động cơ tăng trưởng tự nhiên không tốn tiền ads, vừa mở nguồn thu B2B đầu tiên cho Hustlyspace.

---
*(Ghi chú cho Trung khi dàn 1 trang A4: đặt 2 ảnh [evidence-sv-pool.png](./evidence-sv-pool.png) và [evidence-btc-admin.png](./evidence-btc-admin.png) song song 2 cột ngay dưới Câu 1; kiểm tra 2 link ở 2 dòng đầu bấm mở được trực tiếp trong file PDF.)*
