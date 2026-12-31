# Trang 1 — Giới thiệu và cấu trúc chương trình C

## Ngôn ngữ C là gì và có những đặc điểm nào?

C là một ngôn ngữ lập trình đa dụng, theo hướng thủ tục (procedural), được Dennis Ritchie phát triển vào năm 1972 tại Bell Labs. Đặc điểm của C gồm: đơn giản và dễ học, portable (có thể biên dịch trên nhiều nền tảng), là ngôn ngữ bậc trung (hỗ trợ cả lập trình bậc cao và bậc thấp), nhanh và hiệu quả, modular (hỗ trợ functions) và hỗ trợ thư viện phong phú.

## Cấu trúc một chương trình C gồm những phần nào? Hàm main() có vai trò gì?

Một chương trình C gồm các phần: Documentation Section (chú thích), Link Section (chỉ thị tiền xử lý `#include`), Definition Section (`#define`...), Global Declaration Section (biến toàn cục), hàm main() và các hàm do người dùng định nghĩa (User Defined Functions). Chương trình bắt đầu chạy từ hàm main(), và mọi chương trình C đều phải có hàm main(); ví dụ cơ bản là `#include <stdio.h>` rồi `int main() { printf("Hello, World!"); return 0; }`, trong đó `return 0;` là trạng thái thoát.

# Trang 2 — Biến và kiểu dữ liệu

## Biến trong C là gì? Các kiểu dữ liệu cơ bản và ký hiệu định dạng của chúng?

Biến là một vùng nhớ được đặt tên, dùng để lưu trữ dữ liệu, và giá trị lưu trong biến có thể thay đổi trong quá trình thực thi chương trình; khai báo theo dạng `data_type variable_name;` và phải luôn khai báo trước khi sử dụng. Các kiểu cơ bản gồm: int (4 byte, ký hiệu `%d`), float (4 byte, `%f`), double (8 byte, `%lf`), char (1 byte, `%c`) và void (0 byte, không có giá trị). Ngoài ra còn kiểu dẫn xuất như Array, Pointer, Structure, Union và các bộ điều chỉnh kiểu short, long, signed, unsigned.

# Trang 3 — Hằng số, từ khóa và định danh

## Quy tắc đặt định danh (identifier) trong C là gì?

Định danh là tên do người dùng đặt để xác định biến, hàm, mảng, cấu trúc hoặc thành phần khác do người dùng định nghĩa. Quy tắc: định danh có thể chứa chữ cái (a–z, A–Z), chữ số (0–9) và dấu gạch dưới (_); phải bắt đầu bằng chữ cái hoặc dấu gạch dưới, không được bắt đầu bằng chữ số; không cho phép ký tự đặc biệt trừ dấu gạch dưới; không được trùng với từ khóa; và C phân biệt chữ hoa/thường nên age, Age và AGE là khác nhau. Ví dụ hợp lệ: age, _value, total_sum, mark1; không hợp lệ: 2value (bắt đầu bằng chữ số), total-sum (ký tự không hợp lệ), int (là từ khóa).

# Trang 4 — Nhập và xuất dữ liệu

## Các hàm nhập dữ liệu trong C gồm những hàm nào? Vì sao nên dùng fgets() thay cho gets()?

Các hàm nhập gồm: `scanf()` đọc dữ liệu có định dạng theo dạng `scanf("format", &var);`, `getchar()` đọc một ký tự, `getch()` đọc một ký tự mà không cần nhấn Enter, `gets()` đọc một dòng (chuỗi) và `fgets()` đọc một dòng an toàn theo dạng `fgets(str, n, stdin);`. Hàm gets() không an toàn vì không giới hạn số ký tự đọc vào, nhập dài hơn mảng là tràn bộ đệm; nó đã bị loại khỏi chuẩn C11, nên thay bằng fgets() vì có tham số `n` giới hạn độ dài. Lưu ý khi dùng scanf() phải dùng dấu & trước tên biến thường (int, float, char...), riêng mảng ký tự đọc bằng `%s` thì không cần &; với `%s`, scanf() dừng đọc khi gặp khoảng trắng (space, tab, xuống dòng).

# Trang 5 — Toán tử và biểu thức

## Toán tử trong C gồm những loại nào? Độ ưu tiên toán tử được xét ra sao?

Toán tử là các ký hiệu đặc biệt dùng để thực hiện phép toán trên các toán hạng (biến, hằng số, biểu thức...). Các loại gồm: toán tử số học (+, −, *, /, %), quan hệ (==, !=, >, <, >=, <=), logic (&&, ||, !), gán (=, +=, −=, *=, /=, %=), tăng/giảm (++, −−), bitwise (&, |, ^, ~, <<, >>), điều kiện/ba ngôi (?:) và toán tử đặc biệt (sizeof, &, *). Về độ ưu tiên, cao nhất là `() [] -> .`, tiếp đến các toán tử một ngôi, rồi `* / %` cao hơn `+ -`, còn toán tử gán và dấu phẩy ở mức thấp nhất; có thể dùng dấu ngoặc đơn để thay đổi thứ tự tính toán.

## Toán tử tăng tiền tố (++a) và hậu tố (a++) khác nhau thế nào?

Cả hai đều là toán tử tăng một đơn vị nhưng khác thời điểm dùng giá trị. Với a++ (hậu tố), giá trị được dùng là giá trị cũ rồi biến mới tăng, ví dụ a = 7 thì a++ cho giá trị dùng là 7 và a thành 8. Với ++a (tiền tố), biến tăng trước rồi mới dùng giá trị mới, ví dụ a thành 9 và giá trị dùng là 9. Lỗi thường gặp là dùng dấu = thay vì == trong điều kiện.

# Trang 6 — Câu lệnh điều kiện

## Trong C có những loại câu lệnh điều kiện nào và dùng khi nào?

Điều kiện trong C được tính là 0 (false) hoặc khác 0 (true). Các loại câu lệnh điều kiện gồm: `if` dùng cho một điều kiện duy nhất, thực thi khối lệnh nếu điều kiện đúng; `if-else` dùng cho hai khả năng, thực thi một khối nếu đúng và khối còn lại nếu sai; chuỗi `if-else if` dùng để kiểm tra nhiều điều kiện; `if lồng nhau` là một câu lệnh if nằm bên trong khối if hoặc else khác, dùng cho điều kiện bên trong điều kiện; và `switch` dùng khi một biến được so sánh với nhiều giá trị hằng số.

# Trang 7 — Vòng lặp và điều khiển vòng lặp

## Phân biệt vòng for, while và do-while trong C? Các câu lệnh break, continue, goto, return dùng để làm gì?

Vòng `for` dùng khi biết trước số lần lặp, cú pháp `for (initialization; condition; update)`. Vòng `while` dùng khi không biết trước số lần lặp và số lần lặp có thể bằng 0 vì điều kiện được kiểm tra trước. Vòng `do-while` dùng khi khối lệnh phải chạy ít nhất một lần, vì lệnh chạy trước rồi điều kiện mới được kiểm tra ở cuối. Về điều khiển vòng lặp: `break` dừng vòng lặp ngay lập tức, `continue` bỏ qua lần lặp hiện tại và tiếp tục lần kế, `goto` nhảy đến nhãn trong chương trình (cần cẩn thận khi dùng), còn `return` thoát khỏi hàm hiện tại.

# Trang 8 — Hàm và tham số

## Hàm trong C gồm những thành phần nào? Khai báo hàm (prototype) khác định nghĩa hàm ra sao?

Hàm là một khối lệnh thực hiện một nhiệm vụ cụ thể, giúp chia chương trình lớn thành các module nhỏ hơn, với các thành phần: kiểu trả về (return_type), tên hàm (function_name), danh sách tham số (parameter_list) và thân hàm chứa các lệnh cùng `return value;` nếu kiểu trả về không phải void. Khai báo hàm (prototype) chỉ cho trình biên dịch biết về hàm, viết dạng `return_type function_name(type1, type2, ...);` ví dụ `int add(int, int);`. Định nghĩa hàm mới chứa phần thân thực sự của hàm, ví dụ thân của add() tính tổng và return kết quả.

## Truyền tham số theo giá trị và theo tham chiếu trong C khác nhau thế nào?

Truyền theo giá trị (Call by Value) truyền một bản sao của giá trị, nên thay đổi trong hàm không ảnh hưởng đến giá trị gốc — đây là cách mặc định trong C. Truyền theo tham chiếu (Call by Reference, dùng con trỏ) truyền địa chỉ của biến, nên thay đổi trong hàm sẽ ảnh hưởng đến giá trị gốc. C chỉ hỗ trợ sẵn truyền theo giá trị; để truyền theo tham chiếu phải dùng con trỏ với toán tử & và *.

# Trang 9 — Mảng

## Mảng trong C là gì? Nêu các điểm quan trọng và lỗi thường gặp khi dùng mảng.

Mảng là tập hợp các phần tử có cùng kiểu dữ liệu, được lưu trữ tại các vị trí bộ nhớ liên tiếp nhau, dùng để lưu nhiều giá trị dưới một tên duy nhất, khai báo dạng `data_type array_name[size];` ví dụ `int arr[5];`. Các điểm quan trọng: chỉ số mảng luôn bắt đầu từ 0 và phải nằm trong khoảng 0 đến size−1; kích thước mảng phải là hằng số, biết trước khi biên dịch; tên mảng đại diện cho địa chỉ cơ sở (địa chỉ của arr[0]); và mảng được truyền vào hàm theo tham chiếu (địa chỉ). Lỗi thường gặp gồm truy cập mảng với chỉ số ngoài phạm vi, sử dụng phần tử chưa được khởi tạo và quên kích thước mảng gây tràn bộ đệm.
