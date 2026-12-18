# Team-Up Card & Pool 2.0 — HACK@HUSTLY 2026 (Đội Tam Thái Tử)

Prototype cải thiện luồng tìm đồng đội trên **hustlyspace** theo hướng **01 · Enhance**, gói gọn trong **3 màn hình khép kín** nối trực tiếp với nhau qua **Supabase Postgres** và **3 điểm chạm AI lõi (Gemini Flash)**:

1. `/create-card` — **Điểm chạm AI #1**: Dán 1 câu tin rao thô (FB/Discord) → AI bóc tách điền sạch form + tag kỹ năng `/pool` + 2 câu lọc + caption → xuất ảnh `.png` `1200×630` có **mã QR quét thật** trỏ về `/join/[slug]` và tự đẩy lên `/pool`.
2. `/join/[slug]` — **Điểm chạm AI #2**: Trang ứng tuyển từ FB/Discord (có nút **1-click điền mẫu cho BGK**) → gửi đơn về bảng duyệt chủ đội có **AI Fit Brief** (Fit Score 0–100% + điểm mạnh + cảnh báo lệch nhịp anti-ghost) → bấm **Chấp nhận** tự chốt `Full` và đóng toàn bộ đơn chờ.
3. `/pool` — **Điểm chạm AI #3**: Pool 2.0 (chỉ giữ 1 tab `Teams`, 15 đội mô phỏng sạch PII) + thanh **AI Solo Match Top 3** (gõ 1 câu giới thiệu → xếp hạng 3 đội hợp nhất + 1 dòng lý do) + lọc chuẩn `2–3` người, số đếm 1 nguồn, nút gạt *Mở đăng ký ↔ Đóng đăng ký* tắt sạch slot ảo & đẩy đội `Full` xuống cuối.

Xem đặc tả đầy đủ tại [IDEA.md](./IDEA.md), bảng phân công tại [docs/TASK2.md](./docs/TASK2.md) (giai đoạn đầu ở [docs/TASK1.md](./docs/TASK1.md)) và đề bài gốc tại [HACK@HUSTLY-Booklet.pdf](./HACK@HUSTLY-Booklet.pdf).

## Cách chạy local

Yêu cầu: Node.js 20+.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Mở http://localhost:3000 (tự chuyển sang `/pool`).

### 1. Kích hoạt 3 điểm chạm AI thật (Gemini API)

Điền `GEMINI_API_KEY` vào `.env.local` (hoặc Vercel Environment Variables). Nếu chưa có key hoặc API nghẽn, cả 3 endpoint (`/api/ai/assist`, `/api/ai/score`, `/api/ai/match`) tự chuyển sang bộ phân tích dự phòng cục bộ để demo không bao giờ bị gián đoạn.

### 2. Kích hoạt đồng bộ 2 thiết bị (Supabase Postgres Free)

1. Tạo 1 project miễn phí tại https://supabase.com.
2. Mở **SQL Editor** → dán toàn bộ nội dung file [supabase/schema.sql](./supabase/schema.sql) → bấm **Run**.
3. Điền `NEXT_PUBLIC_SUPABASE_URL` và `NEXT_PUBLIC_SUPABASE_ANON_KEY` (hoặc `SUPABASE_SERVICE_ROLE_KEY`) vào `.env.local` / Vercel Environment Variables.
4. Lần gọi `GET /api/teams` đầu tiên tự nạp 15 đội giả lập; thanh header hiển thị badge `SUPABASE LIVE`. Khi để trống biến Supabase, ứng dụng tự fallback về `localStorage` để chạy local không cần cấu hình.

## Kiểm tra nhanh

```bash
npm test
npm run typecheck
npm run build
```

## Cấu trúc thư mục

- `supabase/schema.sql` — Schema PostgreSQL (`teams`, `applications`, `pool_settings`) + RLS policy cho demo.
- `src/app/create-card/page.tsx` — Màn hình 1: AI bóc tin rao thô → form, live preview QR, xuất & tải `.png`.
- `src/app/join/[slug]/page.tsx` — Màn hình 2: ứng tuyển 1-click mẫu cho BGK + bảng duyệt AI Fit Brief.
- `src/app/pool/page.tsx` — Màn hình 3: Pool 2.0, AI Solo Match Top 3, lọc chuẩn `2–3`, nút gạt Mở ↔ Đóng.
- `src/app/api/ai/assist/route.ts` — AI #1: bóc tin rao thô thành Team-Up Card + câu lọc + caption.
- `src/app/api/ai/score/route.ts` — AI #2: chấm Fit Score (0–100%) + điểm mạnh + cảnh báo anti-ghost.
- `src/app/api/ai/match/route.ts` — AI #3: xếp hạng Top 3 đội hợp nhất cho thí sinh Solo.
- `src/app/api/teams/**`, `src/app/api/pool/settings/route.ts`, `src/app/api/demo/reset/route.ts` — API đồng bộ Supabase.
- `src/lib/card-canvas.ts` — Render ảnh `.png` (`1200×630`) kèm mã QR quét thật bằng `qrcode`.
- `src/lib/pool-logic.ts` — Toàn bộ logic thuần (lọc, đếm 1 nguồn, chốt Full, đóng giải, gắn AI Fit).
- `src/lib/store.tsx` — Shared state tự động dùng Supabase Live hoặc fallback `localStorage`.

## Link demo

- Prototype: https://hackathon-hustly-2026.vercel.app
- Repo: https://github.com/MinhTien-25127155/hackathon-hustly-2026
