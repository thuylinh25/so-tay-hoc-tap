# Bài 1 — Biến và kiểu dữ liệu

## Java là ngôn ngữ static typing nghĩa là gì, và nó có lợi gì trong automation?

Mỗi biến phải khai báo kiểu trước khi dùng, và kiểu đó không đổi được suốt đời biến: đã khai `int soCase = 177;` thì gán `soCase = "180";` sẽ lỗi biên dịch. Cái giá là phải gõ nhiều hơn, nhưng compiler bắt được lỗi sai kiểu ngay lúc build, thay vì để test đang chạy trên máy thật mới phát hiện.

## Bốn kiểu dữ liệu nào phủ khoảng 90% code automation bằng Java, và vì sao String viết hoa còn các kiểu kia viết thường?
<!-- id: bon-kieu-du-lieu-nao-phu-khoang-90-code-automation-va-vi-sao-string-viet-hoa-con -->

Bốn kiểu hay dùng nhất là `int` (số nguyên), `double` (số thực), `boolean` (chỉ `true`/`false`) và `String` (chuỗi ký tự). Java có 8 kiểu nguyên thủy gồm byte, short, int, long, float, double, char, boolean, nhưng trong automation thực tế chỉ cần thêm đôi khi `long` và `char`. String viết hoa vì nó không phải kiểu nguyên thủy mà là một class, còn int, double, boolean là primitive nên viết thường.

## Vì sao đoạn tính tỉ lệ pass `double tiLe = casePass / tongCase * 100;` với casePass = 170, tongCase = 177 lại in ra 0.0, và sửa thế nào?

Vì cả hai toán hạng đều là `int` nên Java thực hiện phép chia số nguyên và cắt bỏ phần thập phân: `170 / 177` ra `0`, rồi `0 * 100` vẫn là `0`. Việc khai báo biến chứa kết quả là `double` không cứu được, vì phép tính bên phải dấu `=` đã xong trước khi gán, và Java tính theo kiểu của toán hạng chứ không theo kiểu của biến chứa. Sửa bằng cách ép kiểu một toán hạng sang double trước khi chia:

```java
double tiLe = (double) casePass / tongCase * 100; // 96.04519774011299
```

## Chia cho 0 trong Java khác nhau thế nào giữa int và double, và ép double về int có làm tròn không?

Với số nguyên, `5 / 0` ném `ArithmeticException` lúc chạy và chương trình dừng; với số thực, `5.0 / 0` cho ra `Infinity` và `0.0 / 0` cho ra `NaN` mà không báo lỗi gì, nên code tính tỉ lệ rất dễ âm thầm ra kết quả sai nếu không kiểm tra mẫu số trước. Còn ép kiểu từ double về int là cắt bỏ phần thập phân chứ không làm tròn: `(int) 96.9` cho `96`; muốn làm tròn thật phải dùng `(int) Math.round(96.9)` cho `97`.

# Bài 2 — String

## String trong Java là immutable — điều này gây ra lỗi im lặng nào rất phổ biến?

Immutable nghĩa là không thể thay đổi String gốc: mọi method như `trim()`, `toLowerCase()`, `concat()` đều trả về một String mới chứ không sửa chuỗi cũ. Lỗi phổ biến là gọi method mà quên gán lại:

```java
String s = " Login Failed ";
s.trim();
System.out.println(s); // vẫn là " Login Failed " — không đổi gì
s = s.trim(); // phải gán lại mới có tác dụng
```

Lỗi này không báo lỗi gì cả, chương trình chỉ đơn giản là không có tác dụng như mong đợi.

## Vì sao so sánh String phải dùng equals() mà không dùng ==, dù có lúc == vẫn cho kết quả đúng?

Vì `==` so sánh địa chỉ — hai biến có trỏ vào cùng một object không — còn `.equals()` so sánh nội dung. Hai literal giống nhau được Java tái sử dụng chung một object trong string pool nên `==` tình cờ ra `true`, nhưng text lấy từ màn hình bằng `getText()` hay tạo bằng `new String(...)` là object khác nên `==` ra `false` dù nội dung giống hệt. Quy tắc an toàn là luôn dùng `.equals()` cho String, kèm các biến thể hữu ích như `equalsIgnoreCase()` và `trim().equals(...)` để bỏ khoảng trắng trước khi so.

## Khi dùng split() để cắt chuỗi trong Java cần lưu ý gì về ký tự đặc biệt, và Integer.parseInt() có rủi ro gì?
<!-- id: khi-dung-split-de-cat-chuoi-can-luu-y-gi-ve-ky-tu-dac-biet-va-parseint-co-rui-ro -->

Tham số của `split()` là regular expression chứ không phải chuỗi thường, nên các ký tự có ý nghĩa đặc biệt trong regex phải escape: `"a.b.c".split(".")` là sai vì dấu chấm nghĩa là "ký tự bất kỳ", phải viết `"a.b.c".split("\\.")`. Còn `Integer.parseInt(s)` sẽ ném `NumberFormatException` lúc chạy nếu chuỗi không phải số, ví dụ dữ liệu đọc từ Excel/JSON bị trống hoặc dính khoảng trắng, nên cần `.trim()` trước khi chuyển đổi.

# Bài 3 — Toán tử và điều kiện

## Short-circuit evaluation là gì và vì sao nó là cách chuẩn để tránh NullPointerException?

Với `&&`, nếu vế trái đã `false` thì Java không chạy vế phải; với `||`, nếu vế trái đã `true` thì vế phải cũng không được chạy. Nhờ vậy mẫu kiểm tra null luôn đặt điều kiện null lên trước:

```java
if (element != null && element.isDisplayed()) { ... }
```

Nếu đảo thứ tự, khi `element` là null thì `element.isDisplayed()` bị gọi và ném NullPointerException. Thứ tự điều kiện ở đây không phải chi tiết vụn mà quyết định code có crash hay không.

## Khi viết chuỗi if / else if / else, thứ tự các điều kiện quan trọng thế nào?

Java kiểm tra từ trên xuống và dừng ở nhánh đúng đầu tiên, nên điều kiện chặt nhất phải đặt trước. Ví dụ phân loại theo tỉ lệ pass: nếu đặt nhánh `>= 80` lên trước nhánh `>= 95` thì nhánh 95 không bao giờ được chạy tới, dù tỉ lệ có cao đến đâu. Ngoài ra điều kiện trong `if` bắt buộc phải là boolean — `if (n)` với `n` là int sẽ lỗi biên dịch — và với biến boolean thì viết trực tiếp `if (daPass)` chứ không viết thừa `if (daPass == true)`.

# Bài 4 — Vòng lặp

## Khi nào dùng while thay cho for, và vòng lặp retry trong automation bắt buộc phải có điều kiện gì?

Dùng `while` khi không biết trước số lần lặp, điển hình là mô hình retry: lặp tới khi thành công nhưng luôn phải có giới hạn số lần thử rõ ràng, ví dụ `while (!thanhCong && soLanThu < 3)`. Thiếu điều kiện thoát kiểu `soLanThu < 3` thì vòng lặp sẽ chạy vô tận nếu thao tác không bao giờ thành công. Còn `for` hợp khi đã biết trước số lần, với ba phần: khởi tạo chạy một lần, điều kiện kiểm tra trước mỗi lần lặp, và bước tăng chạy sau mỗi lần lặp.

## break và continue khác nhau thế nào trong vòng lặp?

`continue` bỏ qua phần còn lại của lần lặp hiện tại và sang lần lặp tiếp theo, còn `break` thoát hẳn khỏi vòng lặp. Ví dụ trong vòng `for` từ 0 đến 9, gặp `i == 3` thì `continue` nên số 3 không được in, gặp `i == 6` thì `break` nên vòng lặp dừng, kết quả in ra là `0 1 2 4 5`.

# Bài 5 — Array

## Array trong Java có những giới hạn và giá trị mặc định nào cần nhớ?

Array có kích thước cố định: đã tạo 3 phần tử thì không thêm được phần tử thứ tư, cần danh sách thay đổi được thì phải dùng ArrayList. Khi tạo bằng `new`, các phần tử mang giá trị mặc định theo kiểu: số nguyên và số thực là `0`, `boolean` là `false`, còn `String` và mọi object là `null` — vì vậy `new String[3]` tạo ra 3 ô null chứ không phải 3 chuỗi rỗng, và gọi method trên các ô đó sẽ ném NullPointerException.

## Lỗi off-by-one kinh điển khi lặp array trong Java là gì, và vì sao in array trực tiếp lại ra ký tự vô nghĩa?
<!-- id: loi-off-by-one-kinh-dien-khi-lap-array-la-gi-va-vi-sao-in-array-truc-tiep-lai-ra -->

Vị trí hợp lệ của array 3 phần tử là 0, 1, 2, và phần tử cuối luôn ở vị trí `length - 1`. Viết điều kiện vòng lặp là `i <= devices.length` sẽ crash ở lần lặp cuối bằng `ArrayIndexOutOfBoundsException`; đúng phải là `i < devices.length`. Còn `System.out.println(devices)` in ra dạng `[Ljava.lang.String;@1b6d3586` vì đó là cách hiển thị mặc định của object array; muốn in nội dung phải dùng `Arrays.toString(devices)`. Lưu ý thêm: `length` của array là thuộc tính không có ngoặc, còn `length()` của String là method có ngoặc.

# Bài 6 — Method

## Một khai báo method trong Java gồm những thành phần nào, và method không trả về giá trị thì khai báo ra sao?

Lấy ví dụ `public static double tinhTiLePass(int soPass, int tongCase)`: `public` là phạm vi truy cập, `static` nghĩa là thuộc về class và không cần tạo object, `double` là kiểu trả về, sau đó là tên method viết camelCase và nên là động từ, rồi danh sách tham số mà mỗi tham số phải khai báo kiểu riêng. Lệnh `return` vừa trả giá trị vừa kết thúc method ngay. Method không trả về gì thì dùng kiểu `void` thay cho kiểu trả về. Nguyên tắc viết method tốt là DRY — code lặp ba lần là dấu hiệu cần tách method — và mỗi method chỉ làm một việc, thường ngắn dưới 20 dòng.

## Overloading là gì và Java phân biệt các method cùng tên dựa vào đâu?

Overloading là việc một class có nhiều method cùng tên nhưng khác danh sách tham số, ví dụ `login(String email, String password)` và `login(String email)` dùng mật khẩu mặc định. Java phân biệt chúng bằng số lượng và kiểu của tham số, không phải bằng kiểu trả về. Mẫu thường gặp trong framework automation là `click(element)` và `click(element, timeout)`, trong đó bản ngắn thường gọi lại bản dài để chỉ có một chỗ chứa logic thật.

## Method static và method không static khác nhau thế nào, và lỗi "non-static cannot be referenced from a static context" sinh ra từ đâu?

Method static thuộc về class, gọi qua tên class như `TestUtils.getTimestamp()` mà không cần tạo object; method không static thuộc về một object cụ thể nên phải tạo object trước rồi gọi qua object đó. Quy tắc chọn: method chỉ nhận input, xử lý và trả output mà không cần dữ liệu riêng của object thì để static (hàm tiện ích), còn method phụ thuộc trạng thái của object như `login()` cần biết driver của page nào thì không static. Vì method static tồn tại khi chưa có object nào, nó không truy cập được biến hay method không static — đó chính là nguồn gốc lỗi biên dịch trên, và cũng là lý do `main` phải là static: Java cần chạy nó khi chưa có object nào tồn tại.

# Bài 7 — Primitive vs Reference

## Biến primitive và biến reference khác nhau thế nào khi gán cho một biến khác?

Biến primitive chứa trực tiếp giá trị, nên gán là sao chép giá trị và hai biến độc lập hoàn toàn: sửa `b` không ảnh hưởng `a`. Biến reference chứa địa chỉ tới object nằm nơi khác trong bộ nhớ, nên gán chỉ sao chép địa chỉ:

```java
int[] x = {1, 2, 3};
int[] y = x; // y trỏ vào CÙNG một array với x
y[0] = 99;
System.out.println(x[0]); // 99
```

Hệ quả là với array, `a == b` và cả `a.equals(b)` đều so địa chỉ và cho `false` với hai array khác nhau dù nội dung giống hệt; muốn so nội dung phải dùng `Arrays.equals(a, b)`.

## Java truyền tham số vào method theo cơ chế nào, và vì sao method sửa được nội dung array nhưng không thay được array của bên gọi?

Java luôn truyền bản sao của giá trị: với primitive, method sửa tham số không ảnh hưởng biến bên ngoài (gán `x = x + 100` trong method thì biến gốc vẫn giữ nguyên). Với reference, cái được sao chép là địa chỉ, nên method sửa nội dung object mà cả hai bên cùng trỏ tới thì bên ngoài thấy thay đổi, ví dụ `arr[0] = 999`. Nhưng nếu method gán `arr = new int[]{7, 8, 9}` thì chỉ có biến cục bộ trỏ sang array mới, biến bên ngoài vẫn trỏ vào array cũ nên không hề bị ảnh hưởng.
