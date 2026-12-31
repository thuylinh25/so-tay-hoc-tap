# Trang 1 — Lương cao nhất & bản ghi trùng

## Làm sao để lấy mức lương cao thứ hai trong bảng nhân viên?
<!-- id: lam-sao-de-lay-muc-luong-cao-thu-hai-cua-mot-nhan-vien -->

Lấy giá trị lương lớn nhất trong số các mức lương nhỏ hơn mức lương cao nhất toàn bảng, bằng MAX lồng với một subquery MAX.

```sql
SELECT MAX(salary)
FROM employees
WHERE salary < (SELECT MAX(salary) FROM employees);
```

## Làm sao để lấy tất cả nhân viên có lương cao hơn mức lương trung bình?

So sánh lương của từng nhân viên với lương trung bình toàn bảng tính bằng subquery AVG.

```sql
SELECT *
FROM employees
WHERE salary > (SELECT AVG(salary) FROM employees);
```

## Làm sao để tìm các bản ghi trùng lặp trong bảng?

Nhóm dữ liệu theo cột cần kiểm tra và chỉ giữ các nhóm xuất hiện nhiều hơn một lần.

```sql
SELECT column_name, COUNT(*) AS count
FROM table_name
GROUP BY column_name
HAVING COUNT(*) > 1;
```

# Trang 2 — Xóa dòng trùng & bản ghi chung

## Làm sao để xoá các dòng bị trùng lặp?

Dùng CTE với ROW_NUMBER để đánh số các dòng trong từng nhóm trùng, rồi xóa các dòng có số thứ tự lớn hơn 1. Xóa thẳng từ CTE như dưới đây chỉ chạy trên SQL Server:

```sql
WITH CTE AS (
  SELECT column_name,
  ROW_NUMBER() OVER (PARTITION BY column_name ORDER BY column_name) AS row_num
  FROM table_name
)
DELETE FROM CTE WHERE row_num > 1;
```

Với MySQL, tự JOIN bảng với chính nó và giữ lại dòng có id nhỏ nhất:

```sql
DELETE t1
FROM table_name t1
JOIN table_name t2
  ON t1.column_name = t2.column_name
 AND t1.id > t2.id;
```

## Làm sao để lấy các bản ghi chung giữa hai bảng?

Dùng phép INTERSECT để lấy phần bản ghi xuất hiện ở cả hai bảng.

```sql
SELECT *
FROM table1
INTERSECT
SELECT *
FROM table2;
```

# Trang 3 — Lọc theo năm & phòng ban đông nhất

## Làm sao để viết truy vấn tìm tất cả nhân viên gia nhập vào năm 2020?

Lọc nhân viên theo năm của ngày gia nhập bằng hàm YEAR.

```sql
SELECT *
FROM employees
WHERE YEAR(join_date) = 2020;
```

## Làm sao để tìm phòng ban có nhiều nhân viên nhất?

Đếm số nhân viên theo từng phòng ban, sắp xếp giảm dần theo số lượng và lấy phòng ban đầu tiên.

```sql
SELECT department_id, COUNT(*)
FROM employees
GROUP BY department_id
ORDER BY COUNT(*) DESC
LIMIT 1;
```

# Trang 4 — Lương theo phòng ban & tăng lương

## Viết truy vấn tìm nhân viên có lương cao nhất trong mỗi phòng ban.

Với mỗi nhân viên, so sánh lương của họ với mức lương cao nhất của chính phòng ban đó bằng subquery tương quan (correlated subquery).

```sql
SELECT department_id, employee_id, salary
FROM employees AS e
WHERE salary = (SELECT MAX(salary)
  FROM employees
  WHERE department_id = e.department_id);
```

## Làm sao để viết truy vấn tăng lương 10% cho tất cả nhân viên?

Cập nhật cột lương của mọi nhân viên bằng cách nhân lương hiện tại với 1.1.

```sql
UPDATE employees
SET salary = salary * 1.1;
```

# Trang 5 — Bản ghi đầu/cuối & lương trung bình theo phòng ban

## Làm sao để lấy bản ghi đầu tiên và cuối cùng trong bảng?

Gộp bản ghi đầu tiên (sắp xếp tăng dần theo employee_id, lấy 1) với bản ghi cuối cùng (sắp xếp giảm dần, lấy 1) bằng UNION ALL.

```sql
(SELECT * FROM employees ORDER BY employee_id ASC LIMIT 1)
UNION ALL
(SELECT * FROM employees ORDER BY employee_id DESC LIMIT 1);
```

## Làm sao để tìm phòng ban có mức lương trung bình thấp nhất?

Tính lương trung bình theo từng phòng ban, sắp xếp tăng dần và lấy phòng ban đầu tiên.

```sql
SELECT department_id, AVG(salary)
FROM employees
GROUP BY department_id
ORDER BY AVG(salary) ASC
LIMIT 1;
```

# Trang 6 — Thâm niên & xóa dữ liệu giữ cấu trúc

## Làm sao để hiển thị tất cả nhân viên đã làm việc trong công ty hơn 5 năm?

Lọc nhân viên có ngày gia nhập trước mốc "hôm nay lùi lại 5 năm". Không nên so với 1825 ngày vì còn có năm nhuận.

```sql
SELECT *
FROM employees
WHERE join_date < DATE_SUB(CURDATE(), INTERVAL 5 YEAR);
```

## Làm sao để viết truy vấn xoá hết dữ liệu trong một bảng nhưng vẫn giữ nguyên cấu trúc bảng?

Dùng TRUNCATE TABLE để xóa toàn bộ dữ liệu trong bảng mà vẫn giữ nguyên cấu trúc bảng.

```sql
TRUNCATE TABLE table_name;
```

# Trang 7 — Cấp dưới & lương cao thứ hai theo phòng ban

## Làm sao để tìm tất cả nhân viên không có cấp dưới nào?

Nhân viên không có cấp dưới là nhân viên mà employee_id của họ không xuất hiện trong danh sách manager_id của bất kỳ ai.

```sql
SELECT *
FROM employees
WHERE employee_id NOT IN (SELECT manager_id
FROM employees WHERE
manager_id IS NOT NULL);
```

## Làm sao để tìm mức lương cao thứ hai của mỗi phòng ban?

Xếp hạng lương trong từng phòng ban bằng DENSE_RANK rồi lấy mức lương có hạng bằng 2.

```sql
SELECT department_id, salary
FROM (SELECT department_id, salary,
DENSE_RANK() OVER (PARTITION BY department_id ORDER BY salary DESC) AS salary_rank
FROM employees) AS ranked_salaries
WHERE salary_rank = 2;
```

# Trang 8 — Nhân viên ở cả hai phòng ban

## Làm sao để tìm nhân viên làm việc ở cả hai phòng ban 101 và 102?

Một nhân viên làm ở nhiều phòng ban thì dữ liệu phải nằm ở bảng trung gian, ví dụ employee_departments (mỗi dòng là một cặp nhân viên – phòng ban). Lọc nhân viên thuộc hai phòng ban 101 và 102, nhóm theo nhân viên và giữ người có đủ 2 phòng ban khác nhau.

```sql
SELECT employee_id
FROM employee_departments
WHERE department_id IN (101, 102)
GROUP BY employee_id
HAVING COUNT(DISTINCT department_id) = 2;
```

# Trang 9 — Cập nhật lương theo phòng ban

## Làm sao để cập nhật lương nhân viên theo phòng ban?

Dùng CASE trong lệnh UPDATE để áp mức tăng khác nhau cho từng phòng ban: phòng 101 tăng 10%, phòng 102 tăng 5%, còn lại giữ nguyên.

```sql
UPDATE employees
SET salary = CASE
WHEN department_id = 101 THEN salary * 1.10
WHEN department_id = 102 THEN salary * 1.05
ELSE salary
END;
```

# Trang 10 — Gia nhập cùng tháng/năm với quản lý

## Làm sao để tìm nhân viên gia nhập công ty cùng tháng và năm với quản lý của họ?

Tự JOIN bảng employees với chính nó để ghép nhân viên với quản lý, rồi so sánh tháng và năm gia nhập của hai người.

```sql
SELECT e.employee_id, e.name
FROM employees e
JOIN employees m ON e.manager_id = m.employee_id
WHERE MONTH(e.join_date) = MONTH(m.join_date)
AND YEAR(e.join_date) = YEAR(m.join_date);
```

# Trang 11 — Lương cao hơn quản lý

## Làm sao để tìm nhân viên có lương cao hơn lương của quản lý?
<!-- id: how-to-find-employees-whose-salary-is-higher-than-their-manager-s-salary -->

Tự JOIN bảng employees với chính nó để ghép nhân viên với quản lý, rồi giữ những người có lương lớn hơn lương của quản lý.

```sql
SELECT e.employee_id, e.name
FROM employees e
JOIN employees m ON e.manager_id = m.employee_id
WHERE e.salary > m.salary;
```

# Trang 12 — Top 3 lương cao nhất mỗi phòng ban

## Làm sao để tìm 3 nhân viên có lương cao nhất trong mỗi phòng ban?

Xếp hạng nhân viên theo lương trong từng phòng ban bằng DENSE_RANK rồi lấy những người thuộc 3 hạng đầu (salary_rank <= 3).

```sql
SELECT *
FROM (
  SELECT *,
  DENSE_RANK() OVER (PARTITION BY department_id ORDER BY salary DESC) AS salary_rank
  FROM employees
) AS ranked_employees
WHERE salary_rank <= 3;
```
