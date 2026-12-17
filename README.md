# Team-Up Card & Pool 2.0 — HACK@HUSTLY 2026

Prototype cải thiện luồng tìm đồng đội trên **hustlyspace** theo hướng **Enhance**, gói gọn trong **3 màn hình khép kín** nối trực tiếp với nhau:

1. `/create-card` — Tạo Team-Up Card (nhập 5 thông tin + AI gợi ý câu hỏi lọc & caption FB/Discord → xuất ảnh `.png` + link `/join/[slug]` + tự đẩy lên `/pool`).
2. `/join/[slug]` — Trang ứng tuyển đi kèm bài đăng FB/Discord (xem thông tin đội → đăng nhập nhanh → trả lời 2 câu lọc → bảng duyệt của chủ đội bấm **Chấp nhận** là tự chốt `Full` và đóng đơn).
3. `/pool` — Pool 2.0 (chỉ giữ 1 tab `Teams`, nạp sẵn 15 đội mô phỏng HACK@HUSTLY, hiển thị đủ vai trò/kỹ năng/cam kết, lọc chuẩn `2–3` người, số đếm 1 nguồn, nút gạt *Mở đăng ký ↔ Đóng đăng ký* tắt slot ảo & đẩy đội `Full` xuống cuối).

Xem đặc tả đầy đủ tại [IDEA.md](./IDEA.md), bảng phân công nhóm tại [docs/TASK1.md](./docs/TASK1.md) và đề bài gốc tại [HACK@HUSTLY-Booklet.pdf](./HACK@HUSTLY-Booklet.pdf).

## Cách chạy local

Yêu cầu: Node.js 20+.

```bash
npm install
npm run dev
```

Mở http://localhost:3000 (tự chuyển sang `/pool`).

### Kích hoạt AI thật (Gemini API)

```bash
cp .env.example .env.local
```

Điền `GEMINI_API_KEY` vào `.env.local` rồi khởi động lại server. Nếu chưa điền key, `/api/ai/assist` tự fallback theo bộ gợi ý cục bộ để flow demo vẫn thông suốt.

## Kiểm tra nhanh

```bash
npm test
npm run typecheck
npm run build
```

## Cấu trúc thư mục (để chia việc theo nhánh)

- `src/app/create-card/page.tsx` — Màn hình 1: tạo card, gọi AI gợi ý, render & tải ảnh `.png`.
- `src/app/join/[slug]/page.tsx` — Màn hình 2: trang ứng tuyển + bảng duyệt cho chủ đội.
- `src/app/pool/page.tsx` — Màn hình 3: Pool 2.0, bộ lọc chuẩn 2–3 người, nút gạt đóng/mở giải.
- `src/app/api/ai/assist/route.ts` — API AI gợi ý 2 câu lọc + caption tuyển người.
- `src/lib/pool-logic.ts` — Toàn bộ logic thuần (lọc, đếm 1 nguồn, chốt Full, đóng giải).
- `src/lib/mock-teams.ts` — 15 đội giả lập bối cảnh HACK@HUSTLY (không dùng dữ liệu thật).
- `src/lib/store.tsx` — Shared state (`localStorage`) nối thông 3 màn hình.
- `src/lib/card-canvas.ts` — Render ảnh Team-Up Card `.png` (1200×630) trên Canvas.

## Link demo

- Prototype: *(điền link Vercel sau khi deploy)*
- Repo: https://github.com/MinhTien-25127155/hackathon-hustly-2026
