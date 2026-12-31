// Module "Phá án" của Practice SQL: SQL Murder Mystery (Knight Lab, Đại học
// Northwestern; tác giả Joon Park & Cathy He). Code của dự án theo giấy phép
// MIT, nội dung theo CC BY-SA 4.0 — phần dẫn truyện dưới đây được viết lại
// bằng tiếng Việt (bản chuyển thể, giữ nguyên dữ kiện vụ án), ghi công đầy đủ
// ở chân trang Practice. File data/mystery.sqlite là bản sao database
// gốc (đã bỏ bảng `solution` — bảng nộp đáp án của bản gốc, không cần ở đây).
//
// Lối chơi khác bộ bài tập thường: 10 bước điều tra nối tiếp nhau, mỗi bước là
// một câu truy vấn được chấm bằng chính bộ máy so kết quả như mọi bài khác.
import type { SqlExercise } from './practice';

/** Các bảng của database vụ án (để hiện dữ liệu mẫu trong từng bước). */
export const MYSTERY_TABLES = [
  'crime_scene_report',
  'person',
  'drivers_license',
  'interview',
  'get_fit_now_member',
  'get_fit_now_check_in',
  'facebook_event_checkin',
  'income',
] as const;

export const MYSTERY_STEPS: SqlExercise[] = [
  {
    id: 'mm-crime-report',
    topic: 'Hiện trường & nhân chứng',
    level: 'Dễ',
    title: 'Báo cáo hiện trường',
    prompt: 'Một vụ án mạng vừa xảy ra tại SQL City. Bạn là thám tử được giao vụ này, nhưng bản báo cáo hiện trường đã thất lạc — chỉ nhớ mang máng đó là vụ `murder` xảy ra ngày 15/01/2018 tại SQL City. Hãy truy xuất lại báo cáo từ bảng `crime_scene_report` (cột `date` lưu dạng số `YYYYMMDD`, vd 20180115). Kết quả 4 cột theo thứ tự: `date`, `type`, `description`, `city`.',
    hint: 'Lọc đồng thời theo loại vụ án, ngày và thành phố. Ngày trong database này là số dạng YYYYMMDD, không phải chuỗi có dấu gạch.',
    starter: 'SELECT date, type, description, city\nFROM crime_scene_report\nWHERE ',
    solution: "SELECT date, type, description, city FROM crime_scene_report WHERE type = 'murder' AND date = 20180115 AND city = 'SQL City'",
  },
  {
    id: 'mm-witness-1',
    topic: 'Hiện trường & nhân chứng',
    level: 'Dễ',
    title: 'Nhân chứng thứ nhất',
    prompt: 'Báo cáo nhắc tới hai nhân chứng. Người thứ nhất sống ở căn nhà cuối đường `Northwestern Dr` — tức căn có số nhà (`address_number`) lớn nhất trên con đường đó. Tìm người này trong bảng `person`. Kết quả 4 cột theo thứ tự: `id`, `name`, `address_number`, `address_street_name`.',
    hint: 'Sắp xếp ORDER BY address_number DESC rồi thêm LIMIT 1.',
    starter: 'SELECT id, name, address_number, address_street_name\nFROM person\nWHERE \nORDER BY \nLIMIT 1',
    solution: "SELECT id, name, address_number, address_street_name FROM person WHERE address_street_name = 'Northwestern Dr' ORDER BY address_number DESC LIMIT 1",
  },
  {
    id: 'mm-witness-2',
    topic: 'Hiện trường & nhân chứng',
    level: 'Dễ',
    title: 'Nhân chứng thứ hai',
    prompt: 'Nhân chứng thứ hai tên là Annabel (tên trong cột `name` bắt đầu bằng `Annabel`), sống ở đâu đó trên đường `Franklin Ave`. Tìm cô ấy trong bảng `person`. Kết quả 4 cột theo thứ tự: `id`, `name`, `address_number`, `address_street_name`.',
    hint: "Lọc theo đường Franklin Ave và name LIKE 'Annabel%'.",
    starter: 'SELECT id, name, address_number, address_street_name\nFROM person\nWHERE ',
    solution: "SELECT id, name, address_number, address_street_name FROM person WHERE address_street_name = 'Franklin Ave' AND name LIKE 'Annabel%'",
  },
  {
    id: 'mm-interviews',
    topic: 'Hiện trường & nhân chứng',
    level: 'Trung bình',
    title: 'Lời khai của hai nhân chứng',
    prompt: 'Đọc lời khai của cả hai nhân chứng vừa tìm được trong bảng `interview`, lọc theo `person_id` là hai mã `id` đã tìm ở hai bước trước. Kết quả 2 cột theo thứ tự: `person_id`, `transcript`. Đọc kỹ — mọi manh mối của chặng tiếp theo đều nằm trong hai đoạn lời khai này.',
    hint: 'WHERE person_id IN (id của nhân chứng 1, id của nhân chứng 2).',
    starter: 'SELECT person_id, transcript\nFROM interview\nWHERE person_id IN ()',
    solution: 'SELECT person_id, transcript FROM interview WHERE person_id IN (14887, 16371)',
  },
  {
    id: 'mm-gym-members',
    topic: 'Phòng gym',
    level: 'Trung bình',
    title: 'Chiếc túi gym',
    prompt: 'Một nhân chứng nhìn thấy chiếc túi của phòng gym “Get Fit Now”: mã hội viên trên túi bắt đầu bằng `48Z`, và chỉ hội viên hạng `gold` mới có loại túi đó. Lọc bảng `get_fit_now_member` lấy các hội viên khớp cả hai điều kiện (mã hội viên là cột `id`). Kết quả 4 cột theo thứ tự: `id`, `person_id`, `name`, `membership_status`.',
    hint: 'Nhân chứng chỉ nhớ phần đầu của mã thẻ, nên cần so khớp theo mẫu với ký tự đại diện, kết hợp với hạng thành viên.',
    starter: 'SELECT id, person_id, name, membership_status\nFROM get_fit_now_member\nWHERE ',
    solution: "SELECT id, person_id, name, membership_status FROM get_fit_now_member WHERE id LIKE '48Z%' AND membership_status = 'gold'",
  },
  {
    id: 'mm-gym-checkin',
    topic: 'Phòng gym',
    level: 'Trung bình',
    title: 'Ai có mặt ở gym ngày 09/01?',
    prompt: 'Nhân chứng thứ hai khai đã nhìn thấy hung thủ tại phòng gym vào ngày 09/01/2018. Kiểm tra lịch điểm danh hôm đó của hai hội viên vừa lọc trong bảng `get_fit_now_check_in` (`membership_id` là mã hội viên; `check_in_date` lưu dạng số `YYYYMMDD`). Kết quả 2 cột theo thứ tự: `membership_id`, `check_in_date`.',
    hint: 'WHERE membership_id IN (hai mã hội viên ở bước trước) AND check_in_date = 20180109.',
    starter: 'SELECT membership_id, check_in_date\nFROM get_fit_now_check_in\nWHERE ',
    solution: "SELECT membership_id, check_in_date FROM get_fit_now_check_in WHERE membership_id IN ('48Z7A', '48Z55') AND check_in_date = 20180109",
  },
  {
    id: 'mm-culprit',
    topic: 'Hung thủ',
    level: 'Khó',
    title: 'Đối chiếu biển số xe',
    prompt: 'Cả hai nghi phạm đều có mặt ở gym hôm đó — manh mối gym chưa đủ kết luận. Quay lại lời khai đầu tiên: hung thủ lên một chiếc xe có biển số chứa `H42W`. Đối chiếu hai nghi phạm với bảng `drivers_license` (nối qua `person.license_id`) và giữ người có biển số khớp. Kết quả 2 cột theo thứ tự: `name` (từ bảng `person`) và `plate_number`.',
    hint: "JOIN person với drivers_license (person.license_id = drivers_license.id) và get_fit_now_member, lọc plate_number LIKE '%H42W%' trên hai mã hội viên 48Z7A, 48Z55. Người còn lại sau phép lọc này chính là hung thủ.",
    starter: 'SELECT p.name, d.plate_number\nFROM person p\nJOIN drivers_license d ON \nJOIN get_fit_now_member m ON \nWHERE ',
    solution: "SELECT p.name, d.plate_number FROM person p JOIN drivers_license d ON d.id = p.license_id JOIN get_fit_now_member m ON m.person_id = p.id WHERE m.id IN ('48Z7A', '48Z55') AND d.plate_number LIKE '%H42W%'",
  },
  {
    id: 'mm-culprit-interview',
    topic: 'Kẻ chủ mưu',
    level: 'Trung bình',
    title: 'Lời khai của hung thủ',
    prompt: 'Hung thủ đã sa lưới và khai rằng mình chỉ là kẻ được thuê — phía sau còn một người phụ nữ giàu có. Đọc lời khai của hung thủ trong bảng `interview`, lọc theo `person_id` của người vừa xác định (mã `id` của họ trong bảng `person`). Kết quả 1 cột: `transcript`. Ghi lại cẩn thận từng đặc điểm nhận dạng được nhắc tới.',
    hint: 'WHERE person_id = mã id của hung thủ (person_id tương ứng trong get_fit_now_member ở bước “Chiếc túi gym”).',
    starter: 'SELECT transcript\nFROM interview\nWHERE person_id = ',
    solution: 'SELECT transcript FROM interview WHERE person_id = 67318',
  },
  {
    id: 'mm-red-hair',
    topic: 'Kẻ chủ mưu',
    level: 'Khó',
    title: 'Người phụ nữ tóc đỏ',
    prompt: 'Theo lời khai: kẻ chủ mưu là phụ nữ, cao từ 65 đến 67 inch, tóc đỏ, lái xe Tesla Model S. Lọc bảng `drivers_license` theo đúng các đặc điểm đó (giá trị trong bảng: `gender` = `female`, `hair_color` = `red`, `car_make` = `Tesla`, `car_model` = `Model S`). Kết quả 6 cột theo thứ tự: `id`, `height`, `hair_color`, `gender`, `car_make`, `car_model`.',
    hint: 'Chuyển từng chi tiết trong lời khai thành một điều kiện trên drivers_license: giới tính, màu tóc, khoảng chiều cao, hãng xe, dòng xe. Tất cả phải cùng đúng.',
    starter: 'SELECT id, height, hair_color, gender, car_make, car_model\nFROM drivers_license\nWHERE ',
    solution: "SELECT id, height, hair_color, gender, car_make, car_model FROM drivers_license WHERE gender = 'female' AND hair_color = 'red' AND height BETWEEN 65 AND 67 AND car_make = 'Tesla' AND car_model = 'Model S'",
  },
  {
    id: 'mm-mastermind',
    topic: 'Kẻ chủ mưu',
    level: 'Khó',
    title: 'Ba buổi hoà nhạc',
    prompt: 'Vẫn theo lời khai, người phụ nữ đó đã dự `SQL Symphony Concert` đúng 3 lần trong tháng 12/2017. Trong bảng `facebook_event_checkin` (cột `date` dạng số `YYYYMMDD`), xét các ứng viên khớp đặc điểm ở bước trước và tìm người dự sự kiện đó đúng 3 lần trong tháng 12/2017. Kết quả 2 cột theo thứ tự: `name` (từ bảng `person`) và `attendances` (số lần tham dự). Tìm ra người này là vụ án khép lại.',
    hint: 'JOIN facebook_event_checkin → person → drivers_license, giữ nguyên các điều kiện nhận dạng ở bước trước, thêm event_name và khoảng ngày 20171201–20171231, GROUP BY người rồi HAVING COUNT(*) = 3.',
    starter: 'SELECT p.name, COUNT(*) AS attendances\nFROM facebook_event_checkin f\nJOIN person p ON \nJOIN drivers_license d ON \nWHERE \nGROUP BY \nHAVING ',
    solution: "SELECT p.name, COUNT(*) AS attendances FROM facebook_event_checkin f JOIN person p ON p.id = f.person_id JOIN drivers_license d ON d.id = p.license_id WHERE f.event_name = 'SQL Symphony Concert' AND f.date BETWEEN 20171201 AND 20171231 AND d.gender = 'female' AND d.hair_color = 'red' AND d.height BETWEEN 65 AND 67 AND d.car_make = 'Tesla' AND d.car_model = 'Model S' GROUP BY p.id HAVING COUNT(*) = 3",
  },
];
