# Trang 1 — C++ cơ bản

## Quá trình biên dịch một chương trình C++ gồm những bước nào?
Quá trình biên dịch đi qua lần lượt các bước: mã nguồn (file `.cpp`) → tiền xử lý (expansion) → trình biên dịch (translation) → assembler (assembly) → linker (linking) → file thực thi (`.exe`). Chương trình mẫu bắt đầu bằng chỉ thị tiền xử lý `#include <iostream>`, dòng `using namespace std;` và hàm `int main()` chứa câu lệnh xuất ra màn hình.

# Trang 2 — C++ Input & Output

## Vì sao khi kết hợp `cin >>` với `getline()` thường phải gọi `cin.ignore()` ở giữa?
`cin >>` đọc input đến khi gặp khoảng trắng đầu tiên, và sau khi dùng `cin >>`, ký tự xuống dòng (`\n`) vẫn còn sót lại trong buffer. Vì vậy `getline()` gọi ngay sau đó có thể đọc phải dòng trống đó thay vì nội dung người dùng nhập. Giải pháp là dùng `cin.ignore()` để xóa buffer, tức xóa ký tự xuống dòng còn sót, trước khi gọi `getline()` — khi đó `getline()` mới đọc trọn dòng đúng như mong đợi.

# Trang 4 — Mảng & Chuỗi trong C++

## Chuỗi kiểu C và `std::string` khác nhau như thế nào?
Chuỗi kiểu C là một mảng ký tự kết thúc bằng ký tự null `'\0'`, dùng header `<cstring>` với các hàm như `strlen` (độ dài chuỗi, không tính `'\0'`), `strcpy` (copy chuỗi nguồn vào đích), `strcat` (nối chuỗi vào cuối) và `strcmp` (so sánh, trả về 0 nếu bằng nhau). Chẳng hạn chuỗi `"Hello"` chiếm 6 vị trí: H, e, l, l, o và `'\0'`. Ngược lại, `std::string` là một class trong thư viện chuẩn C++ (header `<string>`) giúp xử lý chuỗi dễ dàng và an toàn hơn, với các hàm thành viên như `length()`, `empty()`, `append()`, `insert()`, `erase()`, `substr()` và nối chuỗi bằng toán tử `+`.

# Trang 5 — Con trỏ & Tham chiếu C++

## Con trỏ (pointer) và tham chiếu (reference) trong C++ khác nhau ở những điểm nào?
<!-- id: con-tro-pointer-va-tham-chieu-reference-khac-nhau-o-nhung-diem-nao -->
Con trỏ là một biến lưu địa chỉ của một biến khác: với `int a = 10; int *p = &a;` thì `p` giữ địa chỉ của `a` còn `*p` là giá trị 10 tại địa chỉ đó. Tham chiếu là một tên khác (alias) cho một biến đã tồn tại, ví dụ `int &r = a;` — gán `r = 30` cũng làm `a` thành 30. Điểm chính của tham chiếu là: phải khởi tạo ngay khi khai báo, không thể là NULL, không thể thay đổi để tham chiếu sang biến khác và không tốn thêm bộ nhớ. Cả hai đều giúp sử dụng bộ nhớ và đối số hàm hiệu quả.

# Trang 6 — Hàm trong C++

## Truyền theo giá trị (pass by value) và truyền theo tham chiếu (pass by reference) trong C++ khác nhau như thế nào?
<!-- id: truyen-theo-gia-tri-pass-by-value-va-truyen-theo-tham-chieu-pass-by-reference-kh -->
Với pass by value, một bản sao của giá trị thực được truyền vào hàm, nên thay đổi trong hàm không ảnh hưởng đến giá trị gốc — ví dụ hàm `changeValue(int x)` cộng thêm 10 vào `x` nhưng biến `a = 5` ở nơi gọi vẫn giữ nguyên 5. Với pass by reference, địa chỉ của giá trị thực được truyền vào hàm bằng tham chiếu (`&`), nên thay đổi trong hàm ảnh hưởng trực tiếp đến giá trị gốc — cùng ví dụ với `changeValue(int &x)` thì `a` trở thành 15 sau khi gọi hàm.

# Trang 7 — Struct, Union & Enum trong C++

## Struct và Union khác nhau chủ yếu ở điểm nào về bộ nhớ?
Struct dùng để nhóm các kiểu dữ liệu khác nhau dưới một tên, và mỗi thành viên của struct có bộ nhớ riêng, nên có thể khởi tạo và giữ giá trị cho tất cả thành viên cùng lúc. Union giống struct ở cú pháp, nhưng tất cả thành viên dùng chung một vùng nhớ — mọi thành viên bắt đầu từ cùng một vị trí bộ nhớ — nên chỉ một thành viên giữ giá trị tại một thời điểm. Ví dụ: với `union Data { int i; float f; char ch; }`, sau khi gán `d.f = 3.14` thì đọc lại `d.i` sẽ cho giá trị "rác" vì vùng nhớ đã bị dùng chung.

# Trang 8 — Lập trình hướng đối tượng C++

## Constructor và Destructor trong C++ khác nhau như thế nào?
Constructor (hàm khởi tạo) là hàm thành viên đặc biệt có tên trùng với tên class, được gọi tự động khi đối tượng được tạo và dùng để khởi tạo đối tượng, ví dụ `Student(string n, int a)` được gọi khi viết `Student s1("Nikhil", 20);`. Destructor (hàm hủy) là hàm thành viên đặc biệt có dấu ngã (`~`) trước tên class, ví dụ `~Student()`, được gọi tự động khi đối tượng bị hủy và dùng để giải phóng tài nguyên. Tài liệu tóm tắt: constructor gọi khi tạo đối tượng, destructor gọi khi hủy đối tượng.

# Trang 9 — Kế thừa & Đa hình

## Hàm ảo (virtual function) đóng vai trò gì trong đa hình lúc chạy (runtime polymorphism)?
Hàm ảo là hàm được khai báo với từ khóa `virtual` ở class cơ sở để trình biên dịch biết cần resolve lời gọi hàm lúc runtime, và đây là thành phần cần thiết cho đa hình lúc chạy. Nhờ hàm ảo, con trỏ hoặc tham chiếu của class cơ sở có thể gọi đúng hàm đã ghi đè của class dẫn xuất: ví dụ con trỏ `Animal*` trỏ tới đối tượng `Dog`, khi gọi `ptr->speak()` chương trình kiểm tra lúc runtime đối tượng đang trỏ tới và gọi `Dog::speak()`, cho output "Dog barks". Lưu ý: constructor không thể là ảo, còn destructor nên là ảo trong class cơ sở.

# Trang 10 — Trừu tượng & OOP nâng cao

## Hàm ảo thuần túy (pure virtual function) là gì và nó biến một class thành lớp trừu tượng ra sao?
Hàm ảo thuần túy được khai báo ở class cơ sở bằng cách gán `= 0`, theo cú pháp `virtual kiểu_trả_về tên_hàm(tham_số) = 0;`, ví dụ `virtual void draw() = 0;`. Vì hàm này không có phần thân, class chứa nó trở thành lớp trừu tượng và không thể tạo đối tượng của class đó — viết `Shape s;` sẽ lỗi. Hàm ảo thuần túy buộc class dẫn xuất phải ghi đè và cung cấp phần triển khai, như class `Circle` phải định nghĩa `draw()` của riêng mình, đồng thời hỗ trợ đa hình lúc chạy.

# Trang 11 — Templates & Xử lý ngoại lệ

## Cơ chế try, catch, throw trong xử lý ngoại lệ C++ hoạt động như thế nào?
Trong xử lý ngoại lệ, khối `try` theo dõi đoạn code có thể gây lỗi. Khi lỗi xảy ra, lệnh `throw` ném ra một ngoại lệ, ví dụ hàm chia kiểm tra mẫu số bằng 0 thì `throw runtime_error("Chia cho 0!");`. Khối `catch` tương ứng sẽ bắt và xử lý ngoại lệ đó, và `catch (...)` bắt mọi ngoại lệ còn lại khác; thông báo lỗi lấy được qua `e.what()`. Sau khi xử lý, chương trình vẫn tiếp tục chạy thay vì bị crash, vì exception tách biệt code xử lý lỗi khỏi code bình thường.

# Trang 12 — STL (Thư viện chuẩn)

## Vector và List trong STL khác nhau như thế nào, khi nào dùng loại nào?

Vector là mảng động lưu các phần tử liên tục trong bộ nhớ, cho truy cập ngẫu nhiên O(1) và truy cập nhanh, nhưng thêm/xóa ở đầu hoặc giữa thì chậm vì phải dời các phần tử phía sau (thêm ở cuối bằng `push_back()` vẫn nhanh); nên dùng vector khi cần truy cập nhanh. List là danh sách liên kết đôi lưu các phần tử không liên tục, chèn/xóa hiệu quả ở bất kỳ vị trí nào nhưng không hỗ trợ truy cập ngẫu nhiên (truy cập O(n)). Vì vậy list phù hợp khi chương trình chèn/xóa thường xuyên. Cả hai đều thuộc nhóm container Sequence của STL, cùng với deque; còn stack, queue và priority_queue là container adaptor.

# Trang 14 — Modern C++

## Ba loại smart pointer trong Modern C++ khác nhau như thế nào về quyền sở hữu?
Smart pointer tự động quản lý bộ nhớ dựa trên RAII, giúp ngăn rò rỉ bộ nhớ và con trỏ lơ lửng mà không cần `delete` thủ công. `unique_ptr<T>` có sở hữu riêng biệt và không thể copy. `shared_ptr<T>` có sở hữu chung dựa trên đếm tham chiếu (reference counting), nhiều con trỏ cùng sở hữu một đối tượng được. `weak_ptr<T>` chỉ quan sát mà không sở hữu, hoạt động cùng với `shared_ptr` và truy cập đối tượng qua `wp.lock()` nếu đối tượng còn hợp lệ.
