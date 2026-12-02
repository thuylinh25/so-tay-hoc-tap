# Trang 5 — Định dạng và các loại lệnh

## Một lệnh (instruction) gồm những phần chính nào và được phân loại ra sao?

Một lệnh là mệnh lệnh đưa cho CPU để thực hiện một thao tác cụ thể, gồm hai phần chính: OPCODE (mã thao tác) chỉ định thao tác cần thực hiện, và OPERAND là dữ liệu, địa chỉ hoặc register mà thao tác được thực hiện trên đó; cách bố trí các bit trong lệnh gọi là định dạng (format) của lệnh. Theo thao tác, lệnh được phân thành các nhóm như Data Transfer (ví dụ MOV), Arithmetic (ví dụ ADD), Logical (ví dụ AND), Control Transfer (ví dụ JMP), Input/Output (ví dụ IN), Stack (ví dụ PUSH) và Machine Control (ví dụ HLT để dừng thực thi chương trình).

# Trang 6 — Addressing Modes

## Addressing Mode là gì và địa chỉ hiệu dụng (EA) được hiểu thế nào?

Addressing Mode là phương pháp mà một lệnh sử dụng để chỉ định vị trí của toán hạng; nó cho CPU biết cách tìm dữ liệu thực tế hoặc địa chỉ hiệu dụng (effective address) cần cho thao tác. EA là vị trí bộ nhớ thực tế nơi toán hạng được tìm thấy: với Direct thì EA bằng chính địa chỉ ghi trong lệnh, với Register Indirect thì EA là nội dung của register, còn với Indexed thì EA bằng địa chỉ cơ sở cộng nội dung của index register. Các addressing mode khác nhau mang lại sự linh hoạt, giúp giảm kích thước lệnh và chọn đúng mode có thể cải thiện hiệu năng của mã lệnh.

# Trang 7 — Tổ chức bộ nhớ

## Bộ nhớ có 2^n vị trí thì cần bao nhiêu đường địa chỉ? Cho ví dụ.

Nếu bộ nhớ có 2^n vị trí thì nó cần n đường địa chỉ. Ví dụ bộ nhớ có 1024 word (tức 2^10) thì cần 10 đường địa chỉ, từ A0 đến A9; tương tự 16 word cần 4 đường, 256 word cần 8 đường và 4096 word cần 12 đường địa chỉ. Bộ nhớ được tổ chức như một mảng các word, mỗi ô (word) có một địa chỉ nhị phân duy nhất và CPU có thể đọc hoặc ghi vào bất kỳ vị trí nào.

# Trang 8 — Bộ nhớ Cache và phân cấp bộ nhớ

## Cache Hit và Cache Miss khác nhau thế nào, và AMAT được tính ra sao?

Khi CPU yêu cầu dữ liệu, nếu dữ liệu đã có trong cache thì đó là Cache Hit và việc truy cập diễn ra nhanh. Nếu dữ liệu không có trong cache thì đó là Cache Miss: block cần thiết được nạp từ bộ nhớ chính vào cache (thay thế một block khác nếu cần) rồi mới gửi dữ liệu đến CPU. Thời gian truy cập bộ nhớ trung bình được tính bằng công thức AMAT = (h × Hit Time) + (m × Miss Penalty), trong đó h là Hit Ratio (số lần Hit trên tổng số lần truy cập), m là Miss Ratio bằng 1 − h, Hit Time là thời gian truy cập cache và Miss Penalty là thời gian nạp dữ liệu từ bộ nhớ chính.

# Trang 9 — Tổ chức Input/Output

## Ba phương thức truyền dữ liệu I/O khác nhau thế nào?

Programmed I/O: CPU phát lệnh I/O rồi chờ (poll) cho đến khi thao tác hoàn tất — đơn giản, dễ triển khai nhưng CPU rảnh rỗi trong lúc I/O. Interrupt Driven I/O: CPU khởi động I/O rồi tiếp tục thực thi các tác vụ khác, thiết bị I/O sẽ ngắt CPU khi hoàn tất — tận dụng CPU tốt hơn nhưng có chi phí xử lý ngắt (overhead). DMA (Direct Memory Access): dữ liệu được truyền trực tiếp giữa thiết bị I/O và bộ nhớ mà không cần CPU can thiệp — tốc độ cao, CPU can thiệp tối thiểu, nhưng phần cứng phức tạp hơn.

# Trang 10 — System Bus và kiến trúc Bus

## Độ rộng của Address Bus quyết định điều gì? Cho ví dụ.

Độ rộng của Address Bus (m bit) quyết định số địa chỉ bộ nhớ tối đa mà CPU có thể đánh địa chỉ, bằng 2^m vị trí. Ví dụ, nếu address bus có 20 đường thì CPU có thể đánh địa chỉ 2^20 vị trí, tương đương 1 MB khi mỗi vị trí là 1 byte. Trong khi đó, độ rộng của Data Bus (n bit) là lượng dữ liệu truyền được tại một thời điểm — bus càng rộng thì càng nhiều dữ liệu được truyền mỗi xung nhịp và hiệu năng càng cao; còn băng thông bus bằng độ rộng nhân với tốc độ (Bandwidth = Width × Speed).

# Trang 11 — Pipelining

## Pipelining là gì và speedup của nó được tính thế nào?

Pipelining là kỹ thuật tăng thông lượng lệnh (throughput) của CPU bằng cách chia việc thực thi lệnh thành một chuỗi các giai đoạn (stage), giống như một dây chuyền lắp ráp, để nhiều lệnh chồng lấp nhau ở các giai đoạn khác nhau cùng lúc; ví dụ pipeline 5 giai đoạn gồm IF, ID, EX, MEM và WB. Với k giai đoạn, mỗi giai đoạn mất thời gian t và có n lệnh: thời gian không pipeline là n × k × t, thời gian có pipeline là (k − 1 + n) × t, nên Speedup = (n × k)/(k + n − 1) ≈ k khi n lớn. Lưu ý pipelining tăng throughput chứ không làm giảm latency của từng lệnh.

## Có những loại Pipeline Hazard nào và cách xử lý ra sao?

Có ba loại hazard. Structural Hazard: hai giai đoạn cần cùng một phần cứng tại cùng thời điểm, xử lý bằng cách dùng bộ nhớ lệnh và bộ nhớ dữ liệu riêng. Data Hazard: lệnh phụ thuộc vào kết quả của lệnh trước (ví dụ RAW – Read After Write), xử lý bằng Forwarding hoặc Stalling (chèn bubble). Control Hazard: lệnh tiếp theo phụ thuộc vào kết quả rẽ nhánh/nhảy, xử lý bằng Branch Prediction, Stalling hoặc Flush. Hazard là nguyên nhân chính khiến pipeline không đạt speedup lý tưởng.

# Trang 12 — RISC và CISC

## RISC và CISC khác nhau ở những điểm chính nào?

RISC (Reduced Instruction Set Computer) dùng tập lệnh nhỏ, đơn giản, độ dài lệnh cố định (ví dụ 32 bit), ít addressing mode, hầu hết lệnh thực thi trong 1 chu kỳ xung nhịp, Control Unit đơn giản, nhiều register đa dụng và kiến trúc Load/Store (chỉ LOAD và STORE truy cập bộ nhớ); ví dụ: ARM, MIPS, RISC-V. CISC (Complex Instruction Set Computer) dùng tập lệnh lớn, phức tạp, độ dài lệnh thay đổi, nhiều addressing mode, một lệnh có thể mất nhiều chu kỳ, Control Unit phức tạp kiểu microprogrammed, ít register đa dụng hơn và nhiều lệnh có thể truy cập trực tiếp bộ nhớ; ví dụ: x86, x86-64, VAX. Đánh đổi cốt lõi là RISC cần nhiều lệnh hơn cho cùng một tác vụ nên kích thước mã lớn hơn, trong khi CISC dùng ít lệnh hơn nhưng mỗi lệnh chậm và phức tạp hơn.

# Trang 13 — Xử lý song song

## Phân loại Flynn gồm những kiến trúc nào?

Phân loại Flynn gồm bốn kiến trúc xử lý song song. SISD (Single Instruction, Single Data) là hệ thống bộ xử lý đơn truyền thống; SIMD (Single Instruction, Multiple Data) dùng cùng một lệnh trên nhiều dữ liệu khác nhau đồng thời; MISD (Multiple Instruction, Single Data) hiếm khi được dùng; và MIMD (Multiple Instruction, Multiple Data) là kiến trúc tổng quát nhất và được dùng rộng rãi nhất. Xử lý song song được ứng dụng trong CPU đa lõi, GPU, máy chủ và điện toán đám mây, AI/Machine Learning và mô phỏng khoa học.

# Trang 14 — Bài tập tính toán và công thức hiệu năng

## Định luật Amdahl phát biểu thế nào? Cho ví dụ tính speedup.

Định luật Amdahl cho speedup khi cải thiện một phần của chương trình: S = 1 / [(1 − P) + P/N], trong đó P là phần chương trình có thể được cải thiện (song song hóa), N là số bộ xử lý và (1 − P) là phần vẫn chạy tuần tự. Ví dụ trong tài liệu: 80% chương trình có thể song song hóa (P = 0,8) với 4 bộ xử lý (N = 4) cho S = 1 / [0,2 + 0,8/4] = 1 / 0,4 = 2,5. Cùng trang còn có công thức CPU Time = Instruction Count × CPI × Clock Cycle Time và MIPS = Instruction Count / (CPU Time × 10^6).

# Trang 15 — Câu hỏi phỏng vấn và cheat sheet

## SRAM khác DRAM ở điểm nào?

SRAM nhanh hơn, không cần làm tươi (refresh) và đắt hơn, nên được dùng cho cache. DRAM chậm hơn, cần làm tươi định kỳ và rẻ hơn, nên được dùng cho bộ nhớ chính. Đây là một trong các câu hỏi phỏng vấn quan trọng được liệt kê ở trang cuối của cẩm nang.
