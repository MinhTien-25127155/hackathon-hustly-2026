# Tam Thái Tử — Ý tưởng Hướng 01 (Enhance): Team-Up Card & Pool 2.0

> **Tóm gọn trong 1 câu:** Thay vì cố ép sinh viên bỏ Facebook/Discord để quay về Hustlyspace tìm đồng đội, tụi mình biến chính bài đăng tuyển người của họ trên Facebook/Discord thành một chiếc phễu tự động kéo người dùng mới về Hustlyspace bằng **Team-Up Card** (ảnh `.png` có mã QR + link nhận đơn + AI bóc tin rao thô & sàng lọc ứng viên) và nâng cấp thẳng trang `/pool` thành **Pool 2.0**.

---

## 1. Vấn đề thật tụi mình đo được trên Hustlyspace (cả vai Sinh viên lẫn vai BTC)

Khi trực tiếp trải nghiệm Hustlyspace ở cả 2 vai — vai thí sinh trên `/pool` và vai BTC (`hustlytest7@gmail.com`) ở trang `/create-competition` — tụi mình ghi nhận nghịch lý rất rõ ngay tại chính **HACK@HUSTLY**:

- **Số liệu sống biết nói:** Có tới **17 bạn đi lẻ (solo)** bị rơi rớt không tìm được đội dù ngay trên cùng trang Pool đang có **25 đội 2/3 trống chỗ** — và hệ thống lại hiển thị tới **59 slot trống ảo**.
- **3 lỗi thực tế trên `/pool` gốc làm người dùng bỏ đi:**
  1. Thẻ đội 2/3 gần như trống trơn thông tin vai trò thiếu, kỹ năng, mức cam kết.
  2. Bộ lọc `Team size` vẫn để nút chết `4/10` sai với thể lệ 2–3 người và các con số đếm không khớp nhau.
  3. Đội đã chốt đăng ký rồi vẫn hiện badge `1 open` khiến người tìm đội bấm vào bị hụt hẫng.
- **Vì sao điểm nghẽn này tồn tại? (Nguyên nhân gốc ở 2 phía):**
  - *Phía thí sinh:* Đội 2/3 ngại điền form nhiều ô phức tạp trên web nên bỏ trống thẻ rồi chạy ra Facebook/Discord đăng bài nhanh.
  - *Phía BTC:* Form tạo giải `/create-competition` hiện chưa nối dữ liệu thể lệ (quy mô đội 2–3 người) và trạng thái đóng đơn sang bộ lọc của `/pool`.
- **Cách thí sinh đang xoay xở ngoài nền tảng:** Đăng post chữ trơn trên group Facebook/Discord hoặc gắn Google Form rời rạc → chủ đội bị hỏi lặp hàng chục câu giống nhau trên Messenger, lọc người cảm tính nên dễ dính đồng đội ghost, còn Hustlyspace mất trắng lưu lượng người dùng mới.

---

## 2. Cách tiếp cận lật ngược bài toán: Ký sinh vào Facebook/Discord để gom thanh khoản

Đa số sản phẩm cố ép người dùng rời bỏ Facebook/Discord để vào web của mình — cách đó cực khó đổi thói quen. Tụi mình đi ngược lại: **chấp nhận sinh viên vẫn đăng tin tìm đội lên Facebook/Discord**, nhưng cấp cho họ công cụ tạo ảnh tuyển đội đẹp hơn hẳn post chữ trơn và tiện hơn hẳn Google Form. Nhờ vậy, mỗi đội tự nguyện mang thương hiệu Hustlyspace đi phủ sóng MXH và kéo thẳng ứng viên về tạo tài khoản trên nền tảng.

| Cách làm cũ (Post chữ trơn FB / Google Form) | Giải pháp mới (Team-Up Card & Pool 2.0) |
| :--- | :--- |
| Đăng đoạn chữ dài trên Facebook dễ trôi bài, thiếu bắt mắt. | Dán 1 câu tin rao thô → AI tự đúc ảnh `.png` thiết kế đẹp (Canva mini) gắn sẵn mã **QR** trỏ thẳng link đội. |
| Ứng viên inbox Messenger hỏi lặp cùng 10 câu cơ bản, khó phân biệt ai Tryhard hay chỉ trải nghiệm. | Bấm link hoặc quét QR vào `/join/[slug]` thấy đủ vai trò thiếu & mức cam kết, trả lời ngay 2 câu hỏi lọc do AI gợi ý. |
| Chủ đội đọc từng dòng Google Form/Messenger, chọn cảm tính dễ bị ghost. | Bảng duyệt có **AI Fit Brief**: chấm Fit Score (0–100%), tóm tắt 1 dòng điểm mạnh + 1 dòng điểm cần hỏi thêm / cảnh báo lệch nhịp. |
| Đủ người rồi vẫn bị người lạ nhắn xin vào mãi vì bài FB cũ không tự cập nhật. | Chủ đội bấm **Chấp nhận** → đội tự chốt `Full`, tự đóng đơn và đồng bộ ngay sang `/pool` (mời người đến sau ghép đội khác). |
| 17 bạn solo phải tự lướt đọc từng thẻ trống trơn giữa hàng chục đội trên `/pool`. | Thí sinh solo gõ 1 câu giới thiệu → **AI xếp hạng Top 3 đội hợp nhất** kèm 1 dòng giải thích lý do. |

---

## 3. Phạm vi sản phẩm gọn sắc: Đúng 3 màn hình khép kín (bỏ sạch tab phụ)

Cắt bỏ toàn bộ tab phụ (`Rounds & submit`, `Announcements`, `Discussion`…) để làm thật sâu và chạy mượt 100% đúng **3 màn hình** nối nhau trên database thật (**Supabase Postgres**):

### Màn hình 1 — `/create-card` (Tạo Team-Up Card & Xuất ảnh `.png` có mã QR)
- Chủ đội **dán 1 câu tin rao thô** (hoặc nhập nhanh 5 thông tin: tên giải, team hiện có, vị trí thiếu, mức cam kết `Tryhard`/`Trải nghiệm`, 2 câu hỏi lọc) → AI tự bóc tách điền sạch các trường + tag kỹ năng chuẩn hóa cho `/pool`.
- **Đầu ra tức thì:** Xuất 1 ảnh `.png` sắc nét gắn sẵn **mã QR** trỏ thẳng domain deploy `/join/[slug]` (quét thật được bằng camera điện thoại) + caption đăng Facebook/Discord → đồng thời tự đẩy đội vừa tạo lên ngay đầu `/pool` qua Supabase.

### Màn hình 2 — `/join/[slug]` (Cổng ứng tuyển từ FB/Discord & Bảng duyệt AI)
- **Phía ứng viên:** Bấm link hoặc quét QR từ ảnh trên FB/Discord thấy ngay toàn bộ thông tin đội → bấm **Ứng tuyển** → đăng nhập/tạo tài khoản nhanh (có nút **1-click điền mẫu** cho BGK bấm thử trong 3 giây) → trả lời 2 câu lọc gửi về bảng duyệt.
- **Phía chủ đội:** Xem bảng duyệt có **AI Fit Brief** (Fit Score 0–100% + điểm mạnh + điểm cần hỏi thêm / rủi ro lệch nhịp) → bấm **Chấp nhận** là đội tự chốt `Full`, tự đóng form nhận đơn và mời người đến sau sang `/pool` tìm đội khác.

### Màn hình 3 — `/pool` (Chỉ làm đúng 1 tab `Teams` — bản Pool 2.0)
- Nạp sẵn **~15 đội mô phỏng** bối cảnh `HACK@HUSTLY` (dữ liệu giả lập sạch, không PII) cộng thêm các đội mới tạo từ `/create-card`.
- Có thanh **AI Tìm đội cho thí sinh Solo**: gõ 1 câu giới thiệu kỹ năng & mục tiêu → AI xếp hạng **Top 3 đội phù hợp nhất + 1 dòng giải thích vì sao hợp**.
- **Sửa trực diện 3 lỗi của web gốc:**
  1. Thẻ đội 2/3 hiển thị đầy đủ vai trò thiếu, kỹ năng, mức cam kết.
  2. Bộ lọc `Team size` đúng chuẩn 2–3 người theo thể lệ (bỏ nút chết `4/10`) + số liệu đếm lấy từ 1 nguồn thống nhất.
  3. Nút gạt mô phỏng *Mở đăng ký ↔ Đóng đăng ký* để lúc demo BGK thấy toàn bộ slot trống ảo tự tắt sạch và các đội `Full` tự đẩy xuống cuối.

---

## 4. AI làm được gì ở đây mà cách cũ không làm được?

Không dùng AI làm chatbot gắn thêm và không dùng AI chấm bài thi. Đặt **Gemini API** chạy thật với dữ liệu thật vào đúng **3 điểm chạm xử lý ngôn ngữ tự nhiên** xuyên suốt 3 màn hình — bỏ AI đi là ý tưởng gãy:

1. **Điểm chạm 1 — `/create-card` (Cốt lõi nhất — "Dán tin rao thô → Đúc thẳng Team-Up Card & cấu trúc hóa `/pool`"):**
   - Chủ đội chỉ cần dán 1 câu lộn xộn định đăng FB/Discord (vd: *"nhóm mình 2 đứa dev BK thi hack hustly cần +1 bạn design figma làm slide rảnh tối nay tới 19/12 tryhard"*).
   - AI tự bóc tách toàn bộ thành dữ liệu có cấu trúc (`Team hiện có`, `Vị trí thiếu`, `Tag kỹ năng chuẩn cho /pool`, `Mức cam kết`, `2 câu hỏi lọc sắc bén`, `Caption đăng FB/Discord`).
   - *Vì sao bỏ AI đi ý tưởng gãy?* Nguyên nhân gốc khiến **25 đội 2/3** trên HACK@HUSTLY trống trơn là chủ đội lười điền form nhiều ô. Nhờ AI bóc từ 1 câu văn tự nhiên, rào cản nhập liệu giảm về 0 → dữ liệu `/pool` mới sạch và đầy đủ được.
2. **Điểm chạm 2 — `/join/[slug]` (Bảng duyệt chủ đội — AI Sàng lọc Ứng viên / Fit Brief):**
   - Khi ứng viên gửi câu trả lời tự do cho 2 câu lọc, AI đối chiếu trực tiếp với yêu cầu kỹ năng và mức cam kết (`Tryhard` vs `Trải nghiệm`) của đội → trả ngay **Điểm khớp (`Fit %` 0–100%) + 1 dòng Điểm mạnh + 1 dòng Điểm cần hỏi thêm / Cảnh báo lệch nhịp (anti-ghost)** để chủ đội duyệt nhanh 10 người trong 30 giây.
   - Cùng một lõi AI này là nền tảng đóng gói tính năng **AI Talent Filter** bán cho BTC doanh nghiệp.
3. **Điểm chạm 3 — `/pool` (AI Tìm đội bằng 1 câu giới thiệu cho 17 bạn Solo):**
   - Thí sinh solo gõ 1 câu (*"mình biết Figma + pitch, rảnh tối, muốn đánh giải"*) → AI xếp hạng **Top 3 đội phù hợp nhất + 1 dòng giải thích vì sao hợp**, thay vì tự đọc mò từng thẻ giữa hàng chục đội.

---

## 5. Tính thực tế (1–3 tháng), Vòng lặp tăng trưởng & Ai trả tiền?

- **Gắn thẳng vào Hustlyspace trong 1–3 tháng:** Cắm trực tiếp lên kiến trúc `/pool` và database hiện có, không cần gom dữ liệu ngoài; chi phí Gemini Flash chỉ vài trăm nghìn đồng/tháng cho hàng nghìn lượt tạo card & lọc đơn.
- **Vòng lặp tăng trưởng tự nhiên (Viral Loop):** Chủ đội đăng ảnh `.png` có logo & QR Hustlyspace lên FB/Discord → ứng viên quét QR/bấm link vào Hustlyspace tạo tài khoản ứng tuyển → đội đầy thì ứng viên dư được dẫn sang `/pool` (dùng AI Tìm đội Solo ghép đội khác) → càng nhiều đội ghép thành công càng kéo thêm user mới miễn phí.
- **Mô hình thu tiền rõ ràng (Ai sẵn sàng trả tiền?):**
  - **Sinh viên & CLB sinh viên:** miễn phí 100% để nuôi độ phủ lan truyền.
  - **BTC doanh nghiệp & các giải đấu lớn (Company/Corporate):** mua gói nâng cao theo mùa giải gồm 3 quyền lợi:
    1. **Branded Team-Up Card:** gắn nhận diện thương hiệu/nhà tài trợ lên toàn bộ ảnh `.png` sinh viên tự chia sẻ khắp MXH.
    2. **Funnel Analytics:** đo lượt quét QR, tỷ lệ chuyển đổi ứng tuyển và giảm tỷ lệ rụng đội.
    3. **AI Talent Filter:** lọc nhanh nhóm thí sinh chất lượng cao phục vụ tuyển dụng/nhà tài trợ.
- **Bức tranh sau 6 tháng:** Team-Up Card trở thành định dạng tuyển đồng đội quen thuộc trên các group sinh viên Việt Nam, giúp Hustlyspace vừa giải quyết bài toán tăng trưởng user tự nhiên vừa có nguồn thu B2B đầu tiên.

---

## 6. Bảng đối chiếu mục tiêu 5/5 trên 6 tiêu chí chấm điểm

| Tiêu chí (Trọng số) | Hiện tại | Mục tiêu 5/5 sau khi hoàn tất cập nhật |
| :--- | :---: | :--- |
| **Tính thực tế (25%)** | `5 / 5` | Gắn thẳng vào `/pool`, ship 1–3 tháng, thay `localStorage` bằng Supabase Postgres Free chạy mượt trên 2 máy. |
| **Insight (20%)** | `4.5 → 5 / 5` | Số liệu sống đo trực tiếp tại HACK@HUSTLY (`17 solo rơi / 25 đội 2/3 trống / 59 slot ảo`) kèm phân tích nguyên nhân gốc 2 phía (SV & BTC). |
| **Tầm nhìn (20%)** | `3 → 5 / 5` | Vòng lặp viral từ ảnh `.png` có QR + chốt rõ người trả tiền: BTC doanh nghiệp trả gói Branded Team-Up Card + Funnel Analytics + AI Talent Filter. |
| **Sáng tạo (15%)** | `4.5 → 5 / 5` | Ký sinh vào FB/Discord bằng ảnh `.png` có QR để gom thanh khoản; so sánh trực diện với Google Form & post chữ trơn trong Memo + Video. |
| **Hiểu sản phẩm (10%)** | `4.5 → 5 / 5` | Ảnh chụp bằng chứng cả vai SV (`/pool`) & vai BTC (`hustlytest7` ở `/create-competition`, che PII) + giải thích nguyên nhân gốc đẻ ra lỗi. |
| **Prototype & AI (10%)** | `2.5 → 5 / 5` | 3 màn hình đồng bộ Supabase + mã QR quét thật trên `.png` + 3 điểm chạm AI chạy `GEMINI_API_KEY` thật (bóc tin rao thô → card/pool, Fit Brief chấm đơn, AI Solo Match Top 3). |
