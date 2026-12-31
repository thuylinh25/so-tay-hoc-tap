# Bài 1 — HTML và cây DOM

## Một thẻ HTML gồm những thành phần nào, và đâu là nguyên liệu để viết locator?

Một thẻ HTML gồm: tên thẻ (tag) như `input`, các thuộc tính (attribute) dạng tên="giá trị" như `type="email"`, `name="email"`, `class="field required"`, và nếu là thẻ có nội dung thì có text bên trong cùng thẻ đóng, ví dụ nút có text "Đăng nhập". Bốn thứ đó — tag, attribute, text, và vị trí trên cây — là toàn bộ nguyên liệu để viết locator.

## DOM là gì, và các thuật ngữ cha, con, tổ tiên, hậu duệ, anh em nghĩa là gì?

DOM là cây được tạo thành khi các thẻ HTML lồng vào nhau. Cha (parent) là thẻ bao ngoài trực tiếp, con (child) là thẻ nằm bên trong trực tiếp, tổ tiên (ancestor) là mọi thẻ bao ngoài ở bất kỳ tầng nào, hậu duệ (descendant) là mọi thẻ bên trong ở bất kỳ tầng nào, và anh em (siblings) là các thẻ cùng một cha. Selector thực chất là đường chỉ tới một nút trên cây này.

## Ba thuộc tính quan trọng nhất khi viết locator là gì, và thuộc tính nào là lý tưởng nhất cho test?

- `id`: theo chuẩn HTML là duy nhất trên toàn trang, nên có id ổn định thì đó gần như luôn là locator tốt nhất; nhưng nhiều trang không có id, hoặc id sinh tự động thì vô dụng.
- `class`: dùng cho CSS, không duy nhất, và một phần tử có thể có nhiều class cách nhau bằng khoảng trắng — ví dụ `class="field required"` là hai class riêng biệt `field` và `required`, không phải một class tên là "field required".
- `data-testid` (hoặc `data-test`, `data-qa`): thuộc tính dev thêm vào chỉ để test dùng, là locator lý tưởng vì không dùng cho CSS nên không ai sửa khi đổi giao diện.

# Bài 2 — DevTools: vòng phản hồi 2 giây

## Kiểm tra selector trong tab Elements thế nào, và con số kết quả khớp cho biết điều gì?

Mở F12 vào tab Elements, bấm Ctrl+F (Cmd+F trên Mac) rồi gõ selector: Chrome tô sáng các phần tử khớp và hiện dạng 1/3, nghĩa là đang ở kết quả 1 trong 3 phần tử khớp. Con số đó là thông tin quan trọng nhất: locator dùng cho findElement phải cho ra đúng 1/1. Nếu ra 1/5, Selenium sẽ lấy phần tử đầu tiên — có thể đúng, có thể sai, và sẽ sai vào lúc dev thêm một phần tử mới.

## `$$()` và `$x()` trong Console khác nhau thế nào?

Trong tab Console, `$$("input.field")` trả về mảng các phần tử khớp với CSS selector, và thêm `.length` để đếm số lượng — đây là con số cần nhìn. `$$` chính là `document.querySelectorAll` viết ngắn. Còn `$x("//input[@type='email']")` dùng cho XPath. So với Ctrl+F, cách này chính xác hơn vì thấy được từng phần tử trả về, và hover vào kết quả thì Chrome tô sáng phần tử đó trên trang.

## Vì sao phần tử đã tìm thấy bằng selector vẫn có thể không click được?

Vì phần tử ẩn vẫn nằm trong DOM và vẫn khớp selector. Ví dụ một modal bị ẩn bằng `display: none` vẫn chứa các nút của nó, nên selector vẫn đếm thấy chúng. Trong Selenium, findElement tìm thấy phần tử đó nhưng `click()` sẽ ném `ElementNotInteractableException`. Rất nhiều test fail vì lý do này: selector đúng số lượng nhưng trúng phần tử đang ẩn.

# Bài 3 — Bốn mẫu CSS cốt lõi

## Bốn mẫu CSS selector cốt lõi là gì?

- `#giaTri` chọn theo id, ví dụ `#login-box` là phần tử có id là login-box.
- `.giaTri` chọn theo class, ví dụ `.btn-primary` là mọi phần tử có class btn-primary.
- `tag` chọn theo tên thẻ, ví dụ `input` là mọi thẻ input.
- `[attr='giaTri']` chọn theo thuộc tính bất kỳ, ví dụ `[type='email']` là mọi phần tử có type là email.

Cần nhớ: `#` là id, `.` là class — hai ký hiệu sẽ gặp hàng nghìn lần khi làm automation.

## Viết liền các điều kiện trong CSS selector nghĩa là gì, và khoảng trắng nguy hiểm ra sao?

Viết liền, không có khoảng trắng giữa các phần, nghĩa là mọi điều kiện áp lên cùng một phần tử: `input.field` là thẻ input và có class field, `.field.required` là phần tử có cả hai class, và có thể ghép bao nhiêu điều kiện cũng được. Ngược lại, `.field required` có khoảng trắng sẽ bị hiểu thành "thẻ tên required nằm bên trong phần tử có class field" — không có thẻ HTML nào tên là required nên ra 0 kết quả. Khoảng trắng trong CSS selector không bao giờ vô nghĩa, nó luôn là toán tử quan hệ.

## Các biến thể match thuộc tính `^=`, `$=`, `*=` dùng khi nào, và cần cẩn thận gì với `*=`?

- `[data-testid]` chỉ cần có thuộc tính, giá trị gì cũng được.
- `[type='email']` khớp bằng chính xác.
- `[data-testid^='view-']` khớp giá trị bắt đầu bằng "view-".
- `[data-testid$='-TC001']` khớp giá trị kết thúc bằng chuỗi đó.
- `[class*='btn']` khớp giá trị chứa chuỗi "btn" ở bất kỳ đâu.

Hai ký hiệu `^` và `$` rất hữu ích khi giá trị thuộc tính có phần cố định và phần thay đổi, như id sinh tự động. Nhưng phải cẩn thận với `*=`: nó khớp chuỗi con chứ không khớp cả class, nên `[class*='btn']` khớp cả `class="btn danger outline"` lẫn `class="submit-btn-wrapper"`, dù phần tử sau không hề có class tên là `btn`.

# Bài 4 — Quan hệ trên cây

## Bốn toán tử quan hệ trong CSS selector là gì?

- Khoảng trắng (descendant): phần tử nằm bên trong, bao nhiêu tầng cũng được.
- `>` (child): con trực tiếp, đúng một tầng.
- `+` (adjacent sibling): anh em ngay sau.
- `~` (general sibling): mọi anh em phía sau.

Chỗ cần cẩn thận nhất là `>`: nó chỉ đi đúng một tầng, ví dụ `.bug-list > .badge` ra 0 vì badge là cháu của ul chứ không phải con. Nếu không chắc cấu trúc, dùng khoảng trắng sẽ an toàn hơn.

## Khi viết CSS selector, kỹ thuật thu hẹp phạm vi bằng phần tử tổ tiên là gì, và vì sao không nên thêm quá nhiều tầng?
<!-- id: ky-thuat-thu-hep-pham-vi-bang-to-tien-la-gi-va-vi-sao-khong-nen-them-qua-nhieu-t -->

Đây là kỹ thuật dùng nhiều nhất trong thực tế: thêm một tổ tiên có id ổn định ở đầu selector, ví dụ chọn email trong form login thay vì email ở bất kỳ đâu trên trang. Nó giúp locator vừa rõ ràng vừa tránh trùng với phần tử tương tự ở nơi khác. Nhưng đừng thêm quá nhiều tầng, vì mỗi tầng là một điểm có thể hỏng khi dev sửa layout.

# Bài 5 — Lọc theo vị trí và chuỗi con

## `nth-child(n)` đếm thế nào, và khác `nth-of-type(n)` ở đâu?

`nth-child(n)` đếm từ 1, không phải từ 0 như mảng trong Java. Nó nghĩa là "phần tử con thứ n của cha nó" và tính mọi con, không riêng loại thẻ đang chọn: `p:nth-child(2)` chỉ chọn được thẻ p nếu nó đúng là con thứ 2, còn nếu con thứ 2 là thẻ khác thì ra 0. Muốn chọn "thẻ p thứ 2 trong số các thẻ p" thì phải dùng `p:nth-of-type(2)`.

## `:not()` và `:has()` trong CSS selector dùng để làm gì?

`:not()` dùng để loại trừ mà không cần liệt kê, ví dụ chọn các nút không phải nút primary, hoặc các bug item không có `data-severity='minor'`. `:has()` là khả năng "đi lên cha" duy nhất của CSS hiện đại: nó chọn phần tử dựa vào con bên trong, ví dụ chọn hàng nào chứa ô có kết quả fail. `:has()` chạy trên các trình duyệt mới và Selenium truyền selector xuống cho browser xử lý nên dùng được trong code thật, nhưng nếu môi trường chạy browser cũ thì XPath vẫn chắc chắn hơn.

## CSS selector có ba giới hạn nào khiến chúng ta buộc phải học XPath?

- Không chọn được theo text: CSS chuẩn không có `:contains()`.
- Không đi lên cha được, ngoại trừ `:has()`.
- Không lùi về anh em phía trước được: chỉ có `+` và `~` đi về phía sau.

Ba giới hạn này là toàn bộ lý do Bài 6 về XPath tồn tại.

# Bài 6 — XPath

## Khi nào nên dùng XPath thay vì CSS?

Nguyên tắc là mặc định dùng CSS, chỉ chuyển sang XPath khi cần một trong ba việc CSS không làm được: chọn theo text, đi lên cha, hoặc lùi về anh em phía trước. CSS được ưu tiên vì ngắn hơn, dễ đọc hơn và dễ bảo trì khi phải quản lý hàng trăm locator. Trong cú pháp XPath, `//` nghĩa là tìm ở bất kỳ đâu trở xuống, `/` là con trực tiếp, và `@` đứng trước tên thuộc tính.

## Vì sao `//li[text()='Login sai']` có thể không khớp dù text đó hiện rõ trên trang?

Vì `text()` chỉ lấy text node trực tiếp của phần tử, còn dấu `.` lấy toàn bộ text kể cả của các thẻ con. Trong ví dụ, chữ "Login sai" nằm trong thẻ `span` con của `li`, nên nó không phải text trực tiếp của `li` và `text()` không khớp; muốn khớp phải dùng `contains(.,'Login sai')`. Khi selector theo text không hoạt động dù text rõ ràng đúng, đây là nguyên nhân số một. Ngoài ra, `normalize-space()` thường là lựa chọn tốt nhất khi khớp text vì nó bỏ khoảng trắng đầu/cuối và gộp các khoảng trắng liên tiếp.

## `//input[2]` và `(//input)[2]` khác nhau thế nào?

`//input[2]` không phải "input thứ 2 trên trang" — nó nghĩa là "input nào là con thứ 2 loại input của cha nó", nên có thể ra nhiều phần tử hoặc không ra gì. `(//input)[2]` mới là "input thứ 2 trên toàn bộ kết quả", nhờ cặp ngoặc bọc toàn bộ biểu thức trước khi đánh số. XPath cũng đếm từ 1 giống `nth-child`.

## Vì sao không bao giờ nên dùng XPath tuyệt đối?

XPath tuyệt đối bắt đầu từ gốc cây như `/html/body/main/section[1]/form/input[2]` phụ thuộc hoàn toàn vào cấu trúc trang: dev chỉ cần thêm một thẻ div bọc ngoài là toàn bộ locator hỏng. Đây chính là thứ chức năng "Copy full XPath" của Chrome tạo ra. Thay vào đó, luôn bắt đầu bằng `//` kèm một điều kiện về thuộc tính hoặc text.

# Bài 7 — Locator ổn định

## Thứ tự ưu tiên để viết một locator ổn định là gì?

1. `data-testid` — dev thêm riêng cho test, không ai sửa nó khi đổi giao diện, tốt nhất.
2. Id ổn định — phải kiểm tra xem có phải id sinh tự động không, dạng hash thì không dùng được.
3. Thuộc tính có ý nghĩa chức năng như `name`, `type`, `placeholder`, `aria-label` — đổi chúng thì chức năng cũng đổi, nên tương đối bền.
4. Text qua XPath — bền về cấu trúc nhưng hỏng khi đổi ngôn ngữ hoặc sửa câu chữ, cần cẩn thận với app đa ngôn ngữ.
5. Class có ý nghĩa, ví dụ `.login-form` hay `.btn-primary`.
6. Vị trí như `nth-child` hay chỉ số XPath — chỉ dùng khi hết cách, thêm một phần tử là hỏng.
7. XPath tuyệt đối — không bao giờ dùng.

# Bài 8 — Bốn ca đặc biệt

## Bốn ca đặc biệt nào khiến locator đúng vẫn không thao tác được với phần tử?

- iframe: nó nhúng một document hoàn toàn khác, selector của trang ngoài không thấy được bên trong; dấu hiệu là Ctrl+F trong Elements tìm thấy phần tử nhưng code báo NoSuchElementException, và với Selenium phải `switchTo().frame(...)` trước rồi `switchTo().defaultContent()` khi xong.
- Shadow DOM: web component có DOM riêng bị đóng kín, cả CSS lẫn XPath đều không xuyên qua được, cần `getShadowRoot()` hoặc JavaScript.
- Phần tử ẩn: vẫn nằm trong DOM và khớp selector nhưng không click được.
- Flutter Web: thường render bằng CanvasKit, vẽ toàn bộ giao diện lên một thẻ canvas duy nhất nên không có thẻ input hay button để viết selector; khi nhận yêu cầu automation cho web app Flutter, việc đầu tiên là mở DevTools xem DOM có phần tử thật hay chỉ có canvas, vì câu trả lời quyết định chọn công cụ nào.
