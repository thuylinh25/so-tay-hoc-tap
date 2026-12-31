# Trang 1 — Kiến thức nền tảng Data Analytics

## Data Analytics là gì và Data Analyst có vai trò gì?

Data Analytics là quá trình thu thập, làm sạch, khám phá và phân tích dữ liệu nhằm tìm ra những quy luật hữu ích, rút ra kết luận và hỗ trợ đưa ra các quyết định kinh doanh tốt hơn. Data Analyst là người biến dữ liệu thô thành insight có ý nghĩa: họ thu thập dữ liệu từ nhiều nguồn, làm sạch và chuẩn bị dữ liệu, khám phá để tìm quy luật, tạo báo cáo và dashboard, rồi đưa ra insight và đề xuất hỗ trợ ra quyết định dựa trên dữ liệu.

## Bốn loại Analytics khác nhau như thế nào?

Có bốn loại Analytics xếp theo mức độ tăng dần. Descriptive (điều gì đã xảy ra?) tóm tắt dữ liệu lịch sử để hiểu điều gì đã xảy ra. Diagnostic (tại sao điều đó xảy ra?) tìm ra nguyên nhân đằng sau các sự kiện đã xảy ra. Predictive (điều gì sẽ xảy ra?) dùng mô hình thống kê và Machine Learning để dự đoán kết quả tương lai. Prescriptive (chúng ta nên làm gì?) đề xuất hành động để đạt kết quả tốt nhất có thể.

# Trang 2 — Kiến thức nền tảng Excel

## Hàm COUNT và COUNTA trong Excel khác nhau thế nào?

Cả hai hàm đều dùng để đếm ô trong một vùng dữ liệu nhưng đối tượng đếm khác nhau. `COUNT(range)` chỉ đếm các ô chứa số, ví dụ `=COUNT(A2:A10)`. Còn `COUNTA(range)` đếm mọi ô không rỗng, kể cả ô chứa chữ, ví dụ `=COUNTA(A2:A10)`. Ngoài ra còn có COUNTIFS dùng để đếm dựa trên một hoặc nhiều điều kiện.

# Trang 3 — Excel cho phân tích dữ liệu

## Pivot Table là gì và cách tạo Pivot Table gồm những bước nào?

Pivot Table là tính năng mạnh mẽ của Excel dùng để tóm tắt, phân tích, khám phá và trình bày dữ liệu một cách có ý nghĩa, giúp tiết kiệm thời gian và cho insight tốt hơn. Cách tạo gồm các bước: chọn vùng dữ liệu, vào Insert → PivotTable, chọn New Worksheet hoặc Existing Worksheet, kéo các field vào Rows, Columns, Values và Filters, chọn giá trị tổng hợp như Sum, Count, Average, và Refresh dữ liệu khi cần. Từ Pivot Table có thể tạo tiếp Pivot Chart để trực quan hoá bản tóm tắt.

# Trang 4 — Kiến thức nền tảng SQL

## SQL là gì và các thành phần truy vấn cơ bản của SQL gồm những gì?

SQL (Structured Query Language) là ngôn ngữ dùng để giao tiếp với các relational database, giúp lưu trữ, truy xuất, lọc và thao tác dữ liệu một cách hiệu quả. Các thành phần cơ bản gồm: SELECT để truy xuất dữ liệu từ một table, WHERE để lọc dữ liệu dựa trên một điều kiện, DISTINCT để trả về các giá trị duy nhất, ORDER BY để sắp xếp kết quả, LIMIT để giới hạn số dòng trả về và alias (AS) để đặt tên tạm thời cho column hoặc table.

# Trang 5 — SQL Aggregation & Grouping

## Mệnh đề WHERE và HAVING trong SQL khác nhau như thế nào?
<!-- same: sql-50-interview:su-khac-nhau-giua-where-va-having-la-gi -->
<!-- hidden: trùng câu ở tài liệu khác (xem "same") -->

WHERE dùng để lọc các dòng trước khi nhóm (group), còn HAVING dùng để lọc các nhóm sau khi đã GROUP BY. Vì thứ tự đó, WHERE không thể dùng cùng với điều kiện aggregate, trong khi HAVING có thể dùng aggregate function, ví dụ `HAVING SUM(sales) > 80000`. Nói ngắn gọn: WHERE lọc dòng trước khi group, HAVING lọc nhóm sau khi group dựa trên điều kiện tổng hợp.

# Trang 6 — SQL Joins

## Primary Key và Foreign Key là gì?

Primary Key (PK) là định danh duy nhất cho mỗi dòng trong một table, ví dụ cột emp_id trong bảng employees. Foreign Key (FK) là column trong table này tham chiếu đến Primary Key của table khác, ví dụ cột dept_id trong employees tham chiếu đến dept_id (PK) của bảng departments. Mối liên hệ FK → PK chính là cơ sở để JOIN kết hợp dữ liệu giữa các table.

## INNER JOIN và LEFT JOIN khác nhau như thế nào?

INNER JOIN chỉ trả về các bản ghi khớp nhau từ cả hai table. LEFT JOIN trả về tất cả bản ghi từ table bên trái (A) và các bản ghi khớp từ table bên phải (B), nên bản ghi bên trái không có đối tác khớp vẫn xuất hiện. Tương tự, RIGHT JOIN giữ tất cả bản ghi của table bên phải, còn FULL OUTER JOIN trả về tất cả bản ghi từ cả hai table, khớp nếu có thể, ngược lại là NULL.

# Trang 7 — Advanced SQL Basics

## RANK() và DENSE_RANK() trong SQL khác nhau ở điểm nào?

Cả hai đều là window function dùng để xếp hạng và cho cùng một rank với các giá trị bằng nhau. Điểm khác biệt nằm ở rank kế tiếp: với RANK(), rank tiếp theo bị nhảy số (bỏ qua số hạng), còn với DENSE_RANK() thì không có khoảng trống, các rank nối tiếp nhau liên tục. Ngoài ra ROW_NUMBER() gán số thứ tự duy nhất cho các dòng trong một partition, không có chuyện trùng hạng.

# Trang 8 — Statistics cho Data Analyst

## IQR là gì và quy tắc Tukey dùng IQR để phát hiện outlier ra sao?

IQR (Interquartile Range) là khoảng tứ phân vị, tính bằng công thức `IQR = Q3 - Q1`, trong đó Q1 là phân vị 25% và Q3 là phân vị 75% của dữ liệu. Theo quy tắc Tukey, cận dưới là Q1 − 1.5×IQR và cận trên là Q3 + 1.5×IQR. Giá trị nào nằm ngoài hai cận này, tức nhỏ hơn cận dưới hoặc lớn hơn cận trên, được coi là outlier — giá trị nằm xa các điểm dữ liệu khác.

# Trang 9 — Python cho Data Analysis

## Trong pandas, loc và iloc khác nhau như thế nào?

Cả loc và iloc đều dùng để chọn dữ liệu trong DataFrame nhưng tiêu chí chọn khác nhau. `loc` chọn dựa trên label (nhãn), ví dụ `df.loc[0]` lấy dòng có nhãn 0. Còn `iloc` chọn dựa trên vị trí số nguyên, ví dụ `df.iloc[0,1]` lấy phần tử ở dòng 0, cột 1. Đây là một trong những câu hỏi phỏng vấn pandas thường gặp nhất.

# Trang 10 — Data Cleaning + EDA

## Data Cleaning là gì và có những cách nào để xử lý missing values?

Data Cleaning là quá trình phát hiện và sửa (hoặc xoá) dữ liệu sai, thiếu, không liên quan, trùng lặp hoặc sai định dạng nhằm cải thiện chất lượng và độ tin cậy của dữ liệu. Với missing values, trước hết nhận diện bằng `df.isnull().sum()`, sau đó xử lý theo một trong các cách: xoá dòng hoặc column chứa giá trị thiếu, điền bằng mean/median, dùng forward fill hoặc backward fill, hoặc điền bằng một giá trị cố định.
