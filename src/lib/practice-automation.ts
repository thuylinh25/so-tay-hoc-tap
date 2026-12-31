// Practice theo lộ trình chuyển sang Automation Tester (4–6 tháng, ~2 giờ/ngày).
// Mỗi tháng là một đầu mục, thêm mục Coding JavaScript để luyện riêng (practice-javascript.ts); bài chia hai loại:
//  - Tự chấm (js / ts / pm / dom / html / css): chạy code trong trình duyệt, chấm bằng test (xem code-runner.ts).
//  - Tự đánh giá (self): Playwright, Git, CI/CD… không chạy được trong trình duyệt — viết rồi so với đáp án
//    mẫu và danh sách tiêu chí, tự bấm "Tôi đã làm đúng".
// Dữ liệu trong bài đều là dữ liệu giả.
import type { RunKind } from './code-runner';
import { JAVASCRIPT_EXERCISES } from './practice-javascript';

export type AutoKind = RunKind | 'self';

export interface AutoExercise {
  id: string;
  topic: string;
  level: 'Dễ' | 'Trung bình' | 'Khó';
  title: string;
  /** Đề bài: câu hỏi trước, rồi "Kết quả …"; đoạn trong dấu ` hiển thị dạng code. */
  prompt: string;
  hint: string;
  kind: AutoKind;
  /** Nhãn ngôn ngữ của ô soạn thảo. */
  lang: string;
  /** Lời giải mẫu (bài tự chấm: phải qua hết test). */
  solution: string;
  /** Test chạy sau code người học (bài tự chấm). */
  tests?: string;
  /** HTML trang mẫu: bài dom / css chạy trên trang này; bài self chỉ hiển thị. */
  fixture?: string;
  /** Tiêu chí tự đánh giá (bài self). */
  checklist?: string[];
}

export interface AutoTrack {
  id: string;
  label: string;
  /** Nội dung theo lộ trình. */
  content: string;
  /** Kết quả cần đạt sau tháng. */
  goal: string;
  exercises: AutoExercise[];
  /** Phần đã có ở nơi khác trong sổ tay. */
  links?: { label: string; href: string; note: string }[];
}

// ——— Tháng 1: JavaScript, HTML, CSS, DOM ———
const M1: AutoExercise[] = [
  {
    id: 'at-js-sum-even',
    topic: 'JavaScript · hàm & vòng lặp',
    level: 'Dễ',
    title: 'Tổng các số chẵn',
    prompt: 'Viết hàm `sumEven(numbers)` nhận một mảng số và tính tổng các số chẵn trong mảng. Kết quả: hàm trả về một số, vd `sumEven([1, 2, 3, 4])` trả về `6`; mảng rỗng trả về `0`.',
    hint: 'Cần một biến cộng dồn khởi tạo đúng để mảng rỗng vẫn ra 0. Số chẵn là số chia 2 không dư; nhớ toán tử lấy phần dư.',
    kind: 'js',
    lang: 'JavaScript',
    solution: `function sumEven(numbers) {
  let total = 0;
  for (const n of numbers) {
    if (n % 2 === 0) total += n;
  }
  return total;
}`,
    tests: `__t('sumEven([1, 2, 3, 4]) trả về 6', () => __eq(sumEven([1, 2, 3, 4]), 6));
__t('mảng rỗng trả về 0', () => __eq(sumEven([]), 0));
__t('có số âm: sumEven([-2, 5, 10]) trả về 8', () => __eq(sumEven([-2, 5, 10]), 8));
__t('không có số chẵn: sumEven([1, 3]) trả về 0', () => __eq(sumEven([1, 3]), 0));`,
  },
  {
    id: 'at-js-passed-names',
    topic: 'JavaScript · mảng',
    level: 'Dễ',
    title: 'Lọc test case đã qua',
    prompt: 'Cho mảng kết quả chạy test, mỗi phần tử có dạng `{ name, status }` với `status` là `passed`, `failed` hoặc `skipped`. Viết hàm `passedNames(results)` lấy tên các test đã qua. Kết quả: mảng tên (chuỗi), giữ nguyên thứ tự ban đầu.',
    hint: 'Hai việc nối tiếp nhau: giữ lại phần tử thoả điều kiện, rồi đổi mỗi phần tử thành tên. Mảng có sẵn một phương thức cho từng việc.',
    kind: 'js',
    lang: 'JavaScript',
    solution: `function passedNames(results) {
  return results.filter((r) => r.status === 'passed').map((r) => r.name);
}`,
    tests: `const __data = [
  { name: 'Đăng nhập', status: 'passed' },
  { name: 'Thanh toán', status: 'failed' },
  { name: 'Tìm kiếm', status: 'passed' },
  { name: 'Xuất PDF', status: 'skipped' },
];
__t('lấy đúng tên test passed', () => __eq(passedNames(__data), ['Đăng nhập', 'Tìm kiếm']));
__t('mảng rỗng trả về []', () => __eq(passedNames([]), []));
__t('không có test passed trả về []', () => __eq(passedNames([{ name: 'A', status: 'failed' }]), []));`,
  },
  {
    id: 'at-js-count-status',
    topic: 'JavaScript · object',
    level: 'Trung bình',
    title: 'Đếm kết quả theo trạng thái',
    prompt: 'Với cùng dạng dữ liệu `{ name, status }`, viết hàm `countByStatus(results)` đếm số test theo từng trạng thái. Kết quả: một object có khoá là trạng thái, giá trị là số lượng, chỉ gồm các trạng thái có xuất hiện; vd `{ passed: 2, failed: 1 }`. Mảng rỗng trả về `{}`.',
    hint: 'Dùng object làm bảng đếm với khoá là trạng thái. Điểm dễ sai: lần đầu gặp một trạng thái thì khoá đó chưa có giá trị, cần coi như 0.',
    kind: 'js',
    lang: 'JavaScript',
    solution: `function countByStatus(results) {
  const counts = {};
  for (const r of results) {
    counts[r.status] = (counts[r.status] || 0) + 1;
  }
  return counts;
}`,
    tests: `__t('đếm đúng', () => __eq(countByStatus([
  { name: 'A', status: 'passed' },
  { name: 'B', status: 'failed' },
  { name: 'C', status: 'passed' },
]), { passed: 2, failed: 1 }));
__t('có skipped', () => __eq(countByStatus([{ name: 'A', status: 'skipped' }]), { skipped: 1 }));
__t('mảng rỗng trả về {}', () => __eq(countByStatus([]), {}));`,
  },
  {
    id: 'at-js-test-id',
    topic: 'JavaScript · chuỗi',
    level: 'Dễ',
    title: 'Tạo mã test từ tiêu đề',
    prompt: 'Viết hàm `toTestId(title)` biến tiêu đề test thành mã viết thường, các từ nối bằng dấu gạch ngang. Kết quả: chuỗi đã bỏ khoảng trắng ở hai đầu, viết thường, mỗi cụm khoảng trắng giữa các từ thay bằng một dấu `-`; vd `toTestId("  Login   with valid user ")` trả về `"login-with-valid-user"`.',
    hint: 'Chia thành các bước: bỏ khoảng trắng hai đầu, đổi sang chữ thường, tách từ, nối lại. Tách bằng biểu thức chính quy khớp cả cụm khoảng trắng, đừng tách theo một dấu cách.',
    kind: 'js',
    lang: 'JavaScript',
    solution: `function toTestId(title) {
  return title.trim().toLowerCase().split(/\\s+/).join('-');
}`,
    tests: `__t('nhiều khoảng trắng', () => __eq(toTestId('  Login   with valid user '), 'login-with-valid-user'));
__t('một từ', () => __eq(toTestId('Checkout'), 'checkout'));
__t('chữ hoa giữa câu', () => __eq(toTestId('Add To Cart'), 'add-to-cart'));`,
  },
  {
    id: 'at-js-async-names',
    topic: 'JavaScript · async/await',
    level: 'Trung bình',
    title: 'Lấy tên người dùng bằng async/await',
    prompt: 'Cho hàm `fetchUser(id)` trả về một Promise, xong thì ra object `{ id, name }`. Viết hàm async `getUserNames(ids, fetchUser)` lấy tên của tất cả người dùng trong `ids`. Kết quả: Promise trả về mảng tên theo đúng thứ tự `ids`, kể cả khi các lời gọi xong không theo thứ tự.',
    hint: 'Có thể chờ từng lời gọi trong vòng lặp, hoặc gọi tất cả cùng lúc rồi chờ chung. Promise có một phương thức chờ cả mảng mà vẫn giữ đúng thứ tự đầu vào.',
    kind: 'js',
    lang: 'JavaScript',
    solution: `async function getUserNames(ids, fetchUser) {
  const users = await Promise.all(ids.map((id) => fetchUser(id)));
  return users.map((u) => u.name);
}`,
    tests: `const __fake = (id) => new Promise((r) => setTimeout(() => r({ id, name: 'User ' + id }), 40 - id * 10));
__t('hàm trả về Promise', () => __ok(getUserNames([1], __fake) instanceof Promise, 'hàm phải là async (trả về Promise)'));
__t('đúng tên, đúng thứ tự', async () => __eq(await getUserNames([1, 2, 3], __fake), ['User 1', 'User 2', 'User 3']));
__t('mảng rỗng trả về []', async () => __eq(await getUserNames([], __fake), []));`,
  },
  {
    id: 'at-js-retry',
    topic: 'JavaScript · try/catch',
    level: 'Trung bình',
    title: 'Thử lại khi lỗi',
    prompt: 'Test tự động hay phải thử lại một bước dễ lỗi. Viết hàm async `retry(fn, times)` gọi `fn()` (hàm async) tối đa `times` lần, dừng ngay khi có lần thành công. Kết quả: trả về giá trị của lần thành công đầu tiên; nếu cả `times` lần đều lỗi thì ném ra lỗi của lần cuối.',
    hint: 'Lặp tối đa số lần cho phép, bắt lỗi trong từng lượt và nhớ lại lỗi gần nhất. Bẫy: nếu trả Promise về mà không chờ nó ngay trong khối try thì lỗi sẽ không bị bắt.',
    kind: 'js',
    lang: 'JavaScript',
    solution: `async function retry(fn, times) {
  let lastError;
  for (let i = 0; i < times; i++) {
    try {
      return await fn();
    } catch (e) {
      lastError = e;
    }
  }
  throw lastError;
}`,
    tests: `__t('thành công ngay lần đầu thì chỉ gọi 1 lần', async () => {
  let n = 0;
  const r = await retry(async () => { n++; return 'ok'; }, 3);
  __eq(r, 'ok'); __eq(n, 1, 'số lần gọi');
});
__t('lỗi 2 lần rồi thành công', async () => {
  let n = 0;
  const r = await retry(async () => { n++; if (n < 3) throw new Error('lỗi ' + n); return 'xong'; }, 3);
  __eq(r, 'xong'); __eq(n, 3, 'số lần gọi');
});
__t('lỗi cả 3 lần thì ném lỗi của lần cuối', async () => {
  let n = 0, msg = '';
  try { await retry(async () => { n++; throw new Error('lỗi ' + n); }, 3); } catch (e) { msg = e.message; }
  __eq(n, 3, 'số lần gọi'); __eq(msg, 'lỗi 3', 'thông báo lỗi');
});`,
  },
  {
    id: 'at-html-login-form',
    topic: 'HTML',
    level: 'Dễ',
    title: 'Form đăng nhập chuẩn',
    prompt: 'Viết HTML một form đăng nhập dễ kiểm thử và dễ tiếp cận. Kết quả: một thẻ `<form>` gồm ô `input` `type="email"` `name="email"` có nhãn `Email`, ô `type="password"` `name="password"` có nhãn `Mật khẩu` (mỗi nhãn là thẻ `<label for>` trỏ tới `id` của ô), và nút `<button type="submit">` ghi `Đăng nhập`.',
    hint: 'Nhãn nối với ô nhập khi giá trị for của nhãn trùng id của ô. Nối đúng thì bấm vào nhãn sẽ đặt con trỏ vào ô, và Playwright tìm được ô theo nhãn.',
    kind: 'html',
    lang: 'HTML',
    solution: `<form>
  <label for="email">Email</label>
  <input id="email" name="email" type="email">

  <label for="password">Mật khẩu</label>
  <input id="password" name="password" type="password">

  <button type="submit">Đăng nhập</button>
</form>`,
    tests: `const __in = (n) => document.querySelector('form input[name="' + n + '"]');
__t('có thẻ <form>', () => __ok(document.querySelector('form'), 'chưa có <form>'));
__t('ô email đúng type', () => { const i = __in('email'); __ok(i, 'thiếu input name="email" trong form'); __eq(i.type, 'email', 'type của ô email'); });
__t('ô mật khẩu đúng type', () => { const i = __in('password'); __ok(i, 'thiếu input name="password" trong form'); __eq(i.type, 'password', 'type của ô mật khẩu'); });
__t('nhãn gắn đúng ô', () => {
  [['email', 'Email'], ['password', 'Mật khẩu']].forEach(([n, text]) => {
    const i = __in(n);
    __ok(i && i.labels && i.labels.length > 0, 'ô ' + n + ' chưa có <label for> trỏ tới id của nó');
    __eq(i.labels[0].textContent.trim(), text, 'chữ trên nhãn của ô ' + n);
  });
});
__t('nút submit ghi "Đăng nhập"', () => {
  const b = document.querySelector('form button[type="submit"]');
  __ok(b, 'thiếu <button type="submit"> trong form');
  __eq(b.textContent.trim(), 'Đăng nhập', 'chữ trên nút');
});`,
  },
  {
    id: 'at-css-selectors',
    topic: 'CSS · selector',
    level: 'Dễ',
    title: 'Selector theo class, id, thuộc tính',
    prompt: 'Selector CSS cũng là cách tìm phần tử khi viết test. Trên trang mẫu bên dưới, viết CSS để: dòng kết quả `failed` có chữ màu `#dc2626`; đoạn có id `summary` in đậm; ẩn nút có thuộc tính `data-test="stop"`. Kết quả: dòng `passed` và nút `Chạy` không bị ảnh hưởng.',
    hint: 'Nhớ ba kiểu selector: class bắt đầu bằng dấu chấm, id bằng dấu thăng, thuộc tính đặt trong ngoặc vuông. Phần tử có cùng lúc hai class thì viết hai class liền nhau; có dấu cách là nghĩa khác.',
    kind: 'css',
    lang: 'CSS',
    fixture: `<div class="toolbar">
  <button data-test="run">Chạy</button>
  <button data-test="stop">Dừng</button>
</div>
<p id="summary">2 passed, 1 failed</p>
<ul>
  <li class="result passed">Đăng nhập</li>
  <li class="result failed">Thanh toán</li>
  <li class="result passed">Tìm kiếm</li>
</ul>`,
    solution: `.result.failed {
  color: #dc2626;
}

#summary {
  font-weight: bold;
}

[data-test="stop"] {
  display: none;
}`,
    tests: `const __cs = (s) => getComputedStyle(document.querySelector(s));
__t('dòng failed màu #dc2626', () => __eq(__cs('.result.failed').color, 'rgb(220, 38, 38)', 'màu dòng failed'));
__t('dòng passed giữ màu mặc định', () => __eq(__cs('.result.passed').color, 'rgb(0, 0, 0)', 'màu dòng passed'));
__t('#summary in đậm', () => __ok(['700', 'bold'].includes(__cs('#summary').fontWeight), 'font-weight của #summary đang là ' + __cs('#summary').fontWeight));
__t('nút data-test="stop" bị ẩn', () => __eq(__cs('[data-test="stop"]').display, 'none'));
__t('nút data-test="run" vẫn hiện', () => __ok(__cs('[data-test="run"]').display !== 'none', 'nút Chạy bị ẩn mất'));`,
  },
  {
    id: 'at-dom-failed-titles',
    topic: 'DOM · querySelector',
    level: 'Dễ',
    title: 'Đọc bảng kết quả test',
    prompt: 'Trên trang mẫu có bảng kết quả, mỗi dòng là `tr.test-row` kèm class `passed` hoặc `failed`, tên test nằm trong ô `.title`. Viết hàm `getFailedTitles()` đọc trang và lấy tên các test `failed`. Kết quả: mảng tên theo thứ tự trên trang (đã bỏ khoảng trắng hai đầu); hàm phải đọc trang mỗi lần gọi, không viết cứng.',
    hint: 'Tìm mọi ô tên nằm trong dòng có class failed bằng một selector. Kết quả trả về là NodeList, không phải mảng, nên cần chuyển sang mảng trước khi lấy nội dung chữ từng ô.',
    kind: 'dom',
    lang: 'JavaScript',
    fixture: `<table id="results">
  <tr class="test-row passed"><td class="title">Đăng nhập</td><td>passed</td></tr>
  <tr class="test-row failed"><td class="title">Thanh toán</td><td>failed</td></tr>
  <tr class="test-row failed"><td class="title">Đổi mật khẩu</td><td>failed</td></tr>
  <tr class="test-row passed"><td class="title">Tìm kiếm</td><td>passed</td></tr>
</table>`,
    solution: `function getFailedTitles() {
  return [...document.querySelectorAll('.test-row.failed .title')].map((el) => el.textContent.trim());
}`,
    tests: `__t('lấy đúng tên test failed', () => __eq(getFailedTitles(), ['Thanh toán', 'Đổi mật khẩu']));
__t('đọc lại trang khi có dòng mới', () => {
  const tr = document.createElement('tr');
  tr.className = 'test-row failed';
  tr.innerHTML = '<td class="title"> Xuất hoá đơn </td><td>failed</td>';
  document.querySelector('#results tbody, #results').appendChild(tr);
  __eq(getFailedTitles(), ['Thanh toán', 'Đổi mật khẩu', 'Xuất hoá đơn']);
});`,
  },
  {
    id: 'at-dom-todo',
    topic: 'DOM · sự kiện',
    level: 'Trung bình',
    title: 'Danh sách việc cần làm',
    prompt: 'Trên trang mẫu có ô `#todo`, nút `#add`, danh sách `#list` và số đếm `#count`. Viết code để khi bấm `#add`: thêm một `<li>` chứa nội dung ô nhập vào `#list`, xoá trống ô nhập và cập nhật `#count` bằng số việc hiện có. Kết quả: ô nhập trống hoặc chỉ có khoảng trắng thì không thêm gì.',
    hint: 'Đặt mọi việc trong hàm xử lý sự kiện bấm nút: đọc và cắt khoảng trắng, dừng sớm nếu rỗng, tạo phần tử mới, gắn vào danh sách, dọn ô nhập. Lấy số đếm từ chính danh sách thay vì giữ biến riêng.',
    kind: 'dom',
    lang: 'JavaScript',
    fixture: `<input id="todo" placeholder="Việc cần làm">
<button id="add">Thêm</button>
<ul id="list"></ul>
<p>Tổng: <span id="count">0</span></p>`,
    solution: `const input = document.querySelector('#todo');
const list = document.querySelector('#list');
const count = document.querySelector('#count');

document.querySelector('#add').addEventListener('click', () => {
  const text = input.value.trim();
  if (!text) return;
  const li = document.createElement('li');
  li.textContent = text;
  list.appendChild(li);
  input.value = '';
  count.textContent = String(list.children.length);
});`,
    tests: `const __q = (s) => document.querySelector(s);
const __add = (text) => { __q('#todo').value = text; __q('#add').click(); };
const __items = () => [...document.querySelectorAll('#list li')].map((li) => li.textContent.trim());
__t('bấm Thêm thì có việc mới', () => { __add('Viết test login'); __eq(__items(), ['Viết test login']); });
__t('ô nhập được xoá trống', () => __eq(__q('#todo').value, ''));
__t('số đếm cập nhật', () => { __add('Chạy regression'); __eq(__q('#count').textContent.trim(), '2'); });
__t('ô chỉ có khoảng trắng thì không thêm', () => { __add('   '); __eq(__items().length, 2, 'số việc'); __eq(__q('#count').textContent.trim(), '2', 'số đếm'); });`,
  },
];

// ——— Tháng 2: API Testing, HTTP, JSON, Postman ———
const M2: AutoExercise[] = [
  {
    id: 'at-http-status-group',
    topic: 'HTTP · status code',
    level: 'Dễ',
    title: 'Phân nhóm status code',
    prompt: 'Viết hàm `statusGroup(code)` cho biết status code HTTP thuộc nhóm nào. Kết quả: `"success"` với 2xx, `"redirect"` với 3xx, `"client-error"` với 4xx, `"server-error"` với 5xx, còn lại `"unknown"`.',
    hint: 'Mỗi nhóm là một khoảng 100 số, xác định được bằng so sánh hai đầu hoặc bằng chữ số hàng trăm. Đừng quên mã nằm ngoài mọi nhóm, ví dụ 100 hay 600.',
    kind: 'js',
    lang: 'JavaScript',
    solution: `function statusGroup(code) {
  if (code >= 200 && code < 300) return 'success';
  if (code >= 300 && code < 400) return 'redirect';
  if (code >= 400 && code < 500) return 'client-error';
  if (code >= 500 && code < 600) return 'server-error';
  return 'unknown';
}`,
    tests: `__t('2xx là success', () => [200, 201, 204].forEach((c) => __eq(statusGroup(c), 'success', String(c))));
__t('3xx là redirect', () => [301, 304].forEach((c) => __eq(statusGroup(c), 'redirect', String(c))));
__t('4xx là client-error', () => [400, 401, 404, 422].forEach((c) => __eq(statusGroup(c), 'client-error', String(c))));
__t('5xx là server-error', () => [500, 503].forEach((c) => __eq(statusGroup(c), 'server-error', String(c))));
__t('ngoài khoảng là unknown', () => [99, 600].forEach((c) => __eq(statusGroup(c), 'unknown', String(c))));`,
  },
  {
    id: 'at-http-idempotent',
    topic: 'HTTP · method',
    level: 'Dễ',
    title: 'Method nào idempotent?',
    prompt: 'Một request idempotent gửi nhiều lần cho cùng kết quả như gửi một lần — quan trọng khi quyết định có được tự động gửi lại hay không. Viết hàm `isIdempotent(method)`. Kết quả: `true` với `GET`, `HEAD`, `OPTIONS`, `PUT`, `DELETE`; `false` với `POST`, `PATCH`; không phân biệt chữ hoa thường (`"get"` cũng là `true`).',
    hint: 'Lập danh sách các method idempotent rồi kiểm tra method nhận vào có nằm trong đó không. Đưa chữ về cùng một kiểu hoa/thường trước khi so.',
    kind: 'js',
    lang: 'JavaScript',
    solution: `function isIdempotent(method) {
  return ['GET', 'HEAD', 'OPTIONS', 'PUT', 'DELETE'].includes(method.toUpperCase());
}`,
    tests: `__t('GET, HEAD, OPTIONS, PUT, DELETE là true', () => ['GET', 'HEAD', 'OPTIONS', 'PUT', 'DELETE'].forEach((m) => __eq(isIdempotent(m), true, m)));
__t('POST, PATCH là false', () => ['POST', 'PATCH'].forEach((m) => __eq(isIdempotent(m), false, m)));
__t('không phân biệt hoa thường', () => { __eq(isIdempotent('get'), true, 'get'); __eq(isIdempotent('Post'), false, 'Post'); });`,
  },
  {
    id: 'at-json-emails',
    topic: 'JSON',
    level: 'Dễ',
    title: 'Đọc email từ chuỗi JSON',
    prompt: 'Response API là một chuỗi JSON dạng `{"data": [{"id": 1, "email": "an@test.vn"}, …]}`. Viết hàm `getEmails(jsonText)` nhận chuỗi đó và lấy danh sách email. Kết quả: mảng email theo thứ tự trong `data`.',
    hint: 'Dữ liệu nhận vào còn là chuỗi, phải chuyển thành object trước. Sau đó đi tới đúng khoá chứa mảng và lấy một trường của từng phần tử.',
    kind: 'js',
    lang: 'JavaScript',
    solution: `function getEmails(jsonText) {
  const body = JSON.parse(jsonText);
  return body.data.map((u) => u.email);
}`,
    tests: `__t('đọc đúng email', () => __eq(getEmails('{"data":[{"id":1,"email":"an@test.vn"},{"id":2,"email":"binh@test.vn"}]}'), ['an@test.vn', 'binh@test.vn']));
__t('data rỗng trả về []', () => __eq(getEmails('{"data":[]}'), []));`,
  },
  {
    id: 'at-http-build-url',
    topic: 'HTTP · URL & query string',
    level: 'Trung bình',
    title: 'Ghép URL có query string',
    prompt: 'Viết hàm `buildUrl(base, path, params)` ghép URL gọi API. `params` là object tham số (có thể không truyền); tham số có giá trị `undefined` hoặc `null` thì bỏ qua. Kết quả: vd `buildUrl("https://api.test", "/users", { page: 2, q: "nguyen van", role: undefined })` trả về `"https://api.test/users?page=2&q=nguyen+van"`; không còn tham số nào thì không có dấu `?`.',
    hint: 'JavaScript có sẵn lớp URLSearchParams để ghép và mã hoá tham số, khoảng trắng tự thành dấu +. Bạn chỉ cần lọc giá trị không hợp lệ trước, và xử lý ca không còn tham số nào.',
    kind: 'js',
    lang: 'JavaScript',
    solution: `function buildUrl(base, path, params = {}) {
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== null) query.append(key, String(value));
  }
  const qs = query.toString();
  return base + path + (qs ? '?' + qs : '');
}`,
    tests: `const __n = (u) => String(u).replace(/%20/g, '+');
__t('ghép tham số và bỏ undefined', () => __eq(__n(buildUrl('https://api.test', '/users', { page: 2, q: 'nguyen van', role: undefined })), 'https://api.test/users?page=2&q=nguyen+van'));
__t('bỏ cả null', () => __eq(__n(buildUrl('https://api.test', '/orders', { status: null, limit: 10 })), 'https://api.test/orders?limit=10'));
__t('không có tham số thì không có dấu ?', () => { __eq(buildUrl('https://api.test', '/health', {}), 'https://api.test/health'); __eq(buildUrl('https://api.test', '/health'), 'https://api.test/health', 'không truyền params'); });`,
  },
  {
    id: 'at-json-validate-user',
    topic: 'JSON · kiểm cấu trúc',
    level: 'Trung bình',
    title: 'Kiểm cấu trúc response user',
    prompt: 'Viết hàm `validateUser(user)` kiểm một object user trả về từ API. Kết quả: mảng thông báo lỗi theo đúng thứ tự `id` → `name` → `email` → `roles`: `"id phải là số"` nếu `id` không phải number, `"name phải là chuỗi"` nếu `name` không phải string, `"email không hợp lệ"` nếu `email` không phải chuỗi chứa `@`, `"roles phải là mảng"` nếu `roles` không phải mảng. User hợp lệ trả về `[]`.',
    hint: 'Kiểm từng trường độc lập và gom lỗi vào một mảng, không dừng ở lỗi đầu tiên. Lưu ý: typeof của mảng là "object", nên nhận biết mảng phải dùng cách khác.',
    kind: 'js',
    lang: 'JavaScript',
    solution: `function validateUser(user) {
  const errors = [];
  if (typeof user.id !== 'number') errors.push('id phải là số');
  if (typeof user.name !== 'string') errors.push('name phải là chuỗi');
  if (typeof user.email !== 'string' || !user.email.includes('@')) errors.push('email không hợp lệ');
  if (!Array.isArray(user.roles)) errors.push('roles phải là mảng');
  return errors;
}`,
    tests: `__t('user hợp lệ trả về []', () => __eq(validateUser({ id: 1, name: 'An', email: 'an@test.vn', roles: ['admin'] }), []));
__t('id là chuỗi', () => __eq(validateUser({ id: '1', name: 'An', email: 'an@test.vn', roles: [] }), ['id phải là số']));
__t('email thiếu @', () => __eq(validateUser({ id: 1, name: 'An', email: 'an.test.vn', roles: [] }), ['email không hợp lệ']));
__t('object rỗng: đủ 4 lỗi đúng thứ tự', () => __eq(validateUser({}), ['id phải là số', 'name phải là chuỗi', 'email không hợp lệ', 'roles phải là mảng']));`,
  },
  {
    id: 'at-pm-status-time',
    topic: 'Postman · test cơ bản',
    level: 'Dễ',
    title: 'Kiểm status và thời gian phản hồi',
    prompt: 'Viết script tab Tests của Postman cho một request lấy danh sách sản phẩm. Kết quả: ít nhất hai `pm.test`: một test kiểm status code là `200`, một test kiểm thời gian phản hồi (`pm.response.responseTime`) dưới `500` ms. Script được chạy thử với response đúng, response `404` và response chậm 900 ms.',
    hint: 'Mỗi điều kiện đặt trong một pm.test riêng để biết cái nào trượt. Status có assertion dựng sẵn trên pm.response; thời gian là một con số nên so sánh bằng pm.expect.',
    kind: 'pm',
    lang: 'Postman script',
    solution: `pm.test('Status code là 200', () => {
  pm.response.to.have.status(200);
});

pm.test('Thời gian phản hồi dưới 500ms', () => {
  pm.expect(pm.response.responseTime).to.be.below(500);
});`,
    tests: `__t('response đúng (200, 120ms): mọi pm.test đều qua', () => {
  const r = __pmRun({ code: 200, time: 120, body: { items: [] } });
  __ok(r.length >= 2, 'cần ít nhất 2 pm.test, đang có ' + r.length);
  r.forEach((x) => __ok(x.ok, '"' + x.name + '" trượt: ' + x.message));
});
__t('status 404 thì có test trượt', () => __ok(__pmRun({ code: 404, time: 120, body: {} }).some((x) => !x.ok), 'không test nào bắt được status 404'));
__t('phản hồi 900ms thì có test trượt', () => __ok(__pmRun({ code: 200, time: 900, body: {} }).some((x) => !x.ok), 'không test nào bắt được phản hồi chậm'));`,
  },
  {
    id: 'at-pm-json-body',
    topic: 'Postman · kiểm body JSON',
    level: 'Dễ',
    title: 'Kiểm nội dung body',
    prompt: 'Request tạo đơn hàng trả về body dạng `{"success": true, "data": {"id": 101, "status": "pending"}}`. Viết script Tests kiểm `success` là `true` và `data.id` là một số. Kết quả: các `pm.test` qua với response đúng, và có test trượt khi `success` là `false` hoặc khi `id` là chuỗi `"101"`.',
    hint: 'Đọc body thành object một lần rồi dùng cho nhiều test. Với id, hãy kiểm kiểu dữ liệu chứ không chỉ kiểm có giá trị, vì chuỗi "101" cũng là có giá trị.',
    kind: 'pm',
    lang: 'Postman script',
    solution: `const json = pm.response.json();

pm.test('success là true', () => {
  pm.expect(json.success).to.be.true;
});

pm.test('data.id là số', () => {
  pm.expect(json.data.id).to.be.a('number');
});`,
    tests: `const __ok200 = (body) => __pmRun({ code: 200, body });
__t('response đúng: mọi pm.test đều qua', () => {
  const r = __ok200({ success: true, data: { id: 101, status: 'pending' } });
  __ok(r.length >= 2, 'cần ít nhất 2 pm.test, đang có ' + r.length);
  r.forEach((x) => __ok(x.ok, '"' + x.name + '" trượt: ' + x.message));
});
__t('success = false thì có test trượt', () => __ok(__ok200({ success: false, data: { id: 101 } }).some((x) => !x.ok), 'không test nào bắt được success = false'));
__t('id là chuỗi thì có test trượt', () => __ok(__ok200({ success: true, data: { id: '101' } }).some((x) => !x.ok), 'không test nào bắt được id sai kiểu'));`,
  },
  {
    id: 'at-pm-array',
    topic: 'Postman · kiểm mảng',
    level: 'Trung bình',
    title: 'Kiểm từng phần tử trong danh sách',
    prompt: 'Request danh sách người dùng trả về `{"total": 3, "users": [{"id": 1, "email": "an@test.vn"}, …]}`. Viết script Tests kiểm mọi user đều có `email` chứa `@`, và số phần tử của `users` bằng `total`. Kết quả: test qua với response đúng; có test trượt khi một email thiếu `@` hoặc khi `total` lệch số phần tử.',
    hint: 'Duyệt từng user và đặt assertion cho mỗi email, tất cả nằm bên trong một pm.test. Test thứ hai so độ dài mảng với trường total của chính response.',
    kind: 'pm',
    lang: 'Postman script',
    solution: `const json = pm.response.json();

pm.test('Mọi user có email chứa @', () => {
  json.users.forEach((u) => {
    pm.expect(u.email).to.include('@');
  });
});

pm.test('Số user bằng total', () => {
  pm.expect(json.users).to.have.lengthOf(json.total);
});`,
    tests: `const __users = [{ id: 1, email: 'an@test.vn' }, { id: 2, email: 'binh@test.vn' }, { id: 3, email: 'chi@test.vn' }];
__t('response đúng: mọi pm.test đều qua', () => {
  const r = __pmRun({ code: 200, body: { total: 3, users: __users } });
  __ok(r.length >= 2, 'cần ít nhất 2 pm.test, đang có ' + r.length);
  r.forEach((x) => __ok(x.ok, '"' + x.name + '" trượt: ' + x.message));
});
__t('một email thiếu @ thì có test trượt', () => __ok(__pmRun({ code: 200, body: { total: 3, users: [__users[0], { id: 2, email: 'binh.test.vn' }, __users[2]] } }).some((x) => !x.ok), 'không test nào bắt được email sai'));
__t('total lệch thì có test trượt', () => __ok(__pmRun({ code: 200, body: { total: 4, users: __users } }).some((x) => !x.ok), 'không test nào bắt được total lệch'));`,
  },
  {
    id: 'at-pm-save-token',
    topic: 'Postman · biến môi trường',
    level: 'Trung bình',
    title: 'Lưu token để dùng cho request sau',
    prompt: 'Request đăng nhập trả về `{"token": "abc.def.ghi", "expiresIn": 3600}`. Viết script Tests kiểm status `200` và `token` là chuỗi không rỗng, rồi lưu token vào biến môi trường `token` để các request sau dùng `{{token}}`. Kết quả: với response đúng, mọi test qua và biến `token` có giá trị `abc.def.ghi`; với response `401` thì có test trượt.',
    hint: 'Kiểm token trước, lưu sau. Biến môi trường được ghi qua pm.environment, cần tên biến và giá trị. Chuỗi rỗng vẫn là chuỗi, nên phải kiểm thêm điều kiện không rỗng.',
    kind: 'pm',
    lang: 'Postman script',
    solution: `pm.test('Đăng nhập thành công', () => {
  pm.response.to.have.status(200);
});

const json = pm.response.json();

pm.test('Có token', () => {
  pm.expect(json.token).to.be.a('string').and.not.empty;
});

pm.environment.set('token', json.token);`,
    tests: `__t('response đúng: mọi pm.test đều qua', () => {
  const r = __pmRun({ code: 200, body: { token: 'abc.def.ghi', expiresIn: 3600 } });
  __ok(r.length >= 2, 'cần ít nhất 2 pm.test, đang có ' + r.length);
  r.forEach((x) => __ok(x.ok, '"' + x.name + '" trượt: ' + x.message));
});
__t('đã lưu biến môi trường token', () => __eq(__pmRun({ code: 200, body: { token: 'abc.def.ghi', expiresIn: 3600 } }).env.token, 'abc.def.ghi', 'pm.environment.get("token")'));
__t('response 401 thì có test trượt', () => __ok(__pmRun({ code: 401, body: { error: 'Sai mật khẩu' } }).some((x) => !x.ok), 'không test nào bắt được đăng nhập thất bại'));`,
  },
  {
    id: 'at-http-raw-request',
    topic: 'HTTP · cấu trúc request',
    level: 'Dễ',
    title: 'Viết một HTTP request thô',
    prompt: 'Không dùng công cụ, viết đầy đủ một request HTTP đăng nhập gửi tới `api.shop.test`, path `/api/login`, method `POST`, body JSON gồm `email` và `password` (dữ liệu giả). Kết quả: dòng đầu (method, path, phiên bản HTTP), các header cần thiết, một dòng trống, rồi body.',
    hint: 'Server cần biết: làm gì, ở đường dẫn nào, theo phiên bản HTTP nào; gửi tới host nào; body thuộc định dạng gì. Dòng trống là ranh giới giữa header và body.',
    kind: 'self',
    lang: 'HTTP',
    solution: `POST /api/login HTTP/1.1
Host: api.shop.test
Content-Type: application/json
Accept: application/json

{
  "email": "an@test.vn",
  "password": "Test@1234"
}`,
    checklist: [
      'Dòng đầu đủ ba phần: method POST, path /api/login, phiên bản HTTP/1.1.',
      'Có header Host: api.shop.test.',
      'Có header Content-Type: application/json (server dựa vào đây để đọc body).',
      'Có đúng một dòng trống ngăn giữa header và body.',
      'Body là JSON hợp lệ: khoá trong ngoặc kép, không dư dấu phẩy.',
      'Biết response mong đợi: 200 kèm token khi đúng, 401 khi sai mật khẩu, 400 khi thiếu trường.',
    ],
  },
];

// ——— Tháng 3: TypeScript, Playwright ———
const M3: AutoExercise[] = [
  {
    id: 'at-ts-format-duration',
    topic: 'TypeScript · kiểu cơ bản',
    level: 'Dễ',
    title: 'Định dạng thời gian chạy test',
    prompt: 'Viết hàm TypeScript `formatDuration(ms: number): string` hiển thị thời gian chạy test. Kết quả: dưới 1000 ms ghi dạng `"850ms"`; từ 1000 ms đến dưới 60 000 ms ghi số giây lấy 1 chữ số thập phân, vd `"1.5s"`, `"2.0s"`; từ 60 000 ms trở lên ghi `"<phút>m <giây>s"` với giây là số nguyên, vd 65 000 ms là `"1m 5s"`.',
    hint: 'Xét ba khoảng từ nhỏ tới lớn. Số giây cần giữ đúng 1 chữ số thập phân kể cả khi tròn (2.0s); với phút thì lấy phần nguyên và phần dư. Trình chạy thử không báo lỗi kiểu, hãy tự khai báo kiểu cho đúng.',
    kind: 'ts',
    lang: 'TypeScript',
    solution: `function formatDuration(ms: number): string {
  if (ms < 1000) return \`\${ms}ms\`;
  if (ms < 60000) return \`\${(ms / 1000).toFixed(1)}s\`;
  const minutes = Math.floor(ms / 60000);
  const seconds = Math.floor((ms % 60000) / 1000);
  return \`\${minutes}m \${seconds}s\`;
}`,
    tests: `__t('dưới 1 giây', () => __eq(formatDuration(850), '850ms'));
__t('giây có 1 chữ số thập phân', () => { __eq(formatDuration(1500), '1.5s'); __eq(formatDuration(2000), '2.0s'); });
__t('từ 1 phút trở lên', () => { __eq(formatDuration(65000), '1m 5s'); __eq(formatDuration(120000), '2m 0s'); });`,
  },
  {
    id: 'at-ts-interface',
    topic: 'TypeScript · interface',
    level: 'Dễ',
    title: 'Interface cho test case',
    prompt: 'Khai báo `interface TestCase` gồm `id: string`, `title: string`, `priority` chỉ nhận `"high"`, `"medium"` hoặc `"low"`, và `tags` là mảng chuỗi không bắt buộc. Viết hàm `highPriority(cases: TestCase[]): string[]`. Kết quả: mảng `id` của các case có `priority` là `"high"`, giữ nguyên thứ tự.',
    hint: 'Trường chỉ nhận vài giá trị cố định thì dùng hợp của các chuỗi cụ thể thay cho string. Trường không bắt buộc có một ký hiệu riêng đặt ngay sau tên. Phần thân hàm là lọc rồi lấy id.',
    kind: 'ts',
    lang: 'TypeScript',
    solution: `interface TestCase {
  id: string;
  title: string;
  priority: 'high' | 'medium' | 'low';
  tags?: string[];
}

function highPriority(cases: TestCase[]): string[] {
  return cases.filter((c) => c.priority === 'high').map((c) => c.id);
}`,
    tests: `__t('lấy đúng case high', () => __eq(highPriority([
  { id: 'TC-01', title: 'Đăng nhập', priority: 'high', tags: ['smoke'] },
  { id: 'TC-02', title: 'Đổi avatar', priority: 'low' },
  { id: 'TC-03', title: 'Thanh toán', priority: 'high' },
]), ['TC-01', 'TC-03']));
__t('không có case high', () => __eq(highPriority([{ id: 'TC-09', title: 'X', priority: 'medium' }]), []));`,
  },
  {
    id: 'at-ts-union',
    topic: 'TypeScript · union & thu hẹp kiểu',
    level: 'Trung bình',
    title: 'Mở kết quả API',
    prompt: 'Khai báo `type ApiResult<T> = { ok: true; data: T } | { ok: false; error: string }`. Viết hàm `unwrap<T>(result: ApiResult<T>): T`. Kết quả: khi `ok` là `true` trả về `data`; khi `ok` là `false` ném `Error` với thông báo là `error`.',
    hint: 'Trường ok là dấu hiệu phân biệt hai dạng. Khi bạn kiểm tra nó, TypeScript tự thu hẹp kiểu, nên mỗi nhánh chỉ truy cập được trường thuộc về dạng đó.',
    kind: 'ts',
    lang: 'TypeScript',
    solution: `type ApiResult<T> = { ok: true; data: T } | { ok: false; error: string };

function unwrap<T>(result: ApiResult<T>): T {
  if (result.ok) return result.data;
  throw new Error(result.error);
}`,
    tests: `__t('ok = true trả về data', () => __eq(unwrap({ ok: true, data: { id: 7 } }), { id: 7 }));
__t('ok = false ném lỗi', () => {
  let msg = '';
  try { unwrap({ ok: false, error: 'Không tìm thấy' }); } catch (e) { msg = e.message; }
  __eq(msg, 'Không tìm thấy', 'thông báo lỗi');
});`,
  },
  {
    id: 'at-ts-generic-group',
    topic: 'TypeScript · generic',
    level: 'Trung bình',
    title: 'Hàm groupBy dùng generic',
    prompt: 'Viết hàm generic `groupBy<T>(items: T[], key: (item: T) => string): Record<string, T[]>` gom các phần tử theo khoá do hàm `key` trả về. Kết quả: object mà mỗi khoá chứa mảng các phần tử có khoá đó, giữ nguyên thứ tự gốc; vd gom test theo `suite`.',
    hint: 'Duyệt từng phần tử, tính khoá, rồi thêm phần tử vào mảng của khoá đó. Lần đầu gặp một khoá thì mảng chưa tồn tại, phải tạo trước khi thêm.',
    kind: 'ts',
    lang: 'TypeScript',
    solution: `function groupBy<T>(items: T[], key: (item: T) => string): Record<string, T[]> {
  const groups: Record<string, T[]> = {};
  for (const item of items) {
    const k = key(item);
    if (!groups[k]) groups[k] = [];
    groups[k].push(item);
  }
  return groups;
}`,
    tests: `const __tests = [
  { name: 'login ok', suite: 'auth' },
  { name: 'add cart', suite: 'cart' },
  { name: 'logout', suite: 'auth' },
];
__t('gom theo suite', () => __eq(groupBy(__tests, (t) => t.suite), {
  auth: [{ name: 'login ok', suite: 'auth' }, { name: 'logout', suite: 'auth' }],
  cart: [{ name: 'add cart', suite: 'cart' }],
}));
__t('mảng rỗng trả về {}', () => __eq(groupBy([], (x) => String(x)), {}));
__t('dùng với số', () => __eq(groupBy([1, 2, 3, 4], (n) => (n % 2 ? 'le' : 'chan')), { le: [1, 3], chan: [2, 4] }));`,
  },
  {
    id: 'at-ts-class-report',
    topic: 'TypeScript · class',
    level: 'Trung bình',
    title: 'Class tổng hợp báo cáo test',
    prompt: 'Viết `class TestReport` có phương thức `add(name: string, status: "passed" | "failed" | "skipped")`, getter `passRate` và phương thức `summary()`. Kết quả: `passRate` = số passed / (passed + failed) × 100, làm tròn tới số nguyên (bỏ qua skipped; chưa có test nào thì `0`); `summary()` trả về dạng `"2/3 passed (67%)"` với mẫu số là passed + failed.',
    hint: 'Lưu từng kết quả vào một mảng private và tính lại khi được hỏi, không cần giữ nhiều biến đếm. Coi chừng phép chia cho 0 khi chưa có test nào, hoặc toàn skipped.',
    kind: 'ts',
    lang: 'TypeScript',
    solution: `type Status = 'passed' | 'failed' | 'skipped';

class TestReport {
  private results: { name: string; status: Status }[] = [];

  add(name: string, status: Status): void {
    this.results.push({ name, status });
  }

  private count(status: Status): number {
    return this.results.filter((r) => r.status === status).length;
  }

  get passRate(): number {
    const ran = this.count('passed') + this.count('failed');
    return ran === 0 ? 0 : Math.round((this.count('passed') / ran) * 100);
  }

  summary(): string {
    const ran = this.count('passed') + this.count('failed');
    return \`\${this.count('passed')}/\${ran} passed (\${this.passRate}%)\`;
  }
}`,
    tests: `__t('báo cáo rỗng', () => { const r = new TestReport(); __eq(r.passRate, 0, 'passRate'); __eq(r.summary(), '0/0 passed (0%)'); });
__t('bỏ qua skipped khi tính', () => {
  const r = new TestReport();
  r.add('login', 'passed'); r.add('cart', 'failed'); r.add('search', 'passed'); r.add('export', 'skipped');
  __eq(r.passRate, 67, 'passRate'); __eq(r.summary(), '2/3 passed (67%)');
});
__t('passRate là getter (không gọi như hàm)', () => { const r = new TestReport(); r.add('a', 'passed'); __eq(r.passRate, 100); });`,
  },
  {
    id: 'at-pw-first-test',
    topic: 'Playwright · test đầu tiên',
    level: 'Dễ',
    title: 'Test đầu tiên với TodoMVC',
    prompt: 'Trang demo `https://demo.playwright.dev/todomvc` có ô nhập placeholder `What needs to be done?`. Viết một test Playwright mở trang, thêm việc `Mua sữa` (gõ rồi nhấn Enter) và kiểm danh sách có đúng 1 việc với nội dung đó. Kết quả: file `tests/todo.spec.ts` chạy được bằng `npx playwright test`.',
    hint: 'Trình tự: mở trang, điền ô nhập, nhấn phím, kiểm danh sách. Mỗi việc trong danh sách có test id là todo-title. Một assertion so với mảng nội dung sẽ kiểm được cả số lượng lẫn chữ.',
    kind: 'self',
    lang: 'Playwright · TypeScript',
    solution: `import { test, expect } from '@playwright/test';

test('thêm một việc mới', async ({ page }) => {
  await page.goto('https://demo.playwright.dev/todomvc');

  const input = page.getByPlaceholder('What needs to be done?');
  await input.fill('Mua sữa');
  await input.press('Enter');

  await expect(page.getByTestId('todo-title')).toHaveText(['Mua sữa']);
});`,
    checklist: [
      'Import test và expect từ @playwright/test.',
      'Callback của test là async và lấy page từ fixture ({ page }).',
      'Mọi thao tác và expect đều có await.',
      'Tìm ô nhập bằng getByPlaceholder (hoặc getByRole("textbox")), không dùng XPath dài.',
      'Dùng assertion web-first (toHaveText / toHaveCount) thay vì tự đọc text rồi so sánh.',
      'Đã tự chạy npx playwright test và thấy test qua.',
    ],
  },
  {
    id: 'at-pw-locators',
    topic: 'Playwright · locator',
    level: 'Dễ',
    title: 'Chọn locator đúng cách',
    prompt: 'Với đoạn HTML mẫu bên dưới, viết locator Playwright cho từng phần tử: ô Email, ô Mật khẩu, nút Đăng nhập, ô ghi nhớ đăng nhập, link Quên mật khẩu và thông báo lỗi. Kết quả: mỗi phần tử một dòng `const …`, ưu tiên locator theo vai trò/nhãn mà người dùng nhìn thấy.',
    hint: 'Thứ tự nên ưu tiên: getByRole (kèm name) → getByLabel → getByPlaceholder → getByText → getByTestId; CSS/XPath là phương án cuối.',
    kind: 'self',
    lang: 'Playwright · TypeScript',
    fixture: `<form>
  <label for="email">Email</label>
  <input id="email" type="email">
  <label for="pw">Mật khẩu</label>
  <input id="pw" type="password">
  <label><input type="checkbox"> Ghi nhớ đăng nhập</label>
  <button type="submit">Đăng nhập</button>
  <a href="/forgot">Quên mật khẩu?</a>
  <p data-testid="login-error" role="alert">Sai email hoặc mật khẩu</p>
</form>`,
    solution: `const email = page.getByLabel('Email');
const password = page.getByLabel('Mật khẩu');
const submit = page.getByRole('button', { name: 'Đăng nhập' });
const remember = page.getByRole('checkbox', { name: 'Ghi nhớ đăng nhập' });
const forgot = page.getByRole('link', { name: 'Quên mật khẩu?' });
const error = page.getByTestId('login-error'); // hoặc page.getByRole('alert')`,
    checklist: [
      'Ô nhập dùng getByLabel (nhãn đã gắn bằng for/id).',
      'Nút, link, checkbox dùng getByRole kèm name.',
      'Thông báo lỗi dùng getByTestId hoặc getByRole("alert") — không dựa vào nội dung chữ có thể đổi.',
      'Không dùng selector phụ thuộc cấu trúc như "form > input:nth-child(2)".',
    ],
  },
  {
    id: 'at-pw-assertions',
    topic: 'Playwright · assertion',
    level: 'Trung bình',
    title: 'Assertion web-first',
    prompt: 'Trên TodoMVC, viết test thêm 3 việc, đánh dấu hoàn thành việc thứ 2, rồi kiểm: còn `2 items left`, việc thứ 2 có class `completed`, và bấm link `Completed` thì URL kết thúc bằng `#/completed` và chỉ còn 1 việc hiển thị. Kết quả: một test dùng các assertion `toHaveText`, `toHaveClass`, `toHaveURL`, `toHaveCount`.',
    hint: 'Test id trên trang: todo-item cho mỗi việc, todo-count cho số việc còn lại. Chọn phần tử theo vị trí thì đếm từ 0. Phần tử có thể mang nhiều class, nên so class bằng biểu thức chính quy.',
    kind: 'self',
    lang: 'Playwright · TypeScript',
    solution: `import { test, expect } from '@playwright/test';

test('đánh dấu hoàn thành và lọc', async ({ page }) => {
  await page.goto('https://demo.playwright.dev/todomvc');
  const input = page.getByPlaceholder('What needs to be done?');
  for (const todo of ['Mua sữa', 'Viết test', 'Gửi báo cáo']) {
    await input.fill(todo);
    await input.press('Enter');
  }

  const items = page.getByTestId('todo-item');
  await items.nth(1).getByRole('checkbox').check();

  await expect(page.getByTestId('todo-count')).toHaveText('2 items left');
  await expect(items.nth(1)).toHaveClass(/completed/);

  await page.getByRole('link', { name: 'Completed' }).click();
  await expect(page).toHaveURL(/#\\/completed$/);
  await expect(items).toHaveCount(1);
});`,
    checklist: [
      'Mọi kiểm tra dùng await expect(locator).toHave… (tự chờ, không cần waitForTimeout).',
      'toHaveClass dùng regex /completed/ để không phụ thuộc các class khác.',
      'toHaveURL dùng regex hoặc chuỗi đầy đủ.',
      'Không có page.waitForTimeout trong test.',
    ],
  },
  {
    id: 'at-pw-form-login',
    topic: 'Playwright · form',
    level: 'Trung bình',
    title: 'Test form đăng nhập: đúng và sai',
    prompt: 'Trang luyện tập `https://the-internet.herokuapp.com/login` có sẵn tài khoản demo ghi ngay trên trang. Viết hai test: đăng nhập đúng thì về trang `/secure` và thấy thông báo thành công; sai mật khẩu thì vẫn ở `/login` và thấy thông báo lỗi. Kết quả: một `test.describe` gồm 2 test, phần mở trang đặt trong `beforeEach`.',
    hint: 'Hai ô nhập có nhãn Username và Password, nút tên Login, thông báo nằm trong phần tử có id flash. Thông báo còn chứa ký tự đóng, nên kiểm chứa đoạn chữ thay vì khớp toàn bộ.',
    kind: 'self',
    lang: 'Playwright · TypeScript',
    solution: `import { test, expect } from '@playwright/test';

test.describe('Đăng nhập', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/login');
  });

  test('đúng tài khoản', async ({ page }) => {
    await page.getByLabel('Username').fill('tomsmith');
    await page.getByLabel('Password').fill('SuperSecretPassword!');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page).toHaveURL(/\\/secure$/);
    await expect(page.locator('#flash')).toContainText('You logged into a secure area!');
  });

  test('sai mật khẩu', async ({ page }) => {
    await page.getByLabel('Username').fill('tomsmith');
    await page.getByLabel('Password').fill('sai-mat-khau');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page).toHaveURL(/\\/login$/);
    await expect(page.locator('#flash')).toContainText('Your password is invalid!');
  });
});`,
    checklist: [
      'Có test.describe gom hai test cùng chủ đề.',
      'Phần mở trang đặt trong test.beforeEach, không lặp lại trong từng test.',
      'Mỗi test kiểm cả URL lẫn thông báo hiển thị.',
      'Test sai mật khẩu kiểm đúng nội dung lỗi, không chỉ kiểm "không vào được".',
      'Tên test mô tả rõ trường hợp.',
    ],
  },
  {
    id: 'at-pw-config',
    topic: 'Playwright · cấu hình',
    level: 'Trung bình',
    title: 'Viết playwright.config.ts',
    prompt: 'Viết file `playwright.config.ts` cho dự án. Kết quả: thư mục test `./tests`; `baseURL` lấy từ biến môi trường `BASE_URL`, mặc định `http://localhost:3000`; chạy lại 2 lần khi chạy trên CI (biến `CI` có giá trị), còn chạy máy cá nhân thì 0; báo cáo `html`; chụp màn hình chỉ khi test lỗi; ghi trace ở lần chạy lại đầu tiên; hai project `chromium` và `firefox`.',
    hint: 'Chia theo tầng: testDir, retries, reporter ở ngoài cùng; baseURL, screenshot, trace nằm trong use; mỗi trình duyệt là một phần tử của projects. Giá trị theo môi trường đọc từ process.env. Thông số trình duyệt có sẵn trong devices.',
    kind: 'self',
    lang: 'TypeScript',
    solution: `import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  retries: process.env.CI ? 2 : 0,
  reporter: 'html',
  use: {
    baseURL: process.env.BASE_URL ?? 'http://localhost:3000',
    screenshot: 'only-on-failure',
    trace: 'on-first-retry',
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
  ],
});`,
    checklist: [
      'Dùng defineConfig để có gợi ý kiểu.',
      'retries phụ thuộc process.env.CI.',
      'baseURL đọc từ biến môi trường, có giá trị mặc định — trong test chỉ cần page.goto("/login").',
      'screenshot: "only-on-failure" và trace: "on-first-retry" nằm trong use.',
      'Hai project dùng devices[...] có sẵn.',
    ],
  },
];

// ——— Tháng 4: Playwright nâng cao, Page Object Model ———
const FAKE_PAGE = `function __fakePage() {
  const calls = [];
  const loc = (d) => ({
    fill: async (v) => { calls.push(d + '.fill(' + JSON.stringify(v) + ')'); },
    click: async () => { calls.push(d + '.click()'); },
    press: async (k) => { calls.push(d + '.press(' + JSON.stringify(k) + ')'); },
    check: async () => { calls.push(d + '.check()'); },
    count: async () => { calls.push(d + '.count()'); return 3; },
    textContent: async () => { calls.push(d + '.textContent()'); return 'Sai email hoặc mật khẩu'; },
    innerText: async () => { calls.push(d + '.innerText()'); return 'Sai email hoặc mật khẩu'; },
    inputValue: async () => { calls.push(d + '.inputValue()'); return ''; },
    isVisible: async () => { calls.push(d + '.isVisible()'); return true; },
  });
  return {
    calls,
    goto: async (u) => { calls.push('goto(' + JSON.stringify(u) + ')'); },
    getByLabel: (n) => loc('label:' + n),
    getByRole: (r, o) => loc('role:' + r + ':' + (o && o.name)),
    getByPlaceholder: (p) => loc('placeholder:' + p),
    getByTestId: (t) => loc('testid:' + t),
    getByText: (t) => loc('text:' + t),
    locator: (s) => loc('css:' + s),
  };
}`;

const M4: AutoExercise[] = [
  {
    id: 'at-pom-login',
    topic: 'Page Object Model',
    level: 'Trung bình',
    title: 'Page Object cho trang đăng nhập',
    prompt: 'Viết `class LoginPage` nhận `page` qua constructor. Kết quả: phương thức `goto()` mở `/login`; `login(email, password)` điền ô có nhãn `Email`, ô có nhãn `Mật khẩu` rồi bấm nút (role `button`) tên `Đăng nhập`; `errorText()` trả về nội dung phần tử test id `login-error`. Trình chạy thử truyền vào một `page` giả ghi lại các lệnh gọi, nên không cần dòng import nào.',
    hint: 'Lưu page nhận được vào class để mọi phương thức dùng lại. Mỗi thao tác trên trang là bất đồng bộ, thiếu một chỗ chờ là thứ tự lệnh có thể sai. errorText cần trả giá trị về, không chỉ đọc.',
    kind: 'ts',
    lang: 'TypeScript',
    solution: `import type { Page } from '@playwright/test';

class LoginPage {
  constructor(private page: Page) {}

  async goto() {
    await this.page.goto('/login');
  }

  async login(email: string, password: string) {
    await this.page.getByLabel('Email').fill(email);
    await this.page.getByLabel('Mật khẩu').fill(password);
    await this.page.getByRole('button', { name: 'Đăng nhập' }).click();
  }

  async errorText() {
    return this.page.getByTestId('login-error').textContent();
  }
}`,
    tests: `${FAKE_PAGE}
__t('goto() mở /login', async () => { const p = __fakePage(); await new LoginPage(p).goto(); __eq(p.calls, ['goto("/login")']); });
__t('login() điền email, mật khẩu rồi bấm Đăng nhập', async () => {
  const p = __fakePage();
  await new LoginPage(p).login('an@test.vn', 'Test@1234');
  __eq(p.calls, ['label:Email.fill("an@test.vn")', 'label:Mật khẩu.fill("Test@1234")', 'role:button:Đăng nhập.click()']);
});
__t('errorText() đọc phần tử login-error', async () => {
  const p = __fakePage();
  __eq(await new LoginPage(p).errorText(), 'Sai email hoặc mật khẩu');
  __ok(p.calls.some((c) => c.startsWith('testid:login-error.')), 'cần đọc phần tử có test id login-error');
});`,
  },
  {
    id: 'at-pom-todo',
    topic: 'Page Object Model',
    level: 'Trung bình',
    title: 'Page Object cho TodoMVC',
    prompt: 'Viết `class TodoPage` nhận `page` qua constructor. Kết quả: `addTodo(text)` điền ô có placeholder `What needs to be done?` rồi nhấn phím `Enter`; `addTodos(texts)` thêm lần lượt từng việc theo thứ tự (việc trước xong mới đến việc sau); `count()` trả về số phần tử có test id `todo-item`.',
    hint: 'addTodos nên gọi lại addTodo. Cẩn thận khi chọn vòng lặp: forEach không chờ hàm async, nên các việc có thể chạy chồng lên nhau. Locator có sẵn phương thức đếm phần tử.',
    kind: 'ts',
    lang: 'TypeScript',
    solution: `import type { Page } from '@playwright/test';

class TodoPage {
  constructor(private page: Page) {}

  async addTodo(text: string) {
    const input = this.page.getByPlaceholder('What needs to be done?');
    await input.fill(text);
    await input.press('Enter');
  }

  async addTodos(texts: string[]) {
    for (const text of texts) {
      await this.addTodo(text);
    }
  }

  async count() {
    return this.page.getByTestId('todo-item').count();
  }
}`,
    tests: `${FAKE_PAGE}
const __ph = 'placeholder:What needs to be done?';
__t('addTodo() điền rồi nhấn Enter', async () => { const p = __fakePage(); await new TodoPage(p).addTodo('Mua sữa'); __eq(p.calls, [__ph + '.fill("Mua sữa")', __ph + '.press("Enter")']); });
__t('addTodos() thêm lần lượt đúng thứ tự', async () => {
  const p = __fakePage();
  await new TodoPage(p).addTodos(['A', 'B']);
  __eq(p.calls, [__ph + '.fill("A")', __ph + '.press("Enter")', __ph + '.fill("B")', __ph + '.press("Enter")']);
});
__t('count() đếm todo-item', async () => { const p = __fakePage(); __eq(await new TodoPage(p).count(), 3); __eq(p.calls, ['testid:todo-item.count()']); });`,
  },
  {
    id: 'at-pw-hooks',
    topic: 'Playwright · describe & hooks',
    level: 'Dễ',
    title: 'Tổ chức test bằng describe và hooks',
    prompt: 'Viết file test cho giỏ hàng gồm `test.describe("Giỏ hàng")` với 3 test: thêm sản phẩm, xoá sản phẩm, đổi số lượng. Đây là trang giả định, bạn tự đặt nhãn, tên nút và test id hợp lý. Kết quả: phần đăng nhập và mở trang `/cart` đặt trong `beforeEach`; một `afterEach` ghi tên test vừa chạy nếu test lỗi; test đổi số lượng tạm bỏ qua bằng `test.skip` kèm lý do.',
    hint: 'afterEach nhận thêm tham số thứ hai là testInfo, trong đó có tên test, trạng thái thực tế và trạng thái mong đợi; so hai trạng thái để biết test lỗi. test.skip có thể gọi trong thân test kèm điều kiện và lý do.',
    kind: 'self',
    lang: 'Playwright · TypeScript',
    solution: `import { test, expect } from '@playwright/test';

test.describe('Giỏ hàng', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/login');
    await page.getByLabel('Email').fill('an@test.vn');
    await page.getByLabel('Mật khẩu').fill('Test@1234');
    await page.getByRole('button', { name: 'Đăng nhập' }).click();
    await page.goto('/cart');
  });

  test.afterEach(async ({}, testInfo) => {
    if (testInfo.status !== testInfo.expectedStatus) {
      console.log(\`Lỗi: \${testInfo.title}\`);
    }
  });

  test('thêm sản phẩm', async ({ page }) => {
    await page.getByRole('button', { name: 'Thêm áo thun' }).click();
    await expect(page.getByTestId('cart-item')).toHaveCount(1);
  });

  test('xoá sản phẩm', async ({ page }) => {
    await page.getByRole('button', { name: 'Thêm áo thun' }).click();
    await page.getByRole('button', { name: 'Xoá' }).click();
    await expect(page.getByTestId('cart-item')).toHaveCount(0);
  });

  test('đổi số lượng', async ({ page }) => {
    test.skip(true, 'Chờ dev sửa lỗi ô số lượng (BUG-123)');
  });
});`,
    checklist: [
      'Mọi test nằm trong một test.describe.',
      'Bước chung (đăng nhập, mở trang) chỉ viết một lần trong beforeEach.',
      'afterEach dùng testInfo để biết test có lỗi không.',
      'test.skip có ghi lý do (vd mã bug), không chỉ comment code đi.',
      'Mỗi test độc lập: chạy riêng một test vẫn qua.',
    ],
  },
  {
    id: 'at-pw-fixture',
    topic: 'Playwright · fixture',
    level: 'Trung bình',
    title: 'Fixture tự tạo cho Page Object',
    prompt: 'Thay vì `new LoginPage(page)` trong mọi test, tạo fixture. Kết quả: file `fixtures.ts` mở rộng `test` có hai fixture `loginPage` và `todoPage` (khởi tạo từ class đã viết), xuất lại `expect`; và một test dùng `loginPage` trực tiếp từ tham số.',
    hint: 'Mở rộng test gốc bằng extend và khai báo kiểu cho hai fixture. Mỗi fixture là hàm async: nhận page, tạo Page Object, rồi giao nó cho test qua hàm use và chờ. File test phải import test từ file fixture của bạn.',
    kind: 'self',
    lang: 'Playwright · TypeScript',
    solution: `// fixtures.ts
import { test as base, expect } from '@playwright/test';
import { LoginPage } from './pages/login-page';
import { TodoPage } from './pages/todo-page';

type Pages = { loginPage: LoginPage; todoPage: TodoPage };

export const test = base.extend<Pages>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  todoPage: async ({ page }, use) => {
    await use(new TodoPage(page));
  },
});
export { expect };

// tests/login.spec.ts
import { test, expect } from '../fixtures';

test('sai mật khẩu báo lỗi', async ({ loginPage }) => {
  await loginPage.goto();
  await loginPage.login('an@test.vn', 'sai');
  expect(await loginPage.errorText()).toContain('Sai email hoặc mật khẩu');
});`,
    checklist: [
      'Dùng base.extend với kiểu khai báo rõ các fixture.',
      'Mỗi fixture gọi await use(...) đúng một lần.',
      'File test import test/expect từ fixtures.ts, không từ @playwright/test.',
      'Test nhận loginPage qua tham số, không tự new.',
    ],
  },
  {
    id: 'at-pw-data-driven',
    topic: 'Playwright · data-driven',
    level: 'Trung bình',
    title: 'Một kịch bản, nhiều bộ dữ liệu',
    prompt: 'Form đăng ký cần kiểm nhiều email sai định dạng: `abc`, `abc@`, `@test.vn`, `an@@test.vn`, `an test@vn`. Viết test data-driven cho trang giả định `/register` có ô nhãn `Email` và nút `Đăng ký`. Kết quả: một mảng dữ liệu và vòng lặp sinh ra mỗi email một test riêng có tên chứa email đó, mỗi test kiểm thông báo `Email không hợp lệ`.',
    hint: 'Vòng lặp nằm ngoài, lời gọi test nằm trong, để mỗi email là một test riêng trong báo cáo. Đặt ngược lại thì một email lỗi sẽ dừng các email sau. Tên test phải khác nhau.',
    kind: 'self',
    lang: 'Playwright · TypeScript',
    solution: `import { test, expect } from '@playwright/test';

const invalidEmails = ['abc', 'abc@', '@test.vn', 'an@@test.vn', 'an test@vn'];

test.describe('Đăng ký — email sai định dạng', () => {
  for (const email of invalidEmails) {
    test(\`báo lỗi với "\${email}"\`, async ({ page }) => {
      await page.goto('/register');
      await page.getByLabel('Email').fill(email);
      await page.getByRole('button', { name: 'Đăng ký' }).click();
      await expect(page.getByText('Email không hợp lệ')).toBeVisible();
    });
  }
});`,
    checklist: [
      'Dữ liệu tách thành một mảng (hoặc file JSON), không lặp code 5 lần.',
      'Vòng lặp nằm ngoài test, sinh ra 5 test riêng — một bộ dữ liệu lỗi không chặn các bộ khác.',
      'Tên test chứa dữ liệu nên đọc báo cáo biết ngay bộ nào lỗi.',
      'Tên test không trùng nhau.',
    ],
  },
  {
    id: 'at-pw-api',
    topic: 'Playwright · API testing',
    level: 'Trung bình',
    title: 'Test API bằng request fixture',
    prompt: 'Dùng fixture `request` của Playwright test API người dùng (baseURL đã cấu hình). Kết quả: một test gồm hai bước nối nhau. Bước 1 gửi `POST /api/users` với JSON `{ name, email }`, kiểm status `201` và body có `id`. Bước 2 dùng `id` đó gửi `GET /api/users/<id vừa tạo>` kiểm status `200` và `email` khớp.',
    hint: 'Fixture request có phương thức riêng cho từng method HTTP; JSON gửi đi đặt trong tuỳ chọn data. Đọc body là thao tác bất đồng bộ. Giữ id từ response đầu để ghép đường dẫn cho lần gọi sau.',
    kind: 'self',
    lang: 'Playwright · TypeScript',
    solution: `import { test, expect } from '@playwright/test';

test('tạo rồi đọc lại user', async ({ request }) => {
  const created = await request.post('/api/users', {
    data: { name: 'Nguyễn An', email: 'an.test@test.vn' },
  });
  expect(created.status()).toBe(201);
  const user = await created.json();
  expect(user).toHaveProperty('id');

  const fetched = await request.get(\`/api/users/\${user.id}\`);
  expect(fetched.status()).toBe(200);
  expect(await fetched.json()).toMatchObject({ email: 'an.test@test.vn' });
});`,
    checklist: [
      'Dùng fixture request, không cần mở trình duyệt.',
      'Kiểm cả status lẫn body.',
      'Dùng id từ response của bước tạo cho bước đọc, không viết cứng id.',
      'toMatchObject chỉ so các trường quan tâm, không so cả object có thể thêm trường.',
    ],
  },
  {
    id: 'at-pw-storage-state',
    topic: 'Playwright · đăng nhập một lần',
    level: 'Khó',
    title: 'Lưu trạng thái đăng nhập (storageState)',
    prompt: 'Đăng nhập qua giao diện trong mọi test làm bộ test chậm. Trang giả định `/login` có ô nhãn `Email`, `Mật khẩu` và nút `Đăng nhập`; vào được thì chuyển tới `/dashboard`. Kết quả: một file setup (`auth.setup.ts`) đăng nhập một lần rồi lưu `storageState` vào `playwright/.auth/user.json`; cấu hình project `setup` và project `chromium` phụ thuộc vào nó, dùng lại file trạng thái đó.',
    hint: 'Trong setup: đăng nhập, chờ tới khi chắc chắn đã vào được, rồi lưu trạng thái của context ra file. Trong config: một project khớp với file setup, project còn lại khai báo phụ thuộc vào nó và dùng file trạng thái đó.',
    kind: 'self',
    lang: 'Playwright · TypeScript',
    solution: `// tests/auth.setup.ts
import { test as setup, expect } from '@playwright/test';

const authFile = 'playwright/.auth/user.json';

setup('đăng nhập', async ({ page }) => {
  await page.goto('/login');
  await page.getByLabel('Email').fill(process.env.TEST_EMAIL!);
  await page.getByLabel('Mật khẩu').fill(process.env.TEST_PASSWORD!);
  await page.getByRole('button', { name: 'Đăng nhập' }).click();
  await expect(page).toHaveURL(/\\/dashboard/);
  await page.context().storageState({ path: authFile });
});

// playwright.config.ts (phần projects)
projects: [
  { name: 'setup', testMatch: /.*\\.setup\\.ts/ },
  {
    name: 'chromium',
    use: { ...devices['Desktop Chrome'], storageState: 'playwright/.auth/user.json' },
    dependencies: ['setup'],
  },
],`,
    checklist: [
      'Setup chờ đăng nhập xong (expect URL/phần tử) rồi mới lưu storageState.',
      'Tài khoản lấy từ biến môi trường, không viết cứng mật khẩu trong code.',
      'Project chính có dependencies: ["setup"] và use.storageState.',
      'Thư mục playwright/.auth được đưa vào .gitignore.',
    ],
  },
  {
    id: 'at-pw-route-mock',
    topic: 'Playwright · mock network',
    level: 'Khó',
    title: 'Giả lập response API',
    prompt: 'Muốn kiểm giao diện khi API danh sách sản phẩm lỗi mà không cần làm hỏng server thật. Viết test dùng `page.route` để mọi request tới `**/api/products` trả về status `500`, rồi mở trang giả định `/products` và kiểm trang hiện thông báo `Không tải được sản phẩm`. Kết quả: thêm một test thứ hai giả lập trả về mảng rỗng và kiểm thông báo `Chưa có sản phẩm`.',
    hint: 'Phải đăng ký chặn request trước khi mở trang, nếu không request thật đã đi mất. Trong hàm xử lý, đối tượng route có phương thức tự trả lời thay server, nhận status, body hoặc dữ liệu JSON.',
    kind: 'self',
    lang: 'Playwright · TypeScript',
    solution: `import { test, expect } from '@playwright/test';

test('API lỗi 500 thì báo lỗi', async ({ page }) => {
  await page.route('**/api/products', (route) => route.fulfill({ status: 500, body: '' }));
  await page.goto('/products');
  await expect(page.getByText('Không tải được sản phẩm')).toBeVisible();
});

test('API trả mảng rỗng thì báo chưa có sản phẩm', async ({ page }) => {
  await page.route('**/api/products', (route) => route.fulfill({ json: [] }));
  await page.goto('/products');
  await expect(page.getByText('Chưa có sản phẩm')).toBeVisible();
});`,
    checklist: [
      'page.route được đăng ký trước khi page.goto.',
      'Pattern URL dùng ** để khớp mọi domain/tiền tố.',
      'Dùng route.fulfill với status/json phù hợp từng trường hợp.',
      'Mỗi test kiểm thông báo tương ứng hiển thị trên giao diện.',
    ],
  },
  {
    id: 'at-pw-framework-structure',
    topic: 'Cấu trúc test framework',
    level: 'Trung bình',
    title: 'Sơ đồ thư mục framework',
    prompt: 'Thiết kế cấu trúc thư mục cho một framework Playwright + TypeScript dùng POM, có fixture, dữ liệu test, tiện ích và test API lẫn UI. Kết quả: một cây thư mục (vẽ bằng ký tự) kèm một dòng giải thích cho mỗi thư mục/file chính.',
    hint: 'Trả lời lần lượt: Page Object để đâu, fixture để đâu, test UI và API tách thế nào, dữ liệu giả và hàm dùng chung nằm đâu, cấu hình, biến môi trường mẫu và file CI ở đâu.',
    kind: 'self',
    lang: 'Text',
    solution: `automation/
├── pages/                 # Page Object: mỗi trang/khối một class (login-page.ts, cart-page.ts)
│   └── components/        # Khối dùng chung nhiều trang (header, modal)
├── fixtures/
│   └── index.ts           # base.extend: loginPage, cartPage, apiClient…
├── tests/
│   ├── ui/                # Test giao diện, đặt tên *.spec.ts theo tính năng
│   ├── api/               # Test API dùng request fixture
│   └── auth.setup.ts      # Đăng nhập một lần, lưu storageState
├── test-data/             # Dữ liệu giả dạng JSON/TS cho data-driven
├── utils/                 # Hàm tiện ích: sinh dữ liệu, đọc env, định dạng ngày
├── playwright.config.ts   # baseURL, retries, reporter, projects
├── .env.example           # Liệt kê biến cần có (không chứa giá trị thật)
├── .gitignore             # node_modules, test-results, playwright-report, .auth, .env
└── .github/workflows/
    └── playwright.yml     # Chạy test trên GitHub Actions`,
    checklist: [
      'Tách riêng Page Object, test và dữ liệu test.',
      'Có chỗ cho fixture và setup đăng nhập.',
      'Test UI và test API tách thư mục.',
      'Bí mật nằm ở .env (bị ignore), có .env.example để người khác biết cần biến gì.',
      'Có workflow CI.',
    ],
  },
  {
    id: 'at-pw-parallel-tags',
    topic: 'Playwright · song song & tag',
    level: 'Trung bình',
    title: 'Chạy song song và lọc theo tag',
    prompt: 'Bộ test có test smoke và regression. Kết quả: gắn tag `@smoke` cho 2 test quan trọng và `@regression` cho test còn lại (dùng tuỳ chọn `tag`), cho các test trong file chạy song song, và viết 3 lệnh: chạy chỉ smoke; chạy tất cả trừ regression; chạy với 4 worker trên chromium.',
    hint: 'Tag khai trong object tuỳ chọn, nằm giữa tên test và hàm test. Chế độ chạy của file đặt bằng configure của test.describe. Về lệnh: có một cờ để lọc theo tag và một cờ đảo ngược; số worker và project cũng là cờ. Xem npx playwright test --help.',
    kind: 'self',
    lang: 'Playwright · TypeScript',
    solution: `import { test, expect } from '@playwright/test';

test.describe.configure({ mode: 'parallel' });

test('đăng nhập thành công', { tag: '@smoke' }, async ({ page }) => {
  // …
});

test('thêm vào giỏ', { tag: '@smoke' }, async ({ page }) => {
  // …
});

test('áp mã giảm giá hết hạn', { tag: '@regression' }, async ({ page }) => {
  // …
});

// Lệnh chạy:
// npx playwright test --grep @smoke
// npx playwright test --grep-invert @regression
// npx playwright test --workers 4 --project chromium`,
    checklist: [
      'Tag gắn qua tuỳ chọn { tag } (hoặc đặt trong tên test).',
      'test.describe.configure({ mode: "parallel" }) ở đầu file.',
      'Lệnh dùng đúng --grep / --grep-invert / --workers / --project.',
      'Các test chạy song song không phụ thuộc dữ liệu của nhau.',
    ],
  },
];

// ——— Tháng 5: Git, GitHub, SQL, CI/CD ———
const M5: AutoExercise[] = [
  {
    id: 'at-git-first-commit',
    topic: 'Git cơ bản',
    level: 'Dễ',
    title: 'Khởi tạo repo và commit đầu tiên',
    prompt: 'Bạn có thư mục `automation` chứa code test. Viết các lệnh Git để: khởi tạo repo, xem trạng thái file, đưa toàn bộ file vào staging, commit với thông điệp `Khởi tạo bộ test Playwright`, rồi xem lịch sử commit gọn mỗi commit một dòng. Kết quả: danh sách lệnh theo thứ tự, mỗi lệnh một dòng.',
    hint: 'Năm việc trong đề ứng với năm lệnh git khác nhau, theo đúng thứ tự đó. Dấu chấm đại diện cho toàn bộ thư mục hiện tại; lệnh xem lịch sử có tuỳ chọn rút gọn mỗi commit còn một dòng.',
    kind: 'self',
    lang: 'Bash',
    solution: `cd automation
git init
git status
git add .
git commit -m "Khởi tạo bộ test Playwright"
git log --oneline`,
    checklist: [
      'Chạy git init trong đúng thư mục dự án.',
      'Xem git status trước khi add để không đưa nhầm file.',
      'Commit có thông điệp nói rõ thay đổi.',
      'Biết khác nhau giữa working tree, staging (index) và commit.',
    ],
  },
  {
    id: 'at-git-gitignore',
    topic: 'Git · .gitignore',
    level: 'Dễ',
    title: '.gitignore cho dự án Playwright',
    prompt: 'Viết file `.gitignore` cho dự án Playwright + Node. Kết quả: bỏ qua thư mục thư viện, kết quả và báo cáo test, trạng thái đăng nhập đã lưu, file biến môi trường chứa bí mật — nhưng vẫn giữ lại `.env.example`.',
    hint: 'Nghĩ xem lệnh cài thư viện, lần chạy test và bước đăng nhập sinh ra những thư mục nào; playwright.config và báo cáo cho biết tên. Để giữ lại một file đã bị mẫu trước đó loại, dùng dòng phủ định bắt đầu bằng dấu chấm than và đặt sau.',
    kind: 'self',
    lang: '.gitignore',
    solution: `node_modules/
test-results/
playwright-report/
blob-report/
playwright/.cache/
playwright/.auth/
.env
.env.*
!.env.example`,
    checklist: [
      'Có node_modules/.',
      'Có test-results/ và playwright-report/ (sinh ra mỗi lần chạy).',
      'Có playwright/.auth/ (chứa cookie đăng nhập).',
      'Có .env và giữ lại .env.example bằng dòng !.env.example.',
    ],
  },
  {
    id: 'at-git-branch-merge',
    topic: 'Git · nhánh',
    level: 'Dễ',
    title: 'Làm việc trên nhánh riêng',
    prompt: 'Viết lệnh để: tạo và chuyển sang nhánh `feature/login-tests` từ `main`, commit một file test mới `tests/login.spec.ts`, quay về `main`, lấy code mới nhất từ remote, rồi gộp nhánh vào. Kết quả: danh sách lệnh theo thứ tự.',
    hint: 'Để ý bạn đang đứng ở nhánh nào trước mỗi lệnh: nhánh mới tách ra từ main, còn khi gộp thì phải đứng ở nhánh nhận. Cập nhật main từ remote trước khi gộp.',
    kind: 'self',
    lang: 'Bash',
    solution: `git switch main
git switch -c feature/login-tests
git add tests/login.spec.ts
git commit -m "Thêm test đăng nhập"
git switch main
git pull
git merge feature/login-tests`,
    checklist: [
      'Tạo nhánh từ main đã cập nhật.',
      'Tên nhánh theo quy ước loại/mô-tả (feature/…, fix/…).',
      'git pull trên main trước khi merge.',
      'Biết khi nào merge tạo ra commit merge (fast-forward hay không).',
    ],
  },
  {
    id: 'at-git-conflict',
    topic: 'Git · xử lý xung đột',
    level: 'Trung bình',
    title: 'Giải quyết conflict',
    prompt: 'Khi merge, file `playwright.config.ts` bị xung đột như đoạn mẫu bên dưới: nhánh của bạn đổi `retries` thành `2`, còn `main` thêm `timeout: 30000`. Bạn muốn giữ cả hai thay đổi. Kết quả: nội dung đoạn đó sau khi sửa (không còn dấu `<<<<<<<`, `=======`, `>>>>>>>`) và các lệnh để hoàn tất merge.',
    hint: 'Phần trên dấu ======= là của nhánh đang đứng, phần dưới là của nhánh được gộp vào. Bạn tự soạn nội dung cuối cùng và xoá hết dấu. Git chỉ coi là đã giải quyết khi file được đưa vào staging, sau đó mới kết thúc merge.',
    kind: 'self',
    lang: 'Text',
    fixture: `export default defineConfig({
<<<<<<< HEAD
  retries: 2,
=======
  retries: 0,
  timeout: 30000,
>>>>>>> main
  reporter: 'html',
});`,
    solution: `export default defineConfig({
  retries: 2,
  timeout: 30000,
  reporter: 'html',
});

# Hoàn tất merge:
git add playwright.config.ts
git commit
# hoặc: git merge --continue`,
    checklist: [
      'Không còn dòng đánh dấu conflict nào.',
      'Giữ retries: 2 của nhánh mình và timeout: 30000 của main.',
      'git add file đã sửa để đánh dấu đã giải quyết.',
      'Chạy lại test trước khi push để chắc code sau merge vẫn đúng.',
    ],
  },
  {
    id: 'at-git-undo',
    topic: 'Git · sửa sai',
    level: 'Trung bình',
    title: 'Hoàn tác đúng cách',
    prompt: 'Viết lệnh cho từng tình huống: (1) sửa thông điệp commit cuối chưa push; (2) bỏ thay đổi chưa add của file `tests/cart.spec.ts`; (3) gỡ file `.env` khỏi staging mà không xoá file; (4) đảo ngược một commit `a1b2c3d` đã push lên nhánh chung; (5) cất tạm thay đổi đang làm để chuyển nhánh, sau đó lấy lại. Kết quả: mỗi tình huống một hoặc vài lệnh.',
    hint: 'Phân biệt thay đổi đang ở đâu: thư mục làm việc, staging, commit cục bộ, hay đã push. Với commit đã push lên nhánh chung, tạo commit mới đảo ngược nó thay vì viết lại lịch sử. Bỏ thay đổi và gỡ khỏi staging là cùng một lệnh, khác một cờ.',
    kind: 'self',
    lang: 'Bash',
    solution: `# (1) Sửa thông điệp commit cuối (chưa push)
git commit --amend -m "Thêm test giỏ hàng"

# (2) Bỏ thay đổi chưa add
git restore tests/cart.spec.ts

# (3) Gỡ khỏi staging, giữ file
git restore --staged .env

# (4) Đảo ngược commit đã push
git revert a1b2c3d

# (5) Cất tạm rồi lấy lại
git stash
git switch fix/flaky-test
# … làm việc xong, quay lại …
git switch -
git stash pop`,
    checklist: [
      'Dùng --amend chỉ khi commit chưa push.',
      'Commit đã push lên nhánh chung thì revert, không reset --hard rồi push -f.',
      'Phân biệt restore (bỏ thay đổi) và restore --staged (chỉ gỡ khỏi staging).',
      'stash pop sau khi quay lại đúng nhánh.',
    ],
  },
  {
    id: 'at-git-history',
    topic: 'Git · lịch sử',
    level: 'Dễ',
    title: 'Truy vết thay đổi',
    prompt: 'Một test bắt đầu fail từ hôm qua. Viết lệnh để: xem lịch sử dạng đồ thị nhánh; xem các commit chỉ đụng tới `tests/checkout.spec.ts`; xem nội dung thay đổi của commit `a1b2c3d`; xem từng dòng của file đó do commit nào sửa gần nhất. Kết quả: mỗi yêu cầu một lệnh.',
    hint: 'Ba yêu cầu đầu dùng hai lệnh: một lệnh xem lịch sử (có cờ vẽ đồ thị, và giới hạn được theo đường dẫn), một lệnh xem chi tiết một commit. Yêu cầu cuối có lệnh riêng, tên nghĩa là "đổ lỗi".',
    kind: 'self',
    lang: 'Bash',
    solution: `git log --oneline --graph --all
git log --oneline -- tests/checkout.spec.ts
git show a1b2c3d
git blame tests/checkout.spec.ts`,
    checklist: [
      'Dùng -- trước đường dẫn để lọc lịch sử theo file.',
      'git show xem được cả thông điệp lẫn diff của một commit.',
      'git blame chỉ ra commit và người sửa từng dòng.',
    ],
  },
  {
    id: 'at-github-pr',
    topic: 'GitHub · pull request',
    level: 'Trung bình',
    title: 'Đẩy nhánh và mở pull request',
    prompt: 'Bạn đã commit xong trên nhánh `feature/login-tests`. Viết lệnh đẩy nhánh lên GitHub và mở pull request vào `main` bằng GitHub CLI, tiêu đề `Thêm test đăng nhập`. Kết quả: các lệnh, kèm phần mô tả PR ngắn nêu đã thêm gì, cách chạy và kết quả chạy thử.',
    hint: 'Lần đẩy đầu tiên cần nối nhánh cục bộ với nhánh trên remote. GitHub CLI có nhóm lệnh cho pull request, cho phép khai nhánh đích, tiêu đề và mô tả ngay trên dòng lệnh.',
    kind: 'self',
    lang: 'Bash',
    solution: `git push -u origin feature/login-tests

gh pr create --base main --title "Thêm test đăng nhập" --body "## Thay đổi
- Thêm tests/login.spec.ts: đăng nhập đúng, sai mật khẩu, bỏ trống email
- Thêm LoginPage (POM)

## Cách chạy
npx playwright test tests/login.spec.ts

## Kết quả
3/3 test qua trên chromium và firefox"`,
    checklist: [
      'Push với -u để nhánh local theo dõi nhánh remote.',
      'PR nhắm đúng nhánh base (main).',
      'Mô tả nêu thay đổi, cách chạy, kết quả.',
      'Chờ CI xanh và có người review trước khi merge.',
    ],
  },
  {
    id: 'at-ci-playwright-workflow',
    topic: 'GitHub Actions · workflow',
    level: 'Trung bình',
    title: 'Workflow chạy Playwright',
    prompt: 'Viết file `.github/workflows/playwright.yml` chạy test mỗi khi push lên `main` và mỗi pull request vào `main`. Kết quả: job chạy trên `ubuntu-latest`, các bước lấy code, cài Node bản LTS, `npm ci`, cài trình duyệt Playwright kèm thư viện hệ thống, chạy test, và luôn tải báo cáo `playwright-report` lên làm artifact (kể cả khi test lỗi).',
    hint: 'Khung file: tên, sự kiện kích hoạt, job, các bước. Lấy code, cài Node và tải artifact đều có action chính thức của GitHub; còn lại là lệnh chạy. Mặc định bước sau bị bỏ qua khi bước trước lỗi, nên bước tải báo cáo cần điều kiện riêng.',
    kind: 'self',
    lang: 'YAML',
    solution: `name: Playwright Tests

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    timeout-minutes: 30
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: lts/*
          cache: npm
      - run: npm ci
      - run: npx playwright install --with-deps
      - run: npx playwright test
      - uses: actions/upload-artifact@v4
        if: \${{ !cancelled() }}
        with:
          name: playwright-report
          path: playwright-report/
          retention-days: 14`,
    checklist: [
      'Trigger gồm push và pull_request vào main.',
      'Dùng npm ci (cài đúng theo lock file), không npm install.',
      'Cài trình duyệt bằng npx playwright install --with-deps.',
      'Bước upload báo cáo có if: !cancelled() để vẫn chạy khi test lỗi.',
      'Thụt lề YAML bằng dấu cách, đúng cấp.',
    ],
  },
  {
    id: 'at-ci-shard',
    topic: 'GitHub Actions · matrix',
    level: 'Trung bình',
    title: 'Chia nhỏ bộ test chạy song song',
    prompt: 'Bộ test chạy 40 phút. Sửa job để chia thành 4 phần chạy song song bằng `strategy.matrix`. Kết quả: matrix gồm `shardIndex` từ 1 đến 4 và `shardTotal` là 4, lệnh chạy dùng `--shard=<shardIndex>/<shardTotal>`, một phần lỗi không huỷ các phần còn lại, mỗi phần tải báo cáo lên với tên khác nhau.',
    hint: 'Matrix tạo một job cho mỗi giá trị, đọc lại trong lệnh qua ngữ cảnh matrix. Mặc định một job lỗi sẽ huỷ các job còn lại, phải tắt hành vi đó trong strategy. Tên artifact không được chứa dấu /.',
    kind: 'self',
    lang: 'YAML',
    solution: `jobs:
  test:
    runs-on: ubuntu-latest
    strategy:
      fail-fast: false
      matrix:
        shardIndex: [1, 2, 3, 4]
        shardTotal: [4]
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: lts/*
          cache: npm
      - run: npm ci
      - run: npx playwright install --with-deps
      - run: npx playwright test --shard=\${{ matrix.shardIndex }}/\${{ matrix.shardTotal }}
      - uses: actions/upload-artifact@v4
        if: \${{ !cancelled() }}
        with:
          name: report-\${{ matrix.shardIndex }}
          path: playwright-report/`,
    checklist: [
      'fail-fast: false để một phần lỗi không huỷ phần khác.',
      'Lệnh dùng --shard=<phần>/<tổng>.',
      'Tên artifact mỗi phần khác nhau và không có dấu "/".',
      '(Nâng cao) biết dùng reporter blob + merge-reports để gộp báo cáo.',
    ],
  },
  {
    id: 'at-ci-schedule-secrets',
    topic: 'GitHub Actions · lịch chạy & secrets',
    level: 'Trung bình',
    title: 'Chạy regression hằng đêm với secrets',
    prompt: 'Viết workflow `nightly.yml` chạy bộ `@regression` lúc 1 giờ sáng giờ Việt Nam mỗi ngày, và chạy được bằng tay từ tab Actions. Kết quả: test đọc `BASE_URL` từ biến repository và `TEST_PASSWORD` từ secret, không viết giá trị thật vào file.',
    hint: 'Cron của GitHub tính theo UTC, còn Việt Nam là UTC+7, nên giờ phải lùi lại và rơi vào hôm trước. Chạy tay là một sự kiện kích hoạt riêng. Biến repository và secret nằm ở hai ngữ cảnh khác nhau, truyền vào test qua env.',
    kind: 'self',
    lang: 'YAML',
    solution: `name: Nightly regression

on:
  schedule:
    - cron: '0 18 * * *' # 01:00 giờ Việt Nam (UTC+7)
  workflow_dispatch:

jobs:
  regression:
    runs-on: ubuntu-latest
    env:
      BASE_URL: \${{ vars.BASE_URL }}
      TEST_PASSWORD: \${{ secrets.TEST_PASSWORD }}
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: lts/*
          cache: npm
      - run: npm ci
      - run: npx playwright install --with-deps
      - run: npx playwright test --grep @regression
      - uses: actions/upload-artifact@v4
        if: \${{ !cancelled() }}
        with:
          name: nightly-report
          path: playwright-report/`,
    checklist: [
      'Cron đổi đúng sang UTC (0 18 * * *).',
      'Có workflow_dispatch để chạy tay.',
      'Mật khẩu lấy từ secrets, URL từ vars — không có giá trị thật trong file.',
      'Lọc đúng bộ test bằng --grep @regression.',
    ],
  },
];

// ——— Tháng 6: Dự án thực tế, phỏng vấn ———
// Dự án mẫu xuyên suốt: trang demo bán hàng https://www.saucedemo.com (tài khoản demo công khai,
// phần tử gắn thuộc tính data-test). Tự làm trên máy, đưa lên GitHub làm portfolio.
const M6: AutoExercise[] = [
  {
    id: 'at-proj-test-plan',
    topic: 'Dự án thực tế · lập kế hoạch',
    level: 'Dễ',
    title: 'Kế hoạch test cho dự án portfolio',
    prompt: 'Bạn chọn trang demo `https://www.saucedemo.com` (đăng nhập, danh sách sản phẩm, giỏ hàng, thanh toán) làm dự án automation để đưa vào CV. Viết kế hoạch test ngắn gọn trước khi code. Kết quả: các mục phạm vi (tính năng làm và không làm), 6–8 kịch bản sẽ tự động hoá xếp theo ưu tiên, công cụ, môi trường chạy, và tiêu chí hoàn thành dự án.',
    hint: 'Ưu tiên luồng chính mang lại tiền (đăng nhập → thêm giỏ → thanh toán), rồi đến lỗi thường gặp (sai mật khẩu, bỏ trống form). Ghi rõ phần không làm (hiệu năng, giao diện mobile…) để phạm vi không phình ra.',
    kind: 'self',
    lang: 'Text',
    solution: `KẾ HOẠCH TEST — SauceDemo automation

1. Phạm vi
   Làm: đăng nhập, danh sách sản phẩm (sắp xếp), giỏ hàng, thanh toán.
   Không làm: hiệu năng, bảo mật, giao diện mobile, kiểm thử trực quan (visual).

2. Kịch bản tự động hoá (ưu tiên giảm dần)
   P1  Đăng nhập đúng → vào trang sản phẩm              @smoke
   P1  Thêm 2 sản phẩm → thanh toán thành công            @smoke
   P1  Đăng nhập tài khoản bị khoá → thấy thông báo lỗi
   P2  Đăng nhập sai mật khẩu / bỏ trống
   P2  Thanh toán bỏ trống mã bưu chính → báo lỗi
   P2  Xoá sản phẩm khỏi giỏ → số trên biểu tượng giỏ giảm
   P3  Sắp xếp giá thấp → cao đúng thứ tự
   P3  Đăng xuất → quay về trang đăng nhập

3. Công cụ
   Playwright + TypeScript, Page Object Model, GitHub Actions, báo cáo HTML.

4. Môi trường
   Chromium và Firefox; chạy local và trên CI mỗi lần push / pull request.

5. Hoàn thành khi
   - 8 kịch bản trên đều tự động và qua ổn định 3 lần liên tiếp
   - CI xanh, báo cáo tải được từ tab Actions
   - README hướng dẫn cài và chạy trong 5 phút`,
    checklist: [
      'Có cả phần "làm" và "không làm" trong phạm vi.',
      'Kịch bản xếp theo ưu tiên, luồng chính (thanh toán) đứng đầu.',
      'Có cả kịch bản đúng và kịch bản lỗi (negative).',
      'Tiêu chí hoàn thành đo được (số kịch bản, CI xanh, README).',
    ],
  },
  {
    id: 'at-proj-pick-automation',
    topic: 'Dự án thực tế · lập kế hoạch',
    level: 'Trung bình',
    title: 'Chọn test case nên tự động hoá',
    prompt: 'Mỗi test case thủ công có dạng `{ id, priority, runsPerRelease, stable, needsHumanEye }` với `priority` là `high`, `medium` hoặc `low`. Viết hàm `pickForAutomation(cases)` chọn case đáng tự động hoá: tính năng ổn định (`stable` là `true`), không cần mắt người đánh giá (`needsHumanEye` là `false`) và chạy ít nhất 2 lần mỗi bản phát hành. Kết quả: mảng `id`, xếp `high` → `medium` → `low`; cùng mức ưu tiên thì case chạy nhiều lần hơn đứng trước.',
    hint: 'Lọc trước, sắp xếp sau, lấy id cuối cùng. Chữ high/medium/low không tự xếp đúng theo bảng chữ cái, nên cần đổi mỗi mức thành một con số. Khi hai mức bằng nhau mới xét số lần chạy.',
    kind: 'ts',
    lang: 'TypeScript',
    solution: `type Priority = 'high' | 'medium' | 'low';

interface ManualCase {
  id: string;
  priority: Priority;
  runsPerRelease: number;
  stable: boolean;
  needsHumanEye: boolean;
}

const RANK: Record<Priority, number> = { high: 0, medium: 1, low: 2 };

function pickForAutomation(cases: ManualCase[]): string[] {
  return cases
    .filter((c) => c.stable && !c.needsHumanEye && c.runsPerRelease >= 2)
    .sort((a, b) => RANK[a.priority] - RANK[b.priority] || b.runsPerRelease - a.runsPerRelease)
    .map((c) => c.id);
}`,
    tests: `const __cases = [
  { id: 'TC-01', priority: 'low', runsPerRelease: 5, stable: true, needsHumanEye: false },
  { id: 'TC-02', priority: 'high', runsPerRelease: 2, stable: true, needsHumanEye: false },
  { id: 'TC-03', priority: 'high', runsPerRelease: 8, stable: true, needsHumanEye: false },
  { id: 'TC-04', priority: 'high', runsPerRelease: 9, stable: false, needsHumanEye: false },
  { id: 'TC-05', priority: 'medium', runsPerRelease: 3, stable: true, needsHumanEye: true },
  { id: 'TC-06', priority: 'medium', runsPerRelease: 1, stable: true, needsHumanEye: false },
  { id: 'TC-07', priority: 'medium', runsPerRelease: 4, stable: true, needsHumanEye: false },
];
__t('lọc đúng và xếp đúng thứ tự', () => __eq(pickForAutomation(__cases), ['TC-03', 'TC-02', 'TC-07', 'TC-01']));
__t('chạy đúng 2 lần vẫn được chọn', () => __eq(pickForAutomation([{ id: 'A', priority: 'low', runsPerRelease: 2, stable: true, needsHumanEye: false }]), ['A']));
__t('mảng rỗng trả về []', () => __eq(pickForAutomation([]), []));`,
  },
  {
    id: 'at-proj-inventory-page',
    topic: 'Dự án thực tế · Page Object & dữ liệu',
    level: 'Trung bình',
    title: 'Page Object trang sản phẩm',
    prompt: 'Trên SauceDemo mỗi phần tử có thuộc tính `data-test` (cấu hình `testIdAttribute: "data-test"` để `getByTestId` đọc thuộc tính này). Viết `class InventoryPage` nhận `page` qua constructor. Kết quả: `goto()` mở `/inventory.html`; `addToCart(slug)` bấm phần tử test id `add-to-cart-<slug>`, vd `addToCart("sauce-labs-backpack")` bấm `add-to-cart-sauce-labs-backpack`; `openCart()` bấm test id `shopping-cart-link`; `cartCount()` trả về số trên biểu tượng giỏ (test id `shopping-cart-badge`) dạng số. Lưu ý: giỏ trống thì trang không hiện phần tử này, mà `textContent()` gặp phần tử không tồn tại sẽ chờ tới hết giờ rồi báo lỗi — nên khi không có phần tử thì trả về `0`.',
    hint: 'Test id của nút thêm hàng được ghép từ tiền tố cố định và slug. Với cartCount, kiểm phần tử có tồn tại không trước khi đọc chữ; đếm phần tử không phải chờ như textContent. Nhớ đổi chữ thành số.',
    kind: 'ts',
    lang: 'TypeScript',
    solution: `import type { Page } from '@playwright/test';

class InventoryPage {
  constructor(private page: Page) {}

  async goto() {
    await this.page.goto('/inventory.html');
  }

  async addToCart(slug: string) {
    await this.page.getByTestId(\`add-to-cart-\${slug}\`).click();
  }

  async openCart() {
    await this.page.getByTestId('shopping-cart-link').click();
  }

  async cartCount(): Promise<number> {
    const badge = this.page.getByTestId('shopping-cart-badge');
    if ((await badge.count()) === 0) return 0; // giỏ trống: không có badge
    return Number(await badge.textContent());
  }
}`,
    tests: `${FAKE_PAGE}
function __badgePage(text) {
  const p = __fakePage();
  const base = p.getByTestId;
  p.getByTestId = (t) => {
    const d = 'testid:' + t;
    const read = (m) => async () => { p.calls.push(d + '.' + m + '()'); if (!text) throw new Error('Timeout 5000ms: không tìm thấy ' + d + ' (giỏ trống thì trang không có phần tử này)'); return text; };
    return { ...base(t), count: async () => { p.calls.push(d + '.count()'); return text ? 1 : 0; }, isVisible: async () => { p.calls.push(d + '.isVisible()'); return !!text; }, textContent: read('textContent'), innerText: read('innerText') };
  };
  return p;
}
__t('goto() mở /inventory.html', async () => { const p = __fakePage(); await new InventoryPage(p).goto(); __eq(p.calls, ['goto("/inventory.html")']); });
__t('addToCart() bấm đúng nút theo slug', async () => {
  const p = __fakePage();
  await new InventoryPage(p).addToCart('sauce-labs-backpack');
  __eq(p.calls, ['testid:add-to-cart-sauce-labs-backpack.click()']);
});
__t('openCart() bấm biểu tượng giỏ', async () => { const p = __fakePage(); await new InventoryPage(p).openCart(); __eq(p.calls, ['testid:shopping-cart-link.click()']); });
__t('cartCount() trả về số', async () => {
  const p = __badgePage('2');
  __eq(await new InventoryPage(p).cartCount(), 2);
  __ok(p.calls.some((c) => c.startsWith('testid:shopping-cart-badge.')), 'cần đọc phần tử có test id shopping-cart-badge');
});
__t('giỏ trống (không có badge) thì cartCount() trả về 0', async () => __eq(await new InventoryPage(__badgePage(null)).cartCount(), 0));`,
  },
  {
    id: 'at-proj-user-factory',
    topic: 'Dự án thực tế · Page Object & dữ liệu',
    level: 'Trung bình',
    title: 'Sinh dữ liệu khách hàng không trùng',
    prompt: 'Các test chạy song song không được dùng chung một bộ dữ liệu. Viết hàm `createCustomerFactory(prefix)` trả về một hàm `build(overrides)`. Kết quả: mỗi lần gọi `build()` trả về object mới `{ firstName, lastName, email, postalCode }` với `firstName` là `"Test"`, `lastName` là `"User<n>"`, `email` là `"<prefix>+<n>@example.com"`, `postalCode` là `"10000"`, trong đó `n` bắt đầu từ `1` và tăng sau mỗi lần gọi; trường nào có trong `overrides` thì thay giá trị mặc định. Hai factory khác nhau đếm riêng.',
    hint: 'Biến đếm nằm trong hàm ngoài để mỗi factory có bộ đếm riêng (closure). Khi gộp object, giá trị đứng sau ghi đè giá trị đứng trước, nên thứ tự gộp quyết định kết quả.',
    kind: 'ts',
    lang: 'TypeScript',
    solution: `interface Customer {
  firstName: string;
  lastName: string;
  email: string;
  postalCode: string;
}

function createCustomerFactory(prefix: string) {
  let n = 0;
  return function build(overrides: Partial<Customer> = {}): Customer {
    n += 1;
    return {
      firstName: 'Test',
      lastName: \`User\${n}\`,
      email: \`\${prefix}+\${n}@example.com\`,
      postalCode: '10000',
      ...overrides,
    };
  };
}`,
    tests: `__t('lần gọi đầu tiên', () => __eq(createCustomerFactory('qa')(), { firstName: 'Test', lastName: 'User1', email: 'qa+1@example.com', postalCode: '10000' }));
__t('số thứ tự tăng, email không trùng', () => {
  const build = createCustomerFactory('qa');
  const a = build(); const b = build(); const c = build();
  __eq([a.email, b.email, c.email], ['qa+1@example.com', 'qa+2@example.com', 'qa+3@example.com']);
});
__t('overrides thay giá trị mặc định', () => {
  const build = createCustomerFactory('qa');
  __eq(build({ postalCode: '' }), { firstName: 'Test', lastName: 'User1', email: 'qa+1@example.com', postalCode: '' });
});
__t('hai factory đếm riêng', () => {
  const a = createCustomerFactory('a'); const b = createCustomerFactory('b');
  a(); a();
  __eq(b().email, 'b+1@example.com');
});
__t('mỗi lần trả về object mới', () => { const build = createCustomerFactory('x'); __ok(build() !== build(), 'hai lần gọi trả về cùng một object'); });`,
  },
  {
    id: 'at-proj-checkout-spec',
    topic: 'Dự án thực tế · test E2E',
    level: 'Khó',
    title: 'Test E2E luồng thanh toán',
    prompt: 'Dùng các Page Object `LoginPage`, `InventoryPage`, `CheckoutPage` (giả sử đã có) và một fixture cung cấp chúng, viết file `tests/checkout.spec.ts` gồm hai test. (1) Đăng nhập `standard_user`, thêm `sauce-labs-backpack` và `sauce-labs-bike-light`, kiểm giỏ hiện `2`, thanh toán với thông tin hợp lệ và kiểm tiêu đề `Thank you for your order!`. (2) Thanh toán bỏ trống mã bưu chính thì thấy lỗi `Error: Postal Code is required`. Kết quả: file chạy được, mật khẩu đọc từ biến môi trường, không có `waitForTimeout`.',
    hint: 'Phần đăng nhập và thêm hàng giống nhau ở cả hai test, nên đưa vào hook chạy trước mỗi test. Dùng assertion trên locator vì nó tự chờ, không cần sleep. Hai test chỉ khác nhau ở thông tin giao hàng và điều cần kiểm.',
    kind: 'self',
    lang: 'Playwright · TypeScript',
    solution: `// Giả sử Page Object có: InventoryPage.cartBadge = page.getByTestId('shopping-cart-badge');
// CheckoutPage: start(), fillInfo(), finish(), completeHeader, error.

// playwright.config.ts (phần liên quan)
import 'dotenv/config'; // npm i -D dotenv — nạp SAUCE_PASSWORD từ .env
import { defineConfig } from '@playwright/test';

export default defineConfig({
  use: {
    baseURL: 'https://www.saucedemo.com',
    testIdAttribute: 'data-test', // getByTestId đọc thuộc tính data-test
  },
});

// fixtures/index.ts
import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/login-page';
import { InventoryPage } from '../pages/inventory-page';
import { CheckoutPage } from '../pages/checkout-page';

type Pages = { loginPage: LoginPage; inventoryPage: InventoryPage; checkoutPage: CheckoutPage };

export const test = base.extend<Pages>({
  loginPage: async ({ page }, use) => use(new LoginPage(page)),
  inventoryPage: async ({ page }, use) => use(new InventoryPage(page)),
  checkoutPage: async ({ page }, use) => use(new CheckoutPage(page)),
});
export { expect } from '@playwright/test';

// tests/checkout.spec.ts
import { test, expect } from '../fixtures';

test.describe('Thanh toán', () => {
  test.beforeEach(async ({ loginPage, inventoryPage }) => {
    await loginPage.goto();
    await loginPage.login('standard_user', process.env.SAUCE_PASSWORD!);
    await inventoryPage.addToCart('sauce-labs-backpack');
    await inventoryPage.addToCart('sauce-labs-bike-light');
    await expect(inventoryPage.cartBadge).toHaveText('2');
    await inventoryPage.openCart();
  });

  test('thanh toán thành công', { tag: '@smoke' }, async ({ checkoutPage }) => {
    await checkoutPage.start();
    await checkoutPage.fillInfo({ firstName: 'Test', lastName: 'User1', postalCode: '10000' });
    await checkoutPage.finish();
    await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');
  });

  test('bỏ trống mã bưu chính thì báo lỗi', async ({ checkoutPage }) => {
    await checkoutPage.start();
    await checkoutPage.fillInfo({ firstName: 'Test', lastName: 'User2', postalCode: '' });
    await expect(checkoutPage.error).toHaveText('Error: Postal Code is required');
  });
});`,
    checklist: [
      'Test dùng Page Object qua fixture, không gọi page.getBy… trực tiếp trong test.',
      'Bước chung (đăng nhập, thêm hàng) nằm trong beforeEach.',
      'Mật khẩu đọc từ process.env (nạp .env bằng dotenv), không viết cứng.',
      'Config có baseURL và testIdAttribute: "data-test".',
      'Kiểm bằng assertion web-first (toHaveText), không có waitForTimeout.',
      'Hai test độc lập: chạy riêng từng test vẫn qua.',
      'Đã chạy thật trên máy và trên CI đều xanh.',
    ],
  },
  {
    id: 'at-proj-report-summary',
    topic: 'Dự án thực tế · báo cáo',
    level: 'Khó',
    title: 'Tổng hợp báo cáo JSON, tìm test flaky',
    prompt: 'Reporter `json` của Playwright cho ra cây `suites`; mỗi suite có thể có `suites` con và `specs`; mỗi spec có `tests`; mỗi test có mảng `results` theo thứ tự lần chạy (lần đầu rồi các lần retry), mỗi phần tử có `status` là `passed`, `failed`, `timedOut` hoặc `skipped`. Viết hàm `summarize(report)`. Kết quả: object `{ total, passed, failed, flaky, skipped }` đếm theo test — `flaky` khi lần chạy cuối `passed` nhưng có lần trước đó không qua; `passed` khi qua ngay từ lần đầu; `failed` khi lần cuối là `failed` hoặc `timedOut`; `skipped` khi lần cuối là `skipped`.',
    hint: 'Suite lồng nhau không biết trước độ sâu nên cần hàm đệ quy, và suites hoặc specs có thể không có. Với mỗi test, xét kết quả lần chạy cuối trước; nếu qua thì mới dùng số lần chạy để phân biệt passed với flaky.',
    kind: 'js',
    lang: 'JavaScript',
    solution: `function summarize(report) {
  const sum = { total: 0, passed: 0, failed: 0, flaky: 0, skipped: 0 };

  function walk(suite) {
    for (const child of suite.suites || []) walk(child);
    for (const spec of suite.specs || []) {
      for (const test of spec.tests) {
        const results = test.results;
        const last = results[results.length - 1].status;
        sum.total += 1;
        if (last === 'passed') {
          if (results.length > 1) sum.flaky += 1;
          else sum.passed += 1;
        } else if (last === 'skipped') {
          sum.skipped += 1;
        } else {
          sum.failed += 1;
        }
      }
    }
  }

  for (const suite of report.suites) walk(suite);
  return sum;
}`,
    tests: `const __r = (...statuses) => ({ results: statuses.map((status) => ({ status })) });
const __report = {
  suites: [
    {
      title: 'login.spec.ts',
      specs: [
        { title: 'đăng nhập đúng', tests: [__r('passed'), __r('passed')] },
        { title: 'sai mật khẩu', tests: [__r('failed', 'passed')] },
      ],
    },
    {
      title: 'checkout.spec.ts',
      specs: [],
      suites: [
        {
          title: 'Thanh toán',
          specs: [
            { title: 'thành công', tests: [__r('timedOut', 'timedOut')] },
            { title: 'mã giảm giá', tests: [__r('skipped')] },
            { title: 'bỏ trống form', tests: [__r('failed')] },
          ],
        },
      ],
    },
  ],
};
__t('đếm đúng cả suite lồng nhau', () => __eq(summarize(__report), { total: 6, passed: 2, failed: 2, flaky: 1, skipped: 1 }));
__t('báo cáo rỗng', () => __eq(summarize({ suites: [] }), { total: 0, passed: 0, failed: 0, flaky: 0, skipped: 0 }));
__t('trượt cả lần retry là failed', () => __eq(summarize({ suites: [{ specs: [{ tests: [__r('failed', 'failed')] }] }] }).failed, 1));`,
  },
  {
    id: 'at-proj-bug-report',
    topic: 'Dự án thực tế · báo cáo',
    level: 'Dễ',
    title: 'Viết bug report từ test trượt',
    prompt: 'Test `xoá sản phẩm khỏi giỏ` trên CI trượt với log bên dưới; bạn mở trace và thấy sau khi bấm Remove, sản phẩm biến mất nhưng số trên biểu tượng giỏ vẫn là `2`. Chạy tay lại vẫn bị. Kết quả: một bug report có tiêu đề, môi trường, các bước tái hiện, kết quả mong đợi, kết quả thực tế, mức độ, và bằng chứng đính kèm.',
    hint: 'Tiêu đề nêu vị trí + hiện tượng. Bước tái hiện viết cho người không đọc code test. Bằng chứng: ảnh chụp, video hoặc trace.zip của Playwright, link lần chạy CI.',
    kind: 'self',
    lang: 'Text',
    fixture: `✘ [chromium] › tests/cart.spec.ts:18:7 › Giỏ hàng › xoá sản phẩm khỏi giỏ (5.1s)

  Error: Timed out 5000ms waiting for expect(locator).toHaveText(expected)

  Locator: getByTestId('shopping-cart-badge')
  Expected string: "1"
  Received string: "2"

    22 |     await cartPage.remove('sauce-labs-backpack');
  > 23 |     await expect(inventoryPage.cartBadge).toHaveText('1');
       |                                           ^

  attachment #1: trace (application/zip)
  test-results/cart-xoa-san-pham-chromium/trace.zip`,
    solution: `Tiêu đề: [Giỏ hàng] Xoá sản phẩm khỏi giỏ nhưng số trên biểu tượng giỏ không giảm

Môi trường: https://www.saucedemo.com · Chromium 1xx · CI (GitHub Actions) và chạy tay trên Windows 11
Tài khoản: standard_user

Các bước tái hiện:
1. Đăng nhập bằng standard_user.
2. Thêm "Sauce Labs Backpack" và "Sauce Labs Bike Light" vào giỏ.
3. Bấm biểu tượng giỏ hàng.
4. Bấm Remove ở dòng "Sauce Labs Backpack".

Kết quả mong đợi: Sản phẩm biến mất khỏi giỏ và số trên biểu tượng giỏ giảm từ 2 xuống 1.
Kết quả thực tế: Sản phẩm biến mất nhưng số trên biểu tượng giỏ vẫn là 2 (tải lại trang vẫn là 2).

Mức độ: Major — số lượng giỏ sai, người dùng có thể thanh toán nhầm.
Tần suất: 5/5 lần.

Bằng chứng: trace.zip (mở bằng npx playwright show-trace), ảnh chụp màn hình, link lần chạy CI #123.
Test tự động: tests/cart.spec.ts:18 — tạm đánh dấu test.fail() kèm link bug cho tới khi sửa.`,
    checklist: [
      'Tiêu đề nêu được chỗ lỗi và hiện tượng, đọc là hiểu.',
      'Bước tái hiện viết cho người không xem code test.',
      'Tách rõ kết quả mong đợi và thực tế.',
      'Đã xác nhận lỗi tái hiện bằng tay, không phải do test viết sai.',
      'Có bằng chứng (trace / ảnh / video / link CI) và mức độ.',
    ],
  },
  {
    id: 'at-proj-readme',
    topic: 'Dự án thực tế · portfolio',
    level: 'Dễ',
    title: 'README cho repo portfolio',
    prompt: 'Nhà tuyển dụng thường chỉ đọc README trong một phút. Viết `README.md` cho repo dự án SauceDemo. Kết quả: có tên dự án kèm huy hiệu trạng thái CI, công nghệ dùng, các kịch bản đã tự động, cấu trúc thư mục rút gọn, cách cài và chạy (kể cả biến môi trường cần có), và cách xem báo cáo.',
    hint: 'Huy hiệu GitHub Actions: ![CI](https://github.com/<user>/<repo>/actions/workflows/playwright.yml/badge.svg). Viết lệnh trong khối code để người đọc copy được.',
    kind: 'self',
    lang: 'Markdown',
    solution: `# SauceDemo — Playwright automation

![CI](https://github.com/<user>/saucedemo-playwright/actions/workflows/playwright.yml/badge.svg)

Bộ test tự động cho trang demo https://www.saucedemo.com, viết bằng Playwright + TypeScript theo Page Object Model.

## Công nghệ
Playwright · TypeScript · Page Object Model · GitHub Actions · HTML report

## Kịch bản đã tự động
- Đăng nhập: đúng, sai mật khẩu, tài khoản bị khoá
- Giỏ hàng: thêm, xoá, số lượng trên biểu tượng giỏ
- Thanh toán: thành công, bỏ trống thông tin
- Sắp xếp sản phẩm theo giá

## Cấu trúc
\`\`\`
pages/      Page Object
fixtures/   Fixture cung cấp Page Object
tests/      Test theo tính năng
test-data/  Dữ liệu giả
\`\`\`

## Cài và chạy
\`\`\`bash
npm ci
npx playwright install --with-deps
cp .env.example .env   # điền SAUCE_PASSWORD (config nạp bằng dotenv)
npx playwright test
\`\`\`

Chỉ chạy smoke: \`npx playwright test --grep @smoke\`

## Báo cáo
\`npx playwright show-report\` — trên CI, tải artifact \`playwright-report\` ở tab Actions.`,
    checklist: [
      'Có huy hiệu CI để người xem biết test đang xanh.',
      'Liệt kê kịch bản đã làm, không chỉ công nghệ.',
      'Lệnh cài và chạy copy là chạy được trên máy mới.',
      'Nêu biến môi trường cần có, không để lộ giá trị thật.',
      'Repo để public, có .gitignore, lịch sử commit rõ ràng.',
    ],
  },
  {
    id: 'at-iv-duplicates',
    topic: 'Phỏng vấn · live coding',
    level: 'Dễ',
    title: 'Tìm phần tử bị trùng',
    prompt: 'Câu hay gặp khi phỏng vấn: viết hàm `findDuplicates(items)` tìm các giá trị xuất hiện từ 2 lần trở lên trong mảng (vd danh sách email đăng ký). Kết quả: mảng các giá trị trùng, mỗi giá trị chỉ một lần, theo thứ tự lần đầu nó bị lặp lại; không có giá trị trùng thì trả về `[]`. Cố gắng chỉ duyệt mảng một lần.',
    hint: 'Duyệt một lần thì phải nhớ những gì đã gặp. Hãy chọn cấu trúc dữ liệu tra cứu nhanh, và nghĩ xem làm sao để giá trị xuất hiện lần thứ ba không bị ghi thêm.',
    kind: 'js',
    lang: 'JavaScript',
    solution: `function findDuplicates(items) {
  const seen = new Set();
  const dup = new Set();
  const result = [];
  for (const item of items) {
    if (seen.has(item) && !dup.has(item)) {
      dup.add(item);
      result.push(item);
    }
    seen.add(item);
  }
  return result;
}`,
    tests: `__t('tìm email trùng', () => __eq(findDuplicates(['a@x.vn', 'b@x.vn', 'a@x.vn', 'c@x.vn', 'b@x.vn', 'a@x.vn']), ['a@x.vn', 'b@x.vn']));
__t('thứ tự theo lần đầu bị lặp', () => __eq(findDuplicates([3, 1, 1, 3]), [1, 3]));
__t('không trùng trả về []', () => __eq(findDuplicates([1, 2, 3]), []));
__t('mảng rỗng trả về []', () => __eq(findDuplicates([]), []));`,
  },
  {
    id: 'at-iv-brackets',
    topic: 'Phỏng vấn · live coding',
    level: 'Trung bình',
    title: 'Kiểm tra dấu ngoặc cân bằng',
    prompt: 'Viết hàm `isBalanced(text)` kiểm tra các dấu ngoặc `()`, `[]`, `{}` trong chuỗi có đóng mở đúng cặp và đúng thứ tự không (các ký tự khác bỏ qua). Kết quả: `true` hoặc `false`; vd `isBalanced("{ a: [1, (2)] }")` là `true`, `isBalanced("([)]")` là `false`, chuỗi rỗng là `true`.',
    hint: 'Ngoặc mở sau cùng phải được đóng trước tiên: cấu trúc dữ liệu nào hoạt động như vậy? Đừng quên hai ca: đóng khi chưa mở, và hết chuỗi mà vẫn còn ngoặc chưa đóng.',
    kind: 'js',
    lang: 'JavaScript',
    solution: `function isBalanced(text) {
  const pairs = { ')': '(', ']': '[', '}': '{' };
  const stack = [];
  for (const ch of text) {
    if (ch === '(' || ch === '[' || ch === '{') {
      stack.push(ch);
    } else if (ch in pairs) {
      if (stack.pop() !== pairs[ch]) return false;
    }
  }
  return stack.length === 0;
}`,
    tests: `__t('lồng nhau đúng', () => __eq(isBalanced('{ a: [1, (2)] }'), true));
__t('sai thứ tự', () => __eq(isBalanced('([)]'), false));
__t('thiếu ngoặc đóng', () => __eq(isBalanced('(()'), false));
__t('ngoặc đóng đứng đầu', () => __eq(isBalanced(')('), false));
__t('chuỗi rỗng là true', () => __eq(isBalanced(''), true));
__t('không có ngoặc là true', () => __eq(isBalanced('abc'), true));`,
  },
  {
    id: 'at-iv-fix-flaky',
    topic: 'Phỏng vấn · đọc & sửa test',
    level: 'Trung bình',
    title: 'Sửa test flaky',
    prompt: 'Người phỏng vấn đưa đoạn test bên dưới: lúc qua lúc trượt trên CI. Chỉ ra các vấn đề và viết lại test. Kết quả: danh sách vấn đề (mỗi vấn đề kèm lý do gây flaky hoặc khó bảo trì) và bản test đã sửa dùng locator theo vai trò/test id, assertion web-first, không chờ cứng.',
    hint: 'Đọc từng dòng và tự hỏi: lệnh này có được chờ xong không? Thời gian chờ dựa vào đâu? Locator có hỏng khi trang đổi thứ tự không? Phép so sánh cuối có tự thử lại không? Có dữ liệu nhạy cảm nào nằm trong code không?',
    kind: 'self',
    lang: 'Playwright · TypeScript',
    fixture: `test('thêm vào giỏ', async ({ page }) => {
  await page.goto('https://www.saucedemo.com');
  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', 'secret_sauce');
  page.click('#login-button');
  await page.waitForTimeout(3000);
  await page.click('div.inventory_item:nth-child(1) button');
  const badge = await page.locator('.shopping_cart_badge').textContent();
  expect(badge).toBe('1');
});`,
    solution: `// Vấn đề:
// 1. page.click('#login-button') thiếu await — bước sau có thể chạy trước khi bấm xong.
// 2. waitForTimeout(3000): chậm hơn 3s thì trượt, nhanh hơn thì phí thời gian.
// 3. nth-child(1) phụ thuộc thứ tự sản phẩm — đổi sắp xếp là bấm nhầm.
// 4. Đọc textContent rồi expect(...).toBe: chỉ đọc một lần, không tự chờ cập nhật.
// 5. Mật khẩu viết cứng trong test; URL đầy đủ thay vì baseURL.
// (Config cần baseURL: 'https://www.saucedemo.com' và testIdAttribute: 'data-test'.)

import { test, expect } from '@playwright/test';

test('thêm vào giỏ', async ({ page }) => {
  await page.goto('/');
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill(process.env.SAUCE_PASSWORD!);
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page).toHaveURL(/inventory/);

  await page.getByTestId('add-to-cart-sauce-labs-backpack').click();
  await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');
});`,
    checklist: [
      'Chỉ ra thiếu await ở bước bấm Login.',
      'Thay waitForTimeout bằng chờ điều kiện (toHaveURL / toBeVisible).',
      'Thay nth-child bằng locator gắn với sản phẩm cụ thể.',
      'Dùng expect(locator).toHaveText thay vì đọc text rồi toBe.',
      'Giải thích được vì sao mỗi thay đổi làm test ổn định hơn.',
    ],
  },
  {
    id: 'at-iv-pitch',
    topic: 'Phỏng vấn · trình bày',
    level: 'Trung bình',
    title: 'Giới thiệu dự án automation trong 2 phút',
    prompt: 'Câu gần như chắc chắn được hỏi: "Kể về framework automation bạn đã xây". Viết bài nói khoảng 2 phút về dự án SauceDemo (hoặc dự án của bạn). Kết quả: bài nói đi theo thứ tự bối cảnh → bạn đã làm gì (kiến trúc, lựa chọn công cụ và lý do) → khó khăn và cách giải quyết → kết quả bằng con số → điều sẽ cải thiện tiếp; kèm 3 câu hỏi người phỏng vấn có thể hỏi tiếp và ý trả lời.',
    hint: 'Nói "tôi" thay vì "chúng tôi" ở phần mình làm. Con số phải là số thật của dự án bạn: số kịch bản, thời gian chạy, tỉ lệ flaky trước/sau. Chuẩn bị cho câu "Vì sao chọn Playwright?", "Xử lý test flaky thế nào?", "Dữ liệu test lấy ở đâu?".',
    kind: 'self',
    lang: 'Text',
    solution: `Bối cảnh: Để chuyển từ test thủ công sang automation, tôi tự xây một bộ test cho trang bán hàng demo SauceDemo, mô phỏng quy trình làm việc thật.

Tôi đã làm: Tôi dùng Playwright với TypeScript vì có auto-wait, chạy nhiều trình duyệt và có sẵn trace để điều tra lỗi. Code tổ chức theo Page Object Model, Page Object được đưa vào test qua fixture nên test chỉ còn các bước nghiệp vụ. Dữ liệu khách hàng sinh bằng factory để các test chạy song song không đụng nhau. Đăng nhập một lần bằng storageState để tiết kiệm thời gian.

Khó khăn: Ban đầu vài test trượt ngẫu nhiên trên CI. Tôi mở trace, thấy nguyên nhân là chờ cứng bằng waitForTimeout và locator theo vị trí; tôi đổi sang assertion web-first và locator theo data-test, bật retries chỉ trên CI và theo dõi test flaky trong báo cáo.

Kết quả: <số> kịch bản cho đăng nhập, giỏ hàng, thanh toán; chạy trên Chromium và Firefox trong <số> phút nhờ chia shard; CI chạy mỗi pull request và hằng đêm; tỉ lệ flaky giảm từ <số>% xuống 0.

Tiếp theo: thêm test API để tạo dữ liệu nhanh hơn qua giao diện, và kiểm thử trực quan cho trang sản phẩm.

Câu hỏi tiếp có thể gặp:
1. Vì sao Playwright mà không phải Selenium? → auto-wait, trace viewer, chạy song song sẵn, một API cho nhiều trình duyệt; nhưng Selenium có cộng đồng lớn và hỗ trợ nhiều ngôn ngữ hơn.
2. Test flaky xử lý thế nào? → tái hiện bằng --repeat-each, đọc trace tìm nguyên nhân gốc, sửa chờ/locator/dữ liệu; retries chỉ để giảm nhiễu, không che lỗi.
3. Test nào không nên tự động? → test khám phá, kiểm tra cảm nhận giao diện, tính năng thay đổi liên tục hoặc chỉ chạy một lần.`,
    checklist: [
      'Đúng thứ tự: bối cảnh → việc mình làm → khó khăn → kết quả → hướng tiếp.',
      'Nêu lý do chọn công cụ / thiết kế, không chỉ liệt kê tên công nghệ.',
      'Có ít nhất một khó khăn thật và cách mình giải quyết.',
      'Kết quả có con số của chính dự án (không bịa).',
      'Đã tập nói thành tiếng, bấm giờ khoảng 2 phút.',
    ],
  },
];

export const AUTOMATION_TRACKS: AutoTrack[] = [
  {
    id: 'm1',
    label: 'Tháng 1',
    content: 'JavaScript, HTML, CSS, DOM',
    goal: 'Nắm lập trình cơ bản',
    exercises: M1,
  },
  {
    id: 'm2',
    label: 'Tháng 2',
    content: 'API Testing, HTTP, JSON, Postman',
    goal: 'Viết được API test',
    exercises: M2,
  },
  {
    id: 'm3',
    label: 'Tháng 3',
    content: 'TypeScript, Playwright',
    goal: 'Viết được UI automation test',
    exercises: M3,
  },
  {
    id: 'm4',
    label: 'Tháng 4',
    content: 'Playwright nâng cao, Page Object Model',
    goal: 'Xây dựng test framework',
    exercises: M4,
  },
  {
    id: 'm5',
    label: 'Tháng 5',
    content: 'Git, GitHub, SQL, CI/CD',
    goal: 'Chạy test tự động bằng GitHub Actions',
    exercises: M5,
    links: [
      { label: 'SQL · Kiểm dữ liệu QA', href: '/practice?ex=dq-count-star-vs-col', note: 'Phần SQL của tháng này: luyện truy vấn kiểm dữ liệu ở Practice SQL.' },
    ],
  },
  {
    id: 'm6',
    label: 'Tháng 6',
    content: 'Dự án thực tế, phỏng vấn',
    goal: 'Chuẩn bị ứng tuyển Junior Automation Tester',
    exercises: M6,
    links: [
      { label: 'Phỏng vấn', href: '/interview', note: 'Luyện trả lời câu hỏi phỏng vấn QA/Automation.' },
      { label: 'English · Mock interview', href: '/english', note: 'Luyện phỏng vấn tiếng Anh.' },
    ],
  },
  {
    id: 'js',
    label: 'Coding JavaScript',
    content: 'Chuỗi, mảng, object, closure, class, async, thuật toán',
    goal: 'Tự viết được hàm JavaScript và làm được bài live coding cơ bản',
    exercises: JAVASCRIPT_EXERCISES,
  },
];

export const AUTOMATION_EXERCISES: AutoExercise[] = AUTOMATION_TRACKS.flatMap((t) => t.exercises);

/** Tháng chứa bài (theo id). */
export function trackOf(id: string): AutoTrack | undefined {
  return AUTOMATION_TRACKS.find((t) => t.exercises.some((e) => e.id === id));
}
