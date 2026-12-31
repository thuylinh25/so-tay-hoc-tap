# Trang 1 — JavaScript là gì và cách chạy

## JavaScript là gì? JavaScript chạy ở đâu và bằng engine nào?

JavaScript là ngôn ngữ lập trình nhẹ, được thông dịch (interpreted) hoặc biên dịch tức thời (just-in-time compiled), có các function hạng nhất (first-class functions). Đây là ngôn ngữ của web, giúp trang web trở nên tương tác và sống động, hoạt động trên mọi trình duyệt hiện đại mà không cần cài đặt, dùng được cho Frontend, Backend (Node.js), Mobile, Desktop và Games. JavaScript chạy trong trình duyệt bằng engine được tích hợp sẵn bên trong, ví dụ V8 (Chrome, Edge, Node.js), SpiderMonkey (Firefox) và JavaScriptCore (Safari).

# Trang 2 — Biến, kiểu dữ liệu và chuyển đổi kiểu

## JavaScript có những kiểu dữ liệu nào? undefined và null khác nhau ra sao?

JavaScript có 8 kiểu dữ liệu, gồm 7 kiểu nguyên thủy là String (dữ liệu văn bản), Number (giá trị số như 42, 3.14), Boolean (đúng hoặc sai), Undefined, Null, BigInt (số nguyên rất lớn), Symbol (giá trị định danh duy nhất), và Object (dữ liệu phức tạp dạng key-value, arrays...). Undefined là biến đã khai báo nhưng chưa được gán giá trị, ví dụ `let x;` cho undefined, còn Null là sự vắng mặt giá trị có chủ đích, gán trực tiếp bằng `null`. Biến được khai báo bằng let, const hoặc var (var đã cũ), và kiểm tra kiểu bằng toán tử typeof — lưu ý `typeof null` trả về "object", một quirk của JavaScript.

## Type coercion (ép kiểu ngầm định) trong JavaScript là gì? Cho ví dụ.

Type coercion là việc JavaScript tự động chuyển đổi kiểu dữ liệu trong một số trường hợp. Ví dụ `"5" + 2` cho kết quả `"52"` kiểu string vì dấu + nối chuỗi, trong khi `"5" - 2` cho 3 kiểu number, và `true + 1` cho 2 kiểu number. Tài liệu cảnh báo cần cẩn thận vì ép kiểu ngầm định có thể gây kết quả bất ngờ; khi cần chuyển đổi tường minh, dùng String()/toString() sang chuỗi, Number()/parseInt()/parseFloat() sang số, Boolean() sang boolean.

# Trang 3 — Toán tử so sánh

## Toán tử == và === trong JavaScript khác nhau thế nào?

Toán tử `==` so sánh bằng thông thường, còn `===` là bằng tuyệt đối (nghiêm ngặt). Ví dụ `5 == "5"` cho true vì chỉ so giá trị sau khi chuyển đổi kiểu, trong khi `5 === "5"` cho false vì khác kiểu dữ liệu (number với string). Tương tự, `!=` là khác và `!==` là khác tuyệt đối, ví dụ `5 !== "5"` cho true.

# Trang 5 — Vòng lặp

## Phân biệt vòng lặp for, while, do...while và for...in, for...of trong JavaScript?

Vòng `for` tốt nhất khi biết trước số lần cần lặp, cú pháp gồm khởi tạo, điều kiện và cập nhật. Vòng `while` dùng khi không biết vòng lặp sẽ chạy bao nhiêu lần, và phải nhớ cập nhật biến đếm nếu không vòng lặp sẽ chạy mãi mãi. Vòng `do...while` chạy code ít nhất một lần rồi mới kiểm tra điều kiện. Còn `for...in` dùng để lặp qua các key của một object, trong khi `for...of` dùng để lặp qua các giá trị của đối tượng có thể lặp (iterable) như arrays, strings, maps, sets.

# Trang 6 — Function

## Function Declaration và Function Expression khác nhau ở điểm nào? Arrow function có đặc điểm gì?

Function Declaration khai báo dạng `function add(a, b) { return a + b; }` và được hoisted, còn Function Expression gán function vào biến, dạng `const multiply = function(a, b) { return a * b; };`, và không được hoisted. Arrow function (ES6) như `const square = (n) => n * n;` có cú pháp ngắn gọn hơn và không có `this` riêng. Ngoài ra function có thể nhận tham số mặc định (default parameters) kiểu ES6, ví dụ `function greet(name = "Guest")`, và dùng `return` để kết thúc function đồng thời gửi giá trị về nơi nó được gọi.

# Trang 7 — Array và các method thường dùng

## Các method thêm và xóa phần tử của array trong JavaScript là gì?

Để thêm phần tử: `push()` thêm (các) phần tử vào cuối array, `unshift()` thêm vào đầu, và `splice()` thêm/xóa phần tử ở vị trí bất kỳ. Để xóa phần tử: `pop()` xóa phần tử cuối, `shift()` xóa phần tử đầu, ví dụ `arr.splice(1, 1)` xóa một phần tử tại index 1. Các giá trị trong array được lưu theo thứ tự có index, và index bắt đầu từ 0, với `length` trả về số phần tử của array.

# Trang 8 — Object và object methods

## Object trong JavaScript là gì? Truy cập thuộc tính bằng dot notation và bracket notation khác nhau thế nào?

Object là một tập hợp các cặp key-value, trong đó key (thuộc tính) là string (hoặc Symbol) và value có thể là bất kỳ kiểu dữ liệu nào. Truy cập bằng dot notation như `person.name` dùng khi đã biết key, còn bracket notation như `person["name"]` hoặc `person[key]` dùng khi key là biến hoặc có ký tự đặc biệt. Thuộc tính của object có thể được thêm (`person.city = "Pune"`), cập nhật (`person.age = 29`) và xóa (`delete person.email`) bất cứ lúc nào.

# Trang 10 — DOM Manipulation

## DOM là gì? Các cách chọn phần tử trong DOM gồm những method nào?

DOM (Document Object Model) biểu diễn cấu trúc của một tài liệu HTML, và JavaScript có thể truy cập, cập nhật nội dung, cấu trúc và style của trang thông qua DOM. Các method chọn phần tử gồm: `getElementById()` chọn theo id và trả về một phần tử, `getElementsByClassName()` và `getElementsByTagName()` trả về HTMLCollection, `querySelector()` chọn phần tử khớp đầu tiên và trả về một phần tử, còn `querySelectorAll()` chọn tất cả phần tử khớp và trả về NodeList. Sau khi chọn, có thể thay đổi nội dung bằng innerHTML, textContent hoặc innerText.

# Trang 11 — Event và event handling

## Event trong JavaScript là gì? Thêm event listener bằng cách nào và event object chứa thông tin gì?

Event là điều gì đó xảy ra trong trình duyệt mà JavaScript có thể phản hồi, ví dụ click, nhấn phím (key press), di chuyển chuột (mouse move) hay load trang. Ta thêm listener bằng cú pháp `element.addEventListener('event', callback)`, trong đó callback là function chạy khi sự kiện xảy ra, và có thể thêm nhiều listener cho cùng một sự kiện. Khi sự kiện xảy ra, một event object được truyền vào callback function, chứa các thuộc tính hữu ích như event.type, event.target (phần tử đã kích hoạt sự kiện), event.currentTarget (phần tử được gắn listener) và event.clientX/clientY (tọa độ chuột).

# Trang 13 — Closures

## Closure trong JavaScript là gì và dùng để làm gì?

Closure là một function “nhớ” các biến từ scope bên ngoài (enclosing) của nó, ngay cả sau khi function bên ngoài đã chạy xong; function bên trong có quyền truy cập biến, tham số và function của function bên ngoài. Closures giúp tạo dữ liệu riêng tư (private) và duy trì trạng thái, ví dụ bộ đếm createCounter() giữ biến count tăng dần qua mỗi lần gọi, hay bankAccount() giấu biến balance để chỉ truy cập được qua các method deposit() và getBalance().

# Trang 14 — Asynchronous JavaScript, Promise và Async/Await

## Promise trong JavaScript là gì? Async/Await khác gì so với Promise thuần?

Promise là một object đại diện cho kết quả cuối cùng (thành công hoặc thất bại) của một thao tác bất đồng bộ. Promise có ba trạng thái: Pending, Fulfilled và Rejected, và khi đã settled thì không thể đổi trạng thái; ta dùng then() khi thành công, catch() khi thất bại và finally() luôn luôn chạy. Async/Await là cú pháp “đường” (syntactic sugar) của Promises, giúp code bất đồng bộ trông và hoạt động giống code đồng bộ, dễ đọc và dễ viết hơn; function khai báo async luôn trả về một Promise, await chỉ dùng được trong function async, và lỗi được xử lý gọn bằng try...catch.
