# Trang 1 — Giới thiệu về HTML

## HTML là gì, và HTML có phải là ngôn ngữ lập trình không?

HTML (HyperText Markup Language) là ngôn ngữ đánh dấu tiêu chuẩn được dùng để tạo cấu trúc của các trang web và cho trình duyệt biết nội dung nào cần hiển thị. Trang ghi rõ HTML không phải là ngôn ngữ lập trình. HTML hoạt động cùng CSS và JavaScript để xây dựng website, và HTML5 là phiên bản mới nhất.

## Trong cấu trúc tài liệu HTML cơ bản, mỗi phần `<!DOCTYPE html>`, `<head>` và `<body>` có vai trò gì?

`<!DOCTYPE html>` báo cho trình duyệt biết đây là tài liệu HTML5, và `<html>` là phần tử gốc của trang. Phần `<head>` chứa thông tin meta về tài liệu (không hiển thị trên trang), gồm `<meta charset="UTF-8">` để định nghĩa bảng mã ký tự và `<title>` để đặt tiêu đề hiển thị trên tab trình duyệt. Phần `<body>` chứa toàn bộ nội dung hiển thị của trang web, ví dụ thẻ `<h1>` cho tiêu đề và `<p>` cho đoạn văn bản.

# Trang 2 — Thẻ & phần tử HTML

## Phân biệt phần tử block và phần tử inline trong HTML, cho ví dụ mỗi loại. Thẻ tự đóng là gì?

Phần tử block chiếm toàn bộ chiều rộng và bắt đầu ở dòng mới, ví dụ `<div>`, `<p>`, `<h1>`, `<ul>`, `<li>`. Phần tử inline chỉ chiếm chiều rộng cần thiết và không bắt đầu ở dòng mới, ví dụ `<span>`, `<a>`, `<strong>`, `<img>`. Một số thẻ không có thẻ đóng được gọi là thẻ tự đóng (self-closing), như `<br>` để ngắt dòng, `<hr>` kẻ đường ngang, `<img>` hình ảnh và `<input>` ô nhập liệu.

# Trang 3 — Thuộc tính HTML (Attributes)

## Thuộc tính HTML được viết như thế nào? Phân biệt `id` và `class`, và thuộc tính boolean là gì?

Thuộc tính cung cấp thông tin bổ sung về phần tử, được viết trong thẻ mở dưới dạng cặp `name="value"`, ví dụ `<a href="https://example.com" target="_blank">`. Thuộc tính `id` là định danh duy nhất cho một phần tử, còn `class` định nghĩa tên lớp dùng chung để style hoặc xử lý bằng JavaScript. Thuộc tính boolean không có giá trị — chỉ cần nó xuất hiện là đã đại diện cho "true", ví dụ `checked` trong `<input type="checkbox" checked>`, ngoài ra còn có `disabled`, `required`, `readonly`.

# Trang 4 — Văn bản & định dạng HTML

## Có bao nhiêu cấp heading trong HTML, và thẻ `<b>` khác thẻ `<strong>` ở điểm nào?

HTML có 6 cấp heading, từ `<h1>` là tiêu đề lớn nhất đến `<h6>` là nhỏ nhất, và trang khuyên dùng heading theo đúng thứ tự cấp bậc. Thẻ `<b>` chỉ làm chữ đậm về mặt hiển thị, trong khi `<strong>` thể hiện văn bản quan trọng về mặt ngữ nghĩa. Tương tự, `<i>` chỉ làm chữ nghiêng về hiển thị, còn `<em>` là văn bản nhấn mạnh có ngữ nghĩa.

# Trang 5 — Liên kết & điều hướng HTML

## Thẻ `<a>` dùng để làm gì? Thuộc tính `target="_blank"` và liên kết neo `href="#id"` hoạt động ra sao?

Thẻ `<a>` định nghĩa một hyperlink để liên kết từ trang này sang trang khác, với thuộc tính `href` chỉ định URL đích, ví dụ `<a href="about.html">About Us</a>` là liên kết tương đối trong cùng website. Thuộc tính `target="_blank"` mở liên kết trong tab hoặc cửa sổ mới, còn mặc định `_self` mở trong cùng tab. Liên kết neo dùng `href="#about"` sẽ cuộn trang đến phần tử có `id="about"`, tức dùng `id` để định nghĩa phần đích.

# Trang 6 — Hình ảnh trong HTML

## Thẻ `<img>` cần những thuộc tính nào, và `loading="lazy"` có tác dụng gì?

Thẻ `<img>` là thẻ rỗng (tự đóng) dùng để nhúng hình ảnh, trong đó `src` chỉ định đường dẫn đến ảnh và `alt` cung cấp text thay thế cho ảnh — cả hai đều bắt buộc theo bảng trong trang; `width` và `height` đặt kích thước nhưng không bắt buộc. Thuộc tính `loading="lazy"` giúp cải thiện tốc độ tải trang vì trình duyệt chỉ tải ảnh khi nó sắp xuất hiện trong khung nhìn. Khi cần nhóm ảnh kèm chú thích, trang dùng `<figure>` với `<figcaption>` để ghi chú thích cho ảnh.

# Trang 7 — Danh sách HTML

## HTML có những loại danh sách nào, và mỗi loại dùng khi nào?

HTML hỗ trợ 3 loại danh sách. `<ul>` là danh sách không thứ tự, hiển thị dấu chấm đầu dòng, dùng khi thứ tự không quan trọng. `<ol>` là danh sách có thứ tự, hiển thị số hoặc chữ (có thể đặt `type`, `start` để bắt đầu đánh số từ một số, và `reversed` để đảo ngược thứ tự), dùng khi thứ tự quan trọng. `<dl>` là danh sách mô tả dùng cho thuật ngữ và mô tả của chúng, gồm `<dt>` cho thuật ngữ và `<dd>` cho phần mô tả; mọi mục trong `ul`/`ol` đều được viết bằng thẻ `<li>`.

# Trang 8 — Bảng HTML (Tables)

## Một bảng HTML cơ bản gồm những thẻ nào? `colspan` và `rowspan` khác nhau thế nào?

Bảng được tạo bằng thẻ `<table>` để tổ chức dữ liệu theo hàng và cột. Trong bảng, `<tr>` định nghĩa một hàng, `<th>` định nghĩa ô header và `<td>` định nghĩa ô dữ liệu; `<thead>`, `<tbody>`, `<tfoot>` lần lượt nhóm nội dung header, phần thân dữ liệu và footer, còn `<caption>` thêm tiêu đề/chú thích cho bảng và đặt ngay sau `<table>`. Thuộc tính `colspan` gộp một ô trải trên nhiều cột (gộp cột), còn `rowspan` gộp một ô trải trên nhiều hàng (gộp hàng).

# Trang 9 — Form trong HTML

## Trong form HTML, input kiểu `radio` khác kiểu `checkbox` ở điểm nào?

Input kiểu `radio` cho phép chọn một trong nhiều lựa chọn (một lựa chọn duy nhất), ví dụ các radio chọn giới tính cùng mang `name="gender"` nên chỉ chọn được một giá trị. Input kiểu `checkbox` cho phép chọn nhiều lựa chọn cùng lúc, ví dụ các checkbox sở thích cùng `name="hobby"` có thể tích chọn nhiều mục. Cả hai đều là các kiểu của thẻ `<input>` — phần tử form được dùng nhiều nhất, bên cạnh `text`, `email`, `password`, `number`, `date`, `file`, `submit` và `reset`.

# Trang 10 — HTML APIs

## `localStorage` và `sessionStorage` khác nhau như thế nào?

Cả hai đều là API lưu trữ dữ liệu phía trình duyệt với các thao tác như `setItem`, `getItem`, `removeItem` và `clear`. Điểm khác nhau là `localStorage` lưu dữ liệu không có thời hạn (lưu vĩnh viễn), phù hợp để lưu tùy chọn người dùng, theme, ngôn ngữ. Ngược lại, `sessionStorage` giống `localStorage` nhưng dữ liệu bị xóa khi tab đóng, nên phù hợp cho dữ liệu chỉ trong phiên hiện tại như giỏ hàng. Trang cũng lưu ý một số API cần HTTPS để hoạt động đúng.

# Trang 11 — Phần tử ngữ nghĩa HTML

## Phần tử ngữ nghĩa (semantic) trong HTML là gì, và dùng chúng mang lại lợi ích gì so với chỉ dùng `<div>`?

Phần tử ngữ nghĩa mô tả rõ ràng ý nghĩa của chúng cho cả trình duyệt và lập trình viên, ví dụ `<header>` cho nội dung giới thiệu/điều hướng, `<nav>` cho tập hợp liên kết điều hướng, `<main>` cho nội dung chính (duy nhất của trang), `<section>` cho một phần nội dung theo chủ đề, `<article>` cho nội dung độc lập và `<footer>` cho phần cuối. Dùng phần tử ngữ nghĩa giúp cải thiện khả năng truy cập (screen reader, công nghệ hỗ trợ), SEO tốt hơn vì công cụ tìm kiếm hiểu nội dung, và code sạch hơn, dễ đọc, dễ bảo trì. Cách cũ dùng toàn `<div>` kèm class như `class="header"` không mang ý nghĩa như vậy.
