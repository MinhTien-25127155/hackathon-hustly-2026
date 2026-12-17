# Kế hoạch phân công (Bản cập nhật) — Đội Tam Thái Tử

> **Hướng 01 — Enhance:** Team-Up Card & Pool 2.0 (3 màn hình khép kín) · Vá dứt điểm 5 khoảng hở để đẩy trọn 6 tiêu chí Rubric lên **5/5**
> **Cập nhật từ:** `13:45 — 17/12/2026` · **Mốc nộp nội bộ:** `18:00 — 19/12/2026` · **Deadline chuẩn:** `21:00 — 19/12/2026` · **Demo Day (Top 8):** `15:00 — 20/12/2026`

---

## 0. Hiện trạng đã có sẵn (BỎ QUA — không dựng lại từ đầu)

- Đã có sẵn GitHub Repo Public + 3 bot PR + khung 3 màn hình (`/create-card`, `/join/[slug]`, `/pool`) bấm mượt + `/api/ai/assist` + xuất `.png` thật + 15 đội mẫu + unit test & build sạch.
- Đã test đủ 2 vai thật: vai SV (`/pool`) & vai BTC (`hustlytest7@gmail.com` ở `/create-competition`).
- Đã đo được số liệu sống ngay tại HACK@HUSTLY: **17 solo bị rơi dù 25 đội 2/3 trống chỗ; 59 slot ảo**.

### 5 khoảng hở bắt buộc vá để lên 5/5 toàn diện
1. **Database thật:** Đổi `src/lib/store.tsx` từ `window.localStorage` sang **Supabase Postgres Free** (2 bảng `teams` & `applications`) để mở link `/join/[slug]` trên 2 máy (laptop + điện thoại) đồng bộ thật.
2. **Nâng cấp trọn 3 điểm chạm AI chạy `GEMINI_API_KEY` thật** *(không làm chatbot, bỏ AI đi ý tưởng gãy)*:
   - **`/create-card` (Điểm chạm 1 — cốt lõi nhất):** Dán 1 câu tin rao thô (FB/Discord) → AI tự bóc tách điền sạch 5 ô form + tag kỹ năng chuẩn hóa cho `/pool` + 2 câu lọc sắc bén + caption FB/Discord.
   - **`/join/[slug]` (Điểm chạm 2 — AI Fit Brief):** AI đọc 2 câu trả lời lọc đối chiếu yêu cầu/cam kết của đội → trả **Fit Score (0–100%) + 1 dòng điểm mạnh + 1 dòng điểm cần hỏi thêm / cảnh báo lệch nhịp (anti-ghost)**.
   - **`/pool` (Điểm chạm 3 — AI Solo Match):** Thí sinh solo gõ 1 câu giới thiệu → AI xếp hạng **Top 3 đội hợp nhất + 1 dòng giải thích vì sao hợp**.
3. **QR thật + Fix bug UI:** Vẽ **mã QR** trỏ thẳng domain Vercel `/join/[slug]` lên ảnh `.png` trong `src/lib/card-canvas.ts` (quét thật được bằng camera điện thoại) + fix lỗi đồng bộ `accRole` sau hydrate ở `src/app/join/[slug]/page.tsx`.
4. **Bằng chứng Insight thật:** Nhắn nhanh **5–8 thí sinh/chủ đội trên Discord** hỏi 2 câu lấy trích dẫn thật ghép cùng số liệu sống (`17 solo / 25 đội 2/3 / 59 slot ảo`).
5. **Hoàn thiện Memo & Video:** Vá Câu 5 Memo (chốt gói thu tiền **BTC doanh nghiệp**: *Branded Team-Up Card + Funnel Analytics + AI Talent Filter*), giải thích nguyên nhân gốc 2 phía + ảnh chụp 2 vai đã che sạch PII.

---

## 1. Việc ĐẦU TIÊN làm ngay chiều nay (17/12 · 13:45–18:00)

- **Minh Tiến (Nhóm trưởng):**
  1. `V02` *(hạn 18:00 hôm nay)*: Chọn & **che sạch PII** cho 2 ảnh bằng chứng sắc nét (vai SV ở `/pool` + vai BTC `hustlytest7` ở `/create-competition`) sẵn sàng kẹp Memo & Video.
  2. `V01` *(bắt đầu ngay, chốt 10:00 ngày 18/12)*: Nhắn nhanh 5–8 thí sinh/chủ đội trên Discord hỏi 2 câu về tìm team trên FB/Discord & slot ảo để lấy 2–3 trích dẫn thật.
- **Quốc Trung (Supabase / 3 API AI / Deploy):**
  1. `V03` *(bắt đầu ngay, chốt 14:00 ngày 18/12)*: `git clone` repo → tạo nhánh `feat/supabase-ai` → lập **Supabase Postgres Free** (2 bảng `teams` & `applications`, nạp 15 đội từ `src/lib/mock-teams.ts`) và chuyển `src/lib/store.tsx` từ `localStorage` sang DB thật.
- **Đức Vinh (QR trên `.png` / UI AI / Memo A4 & Video):**
  1. `V04` *(bắt đầu ngay, chốt 14:00 ngày 18/12)*: `git clone` repo → tạo nhánh `feat/qr-ai-ui` → nâng cấp `src/lib/card-canvas.ts` vẽ **mã QR** trỏ đúng `${origin}/join/${slug}` lên ảnh `.png` (test quét thật bằng điện thoại) + fix đồng bộ `accRole` sau hydrate trong `src/app/join/[slug]/page.tsx`.

---

## 2. Bảng phân công chi tiết toàn bộ 12 đầu việc (`V01` → `V12`)

### Minh Tiến — Nhóm trưởng (4 đầu việc)
| Mã | Đầu việc | Phối hợp | Kéo Rubric | Đầu ra cụ thể (Xong khi đạt đủ) | Hạn chót |
| :--- | :--- | :---: | :---: | :--- | :---: |
| `V02` | Chuẩn bị 2 ảnh bằng chứng vai SV & BTC (che PII) | Đức Vinh | Hiểu SP (`4.5 → 5/5`) | 2 ảnh sắc nét (vai SV `/pool` + vai BTC `hustlytest7` ở `/create-competition`), làm mờ sạch tên/email/avatar thí sinh khác. | 18:00 — 17/12 |
| `V01` | Hỏi nhanh 5–8 thí sinh/chủ đội trên Discord | — | Insight (`4 → 5/5`) | Tối thiểu 5–8 phản hồi thật (2 câu về tìm team FB/Discord & slot ảo), chọn 2–3 trích dẫn đắt ghép cùng số liệu `17 solo / 25 đội 2/3 / 59 slot ảo`. | 10:00 — 18/12 |
| `V08` | Viết trọn text 5 câu `FounderMemo.pdf` | Quốc Trung, Đức Vinh | Tầm nhìn (`3 → 5/5`), Hiểu SP (`5/5`) | Nêu rõ nguyên nhân gốc (đội 2/3 lười điền; `/create-competition` chưa nối `/pool`), so sánh Google Form/post chữ trơn, chứng minh 3 điểm chạm AI bỏ đi là gãy, chốt gói thu tiền BTC doanh nghiệp (*Branded Team-Up Card + Funnel Analytics + AI Talent Filter*). | 11:00 — 19/12 |
| `V12` | Test ẩn danh 2 máy, nộp Drive sớm & Q&A Demo Day | Quốc Trung, Đức Vinh | Thể lệ & Demo Day | Laptop tạo card → điện thoại quét QR mở `/join/[slug]` nộp đơn thành công; Drive `TamThaiTu_HACK@HUSTLY_2026` (đúng 2 file, bật quyền xem ẩn danh) nộp trước 18:00 ngày 19/12; sẵn 5p Demo + 5 câu Q&A. | 18:00 — 19/12 |

### Quốc Trung — Supabase, 3 API AI & Deploy (4 đầu việc)
| Mã | Đầu việc | Phối hợp | Kéo Rubric | Đầu ra cụ thể (Xong khi đạt đủ) | Hạn chót |
| :--- | :--- | :---: | :---: | :--- | :---: |
| `V03` | Chuyển `src/lib/store.tsx` sang Supabase Postgres Free | Đức Vinh | Thực tế (`5/5`), Prototype (`2.5 → 5/5`) | 2 bảng `teams` & `applications` + 15 đội mẫu; tạo card ở laptop, mở `/join/[slug]` ở điện thoại/máy khác thấy đội & nộp đơn về bảng duyệt thành công. | 14:00 — 18/12 |
| `V05` | Xây đủ 3 API AI cốt lõi (Gemini Flash + fallback) | Minh Tiến, Đức Vinh | Prototype & AI (`2.5 → 5/5`) | (1) Nâng `/api/ai/assist` nhận **1 câu tin rao thô** → bóc sạch toàn bộ form + tag kỹ năng + 2 câu lọc + caption FB/Discord; (2) `/api/ai/score` chấm **Fit Score (0–100%) + 1 dòng điểm mạnh + 1 dòng điểm cần hỏi thêm / anti-ghost**; (3) `/api/ai/match` nhận 1 câu giới thiệu solo → trả **Top 3 đội hợp nhất + 1 dòng lý do**. Có nút 1-click điền mẫu & fallback khi API chậm. | 18:00 — 18/12 |
| `V07` | Deploy Vercel gắn `GEMINI_API_KEY` thật & cập nhật `README.md` | Minh Tiến, Đức Vinh | Prototype (`5/5`), Repo | Deploy public trên Vercel khai báo `GEMINI_API_KEY` & Supabase key ở Environment Variables (không lộ trong GitHub), kiểm tra QR trên `.png` trỏ đúng domain Vercel, `README.md` đủ hướng dẫn chạy. | 21:30 — 18/12 |
| `V09` | Fix lỗi sau buổi test 2 máy & đóng băng code (Freeze) | Đức Vinh | Prototype & AI (`5/5`) | Sửa 100% lỗi test tối 18/12 (QR, `.png`, 3 điểm chạm AI, nút gạt Mở ↔ Đóng, quota API AI sống hết 20/12). Đóng băng code lúc 11:00 ngày 19/12 cho Đức Vinh quay video. | 11:00 — 19/12 |

### Đức Vinh — QR `.png`, UI AI, Memo A4 & Video (4 đầu việc)
| Mã | Đầu việc | Phối hợp | Kéo Rubric | Đầu ra cụ thể (Xong khi đạt đủ) | Hạn chót |
| :--- | :--- | :---: | :---: | :--- | :---: |
| `V04` | Vẽ mã QR lên `.png` (`card-canvas.ts`) & fix `accRole` | Quốc Trung | Sáng tạo (`4.5 → 5/5`), Prototype | Ảnh `.png` tải từ `/create-card` có mã QR sắc nét trỏ đúng `${window.location.origin}/join/[slug]` (quét thật được bằng camera điện thoại); fix sạch lỗi đồng bộ `accRole` sau hydrate ở `src/app/join/[slug]/page.tsx`. | 14:00 — 18/12 |
| `V06` | Gắn UI cho cả 3 điểm chạm AI trên 3 màn hình | Quốc Trung | Prototype & AI (`2.5 → 5/5`) | (1) Ô **"Dán 1 câu tin rao thô → AI tự đúc Card"** trên `/create-card`; (2) Thẻ **AI Fit Brief** (Fit Score % + điểm mạnh + điểm cần hỏi thêm/anti-ghost) trên bảng duyệt `/join/[slug]` + nút 1-click Demo User; (3) Thanh **AI Tìm đội Solo (Top 3 đội hợp nhất + 1 dòng lý do)** trên `/pool`. Kiểm tra bấm Chấp nhận chốt `Full` đồng bộ ngay sang `/pool`. | 20:00 — 18/12 |
| `V10` | Dàn trang `FounderMemo.pdf` vừa khít đúng 1 trang A4 | Minh Tiến | Thể lệ, Hiểu SP (`5/5`) | Chuẩn 1 trang A4 (không tràn trang 2), 2 dòng đầu gắn & bấm mở được link Vercel + link GitHub Repo, kẹp 2 ảnh SV & BTC đã che PII. | 15:00 — 19/12 |
| `V11` | Quay demo sống (so sánh cách cũ & quét QR) + dựng `Video.mp4` | Minh Tiến, Quốc Trung | Tổng hợp 6 tiêu chí | Dài `2:40–2:55` (≤ 3:00), quay rõ: so sánh post chữ trơn/Google Form → dán 1 câu thô AI bóc Card + xuất `.png` có QR → mở `/join/[slug]` nộp đơn → AI chấm Fit Brief → duyệt chốt `Full` → thử AI Solo Match Top 3 & gạt nút Mở ↔ Đóng trên `/pool`. | 16:30 — 19/12 |

---

## 3. Lộ trình chạy nước rút theo mốc giờ (`13:45 ngày 17/12` → `21:00 ngày 19/12`)

| Khung giờ | Minh Tiến (Nhóm trưởng) | Quốc Trung (Supabase / 3 AI / Deploy) | Đức Vinh (QR / UI AI / Memo & Video) | Mốc chốt bàn giao |
| :--- | :--- | :--- | :--- | :--- |
| **17/12 · 13:45–18:00** | `V02`: Che sạch PII 2 ảnh SV + BTC.<br>`V01`: Bắt đầu nhắn hỏi 5–8 người trên Discord. | `V03`: Tạo Supabase Free (2 bảng) & bắt đầu chuyển `store.tsx` sang DB thật. | `V04`: Vẽ mã QR lên `.png` trong `card-canvas.ts` + fix `accRole` ở `join/[slug]/page.tsx`. | **Check nhanh 18:00 17/12:** Xong 2 ảnh sạch PII; chốt chung JSON contract của 3 API AI (`/assist`, `/score`, `/match`). |
| **17/12 · 19:00–23:00** | Tiếp tục gom trích dẫn Discord (`V01`). Phác sườn 5 câu Memo (chốt gói thu tiền BTC doanh nghiệp). | Hoàn thiện `V03` (15 đội mẫu & tạo/duyệt đơn chạy ổn trên Supabase). | Hoàn thiện `V04` (test tải `.png` & quét QR thật) + chuẩn bị khung UI cho 3 điểm chạm AI. | **Mốc chốt #1 (23:00 17/12):** DB Supabase & QR chạy ổn trên nhánh chính. |
| **18/12 · 08:00–14:00** | Chốt `V01` (5–8 phản hồi + 2–3 trích dẫn thật). Viết nháp chi tiết Câu 1–5 Memo + dàn ý lời thoại Video. | Chốt xong `V03` (14:00) → bắt đầu `V05` (3 API AI Gemini Flash + fallback). | Chốt xong `V04` (14:00) → phối hợp Quốc Trung ghép DB thật trên `/join/[slug]` & `/pool`. | **Mốc chốt #2 (14:00 18/12):** Xong hoàn toàn Supabase DB (2 máy thấy nhau) + QR trên `.png` + fix `accRole`. |
| **18/12 · 14:00–21:30** | Hoàn thiện dần text Memo (`V08`) & soạn kịch bản quay từng cảnh Video. | `V05`: Xong 3 API AI + nút điền mẫu 1-click (18:00).<br>`V07`: Deploy Vercel gắn `GEMINI_API_KEY` thật + `README.md` (21:30). | `V06`: Gắn UI 3 điểm chạm AI trên 3 màn hình (20:00) & test liền mạch end-to-end. | **Mốc chốt #3 (21:30 18/12):** Link Vercel v1 chạy thật 2 máy (laptop + điện thoại quét QR). Minh Tiến test đóng vai BGK. |
| **19/12 · 08:00–11:00** | `V08`: Chốt sạch text 5 câu Memo + 2 ảnh SV/BTC gửi Đức Vinh. | `V09`: Fix sạch bug test 2 máy, check quota Gemini API & **Freeze code**. | Tinh chỉnh UI cuối + chuẩn bị sẵn phần mềm quay màn hình & mic. | **Mốc chốt #4 (11:00 19/12):** **FREEZE CODE & TEXT MEMO** → Đức Vinh dàn A4 & quay Video. |
| **19/12 · 11:00–16:30** | Chuẩn bị kịch bản 5p Demo Day + 5 câu trả lời Q&A (đặc biệt vai trò AI & gói thu tiền). | Kiểm tra lại GitHub Repo Public, `README.md`, không lộ `.env`, test Vercel nhiều thiết bị. | `V10`: Xuất `FounderMemo.pdf` đúng 1 trang A4 (15:00).<br>`V11`: Quay & dựng `Video.mp4` ≤ 3:00 (16:30). | **Mốc chốt #5 (16:30 19/12):** Đức Vinh giao đủ `FounderMemo.pdf` & `Video.mp4` cho Minh Tiến. |
| **19/12 · 16:30–18:00** | `V12`: Test ẩn danh 2 máy, bấm lại link trong PDF, tạo Drive & **NỘP SỚM**. | Test bấm link Prototype & Repo trực tiếp từ `FounderMemo.pdf` trên Drive. | Nghe lại âm thanh & xem trực tiếp `Video.mp4` trên Google Drive. | **MỐC NỘP NỘI BỘ: 18:00 19/12** (chừa 3 tiếng đệm trước hạn chuẩn `21:00`). |

---

## 4. Cảnh báo rủi ro & cách xử lý dứt điểm

| Rủi ro / Bẫy mất điểm | Tác động Rubric | Cách xử lý bắt buộc | Người kiểm soát |
| :--- | :--- | :--- | :--- |
| Quên thay `localStorage` trong `store.tsx` | Gãy demo ngay khi BGK mở `/join/[slug]` ở máy khác | Chuyển hẳn sang Supabase Free (2 bảng `teams` & `applications`) và test thật trên **laptop + điện thoại**. | Quốc Trung (chính), Minh Tiến test 2 máy |
| AI bị đánh giá nhẹ (bỏ đi vẫn tự gõ được) | Prototype & AI kẹt `2.5–3/5` | Chạy thật đủ **3 điểm chạm AI** (bóc tin rao thô → card/pool; Fit Brief chấm đơn/anti-ghost; Solo Match Top 3); nhấn mạnh engine này chạy gói AI Talent Filter cho BTC doanh nghiệp. | Quốc Trung (3 API AI), Đức Vinh (UI), Minh Tiến (Memo & Q&A) |
| Mã QR trên `.png` trỏ nhầm `localhost` hoặc quét không ra | Gãy khoảnh khắc "wow" lúc Demo Day | Lấy động `window.location.origin` khi vẽ QR trong `card-canvas.ts`; test quét thật bằng camera điện thoại trên file `.png` tải về từ link Vercel. | Đức Vinh (vẽ QR), Minh Tiến test quét thật |
| Câu 5 Memo chung chung về tiền hoặc thiếu trích dẫn Discord | Tầm nhìn & Insight không lên được `5/5` | Ghi rõ SV/CLB miễn phí 100%; BTC doanh nghiệp trả gói *Branded Team-Up Card + Funnel Analytics + AI Talent Filter*. Kẹp 2–3 trích dẫn thật từ Discord. | Minh Tiến (chính) |
| Lộ PII trong ảnh chụp hoặc lỗi quy cách nộp bài | Trừ điểm hoặc vi phạm thể lệ | Che sạch tên thật/email/avatar trên ảnh `/pool` & `/create-competition`; Memo đúng 1 trang A4, Video ≤ 3:00, Drive bật quyền xem ẩn danh. | Minh Tiến (duyệt), Đức Vinh (dàn file) |
| Hết quota `GEMINI_API_KEY` hoặc lộ key trên GitHub | Prototype chết đúng ngày chấm `20/12` | Chỉ đặt key trên Vercel Environment Variables (không commit `.env.local`), luôn giữ fallback khi API nghẽn. | Quốc Trung (chính) |

---

## 5. Checklist nghiệm thu bắt buộc (Hoàn tất trước 18:00 ngày 19/12)

**Cách test bắt buộc (2 thiết bị):** Mở link Vercel trên laptop (cửa sổ Ẩn danh) → dán 1 câu tin rao thô cho AI đúc Card → tải `.png` → lấy **điện thoại quét thẳng mã QR** trên ảnh `.png` để mở `/join/[slug]` nộp đơn trên máy thứ 2 → quay lại laptop xem AI chấm Fit Score & bấm **Chấp nhận** chốt `Full` → thử AI Solo Match Top 3 & gạt nút Mở ↔ Đóng trên `/pool`.

- [ ] Thư mục Drive tên `TamThaiTu_HACK@HUSTLY_2026`, bên trong **đúng 2 file** `FounderMemo.pdf` (1 trang A4, 2 dòng đầu link Prototype + Repo bấm được) và `Video.mp4` (`2:40–2:55`), bật quyền *"Bất kỳ ai có đường liên kết đều xem được"* và kiểm tra mở được ở chế độ Ẩn danh.
- [ ] `src/lib/store.tsx` chạy Supabase thật (2 thiết bị thấy nhau ngay lập tức).
- [ ] `src/lib/card-canvas.ts` xuất `.png` không lỗi dấu tiếng Việt, có mã QR quét thật ra link Vercel `/join/[slug]`.
- [ ] `src/app/join/[slug]/page.tsx` đã fix đồng bộ `accRole` sau hydrate + có nút 1-click điền đơn mẫu cho BGK.
- [ ] Cả **3 điểm chạm AI** (`/api/ai/assist` bóc tin thô, `/api/ai/score` Fit Brief, `/api/ai/match` Top 3 Solo) chạy bằng `GEMINI_API_KEY` thật trên Vercel và có fallback an toàn.
- [ ] `/pool` (chỉ 1 tab `Teams`) đủ ~15 đội giả lập sạch PII, sửa trọn 3 lỗi gốc và nút gạt Mở ↔ Đóng tắt sạch slot ảo, đẩy đội `Full` xuống cuối.
- [ ] Repo GitHub Public, `README.md` rõ cách chạy, không lộ `.env`/API key; nộp form trước `18:00` ngày `19/12`.
