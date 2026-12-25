// Mục Practice SQL: một database mẫu nhỏ (công ty: phòng ban + nhân viên) cùng
// bộ bài tập viết SQL trên đó. Người học viết cú pháp MySQL/PostgreSQL; engine
// dịch sang SQLite để chạy và chấm ngay trong trình duyệt (xem lib/tsql.ts).
// Thêm bài mới = thêm một mục vào EXERCISES (solution được chạy thử khi kiểm chứng).

/** SQL tạo + nạp dữ liệu mẫu. Mọi bài tập đều chạy trên đúng dữ liệu này. */
export const SEED_SQL = `
CREATE TABLE departments (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  location TEXT NOT NULL
);
CREATE TABLE employees (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  dept_id INTEGER NOT NULL REFERENCES departments(id),
  salary INTEGER NOT NULL,
  hire_date TEXT NOT NULL,
  manager_id INTEGER REFERENCES employees(id)
);
INSERT INTO departments (id, name, location) VALUES
  (1, 'Kế toán', 'Hà Nội'),
  (2, 'Kỹ thuật', 'Hà Nội'),
  (3, 'Kinh doanh', 'TP. Hồ Chí Minh'),
  (4, 'Nhân sự', 'Đà Nẵng');
INSERT INTO employees (id, name, dept_id, salary, hire_date, manager_id) VALUES
  (1, 'Nguyễn Văn An', 2, 3200, '2019-03-15', NULL),
  (2, 'Trần Thị Bình', 2, 2900, '2020-07-01', 1),
  (3, 'Lê Hoàng Cường', 2, 2500, '2021-11-20', 1),
  (4, 'Hoàng Văn Đức', 2, 2900, '2022-05-10', 1),
  (5, 'Phạm Thu Dung', 1, 1800, '2018-09-01', NULL),
  (6, 'Đỗ Văn Em', 1, 1500, '2023-02-14', 5),
  (7, 'Bùi Thị Lan', 1, 1800, '2021-06-30', 5),
  (8, 'Vũ Thị Phượng', 3, 2700, '2019-12-02', NULL),
  (9, 'Ngô Văn Giang', 3, 2700, '2020-04-18', 8),
  (10, 'Đặng Thu Hằng', 3, 2100, '2022-08-25', 8),
  (11, 'Trịnh Văn Khoa', 4, 1600, '2021-01-11', NULL);

CREATE TABLE projects (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  start_date TEXT NOT NULL,
  end_date TEXT
);
CREATE TABLE employee_projects (
  employee_id INTEGER NOT NULL REFERENCES employees(id),
  project_id INTEGER NOT NULL REFERENCES projects(id),
  role TEXT NOT NULL,
  PRIMARY KEY (employee_id, project_id)
);
INSERT INTO projects (id, name, start_date, end_date) VALUES
  (1, 'Website bán hàng', '2023-01-15', '2023-06-30'),
  (2, 'App di động', '2023-03-01', NULL),
  (3, 'Nâng cấp hệ thống kế toán', '2022-09-01', '2023-02-28'),
  (4, 'Chiến dịch mở rộng thị trường', '2023-05-10', NULL),
  (5, 'Đào tạo nội bộ', '2021-04-01', '2021-12-31');
INSERT INTO employee_projects (employee_id, project_id, role) VALUES
  (1, 1, 'Trưởng nhóm'),
  (2, 1, 'Lập trình viên'),
  (3, 1, 'Lập trình viên'),
  (4, 2, 'Lập trình viên'),
  (2, 2, 'Kiểm thử'),
  (5, 3, 'Kế toán trưởng'),
  (6, 3, 'Kế toán viên'),
  (7, 3, 'Kế toán viên'),
  (8, 4, 'Trưởng nhóm'),
  (9, 4, 'Nhân viên kinh doanh'),
  (10, 4, 'Nhân viên kinh doanh'),
  (11, 5, 'Điều phối'),
  (5, 5, 'Giảng viên');
`;

/** Các bảng của DB mẫu, theo thứ tự hiển thị. */
export const PRACTICE_TABLES = ['departments', 'employees', 'projects', 'employee_projects'] as const;

export interface SqlExercise {
  id: string;
  topic: string;
  level: 'Dễ' | 'Trung bình' | 'Khó';
  title: string;
  /** Đề bài; đoạn trong dấu ` được hiển thị dạng code. */
  prompt: string;
  hint: string;
  /** Khung SQL gợi ý sẵn trong ô soạn thảo. */
  starter: string;
  /** Câu SQL đáp án — kết quả chạy câu này là chuẩn để chấm. */
  solution: string;
  /** true = thứ tự dòng cũng phải khớp (bài có yêu cầu sắp xếp xác định). */
  ordered?: boolean;
}

export const EXERCISES: SqlExercise[] = [
  {
    id: 'select-all',
    topic: 'SELECT cơ bản',
    level: 'Dễ',
    title: 'Danh sách nhân viên',
    prompt: 'Lấy tên và lương của tất cả nhân viên trong bảng `employees`. Kết quả 2 cột theo thứ tự: `name`, `salary`.',
    hint: 'Chỉ cần SELECT hai cột đó FROM employees, không cần điều kiện.',
    starter: 'SELECT\nFROM employees;',
    solution: 'SELECT name, salary FROM employees',
  },
  {
    id: 'where-salary',
    topic: 'WHERE',
    level: 'Dễ',
    title: 'Lọc theo lương',
    prompt: 'Lấy tên và lương của những nhân viên có lương từ 2500 trở lên (tính cả 2500). Kết quả 2 cột theo thứ tự: `name`, `salary`.',
    hint: 'Dùng WHERE salary >= 2500.',
    starter: 'SELECT name, salary\nFROM employees\nWHERE ',
    solution: 'SELECT name, salary FROM employees WHERE salary >= 2500',
  },
  {
    id: 'top3-salary',
    topic: 'TOP · ORDER BY',
    level: 'Dễ',
    title: 'Top 3 lương cao nhất',
    prompt: 'Lấy 3 nhân viên lương cao nhất. Kết quả 2 cột theo thứ tự: `name`, `salary`; sắp xếp lương giảm dần, nếu trùng lương thì người có `id` nhỏ hơn đứng trước.',
    hint: 'Dùng LIMIT 3, sắp xếp ORDER BY salary DESC, id ASC.',
    starter: 'SELECT name, salary\nFROM employees\nORDER BY \nLIMIT 3',
    solution: 'SELECT name, salary FROM employees ORDER BY salary DESC, id ASC LIMIT 3',
    ordered: true,
  },
  {
    id: 'join-dept',
    topic: 'JOIN',
    level: 'Trung bình',
    title: 'Nhân viên và phòng ban',
    prompt: 'Liệt kê mọi nhân viên kèm tên phòng ban của họ, mỗi nhân viên một dòng. Kết quả 2 cột theo thứ tự: `name` (tên nhân viên) và `dept_name` (tên phòng ban, lấy từ `departments.name`).',
    hint: 'JOIN departments ON departments.id = employees.dept_id, nhớ đặt alias cho cột tên phòng ban.',
    starter: 'SELECT e.name, d.name AS dept_name\nFROM employees e\nJOIN departments d ON ',
    solution: 'SELECT e.name, d.name AS dept_name FROM employees e JOIN departments d ON d.id = e.dept_id',
  },
  {
    id: 'join-where-city',
    topic: 'JOIN · WHERE',
    level: 'Trung bình',
    title: 'Nhân viên ở TP. Hồ Chí Minh',
    prompt: 'Lấy tên các nhân viên thuộc phòng ban đóng tại `TP. Hồ Chí Minh` (cột `location` của bảng `departments`). Kết quả 1 cột: `name` (tên nhân viên).',
    hint: 'JOIN hai bảng rồi lọc WHERE d.location = \'TP. Hồ Chí Minh\'.',
    starter: 'SELECT e.name\nFROM employees e\nJOIN departments d ON d.id = e.dept_id\nWHERE ',
    solution: "SELECT e.name FROM employees e JOIN departments d ON d.id = e.dept_id WHERE d.location = 'TP. Hồ Chí Minh'",
  },
  {
    id: 'group-count',
    topic: 'GROUP BY',
    level: 'Trung bình',
    title: 'Số nhân viên mỗi phòng',
    prompt: 'Mỗi phòng ban một dòng, gồm 2 cột theo thứ tự: `dept_name` (tên phòng ban, lấy từ `departments.name`) và `headcount` (số nhân viên của phòng).',
    hint: 'JOIN rồi GROUP BY tên phòng ban, dùng COUNT(*).',
    starter: 'SELECT d.name AS dept_name, COUNT(*) AS headcount\nFROM departments d\nJOIN employees e ON e.dept_id = d.id\nGROUP BY ',
    solution: 'SELECT d.name AS dept_name, COUNT(*) AS headcount FROM departments d JOIN employees e ON e.dept_id = d.id GROUP BY d.name',
  },
  {
    id: 'group-avg',
    topic: 'GROUP BY',
    level: 'Trung bình',
    title: 'Lương trung bình mỗi phòng',
    prompt: 'Mỗi phòng ban một dòng, gồm 2 cột theo thứ tự: `dept_name` (tên phòng ban, lấy từ `departments.name`) và `avg_salary` (lương trung bình của nhân viên trong phòng).',
    hint: 'Tương tự bài đếm số nhân viên, thay COUNT(*) bằng AVG(e.salary).',
    starter: 'SELECT d.name AS dept_name, AVG(e.salary) AS avg_salary\nFROM employees e\nJOIN departments d ON d.id = e.dept_id\nGROUP BY ',
    solution: 'SELECT d.name AS dept_name, AVG(e.salary) AS avg_salary FROM employees e JOIN departments d ON d.id = e.dept_id GROUP BY d.name',
  },
  {
    id: 'having-avg',
    topic: 'HAVING',
    level: 'Trung bình',
    title: 'Phòng ban lương cao',
    prompt: 'Chỉ liệt kê những phòng ban có lương trung bình lớn hơn 2000 (không tính 2000), mỗi phòng một dòng. Kết quả 2 cột theo thứ tự: `dept_name` (tên phòng ban, lấy từ `departments.name`) và `avg_salary` (lương trung bình của phòng).',
    hint: 'Điều kiện trên giá trị tổng hợp (AVG) phải đặt ở HAVING, không phải WHERE.',
    starter: 'SELECT d.name AS dept_name, AVG(e.salary) AS avg_salary\nFROM employees e\nJOIN departments d ON d.id = e.dept_id\nGROUP BY d.name\nHAVING ',
    solution: 'SELECT d.name AS dept_name, AVG(e.salary) AS avg_salary FROM employees e JOIN departments d ON d.id = e.dept_id GROUP BY d.name HAVING AVG(e.salary) > 2000',
  },
  {
    id: 'subquery-avg',
    topic: 'Subquery',
    level: 'Khó',
    title: 'Trên mức trung bình',
    prompt: 'Lấy những nhân viên có lương cao hơn lương trung bình của toàn công ty. Kết quả 2 cột theo thứ tự: `name`, `salary`.',
    hint: 'WHERE salary > (SELECT AVG(salary) FROM employees).',
    starter: 'SELECT name, salary\nFROM employees\nWHERE salary > ()',
    solution: 'SELECT name, salary FROM employees WHERE salary > (SELECT AVG(salary) FROM employees)',
  },
  {
    id: 'second-highest',
    topic: 'Subquery',
    level: 'Khó',
    title: 'Lương cao thứ hai của mỗi phòng ban',
    prompt: 'Với mỗi phòng ban, tìm mức lương cao thứ hai trong phòng (mức lương khác nhau, không tính người trùng mức cao nhất). Phòng nào chỉ có một mức lương thì không xuất hiện. Kết quả 2 cột theo thứ tự: `dept_name` (tên phòng ban, lấy từ `departments.name`) và `second_highest_salary`; sắp xếp theo tên phòng ban tăng dần.',
    hint: 'Mức cao thứ hai = MAX(salary) trong số các lương nhỏ hơn MAX của chính phòng ban đó (dùng subquery tương quan theo dept_id).',
    starter: 'SELECT d.name AS dept_name, MAX(e.salary) AS second_highest_salary\nFROM employees e\nJOIN departments d ON d.id = e.dept_id\nWHERE e.salary < ()\nGROUP BY d.name\nORDER BY d.name;',
    solution: `SELECT d.name AS dept_name, MAX(e.salary) AS second_highest_salary
FROM employees e
JOIN departments d ON d.id = e.dept_id
WHERE e.salary < (
  SELECT MAX(salary) FROM employees
  WHERE dept_id = e.dept_id
)
GROUP BY d.name
ORDER BY d.name`,
    ordered: true,
  },
  {
    id: 'self-join-manager',
    topic: 'Self JOIN',
    level: 'Khó',
    title: 'Nhân viên và quản lý',
    prompt: 'Liệt kê các nhân viên có quản lý trực tiếp (bỏ qua người không có quản lý), mỗi nhân viên một dòng. Kết quả 2 cột theo thứ tự: `employee` (tên nhân viên) và `manager` (tên người quản lý trực tiếp — cũng là một dòng trong bảng `employees`, có `id` bằng `manager_id` của nhân viên).',
    hint: 'Tự JOIN bảng employees với chính nó: một bản làm nhân viên (e), một bản làm quản lý (m), nối m.id = e.manager_id.',
    starter: 'SELECT e.name AS employee, m.name AS manager\nFROM employees e\nJOIN employees m ON ',
    solution: 'SELECT e.name AS employee, m.name AS manager FROM employees e JOIN employees m ON m.id = e.manager_id',
  },
  {
    id: 'window-rank',
    topic: 'Window function',
    level: 'Khó',
    title: 'Xếp hạng lương trong phòng',
    prompt: 'Liệt kê mọi nhân viên kèm hạng lương của họ trong phòng ban của mình: lương cao nhất phòng hạng 1; hai người bằng lương thì cùng hạng và hạng sau bị nhảy số (vd 1, 2, 2, 4). Kết quả 4 cột theo thứ tự: `name`, `dept_id`, `salary`, `salary_rank` (hạng).',
    hint: 'Dùng RANK() OVER (PARTITION BY dept_id ORDER BY salary DESC).',
    starter: 'SELECT name, dept_id, salary,\n  RANK() OVER () AS salary_rank\nFROM employees;',
    solution: 'SELECT name, dept_id, salary, RANK() OVER (PARTITION BY dept_id ORDER BY salary DESC) AS salary_rank FROM employees',
  },
  {
    id: 'like-thi',
    topic: 'WHERE',
    level: 'Dễ',
    title: 'Tìm theo mẫu tên',
    prompt: 'Lấy tên các nhân viên có chứa chữ `Thị` ở bất kỳ vị trí nào trong tên. Kết quả 1 cột: `name`.',
    hint: "Dùng LIKE với ký tự đại diện %: WHERE name LIKE '%Thị%'.",
    starter: 'SELECT name\nFROM employees\nWHERE name LIKE ',
    solution: "SELECT name FROM employees WHERE name LIKE '%Thị%'",
  },
  {
    id: 'distinct-location',
    topic: 'SELECT cơ bản',
    level: 'Dễ',
    title: 'Địa điểm không trùng',
    prompt: 'Lấy danh sách địa điểm của các phòng ban, mỗi địa điểm chỉ xuất hiện một lần. Kết quả 1 cột: `location`.',
    hint: 'Dùng SELECT DISTINCT location.',
    starter: 'SELECT\nFROM departments;',
    solution: 'SELECT DISTINCT location FROM departments',
  },
  {
    id: 'agg-company',
    topic: 'Hàm tổng hợp',
    level: 'Dễ',
    title: 'Tổng quan lương công ty',
    prompt: 'Tính 3 con số của toàn công ty trong đúng một dòng kết quả. Kết quả 3 cột theo thứ tự: `total_salary` (tổng lương), `max_salary` (lương cao nhất), `min_salary` (lương thấp nhất).',
    hint: 'SUM, MAX, MIN trên bảng employees, không cần GROUP BY.',
    starter: 'SELECT SUM(salary) AS total_salary,\nFROM employees;',
    solution: 'SELECT SUM(salary) AS total_salary, MAX(salary) AS max_salary, MIN(salary) AS min_salary FROM employees',
  },
  {
    id: 'group-by-location',
    topic: 'GROUP BY',
    level: 'Trung bình',
    title: 'Số nhân viên theo thành phố',
    prompt: 'Mỗi địa điểm phòng ban (cột `location` của `departments`) một dòng, gồm 2 cột theo thứ tự: `location` và `headcount` (tổng số nhân viên của các phòng đóng tại địa điểm đó).',
    hint: 'JOIN hai bảng rồi GROUP BY d.location thay vì tên phòng ban.',
    starter: 'SELECT d.location, COUNT(*) AS headcount\nFROM departments d\nJOIN employees e ON e.dept_id = d.id\nGROUP BY ',
    solution: 'SELECT d.location, COUNT(*) AS headcount FROM departments d JOIN employees e ON e.dept_id = d.id GROUP BY d.location',
  },
  {
    id: 'left-join-count',
    topic: 'LEFT JOIN',
    level: 'Trung bình',
    title: 'Mọi phòng ban, kể cả phòng trống',
    prompt: 'Liệt kê mọi phòng ban, mỗi phòng một dòng, kèm số nhân viên. Phòng ban chưa có nhân viên nào vẫn phải xuất hiện với số 0. Kết quả 2 cột theo thứ tự: `dept_name` (tên phòng ban, lấy từ `departments.name`) và `headcount` (số nhân viên).',
    hint: 'LEFT JOIN từ departments sang employees và đếm COUNT(e.id) — COUNT(*) sẽ đếm cả dòng NULL thành 1.',
    starter: 'SELECT d.name AS dept_name, COUNT(e.id) AS headcount\nFROM departments d\nLEFT JOIN employees e ON e.dept_id = d.id\nGROUP BY ',
    solution: 'SELECT d.name AS dept_name, COUNT(e.id) AS headcount FROM departments d LEFT JOIN employees e ON e.dept_id = d.id GROUP BY d.name',
  },
  {
    id: 'union-names',
    topic: 'UNION',
    level: 'Trung bình',
    title: 'Một danh sách chung',
    prompt: 'Gộp tên của mọi phòng ban và tên của mọi nhân viên thành một danh sách duy nhất, tên trùng nhau chỉ giữ một lần. Kết quả 1 cột: `label` (cái tên).',
    hint: 'SELECT name AS label FROM departments UNION SELECT name FROM employees — UNION tự loại trùng.',
    starter: 'SELECT name AS label\nFROM departments\n',
    solution: 'SELECT name AS label FROM departments UNION SELECT name FROM employees',
  },
  {
    id: 'case-salary-band',
    topic: 'CASE',
    level: 'Trung bình',
    title: 'Phân hạng lương',
    prompt: 'Liệt kê mọi nhân viên kèm mức phân hạng lương: lương từ 2800 trở lên là `Cao`, từ 2000 đến dưới 2800 là `Trung bình`, còn lại là `Thấp`. Kết quả 3 cột theo thứ tự: `name`, `salary`, `salary_band` (chữ `Cao` / `Trung bình` / `Thấp`).',
    hint: "CASE WHEN salary >= 2800 THEN 'Cao' WHEN salary >= 2000 THEN 'Trung bình' ELSE 'Thấp' END.",
    starter: 'SELECT name, salary,\n  CASE\n  END AS salary_band\nFROM employees;',
    solution: "SELECT name, salary, CASE WHEN salary >= 2800 THEN 'Cao' WHEN salary >= 2000 THEN 'Trung bình' ELSE 'Thấp' END AS salary_band FROM employees",
  },
  {
    id: 'date-year-count',
    topic: 'Hàm ngày tháng',
    level: 'Trung bình',
    title: 'Tuyển dụng theo năm',
    prompt: 'Đếm số nhân viên được tuyển theo từng năm (năm lấy từ `hire_date`), mỗi năm một dòng. Kết quả 2 cột theo thứ tự: `hire_year` (năm tuyển, dạng số, vd 2019) và `headcount` (số người tuyển năm đó); sắp xếp theo năm tăng dần.',
    hint: 'Lấy năm bằng EXTRACT(YEAR FROM hire_date) rồi GROUP BY theo biểu thức đó.',
    starter: 'SELECT EXTRACT(YEAR FROM hire_date) AS hire_year, COUNT(*) AS headcount\nFROM employees\nGROUP BY \nORDER BY ',
    solution: 'SELECT EXTRACT(YEAR FROM hire_date) AS hire_year, COUNT(*) AS headcount FROM employees GROUP BY hire_year ORDER BY hire_year',
    ordered: true,
  },
  {
    id: 'subquery-in-hanoi',
    topic: 'Subquery',
    level: 'Trung bình',
    title: 'Nhân viên Hà Nội (không JOIN)',
    prompt: 'Lấy tên các nhân viên thuộc phòng ban đóng tại `Hà Nội` — không dùng JOIN, hãy dùng subquery với `IN`. Kết quả 1 cột: `name`.',
    hint: "WHERE dept_id IN (SELECT id FROM departments WHERE location = 'Hà Nội').",
    starter: 'SELECT name\nFROM employees\nWHERE dept_id IN ()',
    solution: "SELECT name FROM employees WHERE dept_id IN (SELECT id FROM departments WHERE location = 'Hà Nội')",
  },
  {
    id: 'correlated-above-dept-avg',
    topic: 'Subquery',
    level: 'Khó',
    title: 'Cao hơn trung bình phòng mình',
    prompt: 'Lấy những nhân viên có lương cao hơn lương trung bình của chính phòng ban của họ (so với phòng mình, không phải cả công ty). Kết quả 3 cột theo thứ tự: `name`, `salary`, `dept_id`.',
    hint: 'Subquery tương quan: AVG(salary) của employees WHERE dept_id = e.dept_id (cùng phòng với dòng đang xét).',
    starter: 'SELECT name, salary, dept_id\nFROM employees e\nWHERE salary > ()',
    solution: 'SELECT name, salary, dept_id FROM employees e WHERE salary > (SELECT AVG(salary) FROM employees WHERE dept_id = e.dept_id)',
  },
  {
    id: 'exists-manager',
    topic: 'EXISTS',
    level: 'Khó',
    title: 'Ai đang làm quản lý?',
    prompt: 'Lấy tên những nhân viên đang là quản lý trực tiếp của ít nhất một nhân viên khác (có người mà `manager_id` trỏ tới họ). Mỗi người chỉ xuất hiện một lần. Kết quả 1 cột: `name`.',
    hint: 'EXISTS (SELECT 1 FROM employees m WHERE m.manager_id = e.id) — tồn tại ít nhất một dòng có manager_id trỏ về người này.',
    starter: 'SELECT name\nFROM employees e\nWHERE EXISTS ()',
    solution: 'SELECT name FROM employees e WHERE EXISTS (SELECT 1 FROM employees m WHERE m.manager_id = e.id)',
  },
  {
    id: 'self-join-left-all',
    topic: 'Self JOIN',
    level: 'Trung bình',
    title: 'Mọi nhân viên và quản lý',
    prompt: 'Liệt kê mọi nhân viên, mỗi người một dòng, kèm tên quản lý trực tiếp. Nhân viên không có quản lý vẫn phải xuất hiện, cột quản lý để NULL. Kết quả 2 cột theo thứ tự: `employee` (tên nhân viên) và `manager` (tên người quản lý trực tiếp, cũng nằm trong bảng `employees`).',
    hint: 'Giống bài self join trước nhưng dùng LEFT JOIN để không mất các nhân viên có manager_id là NULL.',
    starter: 'SELECT e.name AS employee, m.name AS manager\nFROM employees e\nLEFT JOIN employees m ON ',
    solution: 'SELECT e.name AS employee, m.name AS manager FROM employees e LEFT JOIN employees m ON m.id = e.manager_id',
  },
  {
    id: 'manager-report-count',
    topic: 'Self JOIN',
    level: 'Khó',
    title: 'Mỗi quản lý có mấy nhân viên?',
    prompt: 'Mỗi người quản lý (có ít nhất một nhân viên trực tiếp) một dòng, gồm 2 cột theo thứ tự: `manager` (tên người quản lý) và `direct_reports` (số nhân viên có `manager_id` trỏ tới người đó).',
    hint: 'Self join rồi GROUP BY theo quản lý (m.name) và COUNT(*).',
    starter: 'SELECT m.name AS manager, COUNT(*) AS direct_reports\nFROM employees e\nJOIN employees m ON m.id = e.manager_id\nGROUP BY ',
    solution: 'SELECT m.name AS manager, COUNT(*) AS direct_reports FROM employees e JOIN employees m ON m.id = e.manager_id GROUP BY m.name',
  },
  {
    id: 'project-members',
    topic: 'JOIN nhiều bảng',
    level: 'Trung bình',
    title: 'Ai tham gia dự án nào?',
    prompt: 'Liệt kê mọi lượt tham gia dự án (mỗi dòng của bảng `employee_projects` là một lượt). Kết quả 3 cột theo thứ tự: `project_name` (tên dự án, lấy từ `projects.name`), `employee` (tên nhân viên) và `role` (vai trò, nằm ở bảng `employee_projects`).',
    hint: 'JOIN 3 bảng: employee_projects nối với projects (lấy tên dự án) và employees (lấy tên nhân viên).',
    starter: 'SELECT p.name AS project_name, e.name AS employee, ep.role\nFROM employee_projects ep\nJOIN projects p ON \nJOIN employees e ON ',
    solution: 'SELECT p.name AS project_name, e.name AS employee, ep.role FROM employee_projects ep JOIN projects p ON p.id = ep.project_id JOIN employees e ON e.id = ep.employee_id',
  },
  {
    id: 'project-member-count',
    topic: 'JOIN nhiều bảng',
    level: 'Trung bình',
    title: 'Số thành viên mỗi dự án',
    prompt: 'Mỗi dự án có thành viên một dòng, gồm 2 cột theo thứ tự: `project_name` (tên dự án, lấy từ `projects.name`) và `member_count` (số lượt nhân viên tham gia dự án đó).',
    hint: 'JOIN projects với employee_projects rồi GROUP BY tên dự án, COUNT(*).',
    starter: 'SELECT p.name AS project_name, COUNT(*) AS member_count\nFROM projects p\nJOIN employee_projects ep ON ep.project_id = p.id\nGROUP BY ',
    solution: 'SELECT p.name AS project_name, COUNT(*) AS member_count FROM projects p JOIN employee_projects ep ON ep.project_id = p.id GROUP BY p.name',
  },
  {
    id: 'multi-project-having',
    topic: 'HAVING',
    level: 'Khó',
    title: 'Nhân viên nhiều dự án',
    prompt: 'Tìm các nhân viên tham gia từ 2 dự án trở lên (tính cả 2), mỗi người một dòng. Kết quả 2 cột theo thứ tự: `name` (tên nhân viên) và `project_count` (số dự án họ tham gia).',
    hint: 'GROUP BY nhân viên trên bảng employee_projects, lọc bằng HAVING COUNT(*) >= 2.',
    starter: 'SELECT e.name, COUNT(*) AS project_count\nFROM employee_projects ep\nJOIN employees e ON e.id = ep.employee_id\nGROUP BY e.name\nHAVING ',
    solution: 'SELECT e.name, COUNT(*) AS project_count FROM employee_projects ep JOIN employees e ON e.id = ep.employee_id GROUP BY e.name HAVING COUNT(*) >= 2',
  },
  {
    id: 'window-dense-rank',
    topic: 'Window function',
    level: 'Trung bình',
    title: 'Xếp hạng lương toàn công ty',
    prompt: 'Liệt kê mọi nhân viên kèm hạng lương trên toàn công ty: lương cao nhất hạng 1; bằng lương thì cùng hạng và hạng tiếp theo không bị nhảy số (vd 1, 2, 2, 3). Kết quả 3 cột theo thứ tự: `name`, `salary`, `salary_rank` (hạng).',
    hint: 'Dùng DENSE_RANK() OVER (ORDER BY salary DESC) — khác RANK() ở chỗ không để trống hạng sau khi trùng.',
    starter: 'SELECT name, salary,\n  DENSE_RANK() OVER () AS salary_rank\nFROM employees;',
    solution: 'SELECT name, salary, DENSE_RANK() OVER (ORDER BY salary DESC) AS salary_rank FROM employees',
  },
  {
    id: 'window-lag-hire',
    topic: 'Window function',
    level: 'Khó',
    title: 'Ngày tuyển của người trước',
    prompt: 'Liệt kê mọi nhân viên theo thứ tự ngày vào làm, kèm ngày vào làm của người được tuyển ngay trước họ (người đầu tiên để NULL). Kết quả 3 cột theo thứ tự: `name`, `hire_date`, `prev_hire_date`; sắp xếp theo `hire_date` tăng dần.',
    hint: 'LAG(hire_date) OVER (ORDER BY hire_date) lấy giá trị của dòng trước trong cùng thứ tự sắp xếp.',
    starter: 'SELECT name, hire_date,\n  LAG(hire_date) OVER () AS prev_hire_date\nFROM employees\nORDER BY hire_date;',
    solution: 'SELECT name, hire_date, LAG(hire_date) OVER (ORDER BY hire_date) AS prev_hire_date FROM employees ORDER BY hire_date',
    ordered: true,
  },
  {
    id: 'window-dept-avg-diff',
    topic: 'Window function',
    level: 'Khó',
    title: 'Chênh lệch so với trung bình phòng',
    prompt: 'Liệt kê mọi nhân viên, mỗi người một dòng, kèm lương trung bình của phòng họ và chênh lệch so với trung bình đó. Kết quả 4 cột theo thứ tự: `name`, `salary`, `dept_avg_salary` (lương trung bình của phòng ban người đó) và `diff_from_avg` (lương của họ trừ trung bình phòng; âm nếu thấp hơn).',
    hint: 'AVG(salary) OVER (PARTITION BY dept_id) tính trung bình phòng ngay trên từng dòng mà không cần GROUP BY; lấy salary trừ đi giá trị đó.',
    starter: 'SELECT name, salary,\n  AVG(salary) OVER () AS dept_avg_salary,\nFROM employees;',
    solution: 'SELECT name, salary, AVG(salary) OVER (PARTITION BY dept_id) AS dept_avg_salary, salary - AVG(salary) OVER (PARTITION BY dept_id) AS diff_from_avg FROM employees',
  },

  {
    id: 'cte-dept-avg',
    topic: 'CTE',
    level: 'Trung bình',
    title: 'Phòng ban trên trung bình (CTE)',
    prompt: 'Dùng `WITH` tạo bảng tạm `dept_avg` chứa tên phòng ban và lương trung bình của phòng, rồi liệt kê các phòng có lương trung bình cao hơn lương trung bình của toàn công ty. Kết quả 2 cột theo thứ tự: `dept_name` (tên phòng ban, lấy từ `departments.name`) và `avg_salary` (lương trung bình của phòng, làm tròn 2 chữ số thập phân).',
    hint: 'CTE tính AVG theo phòng; truy vấn ngoài lọc WHERE avg_salary > (SELECT AVG(salary) FROM employees).',
    starter: 'WITH dept_avg AS (\n  SELECT d.name AS dept_name, AVG(e.salary) AS avg_salary\n  FROM employees e\n  JOIN departments d ON d.id = e.dept_id\n  GROUP BY d.name\n)\nSELECT dept_name, ROUND(avg_salary, 2) AS avg_salary\nFROM dept_avg\nWHERE ',
    solution: 'WITH dept_avg AS (SELECT d.name AS dept_name, AVG(e.salary) AS avg_salary FROM employees e JOIN departments d ON d.id = e.dept_id GROUP BY d.name) SELECT dept_name, ROUND(avg_salary, 2) AS avg_salary FROM dept_avg WHERE avg_salary > (SELECT AVG(salary) FROM employees)',
  },
  {
    id: 'cte-high-dept-employees',
    topic: 'CTE',
    level: 'Khó',
    title: 'Nhân viên thuộc phòng lương cao (CTE 2 tầng)',
    prompt: 'Dùng hai CTE nối tiếp nhau: `dept_avg` (mã phòng, tên phòng, lương trung bình của phòng) và `high_depts` (các phòng trong `dept_avg` có lương trung bình cao hơn trung bình toàn công ty — CTE thứ hai đọc từ CTE thứ nhất). Sau đó liệt kê mọi nhân viên thuộc các phòng đó, mỗi người một dòng. Kết quả 3 cột theo thứ tự: `name`, `salary` và `dept_avg_salary` (lương trung bình của phòng họ, làm tròn 2 chữ số thập phân).',
    hint: 'high_depts AS (SELECT dept_id FROM dept_avg WHERE avg_salary > (SELECT AVG(salary) FROM employees)); truy vấn cuối JOIN employees với high_depts để lọc và với dept_avg để lấy số trung bình.',
    starter: 'WITH dept_avg AS (\n  SELECT e.dept_id, d.name AS dept_name, AVG(e.salary) AS avg_salary\n  FROM employees e\n  JOIN departments d ON d.id = e.dept_id\n  GROUP BY e.dept_id, d.name\n),\nhigh_depts AS (\n  SELECT dept_id\n  FROM dept_avg\n  WHERE \n)\nSELECT e.name, e.salary, ROUND(da.avg_salary, 2) AS dept_avg_salary\nFROM employees e\nJOIN high_depts hd ON hd.dept_id = e.dept_id\nJOIN dept_avg da ON da.dept_id = e.dept_id;',
    solution: 'WITH dept_avg AS (SELECT e.dept_id, d.name AS dept_name, AVG(e.salary) AS avg_salary FROM employees e JOIN departments d ON d.id = e.dept_id GROUP BY e.dept_id, d.name), high_depts AS (SELECT dept_id FROM dept_avg WHERE avg_salary > (SELECT AVG(salary) FROM employees)) SELECT e.name, e.salary, ROUND(da.avg_salary, 2) AS dept_avg_salary FROM employees e JOIN high_depts hd ON hd.dept_id = e.dept_id JOIN dept_avg da ON da.dept_id = e.dept_id',
  },
  {
    id: 'cte-recursive-manager-chain',
    topic: 'CTE đệ quy',
    level: 'Khó',
    title: 'Chuỗi quản lý của một nhân viên',
    prompt: 'Dùng `WITH` liệt kê chuỗi quản lý đi lên của nhân viên `Hoàng Văn Đức` (id = 4): bắt đầu từ chính nhân viên đó, rồi tới quản lý trực tiếp, quản lý của quản lý… cho tới người cao nhất. Kết quả 2 cột theo thứ tự: `name` và `level` (chính nhân viên đó là cấp 0, quản lý trực tiếp là cấp 1…); sắp xếp theo `level` tăng dần.',
    hint: 'Phần neo (anchor) lấy dòng id = 4 với level = 0; phần đệ quy JOIN employees e ON e.id = chain.manager_id và tăng level thêm 1.',
    starter: 'WITH chain(id, name, manager_id, level) AS (\n  SELECT id, name, manager_id, 0\n  FROM employees\n  WHERE id = 4\n  UNION ALL\n  SELECT \n)\nSELECT name, level\nFROM chain\nORDER BY level;',
    solution: `WITH chain(id, name, manager_id, level) AS (
  SELECT id, name, manager_id, 0 FROM employees WHERE id = 4
  UNION ALL
  SELECT e.id, e.name, e.manager_id, c.level + 1 FROM employees e JOIN chain c ON e.id = c.manager_id
)
SELECT name, level FROM chain ORDER BY level`,
    ordered: true,
  },
  {
    id: 'cte-recursive-org-tree',
    topic: 'CTE đệ quy',
    level: 'Khó',
    title: 'Cây tổ chức toàn công ty',
    prompt: 'Dùng `WITH` dựng cây tổ chức của cả công ty: mọi nhân viên kèm cấp bậc — người không có quản lý là cấp 0, nhân viên trực tiếp dưới họ là cấp 1… Kết quả 2 cột theo thứ tự: `name` và `level`; sắp xếp theo `level` tăng dần, cùng cấp thì theo `id` tăng dần.',
    hint: 'Phần neo lấy các dòng manager_id IS NULL với level = 0; phần đệ quy nối employees e ON e.manager_id = tree.id và tăng level thêm 1.',
    starter: 'WITH tree(id, name, manager_id, level) AS (\n  SELECT id, name, manager_id, 0\n  FROM employees\n  WHERE manager_id IS NULL\n  UNION ALL\n  SELECT \n)\nSELECT name, level\nFROM tree\nORDER BY level, id;',
    solution: `WITH tree(id, name, manager_id, level) AS (
  SELECT id, name, manager_id, 0 FROM employees WHERE manager_id IS NULL
  UNION ALL
  SELECT e.id, e.name, e.manager_id, t.level + 1 FROM employees e JOIN tree t ON e.manager_id = t.id
)
SELECT name, level FROM tree ORDER BY level, id`,
    ordered: true,
  },
  {
    id: 'intersect-two-projects',
    topic: 'INTERSECT',
    level: 'Trung bình',
    title: 'Tham gia cả hai dự án đầu',
    prompt: 'Tìm các nhân viên vừa tham gia dự án 1 (`Website bán hàng`) vừa tham gia dự án 2 (`App di động`). Hãy dùng `INTERSECT` để lấy phần giao của hai tập nhân viên. Kết quả 1 cột: `name` (tên nhân viên).',
    hint: 'SELECT employee_id FROM employee_projects WHERE project_id = 1 INTERSECT SELECT employee_id FROM employee_projects WHERE project_id = 2, rồi tra tên theo tập id đó.',
    starter: 'SELECT name\nFROM employees\nWHERE id IN (\n  SELECT employee_id FROM employee_projects WHERE project_id = 1\n  INTERSECT\n)',
    solution: 'SELECT name FROM employees WHERE id IN (SELECT employee_id FROM employee_projects WHERE project_id = 1 INTERSECT SELECT employee_id FROM employee_projects WHERE project_id = 2)',
  },
  {
    id: 'except-one-project',
    topic: 'EXCEPT',
    level: 'Trung bình',
    title: 'Chỉ tham gia dự án 1',
    prompt: 'Tìm các nhân viên tham gia dự án 1 (`Website bán hàng`) nhưng không tham gia dự án 2 (`App di động`). Hãy dùng `EXCEPT` để lấy phần hiệu của hai tập nhân viên. Kết quả 1 cột: `name` (tên nhân viên).',
    hint: 'Tập nhân viên của dự án 1 EXCEPT tập nhân viên của dự án 2, rồi tra tên theo tập id còn lại.',
    starter: 'SELECT name\nFROM employees\nWHERE id IN (\n  SELECT employee_id FROM employee_projects WHERE project_id = 1\n  EXCEPT\n)',
    solution: 'SELECT name FROM employees WHERE id IN (SELECT employee_id FROM employee_projects WHERE project_id = 1 EXCEPT SELECT employee_id FROM employee_projects WHERE project_id = 2)',
  },
  {
    id: 'coalesce-nullif-report',
    topic: 'COALESCE · NULLIF',
    level: 'Trung bình',
    title: 'Báo cáo nhân sự: quản lý và chi nhánh',
    prompt: 'Lập báo cáo gồm mọi nhân viên, mỗi người một dòng. Kết quả 3 cột theo thứ tự: `employee` (tên nhân viên), `manager` (tên quản lý trực tiếp; nếu không có quản lý thì hiện chữ `Không có quản lý` — dùng `COALESCE`) và `branch` (địa điểm của phòng ban; riêng phòng ban ở `Hà Nội` — trụ sở chính — thì để NULL, các nơi khác hiện địa điểm — dùng `NULLIF`).',
    hint: 'LEFT JOIN employees m ON m.id = e.manager_id để lấy tên quản lý rồi COALESCE(m.name, \'Không có quản lý\'); NULLIF(d.location, \'Hà Nội\') biến địa điểm Hà Nội thành NULL.',
    starter: 'SELECT e.name AS employee,\n  COALESCE() AS manager,\n  NULLIF() AS branch\nFROM employees e\nLEFT JOIN employees m ON m.id = e.manager_id\nJOIN departments d ON d.id = e.dept_id;',
    solution: "SELECT e.name AS employee, COALESCE(m.name, 'Không có quản lý') AS manager, NULLIF(d.location, 'Hà Nội') AS branch FROM employees e LEFT JOIN employees m ON m.id = e.manager_id JOIN departments d ON d.id = e.dept_id",
  },
  {
    id: 'rownumber-top2-per-dept',
    topic: 'Window function',
    level: 'Khó',
    title: 'Top 2 lương cao nhất mỗi phòng',
    prompt: 'Lấy 2 nhân viên lương cao nhất của từng phòng ban; khi trùng lương, người có `id` nhỏ hơn được chọn trước. Kết quả 3 cột theo thứ tự: `name`, `dept_id`, `salary`; sắp xếp theo `dept_id` tăng dần, rồi `salary` giảm dần, rồi `id` tăng dần.',
    hint: 'CTE gắn ROW_NUMBER() OVER (PARTITION BY dept_id ORDER BY salary DESC, id ASC), truy vấn ngoài chỉ giữ các dòng có số thứ tự <= 2.',
    starter: 'WITH ranked AS (\n  SELECT id, name, dept_id, salary,\n    ROW_NUMBER() OVER () AS rn\n  FROM employees\n)\nSELECT name, dept_id, salary\nFROM ranked\nWHERE \nORDER BY dept_id, salary DESC, id;',
    solution: 'WITH ranked AS (SELECT id, name, dept_id, salary, ROW_NUMBER() OVER (PARTITION BY dept_id ORDER BY salary DESC, id ASC) AS rn FROM employees) SELECT name, dept_id, salary FROM ranked WHERE rn <= 2 ORDER BY dept_id, salary DESC, id',
    ordered: true,
  },
  {
    id: 'string-employee-card',
    topic: 'Hàm chuỗi',
    level: 'Dễ',
    title: 'Mã thẻ nhân viên',
    prompt: 'Tạo danh sách thẻ nhân viên, mỗi nhân viên một dòng. Kết quả 4 cột theo thứ tự: `code` (chữ `NV-` viết hoa ghép với `id`, vd `NV-3`), `name`, `initial` (ký tự đầu tiên của tên) và `name_length` (số ký tự của tên).',
    hint: "Ghép chuỗi bằng CONCAT, phần mã 'nv-' viết hoa bằng UPPER, ký tự đầu bằng SUBSTRING(name, 1, 1), độ dài bằng LENGTH(name).",
    starter: 'SELECT CONCAT(UPPER(), id) AS code, name,\n  SUBSTRING() AS initial,\n  LENGTH() AS name_length\nFROM employees;',
    solution: "SELECT CONCAT(UPPER('nv-'), id) AS code, name, SUBSTRING(name, 1, 1) AS initial, LENGTH(name) AS name_length FROM employees",
  },
  {
    id: 'dept-payroll-share',
    topic: 'GROUP BY',
    level: 'Trung bình',
    title: 'Tỉ trọng quỹ lương mỗi phòng',
    prompt: 'Mỗi phòng ban chiếm bao nhiêu phần trăm quỹ lương của cả công ty? Mỗi phòng một dòng. Kết quả 3 cột theo thứ tự: `dept_name` (tên phòng ban, lấy từ `departments.name`), `payroll` (tổng lương của phòng) và `pct` (tổng lương phòng chia tổng lương công ty, nhân 100, làm tròn 2 chữ số thập phân); sắp xếp theo `pct` giảm dần.',
    hint: 'pct = SUM(e.salary) * 100.0 / (SELECT SUM(salary) FROM employees) — nhân với 100.0 (số thực) để tránh phép chia nguyên, rồi ROUND(..., 2).',
    starter: 'SELECT d.name AS dept_name, SUM(e.salary) AS payroll,\n  ROUND() AS pct\nFROM employees e\nJOIN departments d ON d.id = e.dept_id\nGROUP BY d.name\nORDER BY ',
    solution: 'SELECT d.name AS dept_name, SUM(e.salary) AS payroll, ROUND(SUM(e.salary) * 100.0 / (SELECT SUM(salary) FROM employees), 2) AS pct FROM employees e JOIN departments d ON d.id = e.dept_id GROUP BY d.name ORDER BY pct DESC',
    ordered: true,
  },
  {
    id: 'not-in-app-project',
    topic: 'Subquery',
    level: 'Trung bình',
    title: 'Chưa tham gia dự án App di động',
    prompt: 'Lấy tên các nhân viên chưa từng tham gia dự án 2 (`App di động`) — dùng `NOT EXISTS` trên bảng `employee_projects`. Nhân viên chưa tham gia dự án nào cũng tính. Kết quả 1 cột: `name`.',
    hint: 'NOT EXISTS (SELECT 1 FROM employee_projects ep WHERE ep.employee_id = e.id AND ep.project_id = 2).',
    starter: 'SELECT name\nFROM employees e\nWHERE NOT EXISTS ()',
    solution: 'SELECT name FROM employees e WHERE NOT EXISTS (SELECT 1 FROM employee_projects ep WHERE ep.employee_id = e.id AND ep.project_id = 2)',
  },
  {
    id: 'running-projects-members',
    topic: 'LEFT JOIN',
    level: 'Trung bình',
    title: 'Dự án đang chạy và số thành viên',
    prompt: 'Liệt kê các dự án đang diễn ra (chưa có ngày kết thúc — `end_date` là NULL), mỗi dự án một dòng, kèm số thành viên. Dự án đang chạy mà chưa có thành viên nào vẫn phải xuất hiện với số 0. Kết quả 2 cột theo thứ tự: `project_name` (tên dự án, lấy từ `projects.name`) và `member_count` (số thành viên).',
    hint: 'Lọc WHERE p.end_date IS NULL; LEFT JOIN employee_projects rồi COUNT(ep.employee_id) để dự án chưa có ai cho ra 0 thay vì 1.',
    starter: 'SELECT p.name AS project_name, COUNT(ep.employee_id) AS member_count\nFROM projects p\nLEFT JOIN employee_projects ep ON ep.project_id = p.id\nWHERE \nGROUP BY ',
    solution: 'SELECT p.name AS project_name, COUNT(ep.employee_id) AS member_count FROM projects p LEFT JOIN employee_projects ep ON ep.project_id = p.id WHERE p.end_date IS NULL GROUP BY p.name',
  },
  {
    id: 'tenure-years',
    topic: 'Hàm ngày tháng',
    level: 'Trung bình',
    title: 'Thâm niên làm việc',
    prompt: 'Tính thâm niên của mỗi nhân viên tính đến ngày 31/12/2023: số ngày từ `hire_date` tới 31/12/2023 chia 365.25, làm tròn xuống thành số năm nguyên. Kết quả 3 cột theo thứ tự: `name`, `hire_date` và `years_worked`; sắp xếp theo `years_worked` giảm dần, trùng thì `id` nhỏ hơn đứng trước.',
    hint: "Lấy DATEDIFF('2023-12-31', hire_date) ra số ngày đã làm (PostgreSQL: '2023-12-31'::date - hire_date), chia cho 365.25 rồi FLOOR(...) để cắt phần lẻ, lấy số năm tròn.",
    starter: "SELECT name, hire_date,\n  FLOOR() AS years_worked\nFROM employees\nORDER BY ",
    solution: "SELECT name, hire_date, FLOOR(DATEDIFF('2023-12-31', hire_date) / 365.25) AS years_worked FROM employees ORDER BY years_worked DESC, id ASC",
    ordered: true,
  },
  {
    id: 'cte-top-earners',
    topic: 'CTE',
    level: 'Khó',
    title: 'Người hưởng lương cao nhất phòng (CTE)',
    prompt: 'Dùng `WITH` tạo bảng tạm chứa mức lương cao nhất của từng phòng ban, rồi liệt kê các nhân viên đang hưởng đúng mức lương cao nhất của phòng mình (một phòng có thể có nhiều người cùng mức). Kết quả 3 cột theo thứ tự: `name` (tên nhân viên), `dept_name` (tên phòng ban, lấy từ `departments.name`) và `salary`.',
    hint: 'CTE dept_max(dept_id, max_salary) lấy MAX(salary) GROUP BY dept_id; sau đó JOIN ngược lại employees với điều kiện cả dept_id lẫn salary đều khớp, rồi JOIN departments để lấy tên phòng.',
    starter: 'WITH dept_max AS (\n  SELECT dept_id, MAX(salary) AS max_salary\n  FROM employees\n  GROUP BY dept_id\n)\nSELECT e.name, d.name AS dept_name, e.salary\nFROM employees e\nJOIN dept_max dm ON \nJOIN departments d ON d.id = e.dept_id;',
    solution: 'WITH dept_max AS (SELECT dept_id, MAX(salary) AS max_salary FROM employees GROUP BY dept_id) SELECT e.name, d.name AS dept_name, e.salary FROM employees e JOIN dept_max dm ON dm.dept_id = e.dept_id AND dm.max_salary = e.salary JOIN departments d ON d.id = e.dept_id',
  },
  {
    id: 'lead-salary-gap',
    topic: 'Window function',
    level: 'Khó',
    title: 'Khoảng cách tới mức lương cao hơn',
    prompt: 'Với mỗi nhân viên, cho biết mức lương của người đứng ngay sau họ khi xếp lương tăng dần trong cùng phòng ban (trùng lương thì xét `id` tăng dần), và khoảng cách tới mức đó. Người đứng cuối phòng thì hai cột này để NULL. Kết quả 5 cột theo thứ tự: `name`, `dept_id`, `salary`, `next_salary` và `gap` (`next_salary` trừ `salary`).',
    hint: 'LEAD(salary) OVER (PARTITION BY dept_id ORDER BY salary ASC, id ASC) lấy lương của dòng liền sau trong cùng phòng; gap = LEAD(...) - salary.',
    starter: 'SELECT name, dept_id, salary,\n  LEAD(salary) OVER () AS next_salary,\nFROM employees;',
    solution: 'SELECT name, dept_id, salary, LEAD(salary) OVER (PARTITION BY dept_id ORDER BY salary ASC, id ASC) AS next_salary, LEAD(salary) OVER (PARTITION BY dept_id ORDER BY salary ASC, id ASC) - salary AS gap FROM employees',
  },
];
