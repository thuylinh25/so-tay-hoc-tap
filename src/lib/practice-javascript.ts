// Practice: bài tập coding JavaScript, đi từ cú pháp cơ bản tới thuật toán hay gặp khi phỏng vấn.
// Tất cả đều tự chấm trong trình duyệt (kind 'js', xem code-runner.ts). Dữ liệu trong bài là dữ liệu giả.
import type { AutoExercise } from './practice-automation';

type JsExercise = Omit<AutoExercise, 'kind' | 'lang'> & { tests: string };

const LIST: JsExercise[] = [
  // ——— Điều kiện & vòng lặp ———
  {
    id: 'at-jsc-fizzbuzz',
    topic: 'Điều kiện & vòng lặp',
    level: 'Dễ',
    title: 'FizzBuzz',
    prompt: 'Viết hàm `fizzBuzz(n)` duyệt các số từ 1 đến `n`. Số chia hết cho 3 thay bằng `"Fizz"`, chia hết cho 5 thay bằng `"Buzz"`, chia hết cho cả hai thay bằng `"FizzBuzz"`, còn lại giữ nguyên số. Kết quả: một mảng, vd `fizzBuzz(5)` trả về `[1, 2, "Fizz", 4, "Buzz"]`.',
    hint: 'Thứ tự kiểm tra quan trọng: nếu xét "chia hết cho 3" trước thì số 15 dừng ở đâu?',
    solution: `function fizzBuzz(n) {
  const out = [];
  for (let i = 1; i <= n; i++) {
    if (i % 15 === 0) out.push('FizzBuzz');
    else if (i % 3 === 0) out.push('Fizz');
    else if (i % 5 === 0) out.push('Buzz');
    else out.push(i);
  }
  return out;
}`,
    tests: `__t('fizzBuzz(5)', () => __eq(fizzBuzz(5), [1, 2, 'Fizz', 4, 'Buzz']));
__t('số 15 là FizzBuzz', () => __eq(fizzBuzz(15)[14], 'FizzBuzz'));
__t('n = 0 trả về mảng rỗng', () => __eq(fizzBuzz(0), []));
__t('fizzBuzz(30) đủ 30 phần tử', () => __eq(fizzBuzz(30).length, 30));`,
  },
  {
    id: 'at-jsc-max',
    topic: 'Điều kiện & vòng lặp',
    level: 'Dễ',
    title: 'Tìm số lớn nhất',
    prompt: 'Viết hàm `findMax(numbers)` tìm số lớn nhất trong mảng bằng vòng lặp, không dùng `Math.max`. Kết quả: hàm trả về số lớn nhất; mảng rỗng trả về `null`.',
    hint: 'Giá trị khởi đầu là 0 sẽ sai khi mảng toàn số âm. Nên bắt đầu từ đâu?',
    solution: `function findMax(numbers) {
  if (numbers.length === 0) return null;
  let max = numbers[0];
  for (const n of numbers) {
    if (n > max) max = n;
  }
  return max;
}`,
    tests: `__t('findMax([3, 9, 2]) trả về 9', () => __eq(findMax([3, 9, 2]), 9));
__t('toàn số âm: findMax([-5, -2, -9]) trả về -2', () => __eq(findMax([-5, -2, -9]), -2));
__t('một phần tử', () => __eq(findMax([7]), 7));
__t('mảng rỗng trả về null', () => __ok(findMax([]) === null, 'cần null'));`,
  },
  {
    id: 'at-jsc-prime',
    topic: 'Điều kiện & vòng lặp',
    level: 'Trung bình',
    title: 'Kiểm tra số nguyên tố',
    prompt: 'Viết hàm `isPrime(n)` kiểm tra số nguyên `n` có phải số nguyên tố không. Số nguyên tố lớn hơn 1 và chỉ chia hết cho 1 và chính nó. Kết quả: `true` hoặc `false`; hàm phải chạy nhanh với số cỡ 1 tỉ.',
    hint: 'Nếu n = a × b thì ít nhất một thừa số không vượt quá căn bậc hai của n, nên không cần thử tới tận n.',
    solution: `function isPrime(n) {
  if (n < 2) return false;
  for (let i = 2; i * i <= n; i++) {
    if (n % i === 0) return false;
  }
  return true;
}`,
    tests: `__t('2, 3, 13 là số nguyên tố', () => __eq([2, 3, 13].map((n) => isPrime(n)), [true, true, true]));
__t('0, 1, -7 không phải', () => __eq([0, 1, -7].map((n) => isPrime(n)), [false, false, false]));
__t('bình phương số nguyên tố: 9, 25, 49 không phải', () => __eq([9, 25, 49].map((n) => isPrime(n)), [false, false, false]));
__t('số lớn: 1000000007 là số nguyên tố', () => __eq(isPrime(1000000007), true));`,
  },
  // ——— Chuỗi ———
  {
    id: 'at-jsc-reverse',
    topic: 'Chuỗi',
    level: 'Dễ',
    title: 'Đảo ngược chuỗi',
    prompt: 'Viết hàm `reverseText(text)` đảo thứ tự các ký tự của chuỗi. Kết quả: chuỗi mới, vd `reverseText("test")` trả về `"tset"`; chuỗi rỗng trả về chuỗi rỗng.',
    hint: 'Có thể duyệt từ cuối về đầu, hoặc đổi chuỗi thành mảng ký tự vì mảng có sẵn cách đảo.',
    solution: `function reverseText(text) {
  let out = '';
  for (let i = text.length - 1; i >= 0; i--) {
    out += text[i];
  }
  return out;
}`,
    tests: `__t('reverseText("test") trả về "tset"', () => __eq(reverseText('test'), 'tset'));
__t('giữ khoảng trắng: "a bc"', () => __eq(reverseText('a bc'), 'cb a'));
__t('chuỗi rỗng', () => __eq(reverseText(''), ''));`,
  },
  {
    id: 'at-jsc-palindrome',
    topic: 'Chuỗi',
    level: 'Dễ',
    title: 'Chuỗi đối xứng',
    prompt: 'Viết hàm `isPalindrome(text)` kiểm tra chuỗi đọc xuôi và đọc ngược có giống nhau không. Bỏ qua chữ hoa/thường và mọi ký tự không phải chữ cái `a-z` hay chữ số. Kết quả: `true` hoặc `false`, vd `isPalindrome("Never odd or even")` trả về `true`.',
    hint: 'Làm sạch chuỗi trước (đưa về chữ thường, bỏ ký tự thừa bằng regex), rồi mới so sánh.',
    solution: `function isPalindrome(text) {
  const clean = text.toLowerCase().replace(/[^a-z0-9]/g, '');
  return clean === [...clean].reverse().join('');
}`,
    tests: `__t('"level" đối xứng', () => __eq(isPalindrome('level'), true));
__t('bỏ khoảng trắng và hoa thường', () => __eq(isPalindrome('Never odd or even'), true));
__t('bỏ dấu câu', () => __eq(isPalindrome('A man, a plan, a canal: Panama!'), true));
__t('"tester" không đối xứng', () => __eq(isPalindrome('tester'), false));
__t('có xét chữ số: "1a2" không đối xứng', () => __eq(isPalindrome('1a2'), false));`,
  },
  {
    id: 'at-jsc-capitalize',
    topic: 'Chuỗi',
    level: 'Dễ',
    title: 'Viết hoa chữ cái đầu mỗi từ',
    prompt: 'Viết hàm `titleCase(text)` viết hoa chữ cái đầu của mỗi từ, các chữ còn lại viết thường. Các từ cách nhau đúng một dấu cách. Kết quả: vd `titleCase("lOGIN with google")` trả về `"Login With Google"`; chuỗi rỗng trả về chuỗi rỗng.',
    hint: 'Tách thành từng từ, xử lý một từ, rồi ghép lại. Một từ gồm hai phần: ký tự đầu và phần còn lại.',
    solution: `function titleCase(text) {
  return text
    .split(' ')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
    .join(' ');
}`,
    tests: `__t('"lOGIN with google"', () => __eq(titleCase('lOGIN with google'), 'Login With Google'));
__t('một từ', () => __eq(titleCase('test'), 'Test'));
__t('chuỗi rỗng', () => __eq(titleCase(''), ''));`,
  },
  {
    id: 'at-jsc-count-chars',
    topic: 'Chuỗi',
    level: 'Dễ',
    title: 'Đếm số lần xuất hiện của ký tự',
    prompt: 'Viết hàm `countChars(text)` đếm mỗi ký tự xuất hiện bao nhiêu lần, phân biệt hoa thường. Kết quả: một object, vd `countChars("hello")` trả về `{ h: 1, e: 1, l: 2, o: 1 }`; chuỗi rỗng trả về `{}`.',
    hint: 'Lần đầu gặp một ký tự thì object chưa có khoá đó; cần giá trị mặc định trước khi cộng.',
    solution: `function countChars(text) {
  const counts = {};
  for (const ch of text) {
    counts[ch] = (counts[ch] ?? 0) + 1;
  }
  return counts;
}`,
    tests: `__t('countChars("hello")', () => __eq(countChars('hello'), { h: 1, e: 1, l: 2, o: 1 }));
__t('phân biệt hoa thường', () => __eq(countChars('aA'), { a: 1, A: 1 }));
__t('chuỗi rỗng trả về {}', () => __eq(countChars(''), {}));`,
  },
  {
    id: 'at-jsc-mask-card',
    topic: 'Chuỗi',
    level: 'Trung bình',
    title: 'Che số thẻ trong log',
    prompt: 'Log test không được để lộ số thẻ. Viết hàm `maskCard(number)` nhận chuỗi chữ số và thay mọi chữ số bằng `*`, trừ 4 số cuối. Kết quả: chuỗi cùng độ dài, vd `maskCard("1111222233334444")` trả về `"************4444"`; chuỗi từ 4 ký tự trở xuống giữ nguyên.',
    hint: 'Lấy riêng 4 ký tự cuối bằng chỉ số âm, phần còn lại chỉ cần biết độ dài. Coi chừng số lần lặp bị âm khi chuỗi ngắn.',
    solution: `function maskCard(number) {
  const last = number.slice(-4);
  return '*'.repeat(number.length - last.length) + last;
}`,
    tests: `__t('16 chữ số', () => __eq(maskCard('1111222233334444'), '************4444'));
__t('5 chữ số', () => __eq(maskCard('12345'), '*2345'));
__t('đúng 4 chữ số giữ nguyên', () => __eq(maskCard('1234'), '1234'));
__t('ngắn hơn 4 giữ nguyên', () => __eq(maskCard('12'), '12'));
__t('chuỗi rỗng', () => __eq(maskCard(''), ''));`,
  },
  // ——— Mảng ———
  {
    id: 'at-jsc-unique',
    topic: 'Mảng',
    level: 'Dễ',
    title: 'Bỏ phần tử trùng',
    prompt: 'Viết hàm `unique(items)` bỏ các phần tử trùng, giữ lần xuất hiện đầu tiên và thứ tự ban đầu. Kết quả: mảng mới, vd `unique([3, 1, 3, 2, 1])` trả về `[3, 1, 2]`; mảng gốc không đổi.',
    hint: 'JavaScript có một cấu trúc dữ liệu chỉ lưu mỗi giá trị một lần và nhớ thứ tự thêm vào.',
    solution: `function unique(items) {
  return [...new Set(items)];
}`,
    tests: `__t('unique([3, 1, 3, 2, 1])', () => __eq(unique([3, 1, 3, 2, 1]), [3, 1, 2]));
__t('1 và "1" là hai giá trị khác nhau', () => __eq(unique([1, '1', 1]), [1, '1']));
__t('mảng rỗng', () => __eq(unique([]), []));
__t('không sửa mảng gốc', () => { const a = [1, 1, 2]; unique(a); __eq(a, [1, 1, 2]); });`,
  },
  {
    id: 'at-jsc-average',
    topic: 'Mảng',
    level: 'Dễ',
    title: 'Thời gian phản hồi trung bình',
    prompt: 'Viết hàm `averageTime(times)` nhận mảng thời gian phản hồi (ms) và tính trung bình, làm tròn tới số nguyên gần nhất. Kết quả: một số, vd `averageTime([100, 200, 250])` trả về `183`; mảng rỗng trả về `0`.',
    hint: 'Mảng rỗng dẫn tới phép chia 0 / 0 và kết quả là NaN, nên cần xử lý riêng.',
    solution: `function averageTime(times) {
  if (times.length === 0) return 0;
  const sum = times.reduce((acc, t) => acc + t, 0);
  return Math.round(sum / times.length);
}`,
    tests: `__t('làm tròn xuống: [100, 200, 250] ra 183', () => __eq(averageTime([100, 200, 250]), 183));
__t('làm tròn lên: [1, 2] ra 2', () => __eq(averageTime([1, 2]), 2));
__t('mảng rỗng trả về 0', () => __eq(averageTime([]), 0));`,
  },
  {
    id: 'at-jsc-sort-tests',
    topic: 'Mảng',
    level: 'Trung bình',
    title: 'Xếp test chậm nhất lên đầu',
    prompt: 'Cho mảng `{ name, ms }`. Viết hàm `slowest(tests, n)` lấy tên `n` test chạy lâu nhất, lâu nhất đứng trước; bằng thời gian thì xếp theo tên A → Z. Kết quả: mảng tên; mảng `tests` ban đầu không đổi thứ tự.',
    hint: 'sort() sửa ngay mảng gốc, nên cần sao chép trước. Hàm so sánh trả về hiệu hai số; khi hiệu bằng 0 thì mới xét tới tên.',
    solution: `function slowest(tests, n) {
  return [...tests]
    .sort((a, b) => b.ms - a.ms || a.name.localeCompare(b.name))
    .slice(0, n)
    .map((t) => t.name);
}`,
    tests: `const __d = () => [{ name: 'login', ms: 90 }, { name: 'search', ms: 1200 }, { name: 'cart', ms: 90 }, { name: 'pay', ms: 300 }];
__t('2 test chậm nhất', () => __eq(slowest(__d(), 2), ['search', 'pay']));
__t('bằng thời gian thì xếp theo tên', () => __eq(slowest(__d(), 4), ['search', 'pay', 'cart', 'login']));
__t('n lớn hơn số test', () => __eq(slowest(__d(), 10).length, 4));
__t('không đổi mảng gốc', () => { const a = __d(); slowest(a, 2); __eq(a, __d()); });`,
  },
  {
    id: 'at-jsc-chunk',
    topic: 'Mảng',
    level: 'Trung bình',
    title: 'Chia mảng thành từng nhóm',
    prompt: 'Viết hàm `chunk(items, size)` chia mảng thành các nhóm liên tiếp, mỗi nhóm có `size` phần tử (nhóm cuối có thể ít hơn). Kết quả: mảng các mảng, vd `chunk([1, 2, 3, 4, 5], 2)` trả về `[[1, 2], [3, 4], [5]]`.',
    hint: 'Vòng lặp không nhất thiết tăng 1 mỗi lần. slice() không báo lỗi khi vượt quá cuối mảng.',
    solution: `function chunk(items, size) {
  const out = [];
  for (let i = 0; i < items.length; i += size) {
    out.push(items.slice(i, i + size));
  }
  return out;
}`,
    tests: `__t('chunk([1, 2, 3, 4, 5], 2)', () => __eq(chunk([1, 2, 3, 4, 5], 2), [[1, 2], [3, 4], [5]]));
__t('chia vừa đủ', () => __eq(chunk([1, 2, 3, 4], 2), [[1, 2], [3, 4]]));
__t('size lớn hơn mảng', () => __eq(chunk([1, 2], 5), [[1, 2]]));
__t('mảng rỗng', () => __eq(chunk([], 3), []));`,
  },
  {
    id: 'at-jsc-diff',
    topic: 'Mảng',
    level: 'Trung bình',
    title: 'So danh sách mong đợi và thực tế',
    prompt: 'Viết hàm `diffLists(expected, actual)` so hai mảng chuỗi (mỗi mảng không có phần tử trùng). Kết quả: object `{ missing, extra }`: `missing` là phần tử có trong `expected` mà thiếu ở `actual`, `extra` là phần tử thừa ở `actual`; giữ thứ tự của mảng chứa chúng.',
    hint: 'Đây là hai phép lọc ngược chiều nhau. Với danh sách dài, tra trong Set nhanh hơn dò cả mảng.',
    solution: `function diffLists(expected, actual) {
  const inExpected = new Set(expected);
  const inActual = new Set(actual);
  return {
    missing: expected.filter((x) => !inActual.has(x)),
    extra: actual.filter((x) => !inExpected.has(x)),
  };
}`,
    tests: `__t('vừa thiếu vừa thừa', () => __eq(diffLists(['a', 'b', 'c'], ['c', 'd', 'a']), { missing: ['b'], extra: ['d'] }));
__t('giống nhau, khác thứ tự', () => __eq(diffLists(['a', 'b'], ['b', 'a']), { missing: [], extra: [] }));
__t('actual rỗng', () => __eq(diffLists(['x', 'y'], []), { missing: ['x', 'y'], extra: [] }));`,
  },
  // ——— Object ———
  {
    id: 'at-jsc-pick',
    topic: 'Object',
    level: 'Dễ',
    title: 'Lấy một số trường của object',
    prompt: 'Viết hàm `pick(obj, keys)` tạo object mới chỉ gồm các khoá có trong mảng `keys`. Khoá không tồn tại trong `obj` thì bỏ qua. Kết quả: vd `pick({ id: 1, name: "An", age: 20 }, ["id", "name"])` trả về `{ id: 1, name: "An" }`.',
    hint: 'Kiểm "khoá có tồn tại" khác với kiểm "giá trị truthy": trường có giá trị 0 hoặc false vẫn phải được giữ.',
    solution: `function pick(obj, keys) {
  const out = {};
  for (const k of keys) {
    if (k in obj) out[k] = obj[k];
  }
  return out;
}`,
    tests: `__t('lấy id và name', () => __eq(pick({ id: 1, name: 'An', age: 20 }, ['id', 'name']), { id: 1, name: 'An' }));
__t('khoá không tồn tại thì bỏ qua', () => __eq(Object.keys(pick({ id: 1 }, ['id', 'email'])), ['id']));
__t('giữ giá trị 0, false, null', () => __eq(pick({ a: 0, b: false, c: null }, ['a', 'b', 'c']), { a: 0, b: false, c: null }));`,
  },
  {
    id: 'at-jsc-merge-config',
    topic: 'Object',
    level: 'Dễ',
    title: 'Gộp cấu hình mặc định',
    prompt: 'Viết hàm `buildConfig(options)` gộp `options` với cấu hình mặc định `{ browser: "chromium", headless: true, retries: 0 }`; giá trị trong `options` được ưu tiên. Kết quả: object mới; gọi `buildConfig()` không tham số trả về đúng cấu hình mặc định.',
    hint: 'Khi trải hai object vào một, khoá đứng sau ghi đè khoá đứng trước. Tham số cũng có thể có giá trị mặc định.',
    solution: `function buildConfig(options = {}) {
  return { browser: 'chromium', headless: true, retries: 0, ...options };
}`,
    tests: `__t('không tham số', () => __eq(buildConfig(), { browser: 'chromium', headless: true, retries: 0 }));
__t('ghi đè một phần, kể cả false', () => __eq(buildConfig({ headless: false, retries: 2 }), { browser: 'chromium', headless: false, retries: 2 }));
__t('giữ khoá mới', () => __eq(buildConfig({ baseURL: '/x' }).baseURL, '/x'));
__t('lần gọi sau không bị ảnh hưởng', () => { buildConfig({ browser: 'firefox' }).retries = 9; __eq(buildConfig(), { browser: 'chromium', headless: true, retries: 0 }); });
__t('không sửa options', () => { const o = { retries: 1 }; buildConfig(o); __eq(o, { retries: 1 }); });`,
  },
  {
    id: 'at-jsc-get-path',
    topic: 'Object',
    level: 'Trung bình',
    title: 'Đọc giá trị theo đường dẫn',
    prompt: 'Viết hàm `getPath(obj, path)` đọc giá trị lồng sâu theo đường dẫn cách nhau bằng dấu chấm, chỉ số mảng cũng viết như khoá. Kết quả: vd `getPath({ user: { tags: ["qa"] } }, "user.tags.0")` trả về `"qa"`; đường dẫn không tồn tại trả về `undefined`, không được ném lỗi.',
    hint: 'Đi từng bước theo từng khoá. Trước mỗi bước, giá trị hiện tại có thể là null hoặc undefined.',
    solution: `function getPath(obj, path) {
  let cur = obj;
  for (const key of path.split('.')) {
    cur = cur?.[key];
  }
  return cur;
}`,
    tests: `const __o = { user: { name: 'An', tags: ['qa', 'dev'], boss: null, age: 0 } };
__t('khoá lồng nhau', () => __eq(getPath(__o, 'user.name'), 'An'));
__t('chỉ số mảng', () => __eq(getPath(__o, 'user.tags.1'), 'dev'));
__t('giá trị 0 vẫn trả về 0', () => __eq(getPath(__o, 'user.age'), 0));
__t('đường dẫn không tồn tại', () => __eq(getPath(__o, 'order.items.0.id'), undefined));
__t('đi qua null không ném lỗi', () => __eq(getPath(__o, 'user.boss.name'), undefined));`,
  },
  {
    id: 'at-jsc-deep-equal',
    topic: 'Object',
    level: 'Khó',
    title: 'So sánh sâu hai giá trị',
    prompt: 'Viết hàm `deepEqual(a, b)` so sánh theo nội dung, giống `toEqual` trong các thư viện test. Dữ liệu chỉ gồm giá trị kiểu JSON (số, chuỗi, boolean, null, mảng, object). Kết quả: `true` nếu nội dung giống nhau (thứ tự khoá không quan trọng), ngược lại `false`.',
    hint: 'Hàm gọi lại chính nó cho từng phần tử con. Chú ý ba bẫy: typeof null là "object", mảng khác object, và hai object có thể khác số lượng khoá.',
    solution: `function deepEqual(a, b) {
  if (a === b) return true;
  if (a === null || b === null || typeof a !== 'object' || typeof b !== 'object') return false;
  if (Array.isArray(a) !== Array.isArray(b)) return false;
  const keysA = Object.keys(a);
  const keysB = Object.keys(b);
  if (keysA.length !== keysB.length) return false;
  return keysA.every((k) => Object.hasOwn(b, k) && deepEqual(a[k], b[k]));
}`,
    tests: `__t('object lồng nhau giống nhau', () => __eq(deepEqual({ a: 1, b: { c: [1, 2] } }, { a: 1, b: { c: [1, 2] } }), true));
__t('khác thứ tự khoá vẫn bằng', () => __eq(deepEqual({ a: 1, b: 2 }, { b: 2, a: 1 }), true));
__t('khác giá trị ở tầng sâu', () => __eq(deepEqual({ a: { b: 1 } }, { a: { b: 2 } }), false));
__t('một bên thừa khoá', () => __eq([deepEqual({ a: 1 }, { a: 1, b: 2 }), deepEqual({ a: 1, b: 2 }, { a: 1 })], [false, false]));
__t('null và object', () => __eq([deepEqual(null, {}), deepEqual({}, null), deepEqual(null, null)], [false, false, true]));
__t('mảng rỗng khác object rỗng', () => __eq(deepEqual([], {}), false));
__t('1 khác "1"', () => __eq(deepEqual(1, '1'), false));
__t('thứ tự trong mảng quan trọng', () => __eq(deepEqual([1, 2], [2, 1]), false));`,
  },
  // ——— Closure & hàm bậc cao ———
  {
    id: 'at-jsc-counter',
    topic: 'Closure & hàm bậc cao',
    level: 'Dễ',
    title: 'Bộ sinh mã tăng dần',
    prompt: 'Viết hàm `createIdGenerator(prefix)` trả về một hàm khác. Kết quả: mỗi lần gọi hàm được trả về sẽ cho mã tiếp theo: `"TC-1"`, `"TC-2"`… (với `prefix` là `"TC"`); hai bộ sinh mã đếm độc lập với nhau.',
    hint: 'Biến đếm khai báo ở đâu để hàm bên trong vẫn nhớ nó giữa các lần gọi, mà mỗi bộ sinh có biến riêng?',
    solution: `function createIdGenerator(prefix) {
  let n = 0;
  return () => {
    n++;
    return \`\${prefix}-\${n}\`;
  };
}`,
    tests: `__t('đếm tăng dần từ 1', () => { const f = createIdGenerator('TC'); __eq([f(), f(), f()], ['TC-1', 'TC-2', 'TC-3']); });
__t('hai bộ sinh độc lập', () => { const a = createIdGenerator('A'); const b = createIdGenerator('B'); a(); a(); __eq([a(), b()], ['A-3', 'B-1']); });`,
  },
  {
    id: 'at-jsc-once',
    topic: 'Closure & hàm bậc cao',
    level: 'Trung bình',
    title: 'Chỉ chạy một lần',
    prompt: 'Viết hàm `once(fn)` bọc một hàm để nó chỉ chạy đúng một lần. Kết quả: hàm mới; lần gọi đầu chạy `fn` với các tham số được truyền và trả về kết quả, các lần sau trả lại kết quả cũ mà không chạy `fn`.',
    hint: 'Đừng dựa vào "đã có kết quả chưa" để biết đã chạy: fn có thể trả về undefined. Cần nhớ hai thứ riêng.',
    solution: `function once(fn) {
  let called = false;
  let result;
  return (...args) => {
    if (!called) {
      called = true;
      result = fn(...args);
    }
    return result;
  };
}`,
    tests: `__t('truyền tham số và giữ kết quả lần đầu', () => { const f = once((a, b) => a + b); __eq([f(1, 2), f(10, 20)], [3, 3]); });
__t('fn chỉ chạy 1 lần', () => { let n = 0; const f = once(() => { n++; return 'ok'; }); f(); f(); f(); __eq(n, 1); });
__t('fn trả về undefined vẫn chỉ chạy 1 lần', () => { let n = 0; const f = once(() => { n++; }); f(); f(); __eq(n, 1); });`,
  },
  {
    id: 'at-jsc-memoize',
    topic: 'Closure & hàm bậc cao',
    level: 'Trung bình',
    title: 'Nhớ kết quả đã tính',
    prompt: 'Viết hàm `memoize(fn)` bọc một hàm nhận đúng một tham số. Kết quả: hàm mới; gọi lại với tham số đã gặp thì trả ngay kết quả đã lưu, không chạy `fn` lần nữa. Tham số `1` và `"1"` phải được coi là khác nhau.',
    hint: 'Khoá của object thường luôn bị đổi thành chuỗi. Có cấu trúc nào giữ nguyên kiểu của khoá?',
    solution: `function memoize(fn) {
  const cache = new Map();
  return (arg) => {
    if (!cache.has(arg)) cache.set(arg, fn(arg));
    return cache.get(arg);
  };
}`,
    tests: `__t('trả kết quả đúng', () => { const f = memoize((x) => x * x); __eq([f(3), f(4), f(3)], [9, 16, 9]); });
__t('không chạy lại với tham số cũ', () => { let n = 0; const f = memoize((x) => { n++; return x; }); f(1); f(1); f(2); __eq(n, 2); });
__t('1 khác "1"', () => { const f = memoize((x) => typeof x); __eq([f(1), f('1')], ['number', 'string']); });
__t('kết quả undefined cũng được nhớ', () => { let n = 0; const f = memoize(() => { n++; }); f('a'); f('a'); __eq(n, 1); });`,
  },
  {
    id: 'at-jsc-my-map',
    topic: 'Closure & hàm bậc cao',
    level: 'Trung bình',
    title: 'Tự viết map và filter',
    prompt: 'Viết hai hàm `myMap(items, fn)` và `myFilter(items, fn)` hoạt động như `map` và `filter` của mảng, không dùng lại hai phương thức đó. `fn` được gọi với hai tham số: phần tử và chỉ số. Kết quả: mỗi hàm trả về mảng mới.',
    hint: 'Hai hàm có khung giống nhau: duyệt rồi thêm vào mảng mới. Khác nhau ở chỗ thêm gì và khi nào thêm.',
    solution: `function myMap(items, fn) {
  const out = [];
  for (let i = 0; i < items.length; i++) {
    out.push(fn(items[i], i));
  }
  return out;
}

function myFilter(items, fn) {
  const out = [];
  for (let i = 0; i < items.length; i++) {
    if (fn(items[i], i)) out.push(items[i]);
  }
  return out;
}`,
    tests: `__t('myMap nhân đôi', () => __eq(myMap([1, 2, 3], (x) => x * 2), [2, 4, 6]));
__t('myMap nhận chỉ số', () => __eq(myMap(['a', 'b'], (x, i) => x + i), ['a0', 'b1']));
__t('myFilter giữ số lớn hơn 1', () => __eq(myFilter([1, 2, 3], (x) => x > 1), [2, 3]));
__t('myFilter nhận chỉ số', () => __eq(myFilter(['a', 'b', 'c'], (_, i) => i % 2 === 0), ['a', 'c']));
__t('myFilter hiểu giá trị truthy', () => __eq(myFilter([0, 1, '', 'x'], (x) => x), [1, 'x']));`,
  },
  // ——— Class ———
  {
    id: 'at-jsc-cart',
    topic: 'Class & xử lý lỗi',
    level: 'Trung bình',
    title: 'Class giỏ hàng',
    prompt: 'Viết class `Cart` có ba phương thức: `add(name, price, qty)` thêm hàng (`qty` mặc định là 1; trùng tên thì cộng dồn số lượng), `remove(name)` bỏ hẳn món hàng, `total()` tính tổng tiền. Kết quả: giỏ mới có tổng bằng `0`; `add` với `qty` nhỏ hơn 1 phải ném lỗi.',
    hint: 'Lưu hàng theo tên thì việc tìm món trùng và việc xoá đều đơn giản. Kiểm tham số trước khi thay đổi dữ liệu.',
    solution: `class Cart {
  constructor() {
    this.items = new Map();
  }

  add(name, price, qty = 1) {
    if (qty < 1) throw new Error('Số lượng phải từ 1 trở lên');
    const old = this.items.get(name);
    this.items.set(name, { price, qty: (old?.qty ?? 0) + qty });
  }

  remove(name) {
    this.items.delete(name);
  }

  total() {
    let sum = 0;
    for (const { price, qty } of this.items.values()) sum += price * qty;
    return sum;
  }
}`,
    tests: `__t('giỏ mới có tổng 0', () => __eq(new Cart().total(), 0));
__t('qty mặc định là 1', () => { const c = new Cart(); c.add('Bút', 5); c.add('Vở', 10, 2); __eq(c.total(), 25); });
__t('trùng tên thì cộng dồn, remove bỏ hết', () => { const c = new Cart(); c.add('Bút', 5); c.add('Bút', 5, 3); __eq(c.total(), 20); c.remove('Bút'); __eq(c.total(), 0); });
__t('qty = 0 ném lỗi, giỏ không đổi', () => { const c = new Cart(); c.add('Bút', 5); __throws(() => c.add('Bút', 5, 0), 'add với qty = 0 cần ném lỗi'); __eq(c.total(), 5); });
__t('hai giỏ độc lập', () => { const a = new Cart(); const b = new Cart(); a.add('Bút', 5); __eq(b.total(), 0); });`,
  },
  {
    id: 'at-jsc-safe-json',
    topic: 'Class & xử lý lỗi',
    level: 'Dễ',
    title: 'Đọc JSON an toàn',
    prompt: 'Viết hàm `safeParse(text, fallback)` đọc chuỗi JSON. Kết quả: giá trị đã đọc nếu chuỗi hợp lệ (kể cả khi giá trị đó là `null`, `0` hay `false`); chuỗi hỏng thì trả về `fallback`, không ném lỗi.',
    hint: 'Chỉ dùng fallback khi thực sự có lỗi, đừng dùng toán tử || trên kết quả.',
    solution: `function safeParse(text, fallback) {
  try {
    return JSON.parse(text);
  } catch {
    return fallback;
  }
}`,
    tests: `__t('JSON hợp lệ', () => __eq(safeParse('{"id":1}', {}), { id: 1 }));
__t('chuỗi hỏng trả về fallback', () => __eq(safeParse('{id:1', []), []));
__t('giữ giá trị 0, false, null', () => __eq([safeParse('0', 'x'), safeParse('false', 'x'), safeParse('null', 'x')], [0, false, null]));`,
  },
  // ——— Bất đồng bộ ———
  {
    id: 'at-jsc-wait-until',
    topic: 'Bất đồng bộ',
    level: 'Trung bình',
    title: 'Chờ tới khi điều kiện đúng',
    prompt: 'Viết hàm bất đồng bộ `waitUntil(check, timeout, interval)`: gọi `check()` ngay, nếu chưa đúng thì cứ `interval` ms lại gọi lần nữa. Kết quả: Promise hoàn thành với `true` khi `check()` trả về giá trị truthy; quá `timeout` ms vẫn chưa đúng thì Promise bị từ chối bằng một `Error`.',
    hint: 'Đây là cách auto-wait hoạt động. Cần một hàm nghỉ nhỏ: Promise bọc quanh setTimeout. Ghi lại thời điểm bắt đầu để biết khi nào hết giờ.',
    solution: `const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function waitUntil(check, timeout, interval) {
  const start = Date.now();
  while (true) {
    if (check()) return true;
    if (Date.now() - start >= timeout) throw new Error('Hết thời gian chờ');
    await sleep(interval);
  }
}`,
    tests: `__t('đúng ngay từ đầu', async () => { let n = 0; __eq(await waitUntil(() => { n++; return true; }, 100, 10), true); __eq(n, 1, 'số lần gọi check'); });
__t('đúng ở lần gọi thứ 3', async () => { let n = 0; __eq(await waitUntil(() => ++n >= 3, 1000, 10), true); __eq(n, 3, 'số lần gọi check'); });
__t('có nghỉ giữa các lần gọi', async () => { let n = 0; const t = Date.now(); await waitUntil(() => ++n >= 3, 1000, 30); __ok(Date.now() - t >= 45, 'cần nghỉ khoảng 30ms giữa hai lần gọi'); });
__t('hết giờ thì bị từ chối bằng Error', async () => { let err = null; try { await waitUntil(() => false, 50, 10); } catch (e) { err = e; } __ok(err instanceof Error, 'cần bị từ chối bằng Error'); });`,
  },
  {
    id: 'at-jsc-parallel',
    topic: 'Bất đồng bộ',
    level: 'Trung bình',
    title: 'Gọi API song song',
    prompt: 'Viết hàm bất đồng bộ `fetchAll(ids, getUser)`, trong đó `getUser(id)` trả về Promise. Gọi tất cả cùng lúc, không chờ lần lượt. Kết quả: object `{ users, failed }`: `users` là kết quả các lần thành công, `failed` là các `id` bị lỗi; cả hai theo thứ tự của `ids`.',
    hint: 'Promise.all dừng ngay khi có một lỗi. Có một hàm cùng họ chờ hết mọi Promise và báo trạng thái từng cái.',
    solution: `async function fetchAll(ids, getUser) {
  const results = await Promise.allSettled(ids.map((id) => getUser(id)));
  const users = [];
  const failed = [];
  results.forEach((r, i) => {
    if (r.status === 'fulfilled') users.push(r.value);
    else failed.push(ids[i]);
  });
  return { users, failed };
}`,
    tests: `const __get = (id) => new Promise((ok, no) => setTimeout(() => (id < 0 ? no(new Error('404')) : ok({ id })), id === 1 ? 40 : 10));
__t('giữ thứ tự của ids', async () => __eq(await fetchAll([1, 2, 3], __get), { users: [{ id: 1 }, { id: 2 }, { id: 3 }], failed: [] }));
__t('tách riêng id bị lỗi', async () => __eq(await fetchAll([1, -5, 2, -6], __get), { users: [{ id: 1 }, { id: 2 }], failed: [-5, -6] }));
__t('các lần gọi chạy cùng lúc', async () => { let now = 0, max = 0; await fetchAll([1, 2, 3, 4], async (id) => { now++; max = Math.max(max, now); await new Promise((r) => setTimeout(r, 10)); now--; return id; }); __eq(max, 4, 'số lần gọi đang chạy cùng lúc'); });
__t('danh sách rỗng', async () => __eq(await fetchAll([], __get), { users: [], failed: [] }));`,
  },
  {
    id: 'at-jsc-timeout',
    topic: 'Bất đồng bộ',
    level: 'Khó',
    title: 'Giới hạn thời gian cho Promise',
    prompt: 'Viết hàm `withTimeout(promise, ms)` giới hạn thời gian chờ một Promise. Kết quả: Promise mới; xong trước `ms` thì giữ nguyên kết quả hoặc lỗi của `promise`, quá hạn thì bị từ chối bằng `Error` có message `"Timeout"`.',
    hint: 'Cho hai Promise chạy đua: cái gốc và một cái tự lỗi sau ms. Nhớ dọn hẹn giờ khi đã xong.',
    solution: `function withTimeout(promise, ms) {
  let timer;
  const limit = new Promise((_, reject) => {
    timer = setTimeout(() => reject(new Error('Timeout')), ms);
  });
  return Promise.race([promise, limit]).finally(() => clearTimeout(timer));
}`,
    tests: `const __after = (ms, v, bad) => new Promise((ok, no) => setTimeout(() => (bad ? no(new Error(v)) : ok(v)), ms));
const __msg = async (p) => { try { await p; } catch (e) { return e.message; } return '(không có lỗi)'; };
__t('xong kịp giờ', async () => __eq(await withTimeout(__after(10, 'ok'), 200), 'ok'));
__t('quá hạn báo "Timeout"', async () => __eq(await __msg(withTimeout(__after(200, 'ok'), 20)), 'Timeout'));
__t('giữ nguyên lỗi gốc', async () => __eq(await __msg(withTimeout(__after(10, 'Lỗi 500', true), 200)), 'Lỗi 500'));`,
  },
  // ——— Thuật toán ———
  {
    id: 'at-jsc-two-sum',
    topic: 'Thuật toán hay gặp khi phỏng vấn',
    level: 'Trung bình',
    title: 'Two Sum',
    prompt: 'Viết hàm `twoSum(numbers, target)` tìm hai phần tử ở hai vị trí khác nhau có tổng bằng `target`. Đề đảm bảo có nhiều nhất một cặp. Kết quả: mảng hai chỉ số, nhỏ trước lớn sau, vd `twoSum([2, 7, 11], 9)` trả về `[0, 1]`; không có thì trả về `null`.',
    hint: 'Hai vòng lặp lồng nhau vẫn đúng. Muốn chỉ duyệt một lần: tại mỗi số, bạn đã biết mình cần tìm số nào trong các số đã đi qua.',
    solution: `function twoSum(numbers, target) {
  const seen = new Map(); // số -> chỉ số
  for (let i = 0; i < numbers.length; i++) {
    const need = target - numbers[i];
    if (seen.has(need)) return [seen.get(need), i];
    seen.set(numbers[i], i);
  }
  return null;
}`,
    tests: `__t('twoSum([2, 7, 11], 9)', () => __eq(twoSum([2, 7, 11], 9), [0, 1]));
__t('không dùng một phần tử hai lần: [3, 2, 4], 6', () => __eq(twoSum([3, 2, 4], 6), [1, 2]));
__t('hai số bằng nhau: [3, 3], 6', () => __eq(twoSum([3, 3], 6), [0, 1]));
__t('có số âm', () => __eq(twoSum([-1, 5, 8], 7), [0, 2]));
__t('không có cặp nào trả về null', () => __ok(twoSum([1, 2], 10) === null, 'cần null'));`,
  },
  {
    id: 'at-jsc-anagram',
    topic: 'Thuật toán hay gặp khi phỏng vấn',
    level: 'Trung bình',
    title: 'Gom các từ đảo chữ',
    prompt: 'Hai từ là đảo chữ của nhau nếu dùng đúng cùng bộ chữ cái, vd `"eat"` và `"tea"`. Viết hàm `groupAnagrams(words)` gom các từ (chữ thường) như vậy vào một nhóm. Kết quả: mảng các nhóm; nhóm xếp theo từ xuất hiện đầu tiên, từ trong nhóm giữ thứ tự ban đầu.',
    hint: 'Tìm một "chữ ký" mà mọi từ đảo chữ của nhau đều có chung, rồi gom theo chữ ký đó.',
    solution: `function groupAnagrams(words) {
  const groups = new Map();
  for (const w of words) {
    const key = [...w].sort().join('');
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(w);
  }
  return [...groups.values()];
}`,
    tests: `__t('gom ba nhóm', () => __eq(groupAnagrams(['eat', 'tan', 'tea', 'nat', 'bat']), [['eat', 'tea'], ['tan', 'nat'], ['bat']]));
__t('cùng chữ cái nhưng khác số lượng', () => __eq(groupAnagrams(['aab', 'abb']), [['aab'], ['abb']]));
__t('mảng rỗng', () => __eq(groupAnagrams([]), []));`,
  },
  {
    id: 'at-jsc-flatten',
    topic: 'Thuật toán hay gặp khi phỏng vấn',
    level: 'Trung bình',
    title: 'Làm phẳng mảng lồng nhau',
    prompt: 'Viết hàm `flatten(items)` làm phẳng mảng lồng nhau ở mọi tầng, không dùng phương thức `flat`. Kết quả: mảng một tầng giữ nguyên thứ tự, vd `flatten([1, [2, [3, 4]], 5])` trả về `[1, 2, 3, 4, 5]`; mảng gốc không đổi.',
    hint: 'Gặp phần tử là mảng thì đó lại chính là bài toán ban đầu, chỉ nhỏ hơn.',
    solution: `function flatten(items) {
  const out = [];
  for (const x of items) {
    if (Array.isArray(x)) out.push(...flatten(x));
    else out.push(x);
  }
  return out;
}`,
    tests: `__t('nhiều tầng', () => __eq(flatten([1, [2, [3, 4]], 5]), [1, 2, 3, 4, 5]));
__t('bốn tầng', () => __eq(flatten([[[[1]]], 2]), [1, 2]));
__t('mảng con rỗng biến mất', () => __eq(flatten([[], [1, []]]), [1]));
__t('giữ kiểu phần tử', () => __eq(flatten(['a,b', [null, 0]]), ['a,b', null, 0]));
__t('không sửa mảng gốc', () => { const a = [1, [2, [3]]]; flatten(a); __eq(a, [1, [2, [3]]]); });`,
  },
  {
    id: 'at-jsc-binary-search',
    topic: 'Thuật toán hay gặp khi phỏng vấn',
    level: 'Khó',
    title: 'Bản build đầu tiên bị lỗi',
    prompt: 'Các build đánh số từ 1 đến `n`. Từ một build nào đó trở đi, mọi build đều lỗi (build `n` chắc chắn lỗi). Viết hàm `firstBadBuild(n, isBad)`, trong đó `isBad(build)` trả về `true` nếu build đó lỗi. Kết quả: số của build lỗi đầu tiên; với `n` bằng 1000000 chỉ được gọi `isBad` tối đa 25 lần.',
    hint: 'Đây là ý tưởng của git bisect: thử build ở giữa, mỗi lần loại được một nửa. Khi build giữa bị lỗi, nó vẫn có thể là đáp án.',
    solution: `function firstBadBuild(n, isBad) {
  let lo = 1;
  let hi = n;
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (isBad(mid)) hi = mid;
    else lo = mid + 1;
  }
  return lo;
}`,
    tests: `__t('mọi vị trí với n = 10', () => { for (let bad = 1; bad <= 10; bad++) __eq(firstBadBuild(10, (b) => b >= bad), bad, 'build lỗi đầu tiên là ' + bad); });
__t('n = 1', () => __eq(firstBadBuild(1, () => true), 1));
__t('n = 1000000, gọi isBad tối đa 25 lần', () => { let c = 0; __eq(firstBadBuild(1000000, (b) => { if (++c > 25) throw new Error('Đã gọi isBad quá 25 lần'); return b >= 765432; }), 765432); });`,
  },
];

export const JAVASCRIPT_EXERCISES: AutoExercise[] = LIST.map((e) => ({ ...e, kind: 'js', lang: 'JavaScript' }));
