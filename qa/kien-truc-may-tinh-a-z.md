# Trang 1 — Tổng quan kiến trúc máy tính

## Kiến trúc máy tính là gì và gồm những thành phần chính nào?

Kiến trúc máy tính là thiết kế và cấu trúc của một hệ thống máy tính. Nó liên quan đến các đơn vị chức năng, sự kết nối giữa chúng và cách chúng phối hợp hoạt động để thực thi các lệnh. Các thành phần chính gồm CPU (với ALU, CU và Registers), hệ thống bộ nhớ, các mô-đun I/O và kết nối hệ thống.

# Trang 4 — Kiến trúc máy tính và tổ chức máy tính

## Kiến trúc máy tính khác tổ chức máy tính ở điểm nào?

Kiến trúc máy tính là thiết kế logic, trả lời câu hỏi hệ thống làm gì, gồm tập lệnh, kiểu dữ liệu, chế độ địa chỉ và I/O, và hiển thị với lập trình viên. Tổ chức máy tính là triển khai vật lý, trả lời câu hỏi hệ thống hoạt động như thế nào, gồm các đơn vị phần cứng, mạch điện, tín hiệu điều khiển và định thời, và hầu như ẩn với lập trình viên. Nói gọn: kiến trúc là ý tưởng thiết kế, tổ chức là sự triển khai thực tế.

# Trang 6 — Chu trình IPO-S

## Chu trình IPO-S gồm những bước nào?

Mọi máy tính đều hoạt động theo chu trình IPO-S: Nhập, Xử lý, Xuất và Lưu trữ. Dữ liệu được đưa vào máy tính ở bước Nhập (ví dụ qua bàn phím), CPU xử lý dữ liệu, kết quả được hiển thị cho người dùng ở bước Xuất (ví dụ trên màn hình), và dữ liệu được lưu lại ở bước Lưu trữ (ví dụ trên SSD) để sử dụng sau này.

# Trang 8 — CPU

## CPU gồm những bộ phận nào và có chức năng gì?

CPU (Central Processing Unit) được ví như bộ não của máy tính, gồm ALU, Control Unit, Registers và Cache. CPU thực thi các lệnh, điều khiển mọi hoạt động và thực hiện các phép tính, tức là điều khiển và xử lý hầu hết mọi thứ bên trong máy tính.

# Trang 9 — ALU

## ALU thực hiện những phép toán nào?

ALU (đơn vị số học – logic) thực hiện hai nhóm phép toán. Nhóm số học gồm phép cộng, trừ, nhân và chia; nhóm logic gồm AND, OR, NOT và so sánh. ALU nhận dữ liệu ở đầu vào và trả kết quả ở đầu ra.

# Trang 10 — Control Unit

## Control Unit có những chức năng nào?

Control Unit (CU) chỉ đạo và phối hợp mọi hoạt động của máy tính, giống như người quản lý của CPU. Các chức năng của CU gồm nạp lệnh (Fetch), giải mã lệnh (Decode), điều khiển luồng dữ liệu, gửi tín hiệu điều khiển và quản lý việc thực thi; CU điều khiển ALU, bộ nhớ và các thiết bị nhập/xuất.

# Trang 11 — Registers

## PC, IR, MAR, MDR và ACC trong CPU dùng để làm gì?

Đây là các register — những vị trí lưu trữ rất nhỏ và rất nhanh bên trong CPU, dùng để lưu tạm thời dữ liệu, địa chỉ và lệnh. PC (Program Counter) lưu địa chỉ của lệnh tiếp theo, IR (Instruction Register) lưu lệnh hiện tại, MAR (Memory Address Register) lưu địa chỉ bộ nhớ, MDR (Memory Data Register) lưu dữ liệu từ bộ nhớ, và ACC (Accumulator) lưu kết quả trung gian.

# Trang 13 — Ba loại bus

## Bus dữ liệu, bus địa chỉ và bus điều khiển khác nhau thế nào?

Cả ba đều thuộc bus hệ thống, là đường truyền giao tiếp kết nối CPU, bộ nhớ và các thiết bị nhập/xuất. Bus dữ liệu truyền dữ liệu thực tế và thường là hai chiều; bus địa chỉ truyền địa chỉ bộ nhớ và thường là một chiều; bus điều khiển truyền tín hiệu điều khiển và quản lý các hoạt động. Mỗi loại bus có một vai trò khác nhau trong giao tiếp của máy tính.

# Trang 15 — Bộ nhớ chính và bộ nhớ phụ

## Bộ nhớ chính khác bộ nhớ phụ ở những điểm nào?

Bộ nhớ chính được CPU truy cập trực tiếp, nhanh hơn, mang tính tạm thời hoặc bán vĩnh viễn, với ví dụ là RAM và ROM; nó được dùng trong khi làm việc. Bộ nhớ phụ không được CPU truy cập trực tiếp, chậm hơn, lưu trữ vĩnh viễn, với ví dụ là HDD, SSD và Pen Drive; nó được dùng để lưu trữ lâu dài.

# Trang 16 — RAM và ROM

## RAM khác ROM ở điểm nào?

RAM (Random Access Memory) là bộ nhớ tạm thời, thuộc loại volatile, dùng để lưu trữ các chương trình đang chạy. ROM (Read Only Memory) là bộ nhớ vĩnh viễn, thuộc loại non-volatile, dùng để lưu trữ các lệnh khởi động. Tóm lại, RAM là bộ nhớ làm việc tạm thời, còn ROM lưu các lệnh khởi động vĩnh viễn.

# Trang 18 — Phân cấp bộ nhớ

## Phân cấp bộ nhớ được sắp xếp theo nguyên tắc nào?

Bộ nhớ được sắp xếp thành tháp phân cấp: Registers ở trên cùng, rồi đến Cache, RAM, SSD/HDD, và dưới cùng là đĩa quang/lưu trữ đám mây. Càng xuống dưới, tốc độ càng giảm nhưng dung lượng càng tăng và chi phí mỗi bit càng giảm. Bộ nhớ nhanh hơn thì nhỏ hơn và đắt hơn, còn bộ nhớ chậm hơn thì lưu trữ được nhiều dữ liệu hơn.

# Trang 19 — Chu trình lệnh

## Chu trình lệnh của CPU gồm những bước nào?

Chu trình lệnh là quy trình CPU dùng để thực thi các lệnh, gồm bốn bước lặp lại liên tục. Nạp lệnh (Fetch): CPU lấy lệnh tiếp theo từ bộ nhớ; Giải mã (Decode): CPU xác định ý nghĩa của lệnh; Thực thi (Execute): CPU thực hiện thao tác mà lệnh yêu cầu; Lưu kết quả (Store Result): CPU lưu kết quả vào bộ nhớ hoặc một register.
