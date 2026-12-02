# Trang 1 — Git & GitHub: Giới thiệu

## Git và GitHub khác nhau như thế nào?

Git là một hệ thống quản lý phiên bản phân tán (Distributed Version Control System – DVCS) chạy trên máy local của bạn, dùng để theo dõi các thay đổi trong code theo thời gian và cho phép quay lại các phiên bản trước đó (history); Git là công cụ mã nguồn mở và cần cài đặt. GitHub là một nền tảng cloud (dịch vụ trực tuyến, không cần cài đặt) để lưu trữ các Git repositories, hỗ trợ làm việc nhóm (collaboration), code review và quản lý dự án. GitHub còn cung cấp các công cụ như Issues, Pull Requests và Actions. Tóm lại: Git xử lý version control ở local, GitHub là nơi lưu trữ và chia sẻ repository để cộng tác.

# Trang 2 — Quy trình Git & các lệnh cơ bản

## Quy trình làm việc cơ bản của Git gồm những bước nào, với các lệnh tương ứng?

Quy trình Git đi qua 4 khu vực: Working Directory (nơi bạn chỉnh sửa file), Staging Area (nơi thêm các thay đổi bạn muốn commit), Local Repository (nơi commit lưu trữ an toàn ở local) và Remote Repository trên GitHub (nơi push thay đổi lên để chia sẻ với người khác). Các lệnh tương ứng: `git init` khởi tạo repository mới, `git status` kiểm tra trạng thái thay đổi, `git add .` thêm tất cả thay đổi vào staging area (hoặc `git add <file>` cho file cụ thể), `git commit -m "msg"` commit các thay đổi kèm message. Sau đó `git push origin <branch>` đẩy lên GitHub và `git pull origin <branch>` lấy các thay đổi mới nhất về; `git log` dùng để xem lịch sử commit.

## File `.gitignore` dùng để làm gì, và thường liệt kê những gì?

File `.gitignore` cho Git biết những file/folder nào cần bỏ qua, giúp giữ repository gọn gàng và ngăn việc push các file không cần thiết hoặc nhạy cảm. Ví dụ trong trang gồm: `node_modules/` để bỏ qua thư mục dependencies, `*.log` để bỏ qua các file log, và `.env` để bỏ qua các file environment chứa thông tin nhạy cảm. Nhờ vậy, các file này không bị Git theo dõi và không bị đẩy lên remote.

# Trang 3 — Staging Area & hoàn tác thay đổi

## Phân biệt các lệnh hoàn tác: `git restore`, `git restore --staged`, `git reset --soft` và `git reset --hard`.

Với thay đổi chưa staged trong working directory, dùng `git restore <file>` để bỏ thay đổi đó. Với thay đổi đã staged, dùng `git restore --staged <file>` để unstage file (đưa ra khỏi staging area). Với commit cuối, `git reset --soft HEAD~1` sẽ undo commit nhưng giữ thay đổi ở trạng thái staged, trong khi `git reset --hard HEAD~1` undo commit và bỏ hết thay đổi. Trang cảnh báo phải cẩn thận với `--hard` vì nó xóa thay đổi vĩnh viễn; còn với commit đã push, nên dùng `git revert <commit_id>` để tạo một commit mới undo thay đổi đó.

# Trang 4 — Trạng thái file, Merge vs Rebase, Conflict

## Một file trong Git có thể ở những trạng thái nào?

Trang liệt kê 5 trạng thái file. Untracked: file mới, Git chưa track. Unmodified: file đã được track và không có thay đổi. Modified: file đã track, có thay đổi nhưng chưa staged. Staged: thay đổi đã được thêm vào staging area. Committed: thay đổi đã được lưu vào local repository. Các trạng thái này tương ứng với dòng chảy Working Directory → Staging Area → Local Repo.

## `git merge` và `git rebase` khác nhau như thế nào, và nên dùng mỗi cách khi nào?

Merge gộp toàn bộ history, giữ lại tất cả các commit, tạo ra một merge commit, an toàn và dễ dùng nên phù hợp cho branch public. Rebase di chuyển các commit của bạn lên trên một base khác, cho history dạng thẳng (linear) và commit graph gọn gàng hơn, nhưng nó viết lại history nên cần cẩn thận và chỉ nên dùng cho branch cá nhân. Quy tắc trong trang: dùng Merge cho branch public, dùng Rebase cho branch cá nhân (local).

## Khi xảy ra merge conflict, cần xử lý theo các bước nào?

Khi conflict xảy ra, Git sẽ đánh dấu conflict ngay trong file bằng các conflict markers: `<<<<<<< HEAD` là phần thay đổi của bạn, `=======` là vạch phân cách, và `>>>>>>> branch-name` là phần thay đổi đến từ branch khác. Bạn mở file, tìm các markers này, sửa file và giữ lại phần đúng, rồi lưu file. Sau đó chạy `git add <file>` và `git commit -m "Resolved conflict"` để hoàn tất việc giải quyết conflict. Trang lưu ý conflict là chuyện bình thường, cứ xử lý bình tĩnh.

# Trang 5 — Remote, Stash & Tag

## `git fetch` khác `git pull` ở điểm nào, và `origin` là gì?

Lệnh `git fetch origin` chỉ fetch (lấy) các thay đổi mới nhất từ remote về mà không merge vào branch hiện tại. Lệnh `git pull origin <branch>` thì gồm cả hai bước: fetch và merge các thay đổi từ remote vào branch hiện tại. Còn `origin` là tên mặc định của remote repository — trang ghi rõ bạn có thể đặt tên bất kỳ cho remote, và dùng `git remote -v` để xem chi tiết các remote, `git remote add origin <url>` để thêm một remote mới.

## `git stash` dùng để làm gì? `git stash apply` khác `git stash pop` ra sao?

Lệnh `git stash` lưu tạm các thay đổi mà bạn chưa cần commit, hữu ích khi cần chuyển branch và giúp giữ working directory luôn sạch — trang ví stash như "bãi đỗ xe" cho công việc của bạn. Lệnh `git stash apply` áp dụng lại stash mới nhất nhưng vẫn giữ stash đó trong danh sách. Lệnh `git stash pop` cũng áp dụng stash nhưng đồng thời xóa stash đó đi; ngoài ra `git stash list` liệt kê các stash và `git stash drop` xóa một stash.

# Trang 6 — Pull Request & GitHub Actions

## Pull Request (PR) là gì, và một PR tốt cần có những gì?

Pull Request là cách đề xuất các thay đổi của bạn từ branch của bạn để được merge vào main branch: bạn chia sẻ thay đổi để được review và nhận feedback, thảo luận các cải tiến, và chỉ merge sau khi được duyệt — nhờ đó giữ chất lượng code luôn cao. Một PR tốt cần: tiêu đề rõ ràng, mô tả đầy đủ, có liên kết tới issue liên quan, nhỏ gọn và tập trung, dễ review. Trang cũng nhắc luồng cộng tác qua remote là: Clone → Make Changes → Commit Changes → Push to Remote → Create Pull Request → Review & Merge.

# Trang 9 — Git Hooks

## Git Hooks là gì, và thường được dùng cho việc gì?

Git Hooks là các script tự động chạy khi có một sự kiện Git nhất định xảy ra, dùng cho các việc như kiểm tra code quality, chạy test, lint và gửi thông báo. Các hook thường dùng gồm `pre-commit`, `commit-msg`, `pre-push` và `post-merge`. Ví dụ sử dụng trong trang: chạy test trước khi commit, kiểm tra code style, ngăn file quá lớn và gửi thông báo. Nhờ hooks, các tác vụ lặp lại được tự động hóa và tiết kiệm thời gian.

# Trang 10 — Reset, Revert, Restore & quy ước

## Phân biệt `git reset`, `git revert` và `git restore` — khi commit đã push lên remote thì nên dùng lệnh nào để hoàn tác?

Ba lệnh hoàn tác này khác nhau về đối tượng tác động. `git reset` undo commit bằng cách di chuyển HEAD: `--soft` giữ thay đổi ở staged (an toàn nhất trong ba mức reset), `--mixed` unstage thay đổi, còn `--hard` bỏ hết mọi thay đổi nên kém an toàn nhất. `git revert <commit>` undo một commit bằng cách tạo một commit mới, vì vậy history vẫn an toàn. `git restore <file>` chỉ bỏ thay đổi trong working directory, ảnh hưởng ở mức file. Trang đưa ra lời khuyên: nếu phân vân thì dùng `revert`, nếu chắc chắn thì dùng `reset`, nếu chỉ một file thì dùng `restore` — do đó với commit đã push, `git revert` là lựa chọn an toàn vì nó không viết lại history đã chia sẻ.
