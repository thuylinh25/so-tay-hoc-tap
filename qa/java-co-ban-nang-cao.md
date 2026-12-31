# Trang 2 — Giới thiệu về Java

## Phân biệt JDK, JRE và JVM trong Java?
<!-- same: cam-nang-java:phan-biet-jdk-jre-va-jvm-trong-java -->
<!-- hidden: trùng câu ở tài liệu khác (xem "same") -->
JDK (Java Development Kit) là bộ công cụ đầy đủ để phát triển Java, bao gồm JRE, JVM và các Development Tools như `javac`, `java`, `javadoc`. JRE (Java Runtime Environment) gồm JVM cộng với Core Libraries và các thành phần runtime khác, dùng để chạy chương trình Java. JVM (Java Virtual Machine) gồm Class Loader, Bytecode Verifier, Execution Engine và Runtime Data Areas, là thành phần trực tiếp thực thi bytecode. Nói ngắn gọn: phát triển trong JDK, chạy trong JRE, thực thi diễn ra trong JVM.

# Trang 3 — JDK, JRE & JVM

## Bytecode là gì và JIT giúp JVM cải thiện hiệu năng như thế nào?
Bytecode là output của Java compiler (`javac`), được lưu trong file có phần mở rộng `.class`. Bytecode độc lập nền tảng và được thực thi bởi JVM chứ không phải trực tiếp bởi hệ điều hành. Tại thời điểm runtime, JVM chuyển đổi bytecode thành machine code bằng trình biên dịch JIT (Just-In-Time) để cải thiện hiệu năng. Nhờ có JVM trên mọi hệ điều hành lớn nên Java đạt tính chất "Write Once, Run Anywhere".

# Trang 4 — Biến & Data Types

## Data type nguyên thủy (primitive) và phi nguyên thủy (non-primitive) trong Java khác nhau như thế nào?
<!-- id: data-type-nguyen-thuy-primitive-va-phi-nguyen-thuy-non-primitive-khac-nhau-nhu-t -->
Primitive types lưu giá trị đơn (giá trị thực), gồm 8 kiểu: `byte` (1 byte), `short` (2 bytes), `int` (4 bytes), `long` (8 bytes), `float` (4 bytes), `double` (8 bytes), `char` (2 bytes) và `boolean`, với giá trị mặc định lần lượt như `0`, `0L`, `0.0f`, `0.0d`, ký tự `'\u0000'` và `false`. Non-primitive types như String, Array, Class, Interface, Objects hay Collection (List, Set, Map) không lưu giá trị thực mà lưu reference (địa chỉ) đến object trong bộ nhớ. Mỗi biến chiếm bộ nhớ tùy theo data type của nó.

# Trang 5 — Toán tử & Ép kiểu

## Ép kiểu mở rộng (widening) và ép kiểu thu hẹp (narrowing) trong Java khác nhau ra sao?
<!-- id: ep-kieu-mo-rong-widening-va-ep-kieu-thu-hep-narrowing-khac-nhau-ra-sao -->
Ép kiểu (type casting) là chuyển đổi từ data type này sang data type khác. Widening (implicit) là chuyển từ kiểu nhỏ sang kiểu lớn, diễn ra tự động, ví dụ gán `int` sang `double` như `double a = 10;`, theo thứ tự `byte → short → int → long → float → double`. Narrowing (explicit) là chuyển từ kiểu lớn xuống kiểu nhỏ và phải thực hiện thủ công bằng phép ép kiểu, ví dụ `int b = (int)a;` khi `a` là `double` 25.6. Cần cẩn thận vì narrowing conversion có thể gây mất dữ liệu.

# Trang 7 — Methods trong Java

## Method Overloading là gì? Cho ví dụ.
<!-- same: java-gd1-cu-phap:overloading-la-gi-va-java-phan-biet-cac-method-cung-ten-dua-vao-dau -->
<!-- hidden: trùng câu ở tài liệu khác (xem "same") -->
Method Overloading là việc có nhiều method cùng tên nhưng khác parameter, trong đó sự khác biệt phụ thuộc vào số lượng, kiểu hoặc thứ tự của parameter. Ví dụ, method `add(int a, int b)` trả về `a + b`, còn `add(int a, int b, int c)` trả về `a + b + c` — cùng tên `add` nhưng khác số lượng tham số. Methods nói chung giúp code tái sử dụng, dễ bảo trì và lập trình theo module.

# Trang 9 — Strings trong Java

## So sánh String, StringBuilder và StringBuffer?
String là immutable (không thể thay đổi sau khi tạo), thread-safe nhưng hiệu năng chậm khi phải chỉnh sửa nhiều, phù hợp khi ít chỉnh sửa. StringBuilder là mutable (có thể thay đổi), không đồng bộ (not synchronized) nên không thread-safe, nhưng nhanh và hiệu quả hơn trong môi trường single-threaded. StringBuffer cũng mutable và tương tự StringBuilder, nhưng được synchronized nên thread-safe, an toàn cho multi-threading dù chậm hơn StringBuilder.

# Trang 10 — Class & Object trong Java

## Class và Object khác nhau như thế nào?
<!-- same: java-gd2-oop:class-va-object-khac-nhau-the-nao-va-hai-object-tao-tu-cung-mot-class-co-doc-lap -->
<!-- hidden: trùng câu ở tài liệu khác (xem "same") -->
Class là một blueprint hoặc template, định nghĩa fields (thuộc tính) và methods (hành vi) của object, và class không chiếm bộ nhớ. Object là một thực thể ngoài đời thực (real-world entity), là một instance của Class, và chiếm bộ nhớ trong heap. Ví dụ với class `Student` có field `name`, `age` và method `display()`, ta tạo object bằng từ khóa `new` như `Student s1 = new Student();` — cả s1 ("Alice", 20) và s2 ("Bob", 22) đều là instance của class Student nhưng mỗi object có bản sao field riêng.

# Trang 12 — Encapsulation & Inheritance

## Encapsulation là gì và getter/setter đóng vai trò gì?
Encapsulation là việc gói (wrap) dữ liệu (fields) và các method thao tác trên dữ liệu vào trong một unit duy nhất là class, đồng thời hạn chế truy cập trực tiếp vào một số thành phần của object để bảo vệ dữ liệu. Lợi ích của nó gồm data hiding, bảo mật tốt hơn, kiểm soát dữ liệu tốt hơn và tăng tính linh hoạt. Trong thực hành, field được khai báo `private`, còn getter và setter là các method public dùng để truy cập và cập nhật private field đó: setter cập nhật giá trị, getter lấy và trả về giá trị.

# Trang 13 — Polymorphism & Abstraction

## Abstract class và Interface khác nhau như thế nào?
Abstract class có thể chứa cả abstract method và concrete method, không thể tạo instance, và được dùng để cung cấp base chung cùng hiện thực từng phần cho các class con. Interface thì chỉ chứa abstract method (trước Java 8), từ Java 8 có thể có thêm default và static method, và được mô tả là fully abstract, hỗ trợ multiple inheritance kiểu type. Nên ưu tiên interface khi định nghĩa contract và dùng abstraction để ẩn hiện thực, chỉ hiển thị hành vi.

# Trang 14 — Tổng quan Collections Framework

## Khi nào nên dùng List, Set, Queue và Map?
List là tập hợp có thứ tự, cho phép phần tử trùng lặp và truy cập theo index, nên dùng khi thứ tự quan trọng và cần truy cập theo index, ví dụ lưu danh sách học sinh, sản phẩm. Set là tập hợp phần tử duy nhất, không cho phép trùng lặp và không truy cập theo index, nên dùng khi tính duy nhất quan trọng, ví dụ ID duy nhất, email, URL đã xem. Queue xử lý phần tử theo thứ tự FIFO (vào trước ra trước), dùng trong scheduling và buffering như hàng đợi máy in hay task scheduling. Map lưu dữ liệu dạng cặp key-value và truy xuất nhanh theo key, ví dụ `userId → user` hay `countryCode → country`.

# Trang 17 — Xử lý Exception trong Java

## Checked exception và Unchecked exception khác nhau như thế nào?
<!-- same: java-gd3-collections-exception:checked-exception-va-unchecked-exception-khac-nhau-the-nao-ve-yeu-cau-cua-compil -->
<!-- hidden: trùng câu ở tài liệu khác (xem "same") -->
Checked exception được kiểm tra ngay lúc compile time, nên bắt buộc phải xử lý hoặc khai báo; ví dụ `IOException` (lỗi thao tác I/O) và `ClassNotFoundException` (không tìm thấy class lúc runtime). Unchecked exception xảy ra lúc runtime và không được kiểm tra lúc compile, thuộc nhóm RuntimeException; ví dụ là `ArithmeticException` (chia cho 0), `NullPointerException` (truy cập object null), `ArrayIndexOutOfBoundsException` (index không hợp lệ trong array) và `NumberFormatException`. Phân cấp gốc của cả hai là Object → Throwable → Exception, tách riêng với Error là lỗi nghiêm trọng không cần code xử lý.

# Trang 19 — Kiến thức nền tảng JDBC

## Vì sao nên ưu tiên PreparedStatement hơn Statement khi làm việc với JDBC?
Statement dùng để thực thi câu lệnh SQL đơn giản, phù hợp cho SQL query tĩnh, nhưng không an toàn trước SQL Injection. PreparedStatement thì có câu lệnh SQL được biên dịch sẵn (precompiled) và là truy vấn có tham số (parameterized) với dấu `?`, ví dụ `conn.prepareStatement("SELECT * FROM Student WHERE id = ?")` rồi gán giá trị bằng `ps.setInt(1, 101)`. Nhờ vậy PreparedStatement vừa an toàn trước SQL Injection vừa có hiệu năng tốt hơn, nên ưu tiên dùng nó cho query động thay vì Statement.
