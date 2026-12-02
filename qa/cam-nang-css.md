# Trang 1 — Giới thiệu CSS

## CSS là gì? Một rule CSS gồm những thành phần nào, và có những cách nào để thêm CSS vào trang?

CSS (Cascading Style Sheets) là ngôn ngữ style sheet dùng để mô tả cách trình bày của tài liệu viết bằng HTML — nó kiểm soát màu sắc, font chữ, layout, khoảng cách và background; nói cách khác HTML cho trình duyệt biết cái gì cần hiển thị, còn CSS cho biết hiển thị thế nào. Một rule CSS gồm selector (chọn phần tử HTML), và khối declaration chứa các cặp property: value, ví dụ `h1 { color: blue; font-size: 24px; }`. Có 3 cách thêm CSS: inline bằng thuộc tính `style` ngay trong thẻ HTML, internal bằng thẻ `<style>` trong phần `<head>`, và external bằng file `.css` riêng liên kết qua `<link rel="stylesheet" href="style.css">` — cách external được khuyên dùng cho dự án lớn vì tách nội dung khỏi thiết kế và tái sử dụng được.

# Trang 2 — CSS Selectors

## Kể tên các loại selector CSS cơ bản và thứ tự độ đặc hiệu (specificity) của chúng.

Các selector cơ bản gồm: element selector chọn theo tên thẻ (ví dụ `p`), class selector dùng dấu chấm (`.note`, có thể tái sử dụng cho nhiều phần tử), id selector dùng dấu thăng (`#title`, là duy nhất, chỉ dùng một lần trên trang), universal selector `*` chọn mọi phần tử, và attribute selector như `input[type="text"]`. Ngoài ra còn có các combinator: descendant (`div p` — hậu duệ), child (`ul > li` — con trực tiếp), adjacent sibling (`h1 + p` — anh em ngay sau) và general sibling (`h1 ~ p` — mọi anh em sau). Về độ đặc hiệu từ cao xuống thấp: ID cao nhất, tiếp theo là class, attribute và pseudo-class, rồi đến element và pseudo-element, thấp nhất là universal selector — selector càng cụ thể sẽ ghi đè selector kém cụ thể hơn khi cùng nhắm vào một phần tử.

# Trang 3 — Màu sắc, đơn vị & giá trị

## Trong CSS, `rgba()` khác `rgb()` ở điểm nào? Đơn vị `em` khác `rem` ở điểm nào?

Hàm `rgb()` khai báo màu theo ba kênh Red, Green, Blue với giá trị 0–255, ví dụ `rgb(255, 99, 71)` là màu đục hoàn toàn. Hàm `rgba()` là RGB cộng thêm kênh Alpha chỉ độ trong suốt từ 0 đến 1, ví dụ `rgba(255, 99, 71, 0.5)` là trong suốt 50%; tương tự `hsla()` là `hsl()` có thêm độ trong suốt. Về đơn vị, `em` là đơn vị tương đối theo font-size của phần tử cha, còn `rem` là tương đối theo font-size gốc của phần tử `html`. Trang khuyên ưu tiên `rem` hơn `px` cho font-size và dùng đơn vị tương đối (`%`, `em`, `rem`, `vw`, `vh`) cho thiết kế responsive, vì `px` là pixel cố định.

# Trang 4 — Text & Fonts

## Khi khai báo `font-family` cần lưu ý gì? `font-weight` và `line-height` dùng để làm gì?

Thuộc tính `font-family` chỉ định kiểu chữ cho text và nên liệt kê nhiều font dự phòng theo thứ tự, luôn kết thúc bằng một họ chữ chung như `serif`, `sans-serif` hay `monospace`, ví dụ `font-family: Arial, "Helvetica Neue", Helvetica, sans-serif;`. Thuộc tính `font-weight` định nghĩa độ đậm/mảnh của text, nhận giá trị từ 100 (mảnh) đến 900 (rất đậm), trong đó 400 là bình thường (normal) và 700 là đậm (bold). Thuộc tính `line-height` đặt chiều cao dòng của khối text; trang khuyên dùng giá trị không đơn vị như `line-height: 1.6;` và khoảng 1.4–1.8 là dễ đọc.

# Trang 5 — Box Model

## Box model trong CSS gồm những lớp nào? `box-sizing: border-box` khác giá trị mặc định ra sao?

Mọi phần tử HTML đều là một hình chữ nhật, và box model mô tả cấu trúc đó gồm 4 lớp từ trong ra ngoài: content (nội dung thực tế như text, hình ảnh), padding (khoảng cách giữa nội dung và border), border (đường viền bao quanh padding và content), và margin (khoảng cách bên ngoài border, trong suốt và không có nền). Mặc định, `width` và `height` chỉ áp dụng cho vùng content (`box-sizing: content-box`). Khi đặt `box-sizing: border-box`, `width`/`height` sẽ bao gồm cả content, padding và border, giúp kiểm soát layout dễ hơn. Khi viết shorthand 4 giá trị cho `margin`/`padding` (ví dụ `margin: 20px 10px 30px 15px;`), thứ tự là trên – phải – dưới – trái.

# Trang 7 — Display, Visibility & Overflow

## `display: none` khác `visibility: hidden` ở điểm nào? Thuộc tính `overflow` xử lý nội dung tràn ra sao?

Giá trị `display: none` ẩn hoàn toàn phần tử và xóa nó khỏi layout, tức phần tử không chiếm chỗ. Ngược lại, `visibility: hidden` làm phần tử trở nên vô hình nhưng vẫn chiếm chỗ trong layout, còn `visibility: visible` là hiển thị mặc định. Thuộc tính `overflow` kiểm soát điều gì xảy ra khi nội dung tràn khỏi hộp của phần tử: `visible` là mặc định (nội dung không bị cắt), `hidden` cắt bỏ nội dung tràn mà không có scrollbar, `scroll` cắt nội dung và luôn hiện scrollbar, còn `auto` chỉ hiện scrollbar khi cần thiết.

# Trang 8 — Positioning & Z-index

## Có những giá trị `position` nào trong CSS? Phần tử `absolute` được định vị theo đâu, và `z-index` hoạt động khi nào?

CSS có 5 giá trị `position`: `static` là mặc định (phần tử theo dòng chảy tài liệu bình thường, không áp dụng offset), `relative` định vị tương đối theo vị trí bình thường của chính nó, `absolute` bị loại khỏi dòng chảy bình thường và định vị theo tổ tiên gần nhất có position khác static, `fixed` định vị theo viewport (cửa sổ trình duyệt) nên cố định khi cuộn, và `sticky` hành xử như relative đến khi đạt điểm cuộn rồi dính lại như fixed. Vì vậy khi dùng `absolute`, trang khuyên đảm bảo phần tử cha có `position: relative` (hoặc khác static) để con định vị đúng theo cha. Thuộc tính `z-index` kiểm soát thứ tự xếp chồng và chỉ hoạt động trên các phần tử đã định vị (relative, absolute, fixed, sticky); `z-index` cao hơn sẽ nằm trên, và nếu bằng nhau thì phần tử xuất hiện sau trong HTML nằm trên.

# Trang 9 — Flexbox

## Flexbox là gì? `justify-content` và `align-items` khác nhau như thế nào?

Flexbox là phương pháp layout một chiều để sắp xếp các phần tử theo hàng hoặc cột, kích hoạt bằng `display: flex` trên phần tử cha (flex container), còn các con trực tiếp trở thành flex item. Thuộc tính `flex-direction` đặt hướng của item: `row` là mặc định, ngoài ra có `row-reverse`, `column`, `column-reverse`. Thuộc tính `justify-content` căn chỉnh item theo trục chính (ngang theo mặc định) với các giá trị như `flex-start`, `center`, `space-between`, `space-around`, `space-evenly`. Thuộc tính `align-items` căn chỉnh item theo trục ngang/dọc còn lại (trục phụ) với các giá trị như `stretch` (mặc định), `center`, `flex-start`, `flex-end`, `baseline`.

# Trang 10 — CSS Grid

## CSS Grid khác Flexbox ở điểm nào? `grid-template-columns` và đơn vị `fr` dùng để làm gì?

CSS Grid là hệ thống layout hai chiều cho phép thiết kế layout phức tạp với cả hàng và cột, trong khi Flexbox là layout một chiều (hàng hoặc cột). Grid được kích hoạt bằng `display: grid` trên phần tử cha, và các con trực tiếp trở thành grid item. Thuộc tính `grid-template-columns` định nghĩa số lượng và kích thước các cột (tương tự `grid-template-rows` cho hàng); giá trị có thể dùng `px`, `%`, `fr`, `auto` hoặc `minmax()`. Đơn vị `fr` đại diện cho một phần của khoảng trống còn lại trong container, ví dụ `grid-template-columns: 1fr 2fr 1fr;` chia container thành 3 cột theo tỉ lệ 1:2:1, và `gap` tạo khoảng cách giữa các hàng và cột.

# Trang 11 — Pseudo-classes & Pseudo-elements

## Pseudo-class khác pseudo-element như thế nào? Cho ví dụ mỗi loại.

Pseudo-class style cho phần tử dựa trên trạng thái của nó, viết bằng một dấu hai chấm, ví dụ `:hover` khi người dùng di chuột qua, `:active` khi phần tử đang được click, `:focus` khi phần tử có focus bàn phím, `:first-child` chọn con đầu tiên và `:nth-child(n)` chọn con thứ n. Pseudo-element style cho một phần cụ thể của phần tử, viết bằng hai dấu hai chấm, ví dụ `::before` và `::after` chèn nội dung vào trước/sau phần tử (dùng thuộc tính `content`), `::first-letter` style cho chữ cái đầu và `::selection` style cho phần text được bôi chọn. Tóm lại theo trang: pseudo-class là trạng thái của phần tử, pseudo-element là một phần của phần tử. Với liên kết, thứ tự pseudo-class nên theo LVHA: `a:link` → `a:visited` → `a:hover` → `a:active`.

# Trang 12 — Transitions, Transforms & Animations

## `transition` khác `animation` trong CSS như thế nào?

Thuộc tính `transition` cho phép thay đổi giá trị thuộc tính một cách mượt mà trong một khoảng thời gian (cú pháp gồm property, duration, timing-function, delay), nhưng nó cần được kích hoạt bởi thay đổi trạng thái như hover hay focus, đi từ trạng thái này sang trạng thái khác và không dùng keyframe — phù hợp cho hiệu ứng hover của nút. Ngược lại, `animation` tạo hiệu ứng dựa trên `@keyframes` với nhiều mốc như 0%, 50%, 100%, có thể chạy tự động, có nhiều keyframe và kiểm soát chuỗi tốt hơn (ví dụ spinner loading), với các thuộc tính như `animation-name`, `animation-duration` và `animation-iteration-count: infinite` để lặp vô hạn. Trang khuyên dùng transition cho thay đổi trạng thái đơn giản và animation cho chuỗi phức tạp. Ngoài ra `transform` cho phép biến đổi phần tử bằng các hàm như `translate()` di chuyển, `rotate()` xoay, `scale()` phóng to/thu nhỏ và `skew()` làm nghiêng.

# Trang 13 — Responsive CSS & Media Queries

## Media query trong CSS dùng để làm gì, và cách tiếp cận mobile-first là gì?

Media query giúp áp dụng style khác nhau tùy điều kiện thiết bị, với cú pháp `@media media-type and (condition) { /* CSS rules */ }`, trong đó điều kiện thường dựa trên `width`, `min-width`, `max-width`, `height` hay `orientation`. Cách tiếp cận mobile-first được trang khuyến nghị: bước 1 viết style cơ bản cho mobile làm mặc định, bước 2 thêm media query dùng `min-width` để nâng cấp dần cho màn hình lớn hơn — ví dụ `@media (min-width: 768px)` cho tablet trở lên và `@media (min-width: 992px)` cho laptop trở lên. Các breakpoint trong trang chỉ là gợi ý (tablet từ 768px, laptop từ 992px, desktop từ 1200px) và nên chọn breakpoint phù hợp với thiết kế của mình. Nhờ responsive design, website hiển thị đẹp trên mọi thiết bị và cải thiện trải nghiệm người dùng.
