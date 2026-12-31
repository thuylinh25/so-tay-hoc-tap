# Trang 1 — Java là gì và đặc điểm chính

## Java là gì? Vì sao nói Java “viết một lần, chạy mọi nơi” (WORA)?

Java là ngôn ngữ lập trình high-level, class-based, object-oriented, được phát triển bởi Sun Microsystems (hiện thuộc Oracle) và phát hành chính thức năm 1995. Java độc lập nền tảng nhờ JVM: cùng một chương trình chạy được trên mọi nền tảng có JVM, đúng phương châm “Write Once, Run Anywhere”. Đây cũng là một trong những đặc điểm chính của Java, bên cạnh đơn giản, bảo mật tốt và robust.

# Trang 2 — JDK, JRE và JVM

## Phân biệt JDK, JRE và JVM trong Java?

JDK (Java Development Kit) cung cấp công cụ để phát triển ứng dụng Java, bao gồm JRE cộng với compiler (javac), debugger và các công cụ khác. JRE (Java Runtime Environment) cung cấp thư viện và các file cần thiết để chạy chương trình Java, bao gồm JVM và core class. JVM (Java Virtual Machine) là engine chạy Java bytecode và tạo khả năng độc lập nền tảng, mỗi nền tảng có một JVM riêng.

# Trang 3 — Biến, kiểu dữ liệu và ép kiểu

## Biến trong Java là gì? Kể các kiểu dữ liệu primitive và kích thước của chúng.

Biến (variable) là một vị trí được đặt tên trong bộ nhớ, dùng để lưu trữ dữ liệu có thể thay đổi trong quá trình chương trình chạy, khai báo theo cú pháp `data_type variable_name = value;`. Các kiểu primitive gồm: byte (1 byte, −128 đến 127), short (2 bytes), int (4 bytes), long (8 bytes), float (4 bytes), double (8 bytes), char (2 bytes) và boolean (1 bit, chỉ nhận true/false). Ngoài ra còn kiểu non-primitive (reference) như String, Arrays, Classes, Objects, Interfaces.

## Ép kiểu widening và narrowing trong Java khác nhau thế nào?
<!-- same: java-co-ban-nang-cao:ep-kieu-mo-rong-widening-va-ep-kieu-thu-hep-narrowing-khac-nhau-ra-sao -->
<!-- hidden: trùng câu ở tài liệu khác (xem "same") -->

Widening là chuyển đổi ngầm định, được compiler tự động thực hiện, ví dụ gán `int i = 10;` sang `double d = i;`. Narrowing là chuyển đổi tường minh do lập trình viên thực hiện thủ công, ví dụ `int i = (int) d;` khi chuyển từ double về int. Chiều widening đi theo thứ tự byte → short → int → long → float → double và không làm tràn giá trị, nhưng từ int/long sang float hoặc long sang double có thể mất độ chính xác (ví dụ int 16777217 sang float thành 16777216). Còn narrowing có rủi ro mất dữ liệu.

# Trang 5 — Vòng lặp và mảng

## Khi nào dùng vòng for, while, do-while và enhanced for trong Java?

Vòng `for` dùng khi biết trước số lần lặp, cú pháp `for(init; cond; update)`. Vòng `while` dùng khi chưa biết trước số lần lặp mà dựa trên điều kiện, cú pháp `while(condition)`. Vòng `do-while` thực thi ít nhất một lần rồi mới kiểm tra điều kiện, cú pháp `do {} while(cond);`. Còn enhanced for (for-each) dùng để duyệt qua array hoặc collection, cú pháp `for(type v : arr)`.

## Mảng (array) trong Java là gì và index của mảng bắt đầu từ đâu?

Array là tập hợp các phần tử cùng kiểu, được lưu trữ tại các vị trí bộ nhớ liên tiếp. Khai báo theo dạng `dataType[] arrayName = new dataType[size];`, ví dụ `int[] marks = new int[5];` rồi gán `marks[0] = 85;`. Index của mảng luôn bắt đầu từ 0, nên mảng 5 phần tử có index từ 0 đến 4.

# Trang 6 — Khái niệm OOP, class, object và constructor

## Bốn trụ cột của OOP trong Java là gì?

Bốn trụ cột của OOP gồm: Encapsulation — đóng gói dữ liệu và code thành một khối duy nhất; Abstraction — ẩn chi tiết bên trong, chỉ hiển thị tính năng cần thiết; Inheritance — kế thừa thuộc tính của một class vào class khác; và Polymorphism — khả năng tồn tại dưới nhiều hình thức khác nhau. OOP giúp code đáng tin cậy, linh hoạt và dễ bảo trì hơn, trong đó class là bản thiết kế (blueprint) còn object là thực thể (instance) của class.

## Constructor trong Java là gì? Có những loại constructor nào?

Constructor là một method đặc biệt dùng để khởi tạo object, có tên trùng với tên class và không có kiểu trả về. Có hai loại: No-arg Constructor không có tham số, ví dụ `Student() { id = 0; name = "Unknown"; }`, và Parameterized Constructor có tham số, ví dụ `Student(int id, String name)` dùng `this.id = id;` để gán giá trị cho biến instance. Nếu class không khai báo constructor nào, compiler tự tạo một constructor không tham số, gọi là Default Constructor.

# Trang 7 — Kế thừa và đa hình

## Kế thừa (inheritance) trong Java là gì và có những loại nào?

Inheritance cho phép một class (con) kế thừa field và method từ một class khác (cha), dùng từ khóa `extends`, ví dụ `class Dog extends Animal`. Các loại kế thừa gồm: Single (một con, một cha), Multilevel (con kế thừa từ một con khác), Hierarchical (nhiều con, một cha) và Hybrid (kết hợp các loại trên, qua interface).

# Trang 8 — Xử lý exception

## Các từ khóa try, catch, finally, throw, throws trong xử lý exception dùng để làm gì?

Exception là sự kiện ngoài ý muốn làm gián đoạn luồng chạy bình thường của chương trình. Từ khóa `try` bao code có thể ném exception, `catch` bắt và xử lý exception, `finally` là block luôn thực thi dù có exception hay không, `throw` dùng để ném exception thủ công, còn `throws` dùng để khai báo exception trong method signature. Ví dụ phép chia cho 0 trong khối try sẽ ném ArithmeticException và được catch xử lý.

# Trang 9 — StringBuilder, StringBuffer và ArrayList

## ArrayList trong Java có đặc điểm gì?
<!-- id: stringbuilder-va-stringbuffer-khac-nhau-o-diem-nao-arraylist-co-dac-diem-gi -->

ArrayList là mảng có kích thước tự thay đổi được (resizable), implement interface List, giữ thứ tự thêm vào, cho phép phần tử trùng lặp và truy cập theo index.

# Trang 13 — String Pool

## String Pool trong Java là gì? Với `String s1 = "Hello"; String s2 = "Hello"; String s3 = new String("Hello");`, vì sao s1 == s2 cho true nhưng s1 == s3 cho false?
<!-- id: string-pool-trong-java-la-gi-vi-sao-s1-s2-cho-true-nhung-s1-s3-cho-false-khi-cun -->

String Pool là vùng nhớ đặc biệt nằm trong heap, nơi lưu các string literal. Nếu một literal đã tồn tại trong pool, Java trả về cùng tham chiếu thay vì tạo mới, còn từ khóa `new` luôn tạo object mới trong heap. Vì vậy với `String s1 = "Hello"; String s2 = "Hello"; String s3 = new String("Hello");` thì s1 == s2 cho true (cùng tham chiếu trong pool), còn s1 == s3 cho false (s3 là object mới). Lưu ý String là immutable — sau khi tạo thì không thể thay đổi.
