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
- Phỏng vấn: gõ câu trả lời rồi bấm **Nộp câu trả lời** để được chấm 0–100; giao diện chỉ hiện dòng điểm và mức (Tốt / Tạm được / Chưa được). Chấm chính bằng Gemini qua `POST /api/grade` (cần đăng nhập Admin + `GEMINI_API_KEY` trên server, rate limit 30 lần/phút/IP); không dùng được AI thì tự ước lượng trên máy theo độ phủ từ khóa của đáp án mẫu (giao diện ghi rõ là ước lượng). Buổi luyện lưu thêm điểm trung bình.
- Phỏng vấn: sau khi nộp và có điểm, bấm nút **“Tiếp”** dưới thẻ câu hỏi để ghi nhận mức theo đúng mức điểm đã chấm rồi sang câu tiếp (không còn bước ghi nhận mức riêng hay các nút tự chấm); nếu chỉ xem đáp án mẫu mà chưa nộp bài, “Tiếp” chỉ sang câu kế mà không chốt mức. Không còn lịch sử theo từng câu — lịch sử chỉ gồm các lượt (xem mục lưu cả lượt bên dưới).
- Phỏng vấn: trong buổi luyện có **dải số câu hỏi** (panel bên phải trên màn hình rộng ≥1350px, dải ngang trên thẻ câu hỏi khi hẹp hơn): số xanh = đã trả lời (đã nộp hoặc đã chốt mức), xám = chưa, viền sáng = câu hiện tại; bấm số để nhảy tới câu đó xem lại/làm tiếp, bản nháp giữ nguyên. Câu đã chốt mức không chấm lại được (tránh ghi trùng tiến độ và lịch sử); buổi được lưu vào “Buổi luyện gần đây” khi mọi câu đã chốt mức.
- English (`/english`): học tiếng Anh giao tiếp cho QA bằng **cụm câu hoàn chỉnh** (không học từ riêng lẻ, không giải thích tiếng Việt trên thẻ) — 160 cụm trong `src/lib/english.ts` + 60 câu hỏi–đáp kỹ thuật QA kèm trả lời mẫu trong `src/lib/english-qa.ts` + 26 câu mock interview (đã ẩn tên công ty/dự án) trong `src/lib/english-mock.ts` — ba “ngân hàng” chuyển qua lại trên đầu trang; ngân hàng hỏi–đáp và mock interview dùng chung chế độ Tra cứu/Thẻ theo 7 tình huống (họp stand-up, báo cáo bug, hỏi & làm rõ yêu cầu, thảo luận kiểm thử, trao đổi với team, tin nhắn & email, phỏng vấn Senior QA); mỗi cụm có một câu ngữ cảnh chứa nguyên văn cụm và nút nghe đọc (giọng đọc của trình duyệt). Ba chế độ: Tra cứu (tìm theo tiếng Anh, xem theo tình huống), Thẻ (lật thẻ bằng nút hoặc phím mũi tên, nghe đọc từng cụm), Quiz (10 câu: ngữ cảnh bị khuyết cụm, chọn cụm đúng trong 4 lựa chọn — đáp án sai ưu tiên lấy cùng tình huống).
- Ôn tập có hai cách học: **Đọc** (hiện sẵn đáp án) và **Tự nhớ** (ẩn đáp án, tự trả lời, mở ra so rồi tự chấm Quên/Khó/Nhớ/Dễ). Thẻ đã chấm vào lịch ôn trong `qa` với khoá `english:<bank>:<id>`, tới hạn thì hiện ở mục “Đến hạn ôn” và khối “Hôm nay nên ôn” ngoài Trang chủ.
- Cuối bài đọc có bộ câu hỏi (`qa/<slug>.md`) có nút mở Quiz/Flashcards đúng phạm vi bài đó (`?scope=doc:<slug>`).
- Practice SQL (`/practice`): viết SQL thật trên hai database mẫu bằng SQLite chạy ngay trong trình duyệt (thư viện sql.js, file wasm được chép ra `public/` lúc build nội dung), chuyển đổi qua nút gạt đầu trang: **công ty** (`departments`, `employees`, `projects`, `employee_projects`) — 31 bài trong `src/lib/practice.ts`; **Chinook** (cửa hàng nhạc số: `Artist`, `Album`, `Track`, `Genre`, `Customer`, `Invoice`, `InvoiceLine` — dữ liệu © Luis Rocha, giấy phép MIT, file `data/chinook.sqlite` chép ra `public/` lúc build) — 18 bài trong `src/lib/practice-chinook.ts`. Các chủ đề: SELECT, WHERE, ORDER BY/LIMIT, JOIN, GROUP BY, HAVING, Subquery, EXISTS, Self JOIN, CASE, UNION, hàm ngày tháng, Window function; mỗi bài có đề, dữ liệu mẫu hiện ngay trong thẻ, ô soạn SQL (Ctrl+Enter để chạy), nút Chạy thử xem kết quả, nút Kiểm tra chấm bằng cách chạy câu đáp án trên cùng DB rồi so hai tập kết quả (so không thứ tự trừ bài yêu cầu sắp xếp xác định), nút Gợi ý. Bản nháp từng bài và trạng thái đã làm đúng lưu trong localStorage (`practice`).
- QA: buổi đang làm dở được **tự lưu liên tục** vào localStorage (danh sách câu, bài làm, điểm, mức đã chốt) — đóng trang hay bấm “Dừng” đều không mất. **Cả lượt** được lưu vào Lịch sử làm bài (mục lịch sử chỉ gồm các lượt): tối đa 10 lượt chưa làm xong gần nhất hiện thành dòng mang tên phạm vi của lượt (kèm đang ở câu nào, đã chốt bao nhiêu câu) — bấm vào dòng là quay lại **đúng câu đang làm** của lượt đó với nguyên trạng bài làm, từ đó xem lại được từng câu đã làm trong lượt; mỗi dòng lượt có thùng rác để xoá riêng, và lượt nào làm xong hết thì tự rời khỏi danh sách.
- QA: mỗi câu hỏi có **note cá nhân** hiển thị như tờ note vàng nhạt (ghim 📌, góc phải gấp mép, font chữ thường của trang) để ghi lại kiến thức rút ra từ câu đó. Mặc định chỉ hiện một nút nhỏ gọn “Tạo note cho câu này” ở cột trái; bấm vào mới mở tờ note để viết, ô nhập tự giãn theo nội dung và tờ note sau khi lưu cũng tự co giãn chiều cao theo lượng chữ. Note lưu trong localStorage theo từng câu hỏi (`qaNotes`), sửa/xoá được, và mọi note QA đều hiện ở trang **Ghi chú cá nhân** trong mục “Ghi chú trong QA” (kèm câu hỏi, tài liệu, ô tìm kiếm cũng tìm được trong các note này); màn hình rất rộng (≥1680px) note nằm cố định (sticky) ở cột trái cạnh thẻ câu hỏi, hẹp hơn thì nằm dưới thẻ câu hỏi. Note đã lưu **kéo-thả được bằng thanh tiêu đề** của tờ note tới bất cứ vị trí nào trên màn hình; vị trí kéo được lưu theo từng câu hỏi, xoá note thì vị trí cũng mất theo.

## Dữ liệu cá nhân

Tiến độ, bookmark, ghi chú và lịch ôn flashcard lưu trong `localStorage` của trình duyệt (`src/lib/store.ts`). Đăng nhập (mật khẩu `ADMIN_PASSWORD`, giữ 1 năm) thì phần này tự đồng bộ giữa các máy qua `/api/sync` (D1, bảng `learning_state` + `learning_chunks`): mỗi máy gộp ba chiều theo từng mục (`src/lib/sync-merge.ts`, `src/lib/sync.ts`), việc xoá cũng được đồng bộ; ngôn ngữ, chỗ đang xem và vị trí tờ note để riêng từng máy. Lần đầu cần chạy `npm run db:migrate`. Không đăng nhập thì dữ liệu chỉ ở trình duyệt đó, xoá dữ liệu trình duyệt là mất, nên hãy tải file sao lưu ở trang **Sao lưu** (`/backup`). Khôi phục có hai cách: **Gộp** (không xoá gì, mục trùng lấy bản mới hơn) và **Thay toàn bộ**; logic nằm trong `src/lib/backup.ts`.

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
