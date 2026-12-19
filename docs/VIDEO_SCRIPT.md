<!-- docs/VIDEO_SCRIPT.md -- Kịch bản Shot-by-Shot quay (Tiến) + lồng tiếng (Trung) cho Video.mp4 (2:45, <= 3:00) -->
# Kịch bản Quay & Lồng tiếng `Video.mp4` — Đội Tam Thái Tử

- **Phân vai:** **Minh Tiến** quay màn hình + quay điện thoại quét QR · **Quốc Trung** thu lồng tiếng & ghép khớp mốc giây
- **Tổng thời lượng:** `2:46` *(166 giây — dư 14 giây an toàn dưới trần `3:00`)*
- **Link quay live:** `https://hackathon-hustly-2026.vercel.app`
- **Cài đặt quay (Tiến):** `1920×1080 (16:9)`, 30fps, tắt thông báo (Do Not Disturb), ẩn thanh bookmark (`Ctrl+Shift+B`), zoom trình duyệt `100%` hoặc `110%`.

---

## 0. Chuẩn bị 2 phút trước khi bấm Record (Tiến làm trước)

- [ ] Mở `https://hackathon-hustly-2026.vercel.app`, kiểm tra góc trên hiện **`SUPABASE LIVE`**.
- [ ] Bấm **`Reset demo`** trên header → xác nhận về đúng **15 đội** và trạng thái **`Đang MỞ đăng ký`**.
- [ ] Mở sẵn 2 ảnh bằng chứng trên trình xem ảnh (để quay Cảnh 1 hoặc gửi Trung ghép vào đầu video):
  - `docs/evidence-sv-pool.png`
  - `docs/evidence-btc-admin.png`
- [ ] Chuẩn bị sẵn điện thoại mở sẵn **Camera** để quay 1 đoạn ~10 giây cảnh quét mã QR thật ở **Shot 6**.
- [ ] **Nguyên tắc vàng cho Tiến khi quay:** ở mỗi bước bấm nút gọi AI (Shot 4, Shot 8, Shot 10), **giữ yên màn hình ít nhất 3 giây** sau khi kết quả hiện ra để Trung đủ nhịp đọc thoại và BGK đọc rõ chữ `GEMINI LIVE`.

---

## CẢNH 1 · HOOK & 3 LỖI THẬT TỪ 2 PHÍA (`0:00 → 0:28` · 28s)

### Shot 1 · `0:00 – 0:08` (8s) — Mở đầu & Giới thiệu đội
- **[TIẾN · THAO TÁC QUAY]:**
  - Hiện màn hình mở đầu có ảnh `evidence-sv-pool.png` *(hoặc Trung chèn thẻ tiêu đề 3 giây "Tam Thái Tử — Team-Up Card & Pool 2.0 · Hướng 01: Enhance" rồi cắt sang `evidence-sv-pool.png`)*.
- **[TRUNG · LỒNG TIẾNG]:**
  > "Chào ban giám khảo, tụi mình là đội Tam Thái Tử với giải pháp **Team-Up Card & Pool 2.0** theo hướng Enhance cho hustlyspace."

### Shot 2 · `0:08 – 0:20` (12s) — Chỉ 3 lỗi vai Thí sinh trên `/pool`
- **[TIẾN · THAO TÁC QUAY]:**
  - Trên ảnh **`evidence-sv-pool.png`**, rê chuột / zoom chậm lần lượt qua 3 khung màu: `(1)` thẻ 2/3 trống thông tin → `(2)` bộ lọc dư `4/10 people` & `3+ open` → `(3)` badge xanh `1 open` dù đã vào `Build Phase`.
- **[TRUNG · LỒNG TIẾNG]:**
  > "Khi tự trải nghiệm cả hai vai thí sinh và BTC của HACK@HUSTLY, tụi mình thấy nghịch lý: **17 bạn solo** không tìm được đội dù trên Pool có **25 đội 2/3** trống thông tin và tới **59 slot trống ảo**."

### Shot 3 · `0:20 – 0:28` (8s) — Chuyển sang ảnh BTC chỉ nguyên nhân gốc
- **[TIẾN · THAO TÁC QUAY]:**
  - Chuyển sang ảnh **`evidence-btc-admin.png`**, rê chuột từ ô `(1)` `Min/Max Team Size` xuống dừng ở ô `(3)` công tắc **`Team matching: On`** đang mờ (`disabled`).
- **[TRUNG · LỒNG TIẾNG]:**
  > "Nguyên nhân từ hai phía: chủ đội ngại điền form nên ra Facebook, Discord đăng tin chữ trơn; còn ở trang BTC, `Min/Max Team Size` chưa nối sang bộ lọc và công tắc **Team matching** bị khóa cứng không gạt tắt được."

---

## CẢNH 2 · MÀN 1 `/create-card` · AI #1 & XUẤT PNG CÓ QR (`0:28 → 1:12` · 44s)

### Shot 4 · `0:28 – 0:46` (18s) — Dán 1 câu tin rao thô → Gọi AI #1
- **[TIẾN · THAO TÁC QUAY]:**
  - Cắt sang web live `https://hackathon-hustly-2026.vercel.app`, bấm tab **`1. Tạo Card`** (`/create-card`), lướt chuột nhẹ ngang huy hiệu **`SUPABASE LIVE`**.
  - Ở khung **`ĐIỂM CHẠM AI #1`**, bấm nút **`Mẫu 1 · 2 Dev BK tìm Designer (Tryhard)`** → bấm nút cam **`AI bóc tách & điền form`**.
  - Chờ kết quả đổ vào form xong, **dừng 2 giây** ngay dòng xanh **`✓ Đã điền tự động toàn bộ form từ Gemini API trực tiếp`**.
- **[TRUNG · LỒNG TIẾNG]:**
  > "Thay vì ép sinh viên bỏ thói quen đăng tin trên mạng xã hội, tụi mình tận dụng chính hành vi đó bằng **3 màn hình gọn** và **3 điểm chạm Gemini AI thật**. Tại `/create-card`, chủ đội chỉ cần dán đúng một câu tin rao định đăng Facebook rồi bấm **AI bóc tách & điền form**."

### Shot 5 · `0:46 – 1:12` (26s) — Rà nhanh form đã điền → Xuất PNG `1200×630` có QR thật
- **[TIẾN · THAO TÁC QUAY]:**
  - Cuộn chậm xuống form bên trái (cho thấy đủ `Team hiện có`, `2/3`, `Vị trí còn thiếu`, `Kỹ năng chuẩn hóa`, `Tryhard`, `2 câu hỏi lọc`).
  - Bấm nút cam cuối form **`Tạo Team-Up Card · Xuất PNG có QR & Đẩy lên /pool`**.
  - Cuộn lên cột phải để ảnh **`1200×630 PNG`** có mã QR hiện trọn trên màn hình; chỉ chuột qua mã QR và 2 nút **`Tải ảnh .PNG có QR đăng FB/Discord`** + **`Copy caption + link`** (giữ yên 4 giây).
- **[TRUNG · LỒNG TIẾNG]:**
  > "Gemini API lập tức bóc sạch toàn bộ: team hiện có, vị trí thiếu, tag kỹ năng chuẩn cho `/pool`, mức cam kết Tryhard, 2 câu hỏi lọc chống ghost và cả caption đăng bài — xóa rào cản lười điền form. Bấm tạo card: hệ thống xuất ngay ảnh `.png` chuẩn Facebook kèm **mã QR quét thật** và tự đẩy đội lên `/pool`, biến mỗi bài tuyển người thành phễu kéo user mới về hustlyspace."

---

## CẢNH 3 · QUÉT QR THẬT → MÀN 2 `/join/[slug]` · AI #2 & AUTO-LOCK (`1:12 → 1:56` · 44s)

### Shot 6 · `1:12 – 1:24` (12s) — Điện thoại quét QR thật trên ảnh PNG
- **[TIẾN · THAO TÁC QUAY]:**
  - Cầm điện thoại quay/mở Camera **quét trực tiếp mã QR** ngay trên ảnh PNG ở màn hình laptop → bấm link hiện ra cho trang `/join/<slug>` bật lên trên điện thoại *(nếu không quay clip cầm tay, bấm thẳng nút cam **`Mở màn hình 2: /join/...`** trên laptop)*.
- **[TRUNG · LỒNG TIẾNG]:**
  > "Giờ tụi mình dùng điện thoại quét trực tiếp mã QR trên ảnh vừa xuất — trang ứng tuyển `/join` mở ra ngay và đồng bộ thời gian thực qua Supabase."

### Shot 7 · `1:24 – 1:35` (11s) — Ứng viên nộp đơn 1-click trên `/join/[slug]`
- **[TIẾN · THAO TÁC QUAY]:**
  - Trên trang `/join/[slug]` (điện thoại hoặc tab **`Vai Ứng viên`** trên laptop), bấm nút **`1-click điền mẫu nhanh (dành cho BGK)`** → cuộn xuống bấm nút cam **`Gửi đơn ứng tuyển`**.
  - Chờ hiện thanh xanh **`Đã gửi đơn & AI đã chấm xong Fit Brief (...%)`** (giữ 2 giây).
- **[TRUNG · LỒNG TIẾNG]:**
  > "Ứng viên nhìn đủ thông tin đội khỏi cần inbox hỏi lặp trên Messenger, tạo tài khoản nhanh, trả lời 2 câu lọc rồi gửi đơn."

### Shot 8 · `1:35 – 1:56` (21s) — Chủ đội mở Bảng duyệt AI #2 & bấm Chấp nhận chốt `Full`
- **[TIẾN · THAO TÁC QUAY]:**
  - Quay về màn hình laptop ở trang `/join/[slug]`, bấm tab **`Bảng duyệt AI · Chủ đội`** (nếu vừa nộp bằng điện thoại thì bấm thêm **`Làm mới đơn`** cho đơn vừa gửi bật ra ngay).
  - **Dừng 4 giây** ở khung **`AI FIT BRIEF · GEMINI LIVE`** để rõ điểm **`FIT 9x%`**, nhãn **`ANTI-GHOST: CAM KẾT RÕ`**, `Điểm mạnh` và `Cần hỏi thêm / Rủi ro`.
  - Bấm nút xanh **`Chấp nhận`** → rê chuột lên góc trên bên phải chỉ badge tự đổi thành **`FULL (3/3) · ĐÃ ĐÓNG ĐƠN`** (giữ 3 giây).
- **[TRUNG · LỒNG TIẾNG]:**
  > "Phía chủ đội mở **Bảng duyệt AI**: điểm chạm **AI #2 — Fit Brief** chạy Gemini live tự chấm độ khớp, tóm tắt điểm mạnh và cảnh báo lệch nhịp để duyệt nhanh trong vài giây, thay vì chọn cảm tính trên Google Form. Bấm **Chấp nhận**: đội đủ 3/3 lập tức tự chốt **Full**, tự đóng mọi đơn dư và dẫn ứng viên còn lại sang `/pool`."

---

## CẢNH 4 · MÀN 3 `/pool` · AI #3 SOLO MATCH & GẠT ĐÓNG ĐĂNG KÝ (`1:56 → 2:28` · 32s)

### Shot 9 · `1:56 – 2:05` (9s) — Về `/pool`, chỉ số liệu 1 nguồn & bộ lọc 2–3 người
- **[TIẾN · THAO TÁC QUAY]:**
  - Bấm **`Kiểm tra trên /pool →`**.
  - Rê chuột nhanh qua 4 ô thống kê (`Tổng số đội`, `Đang tuyển người`, `Slot trống mở`, `Đội đã Full`) rồi chỉ qua 3 nút lọc **`Mọi size` / `2 người` / `3 người`** (không còn `4/10 people`).
- **[TRUNG · LỒNG TIẾNG]:**
  > "Chuyển sang **Pool 2.0**: toàn bộ số liệu và bộ lọc đồng bộ từ một nguồn duy nhất, khóa đúng thể lệ **2 đến 3 người**."

### Shot 10 · `2:05 – 2:17` (12s) — Chạy AI #3 Solo Match ra Top 3 đội
- **[TIẾN · THAO TÁC QUAY]:**
  - Ở khung **`ĐIỂM CHẠM AI #3 · AI SOLO MATCH`**, bấm **`Mẫu Solo #1`** → bấm nút cam **`Tìm Top 3 đội hợp nhất`**.
  - Chờ kết quả hiện ra, **dừng 4 giây** cho rõ chữ **`GEMINI LIVE`**, 3 thẻ đội kèm **`% KHỚP`** và dòng lý do.
- **[TRUNG · LỒNG TIẾNG]:**
  > "Với 17 thí sinh đi lẻ, điểm chạm **AI #3 — Solo Match** chỉ cần 1 câu giới thiệu để xếp hạng **Top 3 đội hợp nhất** kèm lý do, khỏi phải tự đọc mò từng thẻ trống."

### Shot 11 · `2:17 – 2:28` (11s) — Gạt nút Mô phỏng BTC: Mở → Đóng đăng ký
- **[TIẾN · THAO TÁC QUAY]:**
  - Cuộn lên đầu trang, bấm nút xanh góc trên bên phải **`Mô phỏng BTC: Đang MỞ đăng ký`** → đổi sang đỏ **`Đã ĐÓNG đăng ký`**.
  - Chỉ chuột vào ô **`Slot trống mở`** nhảy về **`0 (0 slot ảo)`**, lướt xuống lưới thẻ thấy toàn bộ đổi sang **`ĐÃ KHÓA SLOT`** và đội `Full` nằm ở cuối danh sách.
- **[TRUNG · LỒNG TIẾNG]:**
  > "Cuối cùng, khi BTC gạt **Đóng đăng ký** lúc vào Build Phase: toàn bộ slot trống ảo tự tắt về **0**, khóa sạch nút ứng tuyển và đẩy đội Full xuống cuối."

---

## CẢNH 5 · VÌ SAO HUSTLYSPACE NÊN LÀM & CHỐT (`2:28 → 2:46` · 18s)

### Shot 12 · `2:28 – 2:46` (18s) — Chốt mô hình tăng trưởng, doanh thu & CTA
- **[TIẾN · THAO TÁC QUAY]:**
  - Giữ màn hình `/pool` *(hoặc Trung chèn 1 slide kết 3 dòng)*:
    - **Sinh viên & `Student Org`:** Miễn phí 100% → ảnh `.png` có QR kéo user mới từ FB/Discord về hustlyspace.
    - **BTC Doanh nghiệp (`Company` trong `Host Type`):** Gói *Smart Team-Up* (`Branded Card` · `Funnel Analytics` · `AI Talent Filter`).
    - **Live Demo:** `https://hackathon-hustly-2026.vercel.app`
- **[TRUNG · LỒNG TIẾNG]:**
  > "Giải pháp cắm thẳng lên database hiện có và ship trong 1 đến 3 tháng. Sinh viên và câu lạc bộ dùng miễn phí để kéo user mới tự nhiên từ mạng xã hội; doanh thu thu từ gói **Smart Team-Up** cho BTC doanh nghiệp đã phân loại sẵn trong Host Type. Cảm ơn ban giám khảo — mời mọi người trải nghiệm trực tiếp qua link trong Founder Memo."

---

## Checklist chốt sau khi quay & dựng xong (Tiến + Trung)

- [ ] **Tiến:** quay xong bấm **`Reset demo`** trên web live 1 lần cuối để DB sạch đúng 15 đội + `Đang MỞ đăng ký` trước khi BGK mở chấm.
- [ ] **Trung:** thu âm trong phòng kín (nói gần mic điện thoại), cắt gọn đoạn chờ AI > 1.5s, **không** cắt bớt lúc hiện badge `GEMINI LIVE`.
- [ ] **Trung:** xuất file đúng tên **`Video.mp4`** (`H.264`, `1080p`), kiểm tra tổng thời lượng **`<= 3:00`** và nghe thử tiếng trên Google Drive ở cửa sổ Ẩn danh.
