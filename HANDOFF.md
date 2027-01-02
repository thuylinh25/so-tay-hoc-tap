# Handoff: đưa ghi chú từ máy kia lên đồng bộ

Cập nhật: 02/01/2027, 15:20. Viết trên máy `Admin-PC`, để làm tiếp trên máy đang có ghi chú (nhiều khả năng là `DESKTOP-Q118EUA`).

## Tình trạng

- Tính năng đồng bộ đã chạy trên https://so-tay-hoc-tap.pages.dev (commit `7812bf7` và `453ebd2`, đã push lên `main`).
- Ghi chú **chỉ còn trong trình duyệt của máy kia**. Máy chủ đang có phiên bản 1, lưu lúc 12:23 ngày 02/01/2027, 0 ghi chú.
- `Admin-PC` đã đăng nhập và đã gửi dữ liệu lên được. Điện thoại: chưa rõ đã đăng nhập chưa.

**Trước khi xong bước 4, không xoá lịch sử hay dữ liệu trình duyệt trên máy kia.**

## Việc cần làm trên máy có ghi chú

Dùng đúng trình duyệt (và đúng hồ sơ người dùng) đang thấy ghi chú.

1. Mở trang Ghi chú, ghi lại **số ghi chú** ở góc phải để đối chiếu: `____`
2. Vào **Sao lưu**, bấm **Tải file sao lưu**. Giữ file này lại, kể cả khi mọi thứ suôn sẻ.
3. Nhìn thanh địa chỉ:
   - **Đúng `so-tay-hoc-tap.pages.dev`:** nhấn Ctrl+F5 để tải bản mới.
   - **Địa chỉ khác** (`localhost:3000`, `abc123.so-tay-hoc-tap.pages.dev`…): mở https://so-tay-hoc-tap.pages.dev/backup, chọn file ở bước 2, bấm **Gộp vào dữ liệu đang có**. Không chọn "Thay toàn bộ".
4. Ở https://so-tay-hoc-tap.pages.dev/backup, mục "Đồng bộ giữa các máy", bấm **Đăng nhập để đồng bộ**, nhập mật khẩu, đợi hiện **"Đồng bộ gần nhất: vừa xong"**.
5. Trên `Admin-PC` và điện thoại: đăng nhập nếu chưa, tải lại trang Ghi chú, so số ghi chú với bước 1.

Lần đồng bộ đầu tiên của một máy chỉ gộp, không xoá gì. Từ lần sau, xoá ở một máy thì các máy khác cũng xoá.

## Nếu có trục trặc

| Hiện tượng | Cách xử lý |
|---|---|
| Không thấy mục "Đồng bộ giữa các máy" | Trang còn bản cũ: Ctrl+F5, hoặc đóng hết tab của trang rồi mở lại |
| Báo lỗi đỏ ở mục đồng bộ | Ghi chú trên máy vẫn còn. Chụp màn hình gửi Claude |
| "Dữ liệu quá lớn để đồng bộ" | Ghi chú có quá nhiều ảnh (giới hạn khoảng 12 triệu ký tự). Giữ file sao lưu, rồi bớt ảnh |
| Quên mật khẩu | Đặt lại: `npx wrangler pages secret put ADMIN_PASSWORD --project-name so-tay-hoc-tap`, sau đó deploy lại |

## Dành cho Claude Code trên máy kia

- **Cập nhật code trước khi sửa hay deploy:** kiểm tra `git status`, `git fetch`, và `HEAD` phải chứa `453ebd2`. Deploy từ bản cũ sẽ gỡ mất tính năng đồng bộ trên web.
- **Coi chừng hook Stop** trong `.claude/settings.json`: nó gọi `scripts/auto-deploy.sh` ở đường dẫn cũ `Study note/so-tay-hoc-tap`. Trên `Admin-PC` đường dẫn đó không tồn tại nên hook không chạy. Nếu máy kia còn thư mục đó, hook sẽ tự commit, push và deploy mọi thay đổi ở đấy.
- Không cần chạy lại `npm run db:migrate`: hai bảng đã có trên D1 thật.
- Kiểm tra máy chủ đã nhận ghi chú chưa (chỉ đếm, chạy trong Git Bash, cần đã `wrangler login`):

  ```bash
  npx wrangler d1 execute so-tay-hoc-tap-db --remote --json --command "SELECT s.version, datetime(s.updatedAt/1000,'unixepoch','+7 hours') AS saved, length(c.data) AS len, CASE WHEN json_valid(c.data) THEN json_array_length(c.data,'\$.data.notes') END AS notes, CASE WHEN json_valid(c.data) THEN (SELECT count(*) FROM json_each(c.data,'\$.data.qaNotes')) END AS qaNotes, CASE WHEN json_valid(c.data) THEN (SELECT count(*) FROM json_each(c.data,'\$.data.itemNotes')) END AS itemNotes FROM learning_state s JOIN learning_chunks c ON c.version = s.version ORDER BY c.i"
  ```

  Đạt khi `version` lớn hơn 1 và tổng `notes + qaNotes + itemNotes` khớp bước 1. Các cột đếm là `null` khi dữ liệu dài hơn 600.000 ký tự (bị cắt thành nhiều phần); khi đó đối chiếu trên trang Ghi chú. Trang này không đếm ghi chú của câu hỏi đã bị gỡ, nên số trên máy chủ có thể nhỉnh hơn.
- Code: `src/lib/sync.ts` (mạng, lịch chạy), `src/lib/sync-merge.ts` (gộp ba chiều), `functions/api/sync.ts` (API), `schema.sql`.

## Còn để ngỏ

- Trang đăng nhập chưa giới hạn số lần nhập sai mật khẩu. Đã nêu với chủ dự án, chưa quyết định.
- Đường dẫn cũ trong hook Stop: sửa hay bỏ hook, chưa quyết định.

Xong việc thì xoá file này.
