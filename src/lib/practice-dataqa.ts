// Bộ bài Practice SQL thứ sáu: "Kiểm dữ liệu QA" — database nhỏ mô phỏng ví điện tử / ngân hàng
// với DỮ LIỆU BẨN CÀI SẴN có chủ đích, để luyện đúng các truy vấn QA dùng khi kiểm dữ liệu:
// bản ghi trùng (kể cả trùng sau khi chuẩn hoá), bản ghi mồ côi, NULL và chuỗi rỗng, sai định dạng,
// giá trị ngoài miền, giao dịch kẹt PENDING, và đối soát với file của đối tác và báo cáo ngày.
// Toàn bộ dữ liệu là dữ liệu giả (tên tự đặt, email @mail.test, số điện thoại không có thật).
//
// Dữ liệu bẩn đã cài (để người soạn bài đối chiếu):
//   customers  — email trùng y hệt (8 & 10), trùng sau khi bỏ khoảng trắng + chữ hoa (4 & 5),
//                email NULL (6) / rỗng (7), sai định dạng (9 thiếu @, 11 thiếu dấu chấm sau @),
//                số điện thoại sai độ dài (7: 9 số, 10: 11 số), điện thoại NULL (12).
//   accounts   — trỏ tới khách không tồn tại (106 → 20, 110 → 21), customer_id NULL (107),
//                trạng thái gõ sai 'ACTVE' (108), số dư âm (105).
//   transactions — txn_ref trùng (TXN-1004 ×2, TXN-1010 ×3), số tiền 0 / âm / NULL (6, 7, 14),
//                trạng thái gõ sai 'SUCCES' (15), trỏ tới tài khoản không tồn tại (8, 17),
//                PENDING quá hạn (9, 16).
//   partner_settlement — thiếu TXN-1006 và TXN-1011, thừa TXN-1098 và TXN-1099, lệch tiền TXN-1015.
//   daily_report — lệch số liệu ngày 2026-03-01 và 2026-03-03.
import type { SqlExercise } from './practice';

export const DATAQA_SEED_SQL = `
CREATE TABLE customers (
  customer_id INTEGER PRIMARY KEY,
  full_name TEXT NOT NULL,
  email TEXT,
  phone TEXT,
  city TEXT,
  created_at TEXT NOT NULL
);
CREATE TABLE accounts (
  account_id INTEGER PRIMARY KEY,
  customer_id INTEGER,
  account_no TEXT NOT NULL,
  status TEXT,
  balance INTEGER NOT NULL,
  opened_at TEXT NOT NULL
);
CREATE TABLE transactions (
  txn_id INTEGER PRIMARY KEY,
  account_id INTEGER,
  txn_ref TEXT NOT NULL,
  amount INTEGER,
  txn_type TEXT NOT NULL,
  status TEXT,
  created_at TEXT NOT NULL
);
CREATE TABLE partner_settlement (
  settle_id INTEGER PRIMARY KEY,
  txn_ref TEXT NOT NULL,
  amount INTEGER NOT NULL,
  settled_date TEXT NOT NULL
);
CREATE TABLE daily_report (
  report_date TEXT PRIMARY KEY,
  txn_count INTEGER NOT NULL,
  total_amount INTEGER NOT NULL
);
INSERT INTO customers (customer_id, full_name, email, phone, city, created_at) VALUES
  (1, 'Nguyễn Minh Anh', 'anh.nguyen@mail.test', '0901234561', 'Hà Nội', '2025-01-05'),
  (2, 'Trần Quốc Bảo', 'bao.tran@mail.test', '0901234562', 'Hà Nội', '2025-01-12'),
  (3, 'Lê Thu Chi', 'chi.le@mail.test', '0901234563', 'Đà Nẵng', '2025-02-03'),
  (4, 'Phạm Gia Dũng', ' Dung.Pham@mail.test ', '0901234564', 'TP. Hồ Chí Minh', '2025-02-20'),
  (5, 'Phạm Gia Dũng', 'dung.pham@mail.test', '0901234565', 'TP. Hồ Chí Minh', '2025-03-08'),
  (6, 'Võ Hải Đăng', NULL, '0901234566', 'Cần Thơ', '2025-03-15'),
  (7, 'Đỗ Ngọc Hà', '', '090123456', 'Hà Nội', '2025-04-01'),
  (8, 'Bùi Khánh Linh', 'linh.bui@mail.test', '0901234568', 'Hải Phòng', '2025-04-18'),
  (9, 'Hoàng Văn Nam', 'nam.hoang.mail.test', '0901234569', 'Đà Nẵng', '2025-05-02'),
  (10, 'Ngô Thảo My', 'linh.bui@mail.test', '09012345670', 'Hải Phòng', '2025-05-21'),
  (11, 'Đặng Tuấn Kiệt', 'kiet.dang@mail', '0901234571', 'Huế', '2025-06-09'),
  (12, 'Lý Bảo Ngọc', 'ngoc.ly@mail.test', NULL, 'Hà Nội', '2025-06-30');
INSERT INTO accounts (account_id, customer_id, account_no, status, balance, opened_at) VALUES
  (101, 1, 'AC0000101', 'ACTIVE', 5000000, '2025-01-05'),
  (102, 2, 'AC0000102', 'ACTIVE', 1200000, '2025-01-12'),
  (103, 3, 'AC0000103', 'BLOCKED', 0, '2025-02-03'),
  (104, 5, 'AC0000104', 'ACTIVE', 800000, '2025-03-08'),
  (105, 8, 'AC0000105', 'ACTIVE', -150000, '2025-04-18'),
  (106, 20, 'AC0000106', 'ACTIVE', 300000, '2025-05-01'),
  (107, NULL, 'AC0000107', 'ACTIVE', 0, '2025-05-10'),
  (108, 9, 'AC0000108', 'ACTVE', 50000, '2025-05-02'),
  (109, 12, 'AC0000109', 'CLOSED', 0, '2025-06-30'),
  (110, 21, 'AC0000110', 'ACTIVE', 700000, '2025-07-14');
INSERT INTO transactions (txn_id, account_id, txn_ref, amount, txn_type, status, created_at) VALUES
  (1, 101, 'TXN-1001', 200000, 'DEBIT', 'SUCCESS', '2026-03-01 09:15:00'),
  (2, 102, 'TXN-1002', 150000, 'DEBIT', 'SUCCESS', '2026-03-01 10:02:00'),
  (3, 101, 'TXN-1003', 500000, 'CREDIT', 'SUCCESS', '2026-03-01 11:30:00'),
  (4, 104, 'TXN-1004', 80000, 'DEBIT', 'SUCCESS', '2026-03-01 14:45:00'),
  (5, 104, 'TXN-1004', 80000, 'DEBIT', 'SUCCESS', '2026-03-01 14:45:02'),
  (6, 105, 'TXN-1005', 0, 'DEBIT', 'FAILED', '2026-03-01 16:20:00'),
  (7, 102, 'TXN-1006', -50000, 'CREDIT', 'SUCCESS', '2026-03-02 08:05:00'),
  (8, 199, 'TXN-1007', 120000, 'DEBIT', 'SUCCESS', '2026-03-02 09:40:00'),
  (9, 101, 'TXN-1008', 300000, 'DEBIT', 'PENDING', '2026-02-27 23:58:00'),
  (10, 103, 'TXN-1009', 90000, 'DEBIT', 'PENDING', '2026-03-02 13:10:00'),
  (11, 102, 'TXN-1010', 250000, 'DEBIT', 'SUCCESS', '2026-03-02 15:00:00'),
  (12, 102, 'TXN-1010', 250000, 'DEBIT', 'SUCCESS', '2026-03-02 15:00:01'),
  (13, 102, 'TXN-1010', 250000, 'DEBIT', 'SUCCESS', '2026-03-02 15:00:03'),
  (14, 104, 'TXN-1011', NULL, 'DEBIT', 'SUCCESS', '2026-03-02 17:25:00'),
  (15, 101, 'TXN-1012', 400000, 'DEBIT', 'SUCCES', '2026-03-03 08:30:00'),
  (16, 104, 'TXN-1013', 60000, 'CREDIT', 'PENDING', '2026-02-28 10:00:00'),
  (17, 198, 'TXN-1014', 75000, 'CREDIT', 'FAILED', '2026-03-03 09:00:00'),
  (18, 101, 'TXN-1015', 180000, 'DEBIT', 'SUCCESS', '2026-03-03 10:10:00');
INSERT INTO partner_settlement (settle_id, txn_ref, amount, settled_date) VALUES
  (1, 'TXN-1001', 200000, '2026-03-01'),
  (2, 'TXN-1002', 150000, '2026-03-01'),
  (3, 'TXN-1003', 500000, '2026-03-01'),
  (4, 'TXN-1004', 80000, '2026-03-01'),
  (5, 'TXN-1007', 120000, '2026-03-02'),
  (6, 'TXN-1010', 250000, '2026-03-02'),
  (7, 'TXN-1098', 45000, '2026-03-02'),
  (8, 'TXN-1012', 400000, '2026-03-03'),
  (9, 'TXN-1015', 185000, '2026-03-03'),
  (10, 'TXN-1099', 99000, '2026-03-03');
INSERT INTO daily_report (report_date, txn_count, total_amount) VALUES
  ('2026-03-01', 4, 930000),
  ('2026-03-02', 6, 820000),
  ('2026-03-03', 2, 580000);
`;

/** Các bảng của database Kiểm dữ liệu QA hiển thị ở mục dữ liệu mẫu. */
export const DATAQA_TABLES = ['customers', 'accounts', 'transactions', 'partner_settlement', 'daily_report'] as const;

export const DATAQA_EXERCISES: SqlExercise[] = [
  // ——— NULL, rỗng và định dạng ———
  {
    id: 'dq-count-star-vs-col',
    topic: 'NULL · COUNT',
    level: 'Dễ',
    title: 'COUNT(*) khác COUNT(cột)',
    prompt:
      'Trong đúng 1 dòng, đếm tổng số khách hàng và số khách có giá trị ở cột `email`. Kết quả 2 cột theo thứ tự: `total_customers` (tổng số dòng của `customers`) và `with_email` (số dòng có `email` khác NULL — chuỗi rỗng vẫn tính). So hai con số để thấy đếm theo cột bỏ qua NULL nhưng vẫn đếm chuỗi rỗng.',
    hint: 'COUNT(*) đếm mọi dòng; COUNT(email) chỉ đếm dòng có email khác NULL.',
    starter: 'SELECT COUNT(*) AS total_customers,\n       COUNT(email) AS with_email\nFROM customers',
    solution: 'SELECT COUNT(*) AS total_customers, COUNT(email) AS with_email FROM customers',
  },
  {
    id: 'dq-missing-email',
    topic: 'NULL · chuỗi rỗng',
    level: 'Dễ',
    title: 'Khách thiếu email',
    prompt:
      'Liệt kê khách hàng không có email dùng được: `email` là NULL, hoặc chỉ là chuỗi rỗng / toàn khoảng trắng. Kết quả 2 cột theo thứ tự: `customer_id`, `full_name`.',
    hint: "Điều kiện IS NULL không bắt được chuỗi rỗng — cần thêm LTRIM(RTRIM(email)) = ''.",
    starter: 'SELECT customer_id, full_name\nFROM customers\nWHERE ',
    solution: "SELECT customer_id, full_name FROM customers WHERE email IS NULL OR LTRIM(RTRIM(email)) = ''",
  },
  {
    id: 'dq-bad-email',
    topic: 'LIKE · định dạng',
    level: 'Trung bình',
    title: 'Email sai định dạng',
    prompt:
      'Tìm khách có email (không NULL, không rỗng hay toàn khoảng trắng) nhưng sai định dạng tối thiểu: phải có ít nhất 1 ký tự trước `@`, ít nhất 1 ký tự sau `@`, rồi một dấu chấm và ít nhất 1 ký tự nữa. Kết quả 3 cột theo thứ tự: `customer_id`, `full_name`, `email`.',
    hint: 'Loại NULL và chuỗi rỗng trước. Mô tả định dạng đúng bằng một mẫu LIKE rồi lấy phần không khớp: dấu gạch dưới là đúng một ký tự, dấu phần trăm là bao nhiêu ký tự cũng được.',
    starter: "SELECT customer_id, full_name, email\nFROM customers\nWHERE email IS NOT NULL\n  AND LTRIM(RTRIM(email)) <> ''\n  AND ",
    solution:
      "SELECT customer_id, full_name, email FROM customers WHERE email IS NOT NULL AND LTRIM(RTRIM(email)) <> '' AND email NOT LIKE '%_@_%._%'",
  },
  {
    id: 'dq-phone-length',
    topic: 'LEN · định dạng',
    level: 'Trung bình',
    title: 'Số điện thoại sai độ dài',
    prompt:
      'Số điện thoại hợp lệ có đúng 10 ký tự. Tìm khách có số điện thoại (khác NULL) nhưng độ dài khác 10. Kết quả 3 cột theo thứ tự: `customer_id`, `phone`, `phone_length` (số ký tự của `phone`).',
    hint: 'LENGTH(phone) cho độ dài; nhớ loại các dòng phone IS NULL.',
    starter: 'SELECT customer_id, phone, LENGTH(phone) AS phone_length\nFROM customers\nWHERE ',
    solution: 'SELECT customer_id, phone, LENGTH(phone) AS phone_length FROM customers WHERE phone IS NOT NULL AND LENGTH(phone) <> 10',
  },

  // ——— Bản ghi trùng ———
  {
    id: 'dq-dup-email-exact',
    topic: 'Trùng · GROUP BY',
    level: 'Dễ',
    title: 'Email trùng y hệt',
    prompt: 'Tìm các giá trị `email` xuất hiện ở nhiều hơn một khách hàng, so khớp y nguyên (phân biệt hoa thường, không cắt khoảng trắng). Kết quả 2 cột theo thứ tự: `email` và `dup_count` (số khách có email đó).',
    hint: 'GROUP BY email rồi HAVING COUNT(*) > 1.',
    starter: 'SELECT email, COUNT(*) AS dup_count\nFROM customers\nGROUP BY email\nHAVING ',
    solution: 'SELECT email, COUNT(*) AS dup_count FROM customers GROUP BY email HAVING COUNT(*) > 1',
  },
  {
    id: 'dq-dup-email-normalized',
    topic: 'Trùng · chuẩn hoá',
    level: 'Trung bình',
    title: 'Trùng sau khi chuẩn hoá',
    prompt:
      'Hệ thống coi email không phân biệt hoa thường và bỏ khoảng trắng hai đầu. Chuẩn hoá email theo đúng quy tắc đó, bỏ qua NULL và chuỗi rỗng, rồi tìm email chuẩn hoá bị trùng. Kết quả 2 cột theo thứ tự: `normalized_email` (email đã chuẩn hoá) và `dup_count` (số khách). So với bài trước để thấy so khớp y nguyên bỏ sót bao nhiêu.',
    hint: 'Lồng hàm cắt khoảng trắng và hàm đổi chữ thường. Gom nhóm theo email đã chuẩn hoá chứ không theo cột gốc; lọc NULL và rỗng trước khi gom.',
    starter:
      "SELECT LOWER(LTRIM(RTRIM(email))) AS normalized_email, COUNT(*) AS dup_count\nFROM customers\nWHERE email IS NOT NULL AND LTRIM(RTRIM(email)) <> ''\nGROUP BY ",
    solution:
      "SELECT LOWER(LTRIM(RTRIM(email))) AS normalized_email, COUNT(*) AS dup_count FROM customers WHERE email IS NOT NULL AND LTRIM(RTRIM(email)) <> '' GROUP BY LOWER(LTRIM(RTRIM(email))) HAVING COUNT(*) > 1",
  },
  {
    id: 'dq-dup-txn-ref',
    topic: 'Trùng · GROUP BY',
    level: 'Trung bình',
    title: 'Giao dịch bị ghi trùng',
    prompt:
      'Mỗi `txn_ref` đáng lẽ chỉ có một dòng trong `transactions`. Tìm các mã bị ghi nhiều lần. Kết quả 3 cột theo thứ tự: `txn_ref`, `row_count` (số dòng của mã đó) và `total_amount` (tổng `amount` của các dòng đó — số tiền đang bị tính).',
    hint: 'GROUP BY txn_ref, HAVING COUNT(*) > 1, SUM(amount).',
    starter: 'SELECT txn_ref, COUNT(*) AS row_count, SUM(amount) AS total_amount\nFROM transactions\nGROUP BY txn_ref\nHAVING ',
    solution: 'SELECT txn_ref, COUNT(*) AS row_count, SUM(amount) AS total_amount FROM transactions GROUP BY txn_ref HAVING COUNT(*) > 1',
  },
  {
    id: 'dq-dup-rows-to-remove',
    topic: 'Window function · ROW_NUMBER',
    level: 'Khó',
    title: 'Dòng trùng cần dọn',
    prompt:
      'Với mỗi `txn_ref` bị trùng, giữ dòng được ghi sớm nhất (theo `created_at`, hoà thì `txn_id` nhỏ hơn) và liệt kê các dòng còn lại — đó là danh sách cần dọn. Kết quả 3 cột theo thứ tự: `txn_id`, `txn_ref`, `created_at`; sắp xếp theo `txn_id` tăng dần.',
    hint: 'ROW_NUMBER() OVER (PARTITION BY txn_ref ORDER BY created_at, txn_id) trong CTE, rồi lấy các dòng có số thứ tự > 1.',
    starter:
      'WITH ranked AS (\n  SELECT txn_id, txn_ref, created_at,\n         ROW_NUMBER() OVER (PARTITION BY txn_ref ORDER BY created_at, txn_id) AS rn\n  FROM transactions\n)\nSELECT txn_id, txn_ref, created_at\nFROM ranked\nWHERE ',
    solution:
      'WITH ranked AS (SELECT txn_id, txn_ref, created_at, ROW_NUMBER() OVER (PARTITION BY txn_ref ORDER BY created_at, txn_id) AS rn FROM transactions) SELECT txn_id, txn_ref, created_at FROM ranked WHERE rn > 1 ORDER BY txn_id',
    ordered: true,
  },

  // ——— Bản ghi mồ côi ———
  {
    id: 'dq-orphan-accounts',
    topic: 'LEFT JOIN · mồ côi',
    level: 'Trung bình',
    title: 'Tài khoản không có chủ',
    prompt:
      'Tìm tài khoản có `customer_id` (khác NULL) nhưng không khớp khách hàng nào trong `customers`. Kết quả 2 cột theo thứ tự: `account_id`, `customer_id`. Thử bỏ điều kiện khác NULL để thấy tài khoản có `customer_id` NULL cũng lọt vào kết quả.',
    hint: 'LEFT JOIN customers rồi giữ dòng c.customer_id IS NULL; thêm a.customer_id IS NOT NULL.',
    starter:
      'SELECT a.account_id, a.customer_id\nFROM accounts a\nLEFT JOIN customers c ON a.customer_id = c.customer_id\nWHERE ',
    solution:
      'SELECT a.account_id, a.customer_id FROM accounts a LEFT JOIN customers c ON a.customer_id = c.customer_id WHERE c.customer_id IS NULL AND a.customer_id IS NOT NULL',
  },
  {
    id: 'dq-orphan-txn',
    topic: 'NOT EXISTS · mồ côi',
    level: 'Trung bình',
    title: 'Giao dịch trỏ vào tài khoản ma',
    prompt: 'Dùng NOT EXISTS để tìm giao dịch có `account_id` không tồn tại trong bảng `accounts`. Kết quả 3 cột theo thứ tự: `txn_id`, `txn_ref`, `account_id`.',
    hint: 'Giao dịch mồ côi là giao dịch không tìm thấy tài khoản tương ứng. Với mỗi giao dịch, kiểm tra sự không tồn tại của dòng khớp trong bảng accounts.',
    starter: 'SELECT t.txn_id, t.txn_ref, t.account_id\nFROM transactions t\nWHERE NOT EXISTS (\n  \n)',
    solution:
      'SELECT t.txn_id, t.txn_ref, t.account_id FROM transactions t WHERE NOT EXISTS (SELECT 1 FROM accounts a WHERE a.account_id = t.account_id)',
  },
  {
    id: 'dq-not-in-null-trap',
    topic: 'NOT IN · bẫy NULL',
    level: 'Khó',
    title: 'Bẫy NOT IN gặp NULL',
    prompt:
      'Câu `SELECT customer_id FROM customers WHERE customer_id NOT IN (SELECT customer_id FROM accounts)` trả về 0 dòng, dù có khách chưa mở tài khoản — vì cột `accounts.customer_id` có một giá trị NULL. Viết lại cho đúng để liệt kê khách chưa có tài khoản nào. Kết quả 2 cột theo thứ tự: `customer_id`, `full_name`.',
    hint: 'Dùng NOT EXISTS (hoặc LEFT JOIN ... IS NULL); hai cách này không bị NULL làm hỏng kết quả.',
    starter: 'SELECT c.customer_id, c.full_name\nFROM customers c\nWHERE ',
    solution:
      'SELECT c.customer_id, c.full_name FROM customers c WHERE NOT EXISTS (SELECT 1 FROM accounts a WHERE a.customer_id = c.customer_id)',
  },

  // ——— Giá trị ngoài miền ———
  {
    id: 'dq-invalid-amount',
    topic: 'NULL · miền giá trị',
    level: 'Dễ',
    title: 'Số tiền không hợp lệ',
    prompt: 'Số tiền giao dịch phải lớn hơn 0. Tìm giao dịch có `amount` NULL, bằng 0 hoặc âm. Kết quả 3 cột theo thứ tự: `txn_id`, `txn_ref`, `amount`.',
    hint: 'amount IS NULL OR amount <= 0 — so sánh với NULL luôn không đúng, nên phải kiểm IS NULL riêng.',
    starter: 'SELECT txn_id, txn_ref, amount\nFROM transactions\nWHERE ',
    solution: 'SELECT txn_id, txn_ref, amount FROM transactions WHERE amount IS NULL OR amount <= 0',
  },
  {
    id: 'dq-negative-balance',
    topic: 'WHERE · miền giá trị',
    level: 'Dễ',
    title: 'Số dư âm',
    prompt: 'Tài khoản không được có số dư âm. Tìm các tài khoản vi phạm (`balance` nhỏ hơn 0). Kết quả 3 cột theo thứ tự: `account_id`, `status`, `balance`.',
    hint: 'WHERE balance < 0.',
    starter: 'SELECT account_id, status, balance\nFROM accounts\nWHERE ',
    solution: 'SELECT account_id, status, balance FROM accounts WHERE balance < 0',
  },
  {
    id: 'dq-invalid-status',
    topic: 'UNION ALL · miền giá trị',
    level: 'Trung bình',
    title: 'Trạng thái ngoài danh mục',
    prompt:
      'Trạng thái tài khoản hợp lệ: `ACTIVE`, `BLOCKED`, `CLOSED`. Trạng thái giao dịch hợp lệ: `SUCCESS`, `FAILED`, `PENDING`. Gộp mọi vi phạm (kể cả trạng thái NULL) của cả hai bảng vào một kết quả. Kết quả 3 cột theo thứ tự: `source_table` (chữ `accounts` hoặc `transactions`), `record_id` (`account_id` hoặc `txn_id`) và `status_value` (giá trị trạng thái sai).',
    hint: 'Hai câu SELECT với NOT IN (...) OR status IS NULL, nối bằng UNION ALL; cột đầu là một chuỗi cố định.',
    starter:
      "SELECT 'accounts' AS source_table, account_id AS record_id, status AS status_value\nFROM accounts\nWHERE status NOT IN ('ACTIVE', 'BLOCKED', 'CLOSED') OR status IS NULL\nUNION ALL\n",
    solution:
      "SELECT 'accounts' AS source_table, account_id AS record_id, status AS status_value FROM accounts WHERE status NOT IN ('ACTIVE', 'BLOCKED', 'CLOSED') OR status IS NULL UNION ALL SELECT 'transactions', txn_id, status FROM transactions WHERE status NOT IN ('SUCCESS', 'FAILED', 'PENDING') OR status IS NULL",
  },
  {
    id: 'dq-stuck-pending',
    topic: 'Hàm ngày tháng · DATEDIFF',
    level: 'Trung bình',
    title: 'Giao dịch kẹt PENDING',
    prompt:
      'Coi hôm nay là ngày 2026-03-03. Giao dịch `PENDING` từ 2 ngày trở lên (số ngày lịch từ `created_at` tới 2026-03-03) là bị kẹt, cần đối soát. Kết quả 4 cột theo thứ tự: `txn_id`, `txn_ref`, `created_at`, `days_pending` (số ngày đó); sắp xếp theo `days_pending` giảm dần.',
    hint: "DATEDIFF('2026-03-03', created_at) cho số ngày (MySQL: ngày cuối đứng trước, phần giờ bị bỏ qua; PostgreSQL: DATE '2026-03-03' - created_at::date); lọc status = 'PENDING' và kết quả >= 2.",
    starter:
      "SELECT txn_id, txn_ref, created_at,\n       DATEDIFF('2026-03-03', created_at) AS days_pending\nFROM transactions\nWHERE status = 'PENDING'\n  AND ",
    solution:
      "SELECT txn_id, txn_ref, created_at, DATEDIFF('2026-03-03', created_at) AS days_pending FROM transactions WHERE status = 'PENDING' AND DATEDIFF('2026-03-03', created_at) >= 2 ORDER BY days_pending DESC",
    ordered: true,
  },

  // ——— Đối soát ———
  {
    id: 'dq-recon-missing-partner',
    topic: 'Đối soát · NOT EXISTS',
    level: 'Trung bình',
    title: 'Thành công ở mình, thiếu ở đối tác',
    prompt:
      'Mọi giao dịch có `status` = `SUCCESS` phải có trong file đối soát `partner_settlement` (khớp theo `txn_ref`). Liệt kê các mã bị thiếu, mỗi mã chỉ một dòng. Kết quả 1 cột: `txn_ref`.',
    hint: 'SELECT DISTINCT txn_ref ... WHERE status = \'SUCCESS\' AND NOT EXISTS (... partner_settlement p WHERE p.txn_ref = t.txn_ref).',
    starter: "SELECT DISTINCT t.txn_ref\nFROM transactions t\nWHERE t.status = 'SUCCESS'\n  AND NOT EXISTS (\n    \n  )",
    solution:
      "SELECT DISTINCT t.txn_ref FROM transactions t WHERE t.status = 'SUCCESS' AND NOT EXISTS (SELECT 1 FROM partner_settlement p WHERE p.txn_ref = t.txn_ref)",
  },
  {
    id: 'dq-recon-missing-ours',
    topic: 'Đối soát · LEFT JOIN',
    level: 'Trung bình',
    title: 'Đối tác có, hệ thống mình không có',
    prompt: 'Tìm các dòng trong `partner_settlement` mà hệ thống mình không có giao dịch nào cùng `txn_ref` (bất kể trạng thái). Kết quả 3 cột theo thứ tự: `txn_ref`, `amount`, `settled_date`.',
    hint: 'LEFT JOIN transactions theo txn_ref rồi giữ dòng phía transactions IS NULL.',
    starter:
      'SELECT p.txn_ref, p.amount, p.settled_date\nFROM partner_settlement p\nLEFT JOIN transactions t ON t.txn_ref = p.txn_ref\nWHERE ',
    solution:
      'SELECT p.txn_ref, p.amount, p.settled_date FROM partner_settlement p LEFT JOIN transactions t ON t.txn_ref = p.txn_ref WHERE t.txn_id IS NULL',
  },
  {
    id: 'dq-recon-amount-mismatch',
    topic: 'Đối soát · JOIN',
    level: 'Trung bình',
    title: 'Lệch số tiền với đối tác',
    prompt:
      'So các giao dịch `SUCCESS` với dòng cùng `txn_ref` trong file đối tác `partner_settlement` và liệt kê những mã lệch tiền, mỗi mã chỉ một dòng. Kết quả 4 cột theo thứ tự: `txn_ref`, `our_amount` (`amount` bên mình), `partner_amount` (`amount` bên đối tác) và `diff` (`partner_amount` − `our_amount`).',
    hint: "INNER JOIN theo txn_ref, lọc status = 'SUCCESS' và t.amount <> p.amount; dùng DISTINCT vì giao dịch trùng sẽ nhân dòng.",
    starter:
      "SELECT DISTINCT t.txn_ref, t.amount AS our_amount, p.amount AS partner_amount,\n       p.amount - t.amount AS diff\nFROM transactions t\nJOIN partner_settlement p ON p.txn_ref = t.txn_ref\nWHERE ",
    solution:
      "SELECT DISTINCT t.txn_ref, t.amount AS our_amount, p.amount AS partner_amount, p.amount - t.amount AS diff FROM transactions t JOIN partner_settlement p ON p.txn_ref = t.txn_ref WHERE t.status = 'SUCCESS' AND t.amount <> p.amount",
  },
  {
    id: 'dq-recon-daily-report',
    topic: 'Đối soát · CTE',
    level: 'Khó',
    title: 'Báo cáo ngày có khớp dữ liệu không?',
    prompt:
      'Bảng `daily_report` ghi số giao dịch SUCCESS (`txn_count`) và tổng tiền (`total_amount`) mỗi ngày. Tự tính lại từ `transactions` (`status` = `SUCCESS`, gom theo ngày của `created_at`) và liệt kê các ngày báo cáo lệch số dòng hoặc lệch tổng tiền. Kết quả 5 cột theo thứ tự: `report_date`, `report_count` (`txn_count` trong báo cáo), `actual_count` (số đếm lại), `report_total` (`total_amount` trong báo cáo), `actual_total` (tổng tính lại); sắp xếp theo `report_date` tăng dần.',
    hint: 'CTE: SELECT CAST(created_at AS DATE) AS d, COUNT(*), SUM(amount) ... GROUP BY CAST(created_at AS DATE); rồi JOIN với daily_report và lọc chỗ khác nhau.',
    starter:
      "WITH actual AS (\n  SELECT CAST(created_at AS DATE) AS d,\n         COUNT(*) AS actual_count,\n         SUM(amount) AS actual_total\n  FROM transactions\n  WHERE status = 'SUCCESS'\n  GROUP BY CAST(created_at AS DATE)\n)\nSELECT r.report_date, r.txn_count AS report_count, a.actual_count,\n       r.total_amount AS report_total, a.actual_total\nFROM daily_report r\nJOIN actual a ON a.d = r.report_date\nWHERE ",
    solution:
      "WITH actual AS (SELECT CAST(created_at AS DATE) AS d, COUNT(*) AS actual_count, SUM(amount) AS actual_total FROM transactions WHERE status = 'SUCCESS' GROUP BY CAST(created_at AS DATE)) SELECT r.report_date, r.txn_count AS report_count, a.actual_count, r.total_amount AS report_total, a.actual_total FROM daily_report r JOIN actual a ON a.d = r.report_date WHERE r.txn_count <> a.actual_count OR r.total_amount <> a.actual_total ORDER BY r.report_date",
    ordered: true,
  },
  {
    id: 'dq-health-summary',
    topic: 'Subquery · tổng hợp',
    level: 'Khó',
    title: 'Bảng điểm sức khoẻ dữ liệu',
    prompt:
      'Tóm tắt chất lượng dữ liệu giao dịch trong đúng 1 dòng, mỗi cột là một subquery. Kết quả 4 cột theo thứ tự: `duplicate_refs` (số mã `txn_ref` bị trùng), `orphan_txns` (số giao dịch trỏ vào tài khoản không tồn tại), `invalid_amounts` (số giao dịch có `amount` NULL hoặc ≤ 0) và `stuck_pending` (số giao dịch `PENDING` từ 2 ngày trở lên, tính theo ngày lịch tới 2026-03-03 như bài Giao dịch kẹt PENDING).',
    hint: 'Viết và chạy thử từng con số như một câu riêng, rồi đặt cả bốn câu đếm vào danh sách cột của một SELECT. Đếm số mã trùng cần hai tầng: tìm các mã bị trùng trước, đếm sau.',
    starter:
      "SELECT\n  (SELECT COUNT(*) FROM (SELECT txn_ref FROM transactions GROUP BY txn_ref HAVING COUNT(*) > 1) d) AS duplicate_refs,\n  (SELECT COUNT(*) FROM transactions t WHERE NOT EXISTS (SELECT 1 FROM accounts a WHERE a.account_id = t.account_id)) AS orphan_txns,\n  ",
    solution:
      "SELECT (SELECT COUNT(*) FROM (SELECT txn_ref FROM transactions GROUP BY txn_ref HAVING COUNT(*) > 1) d) AS duplicate_refs, (SELECT COUNT(*) FROM transactions t WHERE NOT EXISTS (SELECT 1 FROM accounts a WHERE a.account_id = t.account_id)) AS orphan_txns, (SELECT COUNT(*) FROM transactions WHERE amount IS NULL OR amount <= 0) AS invalid_amounts, (SELECT COUNT(*) FROM transactions WHERE status = 'PENDING' AND DATEDIFF('2026-03-03', created_at) >= 2) AS stuck_pending",
  },
];
