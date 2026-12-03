# Sổ tay học tập

Web app cá nhân để đọc, tìm kiếm và theo dõi tiến độ học với kho tài liệu trong `Tài liệu học/`.
Next.js 16 + TypeScript + Tailwind CSS 4, xuất web tĩnh để host trên Cloudflare Pages.

## Chạy trên máy

```bash
npm install        # lần đầu
npm run dev        # http://localhost:3000
```

`npm run dev` và `npm run build` tự chạy `npm run content` trước, để quét lại `Tài liệu học/`.

## Nội dung được xử lý thế nào

- `Tài liệu học/` **chỉ được đọc**. Script `scripts/build-content.mjs` sinh ra:
  - `src/generated/manifest.json`: danh sách tài liệu, taxonomy, mục lục
  - `src/generated/html/*.html`: Markdown đã render sẵn, có tô màu code
  - `public/search-index.json`: chỉ mục tìm kiếm toàn văn, chia theo từng mục
  - `public/files/`: bản sao ảnh, PDF và trang HTML, đặt tên không dấu
- Taxonomy, tiêu đề, cấp độ, tài liệu liên quan và lộ trình khai báo trong `content.config.mjs`.
- Thêm tài liệu mới: chép vào `Tài liệu học/`, rồi chạy lại `npm run content`. File chưa khai báo vẫn hiện trong mục "Chưa phân loại" (script in cảnh báo); muốn xếp đúng chỗ thì thêm một dòng vào `content.config.mjs`.
- Text trong PDF lấy bằng `pdftotext` (có sẵn trong Git for Windows). Nếu máy không có công cụ này, PDF vẫn xem được, chỉ không tìm kiếm được nội dung.

## Câu hỏi ôn tập (Flashcards / Quiz / Phỏng vấn)

- Câu hỏi + đáp án được chép **nguyên văn** từ tài liệu vào `qa/<slug>.md` (bị gitignore vì là nội dung có bản quyền). Mỗi `# Trang N — Chủ đề` mở một nhóm, mỗi `## …` là một câu hỏi, phần bên dưới là đáp án (Markdown).
- `npm run content` sinh `public/qa.json`. Với sổ tay ảnh, câu hỏi còn được đưa vào chỉ mục tìm kiếm.
- `qaContext` trong `content.config.mjs` ghi rõ ngôn ngữ cho câu hỏi chưa nhắc tới ("Trong Python, …").
- Quiz: phương án sai là đáp án của câu khác cùng tài liệu/chủ đề. Câu có đáp án chỉ là code không vào quiz.
- Trả lời sai trong Quiz/Phỏng vấn → thẻ vào Flashcards, đến hạn ngay.
- Phỏng vấn: gõ câu trả lời rồi bấm **Nộp câu trả lời** để được chấm 0–100 kèm nhận xét, ý đã đạt và ý còn thiếu. Chấm chính bằng Gemini qua `POST /api/grade` (cần đăng nhập Admin + `GEMINI_API_KEY` trên server, rate limit 30 lần/phút/IP); không dùng được AI thì tự ước lượng trên máy theo độ phủ từ khóa của đáp án mẫu (giao diện ghi rõ là ước lượng). Người học vẫn tự chốt mức cuối (Tốt / Tạm được / Chưa được); buổi luyện lưu thêm điểm trung bình.
- Phỏng vấn: dưới đáp án mẫu có mục **Giải thích / Hỏi thêm** — hỏi tự do về phần chưa rõ trong đáp án (hoặc bấm giải thích toàn bộ), Gemini trả lời Markdown bám theo đáp án mẫu qua `POST /api/explain` (cần đăng nhập Admin, rate limit 30 lần/phút/IP, không có bản dự phòng trên máy).
- Phỏng vấn: mỗi câu đã gõ trả lời và chốt mức được lưu vào **Lịch sử làm bài** (localStorage, tối đa 300 câu gần nhất) ở màn hình bắt đầu — bấm vào từng câu để xem lại câu trả lời cũ, điểm và mức đã chốt, kèm liên kết tới đáp án mẫu; có nút xoá toàn bộ lịch sử và nút thùng rác trên từng dòng để xoá riêng một mục. Câu đang làm dở cũng vào lịch sử: câu đã gõ (kể cả chưa nộp) hoặc đã nộp nhưng chưa chốt mức hiện thành mục “Chưa nộp” / “Đã nộp, chưa chốt mức” (chấm xám), tự cập nhật theo buổi đang dở và bị thay bằng mục đã chốt khi chốt mức; các mục dở không tính vào “Luyện lại câu chưa tốt”. Câu chỉ xem đáp án rồi tự chấm (không gõ gì) thì không có bài làm để lưu. Từ lịch sử có thể **làm bài tiếp**: nút “Làm lại câu này” trong từng mục mở buổi luyện chỉ gồm câu đó, và nút “Luyện lại N câu chưa tốt” mở buổi gồm mọi câu mà lần làm gần nhất chưa đạt mức Tốt (mỗi câu một lần, theo thứ tự gần nhất).
- Phỏng vấn: trong buổi luyện có **dải số câu hỏi** (panel bên phải trên màn hình rộng ≥1350px, dải ngang trên thẻ câu hỏi khi hẹp hơn): số xanh = đã trả lời (đã nộp hoặc đã chốt mức), xám = chưa, viền sáng = câu hiện tại; bấm số để nhảy tới câu đó xem lại/làm tiếp, bản nháp giữ nguyên. Câu đã chốt mức không chấm lại được (tránh ghi trùng tiến độ và lịch sử); buổi được lưu vào “Buổi luyện gần đây” khi mọi câu đã chốt mức.
- QA: buổi đang làm dở được **tự lưu liên tục** vào localStorage (danh sách câu, bài làm, điểm, mức đã chốt, phần giải thích) — đóng trang hay bấm “Dừng” đều không mất. Màn hình bắt đầu hiện thẻ **“Buổi đang dở”** (đã làm X/N câu) với nút **“Làm tiếp N câu còn lại”** để khôi phục đúng trạng thái; thẻ này là buổi dở gần nhất (bắt đầu buổi mới sẽ thay thế, không có nút xoá buổi dở). Ngoài ra **cả lượt** được lưu vào Lịch sử làm bài: tối đa 10 lượt chưa làm xong gần nhất hiện thành dòng “Lượt N câu” ở đầu mục Lịch sử (kèm đang ở câu nào, đã chốt bao nhiêu câu) — bấm vào dòng là quay lại **đúng câu đang làm** của lượt đó với nguyên trạng bài làm; mỗi dòng lượt có thùng rác để xoá riêng, và lượt nào làm xong hết thì tự rời khỏi danh sách. Bài làm đã xong và câu đang làm dở đều xem lại được trong Lịch sử làm bài như thường.
- QA: mỗi câu hỏi có **note cá nhân** hiển thị như tờ note vàng nhạt (ghim 📌, góc phải gấp mép, font chữ thường của trang) để ghi lại kiến thức rút ra từ câu đó. Mặc định chỉ hiện nút “Tạo note cho câu này” ở cột trái; bấm vào mới mở tờ note để viết, ô nhập tự giãn theo nội dung và tờ note sau khi lưu cũng tự co giãn chiều cao theo lượng chữ. Note lưu trong localStorage theo từng câu hỏi (`qaNotes`), sửa/xoá được; màn hình rất rộng (≥1680px) note nằm cố định (sticky) ở cột trái cạnh thẻ câu hỏi, hẹp hơn thì nằm dưới thẻ câu hỏi. Note đã lưu **kéo-thả được bằng thanh tiêu đề** của tờ note tới bất cứ vị trí nào trên màn hình; vị trí kéo được lưu theo từng câu hỏi, xoá note thì vị trí cũng mất theo.

## Dữ liệu cá nhân

Tiến độ, bookmark, ghi chú và lịch ôn flashcard lưu trong `localStorage` của trình duyệt (`src/lib/store.ts`). Dữ liệu không đồng bộ giữa các máy. Xoá dữ liệu trình duyệt là mất.

## Deploy lên Cloudflare Pages (riêng tư)

1. Build và upload thẳng từ máy, không cần GitHub (tài liệu không bị đưa lên repo):
   ```bash
   npx wrangler@latest login     # lần đầu, mở trình duyệt để đăng nhập Cloudflare
   npm run deploy                # build + upload thư mục out/
   ```
   Địa chỉ web: `https://so-tay-hoc-tap.pages.dev` (project đã được tạo).

   > ⚠️ Nếu cần tạo lại project: phải tạo bằng `npx wrangler pages project create so-tay-hoc-tap --production-branch main --force` **trước** lần deploy đầu tiên. Không có `--force`, Wrangler 4.142+ sẽ chuyển sang Cloudflare Workers/OpenNext. Nó tự sửa `package.json` và `next.config.ts`, tạo thêm `wrangler.jsonc`, `open-next.config.ts`, `.dev.vars`, `.open-next/`, rồi báo lỗi 500 khó hiểu.
2. Khoá bằng Cloudflare Access (miễn phí tới 50 người dùng):
   Cloudflare dashboard → **Zero Trust** → **Access** → **Applications** → **Add an application** → **Self-hosted**
   - Domain: `so-tay-hoc-tap.pages.dev`, thêm cả `*.so-tay-hoc-tap.pages.dev` để khoá luôn các bản preview
   - Policy: **Allow**, điều kiện **Emails** = email của bạn
   - Cách đăng nhập: **One-time PIN** (mã gửi qua email)

## Cấu trúc

```
content.config.mjs          taxonomy + metadata tài liệu + lộ trình
scripts/build-content.mjs   quét tài liệu → manifest, HTML, chỉ mục tìm kiếm
src/app/                    route: /, /library, /learn/[slug], /roadmaps, /bookmarks, /notes, …
src/components/reader/      trình đọc: Markdown, HTML nhúng, PDF, sổ tay ảnh, mục lục
src/lib/store.ts            tiến độ, bookmark, ghi chú (localStorage)
```

## Chưa làm

- Ask AI
- OCR cho 162 trang ảnh, để tìm kiếm được nội dung bên trong
