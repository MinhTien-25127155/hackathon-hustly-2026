# Kế hoạch phân công — Đội Tam Thái Tử (HACK@HUSTLY 2026)

> **Hướng chọn:** `Enhance` — Team-Up Card & Pool 2.0 (khóa cứng đúng 3 màn hình: `/create-card` → `/join/[slug]` → `/pool`, bỏ sạch tab phụ)
> **Mốc nộp nội bộ:** `18:00 — 19/12/2026` (deadline chuẩn đội: `21:00 — 19/12`, deadline booklet: `23:59 — 19/12`)
> **Demo Day (Top 8):** `15:00 — 20/12/2026` (công bố Top 8 lúc `12:00 — 20/12`)

---

## 1. Việc ĐẦU TIÊN làm ngay chiều nay (17/12)

*(Nền Next.js + Tailwind + 3 màn hình chạy local + 15 đội mẫu + xuất ảnh `.png` cơ bản + 3 bot PR đã có sẵn trên `main` — cả đội bỏ qua, không dựng lại.)*

### Thành viên 1 (Minh Tiến) — hạn 16:00 hôm nay
- **Làm ngay (`W01` + `W03` rút gọn):**
  1. Đăng nhập hustlyspace bằng tài khoản BTC có sẵn (`hustlytest[số]`, **không đổi mật khẩu / không xóa dữ liệu đội khác**), chụp 3–4 ảnh bằng chứng lỗi quản trị Pool/đăng ký (**che sạch PII**) và ghi nguyên nhân gốc của 3 lỗi.
  2. Rà lại nền code sẵn trong repo (`src/lib/types.ts`, `src/lib/mock-teams.ts`) để chốt nhanh 3 điểm: schema 2 bảng Supabase (`teams`, `applications`), danh sách 15 đội mẫu và input/output của 2 API AI (`/api/ai/generate`, `/api/ai/score`).
- **Đầu ra bàn giao:** Bộ ảnh lỗi vai BTC + tin nhắn chốt Spec ngắn gửi TV2 & TV3 lúc `16:00`.

### Thành viên 2 (Quốc Trung) (Supabase / AI / `/create-card`) — hạn 17:00 hôm nay
- **Làm ngay (`W06` phần DB):**
  1. `git clone https://github.com/MinhTien-25127155/hackathon-hustly-2026.git` → `npm install` → tạo nhánh `feat/supabase-setup`.
  2. Tạo **Supabase Free** với 2 bảng `teams` & `applications` + nạp seed 15 đội từ `src/lib/mock-teams.ts`.
  3. Thay lớp `localStorage` trong `src/lib/store.tsx` bằng Supabase để mở 2 tab ẩn danh / 2 máy khác nhau vẫn đồng bộ dữ liệu thật.
- **Đầu ra bàn giao:** Mở PR vào `main` + gửi riêng biến `.env.local` (URL & anon key Supabase) qua chat nhóm cho TV3 chạy local (tuyệt đối không commit `.env.local`).

### Thành viên 3 (Đức Vinh) (Audit SV / `/join` & `/pool` / Memo & Video) — hạn 15:00 hôm nay
- **Làm ngay (`W02`):**
  1. Vào hustlyspace thật ở vai **Sinh viên**, chụp bộ ảnh sắc nét bằng chứng **3 lỗi gốc**:
     - Thẻ đội 2/3 trống trơn thông tin vai trò, kỹ năng, mức cam kết.
     - Bộ lọc `Team size 4/10` sai thể lệ (giải chỉ 2–3 người) + số đếm lệch nhau.
     - Đội đã đóng/đăng ký vẫn hiển thị slot open ảo.
  2. **Che mờ sạch PII** (tên, email, avatar người dùng khác) trên mọi ảnh chụp.
- **Đầu ra bàn giao:** Gửi bộ ảnh đã che PII cho TV1 lúc `15:00`, sau đó `git clone` repo về tạo nhánh `feat/join-pool-ui` chuẩn bị nâng cấp `/join/[slug]`.

---

## 2. Quy tắc Git & phối hợp chung

```bash
git clone https://github.com/MinhTien-25127155/hackathon-hustly-2026.git
cd hackathon-hustly-2026
npm install
git checkout -b feat/<ten-phan-viec>
```

- Mỗi thành viên làm trên nhánh riêng rồi mở **Pull Request** vào `main`.
- Repo đã gắn sẵn 3 bot hỗ trợ PR (**Sourcery AI** review tóm tắt, **Conflibot** báo sớm nguy cơ đụng file, **Check Merge Conflicts** gắn nhãn `conflicts` khi `main` đổi). Nhánh `main` không khóa Merge — lướt nhanh comment bot (~20s) thấy ổn là bấm Merge được ngay.
- **Cấm tuyệt đối:** dùng dữ liệu cá nhân thật của user hustlyspace, đẩy `.env.local` / API key lên GitHub, hoặc vẽ thêm các tab phụ (`Rounds & submit`, `Announcements`, `Discussion`…).

---

## 3. Lộ trình đầy đủ cho từng thành viên (sau bước đầu tiên)

### Thành viên 1 — Nhóm trưởng
| Mã | Đầu việc | Hạn chót | Đầu ra cụ thể |
| :--- | :--- | :---: | :--- |
| `W01` | Audit thật vai BTC & chụp bằng chứng | 15:00 — 17/12 | 3–4 ảnh lỗi quản trị (che PII) + nguyên nhân gốc |
| `W03` | Chốt Spec DB, 15 đội mẫu & 2 API AI | 16:00 — 17/12 | Bản chốt 1 trang khớp `src/lib/types.ts` gửi TV2/TV3 |
| `W04` | Phỏng vấn nhanh 6–8 SV + 2 BTC | 10:00 — 18/12 | Số liệu + 2–3 trích dẫn thật cho Memo (Insight 20%) |
| `W11` | Test bản Vercel v1 (21:00 18/12) & viết 5 câu Memo | 11:00 — 19/12 | Text 5 câu sắc gọn (nhấn Câu 4 AI + Câu 5 viral loop & ai trả tiền) + 1–2 ảnh đắt nhất gửi TV3 |
| `W15` | Nghiệm thu ẩn danh, nộp Drive & kịch bản Demo Day | 18:00 — 19/12 | Drive `TamThaiTu_HACK@HUSTLY_2026` (2 file, quyền xem công khai) nộp trước 18:00 + khung 5p Demo & 5 câu Q&A |

### Thành viên 2 — Supabase, 2 API AI, `/create-card`, Deploy
| Mã | Đầu việc | Hạn chót | File chính & Đầu ra cụ thể |
| :--- | :--- | :---: | :--- |
| `W06` | Setup Supabase (2 bảng + seed 15 đội) | 17:00 — 17/12 | `src/lib/store.tsx` đồng bộ thật giữa 2 tab ẩn danh |
| `W07` | Nâng cấp `/create-card` & xuất `.png` | 14:00 — 18/12 | `src/app/create-card/page.tsx`, `src/lib/card-canvas.ts`: thêm QR code, 1-click preset, 2 bản caption FB/Discord, test không lỗi font Việt trên Chrome/Edge |
| `W08` | Tích hợp 2 API AI lõi (Gemini Flash + fallback) | 16:00 — 18/12 | `/api/ai/generate` (từ `src/app/api/ai/assist/route.ts`) & `/api/ai/score` (Fit Score 0–100% + điểm mạnh + cảnh báo anti-ghost) chạy `GEMINI_API_KEY` thật |
| `W10` | Ghép 3 màn hình, deploy Vercel & `README.md` | 21:00 — 18/12 | Link Vercel public sống mượt, đủ biến môi trường, cập nhật `README.md` |
| `W12` | Fix bug sau buổi test tối 18/12 & Freeze code | 11:00 — 19/12 | Sạch bug `.png`/chốt Full/nút gạt Pool, xác nhận quota AI + Supabase sống hết 20/12 |

### Thành viên 3 — Audit SV, `/join/[slug]` & `/pool`, Memo A4 & Video
| Mã | Đầu việc | Hạn chót | File chính & Đầu ra cụ thể |
| :--- | :--- | :---: | :--- |
| `W02` | Audit thật vai SV & chụp 3 lỗi gốc | 15:00 — 17/12 | Bộ ảnh 3 lỗi gốc trên hustlyspace (đã che sạch PII) gửi TV1 |
| `W05` | Nâng cấp `/join/[slug]` & bảng duyệt AI | 14:00 — 18/12 | `src/app/join/[slug]/page.tsx`: thêm nút **1-click Demo User** cho BGK + hiển thị **Fit Score AI (0–100%) & cảnh báo anti-ghost** + chốt Full đồng bộ Supabase |
| `W09` | Hoàn thiện `/pool` (Pool 2.0 — 1 tab `Teams`) | 18:00 — 18/12 | `src/app/pool/page.tsx`: thẻ 2/3 đủ thông tin, lọc 2–3 người + đếm 1 nguồn, nút gạt *Mở ↔ Đóng đăng ký* tắt slot ảo & đẩy Full xuống cuối |
| `W13` | Dàn trang `FounderMemo.pdf` đúng 1 trang A4 | 15:00 — 19/12 | Tối đa 1 trang A4, 2 dòng đầu có link Prototype + Repo bấm được, chèn 1–2 ảnh bằng chứng (che PII) |
| `W14` | Quay demo sống & dựng `Video.mp4` | 16:30 — 19/12 | Dài 2:40–2:55 (≤ 3:00), quay đủ 4 cảnh: xuất `.png` + AI câu lọc/caption → ứng tuyển 1-click → duyệt Fit Score AI chốt Full → gạt nút Mở ↔ Đóng trên `/pool` |

---

## 4. 5 mốc bàn giao (Handoff) & Checklist nộp bài

1. **16:00 — 17/12 (Handoff #1):** Xong Spec DB + 15 đội + 2 API AI + đủ ảnh bằng chứng 2 vai BTC & SV (che PII).
2. **14:00 — 18/12 (Handoff #2):** Xong `/create-card` & `/join/[slug]` chạy thông Supabase; TV2 nối `/api/ai/score` sang TV3.
3. **21:00 — 18/12 (Handoff #3):** Link Vercel v1 chạy trọn 3 màn hình; TV1 test 2 tab ẩn danh chốt danh sách bug.
4. **11:00 — 19/12 (Handoff #4):** **FREEZE CODE & TEXT MEMO** để TV3 dàn PDF A4 và quay Video.
5. **16:30 → 18:00 — 19/12 (Handoff #5 & Nộp):** TV3 giao `FounderMemo.pdf` + `Video.mp4` → TV1 nghiệm thu ẩn danh, tạo Drive `TamThaiTu_HACK@HUSTLY_2026` (đúng 2 file, bật quyền *"Bất kỳ ai có đường liên kết đều xem được"*) và nộp form trước **18:00**.
