# Trang 1 — Kiến thức SQL cơ bản

## SQL là gì?

SQL (Structured Query Language) là ngôn ngữ chuẩn dùng để lưu trữ, truy xuất, thao tác và quản lý dữ liệu trong các cơ sở dữ liệu quan hệ.

## Các loại lệnh SQL là gì?

Các lệnh SQL được phân thành 5 loại:

- **DDL** (CREATE, ALTER, DROP, TRUNCATE)
- **DML** (INSERT, UPDATE, DELETE)
- **DQL** (SELECT)
- **DCL** (GRANT, REVOKE)
- **TCL** (COMMIT, ROLLBACK, SAVEPOINT)

## Sự khác nhau giữa SQL và MySQL là gì?

- SQL là ngôn ngữ chuẩn dùng để làm việc với cơ sở dữ liệu quan hệ.
- MySQL là một RDBMS cụ thể sử dụng SQL làm ngôn ngữ của nó.

# Trang 2 — Khóa & ràng buộc (Keys & Constraints)

## Primary Key là gì?

Primary Key là một cột (hoặc tổ hợp nhiều cột) giúp xác định duy nhất mỗi dòng trong một bảng. Nó không được chứa giá trị NULL và phải là duy nhất.

## Foreign Key là gì?

Foreign Key là một cột tham chiếu đến Primary Key của một bảng khác. Nó giúp duy trì tính toàn vẹn tham chiếu (referential integrity) giữa các bảng.

## Sự khác nhau giữa Primary Key và Unique Key là gì?

| Đặc điểm | Primary Key | Unique Key |
|---|---|---|
| Tính duy nhất | Phải duy nhất | Phải duy nhất |
| Giá trị NULL | Không được chứa NULL | Có thể chứa một NULL (tùy DBMS) |
| Số lượng mỗi bảng | Chỉ có một Primary Key | Có thể có nhiều Unique Key |
| Mục đích | Xác định duy nhất mỗi dòng | Đảm bảo tính duy nhất của giá trị |

Một bảng có thể có nhiều Unique Key nhưng chỉ có một Primary Key.

# Trang 3 — Các lệnh SQL (CRUD)

## SELECT là gì?

Câu lệnh SELECT dùng để truy xuất dữ liệu từ một hoặc nhiều bảng.

```sql
SELECT EmpID, Name, Salary
FROM Employees;
```

## Sự khác nhau giữa DELETE, TRUNCATE và DROP là gì?

| Đặc điểm | DELETE | TRUNCATE | DROP |
|---|---|---|---|
| Chức năng | Xóa các dòng khỏi bảng | Xóa toàn bộ dòng khỏi bảng | Xóa hoàn toàn cấu trúc bảng |
| Mệnh đề WHERE | Có thể dùng WHERE | Không thể dùng WHERE | Không áp dụng |
| Rollback | Có thể rollback | Thường không thể rollback (tùy DBMS) | Thường không thể rollback (tùy DBMS) |
| Ảnh hưởng cấu trúc | Không | Không | Có |
| Identity / Auto Increment | Không reset | Reset lại identity | Không áp dụng |
| Tốc độ | Chậm hơn | Nhanh hơn | Rất nhanh |

# Trang 4 — Lọc & sắp xếp dữ liệu

## Mệnh đề WHERE là gì?

Mệnh đề WHERE dùng để lọc các bản ghi dựa trên một điều kiện cụ thể.

```sql
SELECT *
FROM Employees
WHERE Salary > 50000;
```

## Sự khác nhau giữa WHERE và HAVING là gì?

- WHERE lọc các dòng trước khi nhóm (grouping).
- HAVING lọc các nhóm sau khi dùng GROUP BY.

| | WHERE | HAVING |
|---|---|---|
| Vị trí | Dùng trước GROUP BY | Dùng sau GROUP BY |
| Đối tượng lọc | Lọc từng dòng riêng lẻ | Lọc theo nhóm |
| Hàm tổng hợp | Không thể dùng hàm tổng hợp | Có thể dùng hàm tổng hợp |

# Trang 5 — Hàm tổng hợp (Aggregate Functions)

## COUNT() là gì?

Hàm COUNT() dùng để trả về số dòng khớp với một điều kiện.

```sql
SELECT COUNT(*)
FROM Employees;
```

## GROUP BY là gì?

Mệnh đề GROUP BY dùng để nhóm các dòng có cùng giá trị ở các cột được chỉ định. Các hàm tổng hợp (aggregate function) thường được dùng cùng GROUP BY để tổng hợp dữ liệu.

```sql
SELECT Department, COUNT(*)
FROM Employees
GROUP BY Department;
```

# Trang 6 — SQL JOIN

## JOIN là gì?

JOIN dùng để kết hợp các dòng từ hai hoặc nhiều bảng dựa trên một cột liên quan giữa chúng.

```sql
SELECT *
FROM TableA A
JOIN TableB B
ON A.id = B.a_id;
```

## INNER JOIN là gì?

INNER JOIN chỉ trả về các dòng có giá trị khớp nhau ở cả hai bảng.

```sql
SELECT *
FROM TableA A
INNER JOIN TableB B
ON A.id = B.a_id;
```

## LEFT JOIN là gì?

LEFT JOIN trả về tất cả các dòng từ bảng bên trái và các dòng khớp từ bảng bên phải.

```sql
SELECT *
FROM TableA A
LEFT JOIN TableB B
ON A.id = B.a_id;
```

# Trang 7 — Subquery & truy vấn lồng nhau

## Subquery là gì?

Một subquery là một truy vấn được lồng bên trong một truy vấn khác. Nó có thể được dùng trong mệnh đề SELECT, FROM, WHERE hoặc HAVING, dùng để lọc dữ liệu một cách linh hoạt.

```sql
SELECT name, salary
FROM Employees
WHERE department_id IN
(SELECT id FROM Departments);
```

## Correlated Subquery là gì?

Một subquery tham chiếu đến một cột của truy vấn ngoài được gọi là correlated subquery. Nó thực thi một lần cho mỗi dòng.

```sql
SELECT name
FROM Employees e1
WHERE salary > (SELECT AVG(salary)
  FROM Employees e2
  WHERE e2.department_id = e1.department_id);
```

# Trang 8 — Các phép toán tập hợp (Set Operations)

## UNION là gì?

UNION kết hợp tập kết quả của hai truy vấn và loại bỏ các dòng trùng lặp.

```sql
SELECT name FROM TableA
UNION
SELECT name FROM TableB;
```

## UNION ALL là gì?

UNION ALL kết hợp tập kết quả của hai truy vấn và giữ lại toàn bộ các dòng trùng lặp.

```sql
SELECT name FROM TableA
UNION ALL
SELECT name FROM TableB;
```

# Trang 9 — CASE statement & logic điều kiện

## CASE Statement là gì?

Câu lệnh CASE dùng để thực hiện logic điều kiện và trả về các giá trị khác nhau dựa trên điều kiện. Nó rất hữu ích cho việc nhóm & phân loại.

```sql
SELECT name, salary,
CASE
  WHEN salary >= 100000 THEN 'High'
  WHEN salary >= 50000 THEN 'Medium'
  ELSE 'Low'
END AS Salary_Level
FROM Employees;
```

## COALESCE là gì?

COALESCE trả về giá trị non-null đầu tiên trong một danh sách biểu thức. Nó rất hữu ích khi làm việc với giá trị NULL.

```sql
SELECT name,
COALESCE(phone, mobile, 'Not Available') AS contact_no
FROM Employees;
```
