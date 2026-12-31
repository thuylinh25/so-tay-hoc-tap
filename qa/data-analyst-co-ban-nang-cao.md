# Trang 2 — Nền tảng về Data Analytics

## Data Analyst, Data Scientist và Data Engineer khác nhau ở trách nhiệm chính nào?

Ba vai trò cùng làm việc với dữ liệu nhưng trọng tâm khác nhau. Data Analyst phân tích dữ liệu để tìm xu hướng và insight, báo cáo về dữ liệu quá khứ, dùng SQL, Excel, thống kê và các công cụ như Tableau, Power BI. Data Scientist xây dựng mô hình dự đoán và Machine Learning, làm thử nghiệm và dự báo, dùng Python/R và các thư viện như Scikit-learn. Data Engineer xây dựng và duy trì data pipeline cùng hạ tầng dữ liệu, làm việc với ETL, database, Spark, Airflow. Nói gọn: Engineer chuẩn bị đường ống dữ liệu, Analyst rút insight từ dữ liệu, Scientist xây mô hình dự đoán.

# Trang 3 — Nền tảng Excel

## Ba loại tham chiếu ô trong Excel khác nhau như thế nào?

Tham chiếu tương đối (Relative), ví dụ A1, sẽ thay đổi khi copy công thức sang ô khác — copy B2 xuống dưới sẽ thành B3, B4. Tham chiếu tuyệt đối (Absolute), ví dụ $A$1 hay $B$2, cố định hoàn toàn khi copy, vẫn trỏ về đúng ô gốc. Tham chiếu hỗn hợp (Mixed), ví dụ $A1 hoặc A$1, chỉ khóa một phần: hoặc khóa cột, hoặc khóa hàng. Việc chọn đúng loại tham chiếu quyết định công thức có chạy đúng khi được copy hàng loạt hay không.

# Trang 4 — Excel cho Data Analyst

## VLOOKUP, XLOOKUP và INDEX + MATCH khác nhau như thế nào?

VLOOKUP tìm giá trị ở cột đầu tiên của vùng tra cứu rồi trả về giá trị ở cột thứ n, ví dụ `=VLOOKUP(101, A2:D100, 3, FALSE)` tìm 101 ở cột A và trả giá trị cột thứ 3. XLOOKUP là hàm lookup hiện đại hơn, tra cứu trái hay phải đều được. INDEX + MATCH là cách tra cứu linh hoạt, lấy được cả cột bên trái lẫn bên phải cột tìm kiếm: MATCH tìm vị trí hàng của giá trị cần tìm, INDEX trả về giá trị tại vị trí đó, ví dụ `=INDEX(C2:C100, MATCH(101, A2:A100, 0))`. Đây cũng là câu hỏi Excel thường gặp khi phỏng vấn Data Analyst.

# Trang 5 — Nền tảng SQL

## Vì sao kiểm tra giá trị NULL trong SQL phải dùng IS NULL thay vì dấu bằng?

NULL biểu thị giá trị thiếu hoặc chưa biết trong database, khác với chuỗi rỗng hay số 0. Mọi phép so sánh với NULL bằng dấu bằng, kể cả `NULL = NULL`, đều cho kết quả UNKNOWN chứ không phải TRUE, nên `WHERE Email = NULL` không trả về dòng nào. Vì vậy SQL cung cấp cú pháp riêng: dùng `IS NULL` để tìm các hàng có giá trị NULL và `IS NOT NULL` để tìm các hàng có giá trị. Ví dụ, câu lệnh `SELECT * FROM Employees WHERE Email IS NULL;` liệt kê những nhân viên chưa có email.

# Trang 6 — SQL Aggregation và Group By

## GROUP BY trong SQL dùng để làm gì?
<!-- same: sql-50-interview:group-by-la-gi -->
<!-- hidden: trùng câu ở tài liệu khác (xem "same") -->

GROUP BY dùng để gộp các hàng có cùng giá trị thành một hàng tổng hợp, để áp dụng các hàm tổng hợp (aggregate) lên từng nhóm. Các hàm thường dùng kèm là COUNT để đếm số hàng, SUM để cộng các giá trị số, AVG để tính trung bình, MIN để lấy giá trị nhỏ nhất và MAX để lấy giá trị lớn nhất. Ví dụ, `SELECT Department, COUNT(*) AS employee_count FROM Employees GROUP BY Department;` cho ra số nhân viên trong mỗi phòng ban. Sau khi gộp nhóm, có thể dùng ORDER BY để sắp xếp kết quả đã tổng hợp.

# Trang 7 — SQL Joins

## Làm thế nào để tìm các bản ghi không khớp giữa hai bảng, ví dụ khách hàng chưa có đơn hàng nào?

Cách làm phổ biến là dùng LEFT JOIN kết hợp điều kiện IS NULL ở cột của bảng bên phải. LEFT JOIN trả về tất cả hàng của bảng bên trái cùng các hàng khớp của bảng bên phải; những hàng không khớp sẽ có giá trị NULL ở phía bảng phải. Vì vậy, thêm điều kiện `WHERE o.OrderId IS NULL` sau khi LEFT JOIN Customers với Orders sẽ lọc ra đúng các khách hàng không có đơn hàng nào. Đây là mẫu câu hỏi phỏng vấn JOIN thường gặp.

# Trang 8 — Nhập môn SQL nâng cao

## UNION và UNION ALL khác nhau ở điểm nào?

Cả UNION và UNION ALL đều dùng để kết hợp kết quả từ nhiều truy vấn, điểm khác nhau nằm ở cách xử lý hàng trùng lặp. UNION loại bỏ các hàng trùng lặp, chỉ giữ lại các hàng duy nhất. UNION ALL giữ lại toàn bộ các hàng, kể cả hàng trùng. Ngoài ra còn có INTERSECT lấy các hàng có ở cả hai truy vấn và EXCEPT lấy các hàng chỉ có ở truy vấn đầu; cả hai toán tử này cũng loại bỏ trùng lặp.

# Trang 9 — Thống kê cho Data Analyst

## p-value là gì và khi nào thì bác bỏ giả thuyết không (H0)?

Trong kiểm định giả thuyết, giả thuyết không (H0) phát biểu rằng không có tác động hoặc không có khác biệt, còn giả thuyết đối (H1) phát biểu rằng có tác động. p-value là xác suất thu được kết quả như đã quan sát hoặc cực đoan hơn, nếu H0 đúng. Khi p-value thấp, cụ thể p-value ≤ 0,05, ta bác bỏ H0 vì kết quả khó có thể do ngẫu nhiên. Ví dụ trong A/B testing, phiên bản B cho tỷ lệ chuyển đổi 7% so với 5% của A và p-value = 0,03 thì kết quả có ý nghĩa thống kê và nên chọn B.

# Trang 11 — Làm sạch dữ liệu và EDA

## EDA là gì và gồm những bước nào?

EDA (Exploratory Data Analysis) là quá trình khám phá và tóm tắt dữ liệu để phát hiện mẫu, xu hướng và bất thường — nói cách khác là bước "hiểu dữ liệu" trước khi phân tích sâu. Các bước chính gồm: tính thống kê tóm tắt như mean, median, std, min, max; dùng .describe() và .info() để xem kiểu dữ liệu và tổng quan; dùng value_counts() để xem tần suất các danh mục; kiểm tra correlation, tức mối quan hệ giữa các biến; và trực quan hóa để phát hiện mẫu và outlier. EDA thường đi sau bước làm sạch dữ liệu, vì dữ liệu sạch mới cho insight chính xác.

# Trang 12 — Trực quan hóa dữ liệu và công cụ BI

## Nên chọn biểu đồ Bar, Line, Pie, Scatter và Histogram trong những trường hợp nào?

Mỗi loại biểu đồ phù hợp với một mục đích thể hiện khác nhau. Biểu đồ Bar (cột) dùng để so sánh các danh mục, ví dụ doanh số theo khu vực. Biểu đồ Line (đường) dùng để thể hiện xu hướng theo thời gian, ví dụ doanh thu theo tháng. Biểu đồ Pie (tròn) dùng cho cấu phần và tỷ lệ phần trăm, ví dụ thị phần. Biểu đồ Scatter (phân tán) dùng để xem mối quan hệ và tương quan giữa hai biến, ví dụ giá so với nhu cầu. Biểu đồ Histogram dùng để thể hiện phân phối của một biến, ví dụ phân bố độ tuổi.

# Trang 13 — Business Metrics và KPIs

## Metric và KPI khác nhau như thế nào?

Metric là một phép đo cho bất kỳ hoạt động hoặc quy trình kinh doanh nào, dùng để theo dõi dữ liệu và các phép đo tổng quát — ví dụ lượt truy cập website, tổng doanh số, lượt xem trang. KPI (chỉ số hiệu suất chính) là metric gắn với một mục tiêu kinh doanh cụ thể, dùng để đo mức độ thành công hướng tới mục tiêu đó — ví dụ tăng trưởng doanh thu hàng tháng với mục tiêu 10%+. KPI đo lường sức khỏe và thành công của doanh nghiệp, vì vậy một KPI tốt nên đạt chuẩn SMART: rõ ràng, định lượng được, thực tế, phù hợp mục tiêu và có mốc thời gian.

# Trang 14 — Case Study và dự án Portfolio

## Phương pháp STAR dùng để kể chuyện trong Case Study và phỏng vấn gồm những phần nào?

STAR là phương pháp kể chuyện gồm bốn phần. S – Situation: đặt bối cảnh và vấn đề. T – Task: nêu mục tiêu và vai trò của bạn trong dự án. A – Action: trình bày bạn đã làm gì, dùng công cụ nào và qua các bước nào. R – Result: nêu kết quả, tác động và các chỉ số đạt được. Cách kể theo STAR giúp giải thích quá trình tư duy một cách rõ ràng, và cũng được dùng trong phỏng vấn hành vi, ví dụ: doanh số thấp trong Q2 (S), cần cải thiện doanh thu 15% (T), phân tích dữ liệu và chạy chiến dịch (A), doanh số tăng 20% sau 3 tháng (R).
