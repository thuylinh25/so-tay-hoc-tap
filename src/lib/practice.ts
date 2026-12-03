// Mục Practice SQL: một database mẫu nhỏ (công ty: phòng ban + nhân viên) chạy
// bằng SQLite ngay trong trình duyệt (sql.js), cùng bộ bài tập viết SQL trên đó.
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
    prompt: 'Lấy `name` và `salary` của tất cả nhân viên trong bảng `employees`.',
    hint: 'Chỉ cần SELECT hai cột đó FROM employees, không cần điều kiện.',
    starter: 'SELECT\nFROM employees;',
    solution: 'SELECT name, salary FROM employees',
  },
  {
    id: 'where-salary',
    topic: 'WHERE',
    level: 'Dễ',
    title: 'Lọc theo lương',
    prompt: 'Lấy `name` và `salary` của những nhân viên có lương từ 2500 trở lên.',
    hint: 'Dùng WHERE salary >= 2500.',
    starter: 'SELECT name, salary\nFROM employees\nWHERE ',
    solution: 'SELECT name, salary FROM employees WHERE salary >= 2500',
  },
  {
    id: 'top3-salary',
    topic: 'ORDER BY · LIMIT',
    level: 'Dễ',
    title: 'Top 3 lương cao nhất',
    prompt: 'Lấy `name` và `salary` của 3 nhân viên lương cao nhất, sắp xếp lương giảm dần; nếu trùng lương thì người có `id` nhỏ hơn đứng trước.',
    hint: 'ORDER BY salary DESC, id ASC rồi LIMIT 3.',
    starter: 'SELECT name, salary\nFROM employees\nORDER BY ',
    solution: 'SELECT name, salary FROM employees ORDER BY salary DESC, id ASC LIMIT 3',
    ordered: true,
  },
  {
    id: 'join-dept',
    topic: 'JOIN',
    level: 'Trung bình',
    title: 'Nhân viên và phòng ban',
    prompt: 'Liệt kê mọi nhân viên kèm tên phòng ban của họ: 2 cột `name` và `dept_name`.',
    hint: 'JOIN departments ON departments.id = employees.dept_id, nhớ đặt alias cho cột tên phòng ban.',
    starter: 'SELECT e.name, d.name AS dept_name\nFROM employees e\nJOIN departments d ON ',
    solution: 'SELECT e.name, d.name AS dept_name FROM employees e JOIN departments d ON d.id = e.dept_id',
  },
  {
    id: 'join-where-city',
    topic: 'JOIN · WHERE',
    level: 'Trung bình',
    title: 'Nhân viên ở TP. Hồ Chí Minh',
    prompt: 'Lấy `name` của các nhân viên thuộc phòng ban đóng tại `TP. Hồ Chí Minh` (cột `location` của bảng `departments`).',
    hint: 'JOIN hai bảng rồi lọc WHERE d.location = \'TP. Hồ Chí Minh\'.',
    starter: 'SELECT e.name\nFROM employees e\nJOIN departments d ON d.id = e.dept_id\nWHERE ',
    solution: "SELECT e.name FROM employees e JOIN departments d ON d.id = e.dept_id WHERE d.location = 'TP. Hồ Chí Minh'",
  },
  {
    id: 'group-count',
    topic: 'GROUP BY',
    level: 'Trung bình',
    title: 'Số nhân viên mỗi phòng',
    prompt: 'Đếm số nhân viên của từng phòng ban: 2 cột `dept_name` và `headcount`.',
    hint: 'JOIN rồi GROUP BY tên phòng ban, dùng COUNT(*).',
    starter: 'SELECT d.name AS dept_name, COUNT(*) AS headcount\nFROM departments d\nJOIN employees e ON e.dept_id = d.id\nGROUP BY ',
    solution: 'SELECT d.name AS dept_name, COUNT(*) AS headcount FROM departments d JOIN employees e ON e.dept_id = d.id GROUP BY d.name',
  },
  {
    id: 'group-avg',
    topic: 'GROUP BY',
    level: 'Trung bình',
    title: 'Lương trung bình mỗi phòng',
    prompt: 'Tính lương trung bình của từng phòng ban: 2 cột `dept_name` và `avg_salary`.',
    hint: 'Tương tự bài đếm số nhân viên, thay COUNT(*) bằng AVG(e.salary).',
    starter: 'SELECT d.name AS dept_name, AVG(e.salary) AS avg_salary\nFROM employees e\nJOIN departments d ON d.id = e.dept_id\nGROUP BY ',
    solution: 'SELECT d.name AS dept_name, AVG(e.salary) AS avg_salary FROM employees e JOIN departments d ON d.id = e.dept_id GROUP BY d.name',
  },
  {
    id: 'having-avg',
    topic: 'HAVING',
    level: 'Trung bình',
    title: 'Phòng ban lương cao',
    prompt: 'Liệt kê các phòng ban có lương trung bình lớn hơn 2000: 2 cột `dept_name` và `avg_salary`.',
    hint: 'Điều kiện trên giá trị tổng hợp (AVG) phải đặt ở HAVING, không phải WHERE.',
    starter: 'SELECT d.name AS dept_name, AVG(e.salary) AS avg_salary\nFROM employees e\nJOIN departments d ON d.id = e.dept_id\nGROUP BY d.name\nHAVING ',
    solution: 'SELECT d.name AS dept_name, AVG(e.salary) AS avg_salary FROM employees e JOIN departments d ON d.id = e.dept_id GROUP BY d.name HAVING AVG(e.salary) > 2000',
  },
  {
    id: 'subquery-avg',
    topic: 'Subquery',
    level: 'Khó',
    title: 'Trên mức trung bình',
    prompt: 'Lấy `name` và `salary` của những nhân viên có lương cao hơn lương trung bình của toàn công ty.',
    hint: 'WHERE salary > (SELECT AVG(salary) FROM employees).',
    starter: 'SELECT name, salary\nFROM employees\nWHERE salary > ()',
    solution: 'SELECT name, salary FROM employees WHERE salary > (SELECT AVG(salary) FROM employees)',
  },
  {
    id: 'second-highest',
    topic: 'Subquery',
    level: 'Khó',
    title: 'Lương cao thứ hai của mỗi phòng ban',
    prompt: 'Với mỗi phòng ban, tìm mức lương cao thứ hai trong phòng ban đó. Kết quả gồm 2 cột `dept_name`, `second_highest_salary` và sắp xếp theo tên phòng ban. Phòng ban nào chỉ có một mức lương thì không xuất hiện.',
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
    prompt: 'Liệt kê các nhân viên có quản lý trực tiếp, kèm tên quản lý của họ: 2 cột `employee` và `manager`.',
    hint: 'Tự JOIN bảng employees với chính nó: một bản làm nhân viên (e), một bản làm quản lý (m), nối m.id = e.manager_id.',
    starter: 'SELECT e.name AS employee, m.name AS manager\nFROM employees e\nJOIN employees m ON ',
    solution: 'SELECT e.name AS employee, m.name AS manager FROM employees e JOIN employees m ON m.id = e.manager_id',
  },
  {
    id: 'window-rank',
    topic: 'Window function',
    level: 'Khó',
    title: 'Xếp hạng lương trong phòng',
    prompt: 'Liệt kê mọi nhân viên kèm hạng lương của họ trong phòng ban của mình: 4 cột `name`, `dept_id`, `salary`, `salary_rank`. Lương cao nhất phòng hạng 1; hai người bằng lương thì cùng hạng.',
    hint: 'Dùng RANK() OVER (PARTITION BY dept_id ORDER BY salary DESC).',
    starter: 'SELECT name, dept_id, salary,\n  RANK() OVER () AS salary_rank\nFROM employees;',
    solution: 'SELECT name, dept_id, salary, RANK() OVER (PARTITION BY dept_id ORDER BY salary DESC) AS salary_rank FROM employees',
  },
  {
    id: 'like-thi',
    topic: 'WHERE',
    level: 'Dễ',
    title: 'Tìm theo mẫu tên',
    prompt: 'Lấy `name` của các nhân viên có tên chứa chữ `Thị`.',
    hint: "Dùng LIKE với ký tự đại diện %: WHERE name LIKE '%Thị%'.",
    starter: 'SELECT name\nFROM employees\nWHERE name LIKE ',
    solution: "SELECT name FROM employees WHERE name LIKE '%Thị%'",
  },
  {
    id: 'distinct-location',
    topic: 'SELECT cơ bản',
    level: 'Dễ',
    title: 'Địa điểm không trùng',
    prompt: 'Lấy danh sách `location` của các phòng ban, mỗi địa điểm chỉ xuất hiện một lần.',
    hint: 'Dùng SELECT DISTINCT location.',
    starter: 'SELECT\nFROM departments;',
    solution: 'SELECT DISTINCT location FROM departments',
  },
  {
    id: 'agg-company',
    topic: 'Hàm tổng hợp',
    level: 'Dễ',
    title: 'Tổng quan lương công ty',
    prompt: 'Tính 3 con số của toàn công ty trong một dòng kết quả: `total_salary` (tổng lương), `max_salary` (lương cao nhất), `min_salary` (lương thấp nhất).',
    hint: 'SUM, MAX, MIN trên bảng employees, không cần GROUP BY.',
    starter: 'SELECT SUM(salary) AS total_salary,\nFROM employees;',
    solution: 'SELECT SUM(salary) AS total_salary, MAX(salary) AS max_salary, MIN(salary) AS min_salary FROM employees',
  },
  {
    id: 'group-by-location',
    topic: 'GROUP BY',
    level: 'Trung bình',
    title: 'Số nhân viên theo thành phố',
    prompt: 'Đếm số nhân viên theo `location` của phòng ban: 2 cột `location` và `headcount`.',
    hint: 'JOIN hai bảng rồi GROUP BY d.location thay vì tên phòng ban.',
    starter: 'SELECT d.location, COUNT(*) AS headcount\nFROM departments d\nJOIN employees e ON e.dept_id = d.id\nGROUP BY ',
    solution: 'SELECT d.location, COUNT(*) AS headcount FROM departments d JOIN employees e ON e.dept_id = d.id GROUP BY d.location',
  },
  {
    id: 'left-join-count',
    topic: 'LEFT JOIN',
    level: 'Trung bình',
    title: 'Mọi phòng ban, kể cả phòng trống',
    prompt: 'Liệt kê mọi phòng ban kèm số nhân viên: 2 cột `dept_name` và `headcount`. Phòng ban chưa có nhân viên nào vẫn phải xuất hiện với số 0.',
    hint: 'LEFT JOIN từ departments sang employees và đếm COUNT(e.id) — COUNT(*) sẽ đếm cả dòng NULL thành 1.',
    starter: 'SELECT d.name AS dept_name, COUNT(e.id) AS headcount\nFROM departments d\nLEFT JOIN employees e ON e.dept_id = d.id\nGROUP BY ',
    solution: 'SELECT d.name AS dept_name, COUNT(e.id) AS headcount FROM departments d LEFT JOIN employees e ON e.dept_id = d.id GROUP BY d.name',
  },
  {
    id: 'union-names',
    topic: 'UNION',
    level: 'Trung bình',
    title: 'Một danh sách chung',
    prompt: 'Gộp tên của mọi phòng ban và tên của mọi nhân viên thành một danh sách duy nhất, một cột tên là `label`.',
    hint: 'SELECT name AS label FROM departments UNION SELECT name FROM employees — UNION tự loại trùng.',
    starter: 'SELECT name AS label\nFROM departments\n',
    solution: 'SELECT name AS label FROM departments UNION SELECT name FROM employees',
  },
  {
    id: 'case-salary-band',
    topic: 'CASE',
    level: 'Trung bình',
    title: 'Phân hạng lương',
    prompt: 'Liệt kê `name`, `salary` và cột phân hạng `salary_band`: lương từ 2800 trở lên là `Cao`, từ 2000 đến dưới 2800 là `Trung bình`, còn lại là `Thấp`.',
    hint: "CASE WHEN salary >= 2800 THEN 'Cao' WHEN salary >= 2000 THEN 'Trung bình' ELSE 'Thấp' END.",
    starter: 'SELECT name, salary,\n  CASE\n  END AS salary_band\nFROM employees;',
    solution: "SELECT name, salary, CASE WHEN salary >= 2800 THEN 'Cao' WHEN salary >= 2000 THEN 'Trung bình' ELSE 'Thấp' END AS salary_band FROM employees",
  },
  {
    id: 'date-year-count',
    topic: 'Hàm ngày tháng',
    level: 'Trung bình',
    title: 'Tuyển dụng theo năm',
    prompt: 'Đếm số nhân viên được tuyển theo từng năm: 2 cột `hire_year` và `headcount`, sắp xếp theo năm tăng dần.',
    hint: "Tách năm bằng strftime('%Y', hire_date) rồi GROUP BY theo biểu thức đó.",
    starter: "SELECT strftime('%Y', hire_date) AS hire_year, COUNT(*) AS headcount\nFROM employees\nGROUP BY \nORDER BY ",
    solution: "SELECT strftime('%Y', hire_date) AS hire_year, COUNT(*) AS headcount FROM employees GROUP BY hire_year ORDER BY hire_year",
    ordered: true,
  },
  {
    id: 'subquery-in-hanoi',
    topic: 'Subquery',
    level: 'Trung bình',
    title: 'Nhân viên Hà Nội (không JOIN)',
    prompt: 'Lấy `name` của các nhân viên thuộc phòng ban đóng tại `Hà Nội` — nhưng không dùng JOIN, hãy dùng subquery với `IN`.',
    hint: "WHERE dept_id IN (SELECT id FROM departments WHERE location = 'Hà Nội').",
    starter: 'SELECT name\nFROM employees\nWHERE dept_id IN ()',
    solution: "SELECT name FROM employees WHERE dept_id IN (SELECT id FROM departments WHERE location = 'Hà Nội')",
  },
  {
    id: 'correlated-above-dept-avg',
    topic: 'Subquery',
    level: 'Khó',
    title: 'Cao hơn trung bình phòng mình',
    prompt: 'Lấy `name`, `salary`, `dept_id` của những nhân viên có lương cao hơn lương trung bình của chính phòng ban của họ.',
    hint: 'Subquery tương quan: AVG(salary) của employees WHERE dept_id = e.dept_id (cùng phòng với dòng đang xét).',
    starter: 'SELECT name, salary, dept_id\nFROM employees e\nWHERE salary > ()',
    solution: 'SELECT name, salary, dept_id FROM employees e WHERE salary > (SELECT AVG(salary) FROM employees WHERE dept_id = e.dept_id)',
  },
  {
    id: 'exists-manager',
    topic: 'EXISTS',
    level: 'Khó',
    title: 'Ai đang làm quản lý?',
    prompt: 'Lấy `name` của những nhân viên đang là quản lý trực tiếp của ít nhất một nhân viên khác.',
    hint: 'EXISTS (SELECT 1 FROM employees m WHERE m.manager_id = e.id) — tồn tại ít nhất một dòng có manager_id trỏ về người này.',
    starter: 'SELECT name\nFROM employees e\nWHERE EXISTS ()',
    solution: 'SELECT name FROM employees e WHERE EXISTS (SELECT 1 FROM employees m WHERE m.manager_id = e.id)',
  },
  {
    id: 'self-join-left-all',
    topic: 'Self JOIN',
    level: 'Trung bình',
    title: 'Mọi nhân viên và quản lý',
    prompt: 'Liệt kê mọi nhân viên kèm tên quản lý trực tiếp: 2 cột `employee` và `manager`. Nhân viên không có quản lý vẫn phải xuất hiện (manager để NULL).',
    hint: 'Giống bài self join trước nhưng dùng LEFT JOIN để không mất các nhân viên có manager_id là NULL.',
    starter: 'SELECT e.name AS employee, m.name AS manager\nFROM employees e\nLEFT JOIN employees m ON ',
    solution: 'SELECT e.name AS employee, m.name AS manager FROM employees e LEFT JOIN employees m ON m.id = e.manager_id',
  },
  {
    id: 'manager-report-count',
    topic: 'Self JOIN',
    level: 'Khó',
    title: 'Mỗi quản lý có mấy nhân viên?',
    prompt: 'Với mỗi quản lý có ít nhất một nhân viên trực tiếp, cho biết tên quản lý và số nhân viên trực tiếp: 2 cột `manager` và `direct_reports`.',
    hint: 'Self join rồi GROUP BY theo quản lý (m.name) và COUNT(*).',
    starter: 'SELECT m.name AS manager, COUNT(*) AS direct_reports\nFROM employees e\nJOIN employees m ON m.id = e.manager_id\nGROUP BY ',
    solution: 'SELECT m.name AS manager, COUNT(*) AS direct_reports FROM employees e JOIN employees m ON m.id = e.manager_id GROUP BY m.name',
  },
  {
    id: 'project-members',
    topic: 'JOIN nhiều bảng',
    level: 'Trung bình',
    title: 'Ai tham gia dự án nào?',
    prompt: 'Liệt kê các lượt tham gia dự án: 3 cột `project_name`, `employee`, `role` (vai trò nằm ở bảng `employee_projects`).',
    hint: 'JOIN 3 bảng: employee_projects nối với projects (lấy tên dự án) và employees (lấy tên nhân viên).',
    starter: 'SELECT p.name AS project_name, e.name AS employee, ep.role\nFROM employee_projects ep\nJOIN projects p ON \nJOIN employees e ON ',
    solution: 'SELECT p.name AS project_name, e.name AS employee, ep.role FROM employee_projects ep JOIN projects p ON p.id = ep.project_id JOIN employees e ON e.id = ep.employee_id',
  },
  {
    id: 'project-member-count',
    topic: 'JOIN nhiều bảng',
    level: 'Trung bình',
    title: 'Số thành viên mỗi dự án',
    prompt: 'Đếm số nhân viên tham gia từng dự án: 2 cột `project_name` và `member_count`.',
    hint: 'JOIN projects với employee_projects rồi GROUP BY tên dự án, COUNT(*).',
    starter: 'SELECT p.name AS project_name, COUNT(*) AS member_count\nFROM projects p\nJOIN employee_projects ep ON ep.project_id = p.id\nGROUP BY ',
    solution: 'SELECT p.name AS project_name, COUNT(*) AS member_count FROM projects p JOIN employee_projects ep ON ep.project_id = p.id GROUP BY p.name',
  },
  {
    id: 'multi-project-having',
    topic: 'HAVING',
    level: 'Khó',
    title: 'Nhân viên nhiều dự án',
    prompt: 'Tìm các nhân viên tham gia từ 2 dự án trở lên: 2 cột `name` và `project_count`.',
    hint: 'GROUP BY nhân viên trên bảng employee_projects, lọc bằng HAVING COUNT(*) >= 2.',
    starter: 'SELECT e.name, COUNT(*) AS project_count\nFROM employee_projects ep\nJOIN employees e ON e.id = ep.employee_id\nGROUP BY e.name\nHAVING ',
    solution: 'SELECT e.name, COUNT(*) AS project_count FROM employee_projects ep JOIN employees e ON e.id = ep.employee_id GROUP BY e.name HAVING COUNT(*) >= 2',
  },
  {
    id: 'window-dense-rank',
    topic: 'Window function',
    level: 'Trung bình',
    title: 'Xếp hạng lương toàn công ty',
    prompt: 'Liệt kê mọi nhân viên kèm hạng lương trên toàn công ty: 3 cột `name`, `salary`, `salary_rank`. Lương cao nhất hạng 1; bằng lương thì cùng hạng và hạng tiếp theo không bị nhảy số.',
    hint: 'Dùng DENSE_RANK() OVER (ORDER BY salary DESC) — khác RANK() ở chỗ không để trống hạng sau khi trùng.',
    starter: 'SELECT name, salary,\n  DENSE_RANK() OVER () AS salary_rank\nFROM employees;',
    solution: 'SELECT name, salary, DENSE_RANK() OVER (ORDER BY salary DESC) AS salary_rank FROM employees',
  },
  {
    id: 'window-lag-hire',
    topic: 'Window function',
    level: 'Khó',
    title: 'Ngày tuyển của người trước',
    prompt: 'Liệt kê nhân viên theo thứ tự ngày vào làm: 3 cột `name`, `hire_date`, `prev_hire_date` (ngày vào làm của nhân viên được tuyển ngay trước đó; người đầu tiên để NULL). Sắp xếp theo `hire_date` tăng dần.',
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
    prompt: 'Liệt kê mọi nhân viên: 4 cột `name`, `salary`, `dept_avg_salary` (lương trung bình của phòng họ) và `diff_from_avg` (lương của họ trừ trung bình phòng).',
    hint: 'AVG(salary) OVER (PARTITION BY dept_id) tính trung bình phòng ngay trên từng dòng mà không cần GROUP BY; lấy salary trừ đi giá trị đó.',
    starter: 'SELECT name, salary,\n  AVG(salary) OVER () AS dept_avg_salary,\nFROM employees;',
    solution: 'SELECT name, salary, AVG(salary) OVER (PARTITION BY dept_id) AS dept_avg_salary, salary - AVG(salary) OVER (PARTITION BY dept_id) AS diff_from_avg FROM employees',
  },

];
