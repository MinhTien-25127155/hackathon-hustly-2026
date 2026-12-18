# Kế hoạch phân công Giai đoạn 2 (`TASK2`) — Đội Tam Thái Tử

> **Cập nhật từ:** `10:56 — 18/12/2026` · **Mốc nộp nội bộ:** `18:00 — 19/12/2026` · **Deadline chuẩn:** `21:00 — 19/12/2026` · **Demo Day (Top 8):** `15:00 — 20/12/2026`
> **Nhân sự:** **Đức Vinh** đã hoàn thành trọn vẹn phần code (`e061ff8`) và **không nhận thêm việc**. Toàn bộ **6 đầu việc còn lại** chia đều **3–3** cho **Minh Tiến** và **Quốc Trung** (bỏ hoàn toàn việc đi phỏng vấn/hỏi người ngoài, dùng thẳng số liệu sống đã đo trên Hustlyspace).

---

## 0. Đã hoàn thành 100% (BỎ QUA — không cần làm lại)

- **Code & Build:** Full 3 màn hình (`/create-card`, `/join/[slug]`, `/pool`), QR quét thật trên `.png`, fix `accRole`, `npm test` **4/4 pass**, `typecheck` & `next build` sạch 0 lỗi.
- **Deploy Production (Vercel):** Đã live công khai tại **https://hackathon-hustly-2026.vercel.app** (tự nối auto-deploy từ `main`, 0 lỗi runtime).
- **Supabase Live:** 3 bảng `teams`, `applications`, `pool_settings` trả `HTTP 200`, `mode=supabase`, sẵn 15 đội mẫu.
- **3 điểm chạm AI Live (`gemini-3.1-flash-lite`):** Đã kiểm chứng cả `/api/ai/assist`, `/api/ai/score`, `/api/ai/match` chạy **`mode=gemini`** thật trên bản Vercel.
- **Số liệu Insight sống:** Đã đo trực tiếp trên Hustlyspace (`17 solo rơi / 25 đội 2/3 trống / 59 slot trống ảo`) ở cả 2 vai SV & BTC (`hustlytest7@gmail.com`).

---

## 1. Việc làm NGAY HÔM NAY (18/12) cho 2 thành viên

- **Minh Tiến (Nhóm trưởng):**
  1. `T2-01` *(chốt trước 16:00 hôm nay)*: Chốt & **che sạch PII** cho **2 ảnh bằng chứng gốc** (vai SV ở `/pool` + vai BTC `hustlytest7` ở `/create-competition`) gửi Quốc Trung dàn PDF & chèn Video, đồng thời bắt đầu viết nháp **text 5 câu `FounderMemo.pdf`** (`T2-02`) dựa thẳng trên số liệu sống đã đo.
- **Quốc Trung:**
  1. `T2-04` *(chiều–tối hôm nay, trước 21:00)*: Cùng Minh Tiến **test chéo 2 thiết bị** trực tiếp trên https://hackathon-hustly-2026.vercel.app (laptop mở Ẩn danh dán 1 câu thô tạo card → tải `.png` → điện thoại quét QR thật mở `/join/[slug]` gửi đơn 1-click → quay lại laptop xem AI Fit Brief & bấm Chấp nhận chốt `Full` → thử AI Solo Match Top 3 & nút gạt Mở ↔ Đóng trên `/pool`).

*(**Đức Vinh:** Đã xong toàn bộ code — nghỉ ngơi, không nhận thêm việc.)*

---

## 2. Bảng phân công chi tiết 6 việc còn lại (`T2-01` → `T2-06`)

### Minh Tiến — Nhóm trưởng: Ảnh bằng chứng, Nội dung Memo, Nghiệm thu & Nộp bài (3 việc)
| Mã | Đầu việc | Kéo tiêu chí Rubric | Đầu ra cụ thể (Xong khi đạt đủ) | Hạn chót |
| :--- | :--- | :---: | :--- | :---: |
| `T2-01` | Chốt 2 ảnh bằng chứng vai SV & BTC đã che sạch PII | Hiểu SP (`4.5 → 5/5`) | 2 ảnh sắc nét (vai SV `/pool` + vai BTC `hustlytest7` ở `/create-competition`), làm mờ sạch tên thật, email, avatar người dùng khác, gửi Quốc Trung. | 16:00 — 18/12 |
| `T2-02` | Viết trọn nội dung 5 câu `FounderMemo.pdf` | Tầm nhìn (`3 → 5/5`), Insight, Thực tế, Sáng tạo | Text súc tích đúng khung trang 07 booklet: (1) số liệu sống `17 solo / 25 đội 2/3 trống / 59 slot ảo` + nguyên nhân gốc 2 phía (`đội 2/3 lười điền` & `/create-competition` chưa nối `/pool`); (2) so sánh trực diện Google Form & post chữ trơn; (3) chứng minh 3 điểm chạm AI bỏ đi là gãy; (4) chốt gói thu tiền **BTC doanh nghiệp** (*Branded Team-Up Card + Funnel Analytics + AI Talent Filter*) + lộ trình 1–3 tháng & 6 tháng → gửi Quốc Trung dàn A4. | 10:00 — 19/12 |
| `T2-03` | Nghiệm thu ẩn danh, nộp Drive sớm & chốt Q&A Demo Day | Thể lệ & Demo Day | Test mở Ẩn danh thư mục Drive `TamThaiTu_HACK@HUSTLY_2026` (đúng 2 file `FounderMemo.pdf` + `Video.mp4`, bật quyền *"Bất kỳ ai có đường liên kết đều xem được"*), bấm lại toàn bộ link trong PDF, nộp form trước **18:00 ngày 19/12**; chuẩn bị khung **5 phút Demo + 5 câu Q&A** cho 20/12. | 18:00 — 19/12 |

### Quốc Trung — Test 2 máy, Dàn Memo A4 & Quay dựng Video (3 việc)
| Mã | Đầu việc | Kéo tiêu chí Rubric | Đầu ra cụ thể (Xong khi đạt đủ) | Hạn chót |
| :--- | :--- | :---: | :--- | :---: |
| `T2-04` | Test chéo 2 thiết bị trên link Vercel live & chốt bản quay | Prototype & AI (`5/5`) | Kiểm tra thông suốt 3 màn hình + 3 điểm chạm AI trên https://hackathon-hustly-2026.vercel.app: laptop tạo card → điện thoại quét QR thật trên `.png` → nộp đơn 1-click → duyệt Fit Brief chốt `Full` → AI Solo Match Top 3 & nút gạt Mở ↔ Đóng; đảm bảo `.png` không vỡ dấu Việt trên Chrome/Edge. | 21:00 — 18/12 |
| `T2-05` | Dàn trang `FounderMemo.pdf` vừa khít đúng 1 trang A4 | Thể lệ, Hiểu SP (`5/5`) | Nhận text `T2-02` + 2 ảnh sạch PII từ Minh Tiến → xuất `FounderMemo.pdf` chuẩn **1 trang A4** (không tràn trang 2), 2 dòng đầu gắn link `https://hackathon-hustly-2026.vercel.app` + link GitHub Repo bấm mở được trực tiếp. | 14:30 — 19/12 |
| `T2-06` | Quay demo sống & dựng `Video.mp4` (`2:40–2:55`, ≤ 3:00) | Tổng hợp 6 tiêu chí | Quay mượt trên bản Vercel live đủ 5 cảnh: (1) so sánh cách cũ Google Form/post chữ trơn → (2) dán 1 câu thô trên `/create-card` AI bóc sạch form & tải `.png` có QR → (3) quét QR / mở `/join/[slug]` nộp đơn 1-click → (4) bảng duyệt hiện **AI Fit Brief** & bấm **Chấp nhận** chốt `Full` → (5) `/pool` thử **AI Solo Match Top 3** & gạt nút **Mở ↔ Đóng đăng ký** tắt sạch slot ảo → giao Minh Tiến lúc 16:30. | 16:30 — 19/12 |

---

## 3. Lộ trình chạy nước rút 2 người (`18/12 → 19/12`)

| Khung giờ | Minh Tiến (Nhóm trưởng) | Quốc Trung (Test / Memo A4 / Video) | Mốc chốt |
| :--- | :--- | :--- | :--- |
| **18/12 · 11:00–16:00** | `T2-01`: Che sạch PII 2 ảnh SV + BTC gửi Trung (16:00). Bắt đầu phác sườn 5 câu Memo. | Bắt đầu `T2-04`: Test chéo 2 máy (laptop + điện thoại quét QR) trên https://hackathon-hustly-2026.vercel.app. | **Mốc #1 (16:00 18/12):** Xong 2 ảnh sạch PII gửi Trung. |
| **18/12 · 16:00–21:00** | Viết nháp chi tiết 5 câu `FounderMemo.pdf` (`T2-02`) & gạch đầu dòng lời thoại Video 3 phút. | Hoàn tất `T2-04`: Chốt bản demo chạy mượt 100% trên 2 máy, sẵn sàng quay Video. | **Mốc #2 (21:00 18/12):** Xác nhận bản Vercel không lỗi, chốt bản quay. |
| **19/12 · 08:00–10:00** | `T2-02`: Chốt sạch text 5 câu Memo gửi Quốc Trung lúc 10:00. | Chuẩn bị template dàn 1 trang A4 + phần mềm quay màn hình & mic. | **Mốc #3 (10:00 19/12):** Bàn giao trọn text Memo + 2 ảnh sạch PII cho Quốc Trung. |
| **19/12 · 10:00–16:30** | Soạn kịch bản 5 phút Demo Day + 5 câu Q&A (tập trung vai trò 3 điểm chạm AI & gói BTC doanh nghiệp). | `T2-05`: Xuất `FounderMemo.pdf` đúng 1 trang A4 (14:30).<br>`T2-06`: Quay & dựng `Video.mp4` ≤ 3:00 (16:30). | **Mốc #4 (16:30 19/12):** Quốc Trung giao đủ `FounderMemo.pdf` + `Video.mp4` cho Minh Tiến. |
| **19/12 · 16:30–18:00** | `T2-03`: Test ẩn danh Drive + bấm lại link trong PDF + **NỘP FORM SỚM trước 18:00**. | Xem trực tiếp `Video.mp4` & bấm thử link từ PDF trên Drive để kiểm tra chéo. | **MỐC NỘP NỘI BỘ: 18:00 19/12** *(đệm 3 tiếng trước hạn chuẩn 21:00 / booklet 23:59)*. |

---

## 4. Checklist chốt trước khi bấm Nộp (18:00 ngày 19/12)

- [ ] Link https://hackathon-hustly-2026.vercel.app sống, header hiện `SUPABASE LIVE`, mở 2 thiết bị thấy nhau ngay, QR trên `.png` quét thật bằng điện thoại trỏ đúng domain Vercel.
- [ ] Cả 3 điểm chạm AI (`/api/ai/assist`, `/api/ai/score`, `/api/ai/match`) chạy bằng `GEMINI_API_KEY` thật và có fallback an toàn.
- [ ] `FounderMemo.pdf` vừa khít **1 trang A4**, 2 dòng đầu bấm mở được link Prototype + link GitHub Repo, 2 ảnh SV & BTC đã che sạch PII.
- [ ] `Video.mp4` dài `2:40–2:55` (≤ 3:00), xem mượt & rõ tiếng trực tiếp trên Google Drive.
- [ ] Thư mục Drive `TamThaiTu_HACK@HUSTLY_2026` chỉ chứa đúng 2 file trên, đã bật quyền *"Bất kỳ ai có đường liên kết đều xem được"* và kiểm tra thành công bằng cửa sổ Ẩn danh.
