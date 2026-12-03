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
`;

/** Các bảng của DB mẫu, theo thứ tự hiển thị. */
export const PRACTICE_TABLES = ['departments', 'employees'] as const;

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
];
