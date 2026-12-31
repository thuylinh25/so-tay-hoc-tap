# Bạn đang học cái gì

## Automation test thật ra là gì, và Playwright đóng vai trò gì trong đó?

Automation test là việc viết lại các bước test tay (mở trình duyệt, nhập liệu, bấm nút, kiểm tra kết quả) thành một kịch bản bằng code để máy tính tự thực hiện trên trình duyệt thật, y hệt con người làm. Playwright là công cụ của Microsoft đóng vai trò "bàn tay" điều khiển trình duyệt đó: bạn ra lệnh "bấm vào nút Đăng nhập", Playwright đi tìm nút trên trang và bấm.

## Vì sao nói test case bạn viết đã là 90% của một bài test tự động?

Vì phép dịch từ test case sang code gần như một–một: Pre-Condition thành bước mở trang hoặc `beforeEach`, các Step thành các lệnh hành động, Expected Result thành `expect` kiểm chứng. Mọi bài test tự động đều có 3 phần: Chuẩn bị → Hành động → Kiểm chứng. Nếu thiếu phần kiểm chứng thì đó không phải bài test, chỉ là robot bấm loạn xạ.

## Những loại việc nào nên tự động hoá, và loại nào không nên?

Nên tự động hoá: luồng regression chạy lặp lại mỗi sprint, smoke test sau deploy, luồng nghiệp vụ quan trọng (đăng nhập, thanh toán, phân quyền), một màn hình cần test với nhiều bộ dữ liệu, và những việc tẻ nhạt con người hay làm ẩu. Không nên tự động hoá: màn hình đang thiết kế dở và đổi liên tục, case chỉ chạy đúng một lần, đánh giá cảm quan ("nhìn có đẹp không"), exploratory testing, và case viết code mất 3 ngày trong khi test tay mất 2 phút.

## Vì sao nên chọn Playwright thay vì Selenium?

- Tự chờ (auto-wait): Selenium bắt bạn tự viết lệnh chờ khắp nơi, còn Playwright tự chờ element hiện ra, hết bị che và bấm được rồi mới bấm — đây là lý do lớn nhất khiến test Playwright ít "lúc xanh lúc đỏ".
- Công cụ debug tốt, có Trace Viewer xem lại từng bước như tua ngược video.
- Cài một lệnh là chạy, có sẵn cả Chrome, Firefox, Safari.
- Có Codegen: bạn thao tác trên trình duyệt, nó tự viết code hộ — rất hợp cho người mới.

# Chuẩn bị máy tính

## Cần chuẩn bị những gì trước khi viết bài test Playwright đầu tiên?

Trước hết cài Node.js bản LTS từ nodejs.org, mở PowerShell kiểm tra `node -v` và `npm -v` phải hiện số phiên bản. Sau đó cài VS Code và tiện ích Playwright Test for VSCode. Cuối cùng tạo project bằng `npm init playwright@latest` và trả lời: chọn TypeScript (gõ sai tên hàm là VS Code báo đỏ ngay), thư mục test để mặc định là tests, GitHub Actions workflow chọn false, và Install Playwright browsers chọn true vì đây là các trình duyệt để chạy test.

## Phân biệt npm, npx và node_modules?

- `npm` là "người đi chợ": nó tải thư viện về, ví dụ `npm install`.
- `npx` là "người sai vặt": nó chạy một công cụ đã tải về, ví dụ `npx playwright test`.
- `node_modules` là "cái kho" chứa thư viện tải về, nặng vài trăm MB, sinh ra tự động — không bao giờ sửa tay, mất thì chạy `npm install` là có lại.

# Đủ code để bắt đầu

## Trong JavaScript/TypeScript, khi nào dùng `const`, khi nào dùng `let`?
<!-- id: khi-nao-dung-const-khi-nao-dung-let -->

`const` là biến không đổi giá trị nữa, và là lựa chọn mặc định trong khoảng 95% trường hợp. `let` dùng khi giá trị sẽ được gán lại sau này. Quy tắc thực hành: cứ dùng `const`, chỉ đổi sang `let` khi VS Code báo lỗi vì bạn gán lại giá trị cho biến.

## Khi viết test Playwright, async/await hoạt động thế nào, và vì sao quên `await` là lỗi số 1 của người mới?
<!-- id: async-await-hoat-dong-the-nao-va-vi-sao-quen-await-la-loi-so-1-cua-nguoi-moi -->

Mọi thao tác trên trình duyệt đều tốn thời gian (mở trang, chờ trang load lại), nhưng máy tính mặc định ra lệnh xong là chạy tiếp dòng dưới ngay, không chờ. `await` nghĩa là "đứng chờ việc này xong đã rồi mới đi tiếp", và hàm nào chứa `await` thì phải được đánh dấu `async`. Quên `await` khiến test điền dữ liệu khi trang chưa mở xong, dẫn tới test lúc xanh lúc đỏ không rõ lý do. Quy tắc hiệu quả: hễ dòng nào thao tác trên trang (`page.goto`, `.click()`, `.fill()`) hoặc `expect` một locator thì phải có `await`; riêng dòng chỉ khai báo locator như `const btn = page.getByRole(...)` thì không cần.

# Mổ xẻ một bài test

## test.describe, test.beforeEach và test.step khác nhau thế nào?

- `test.describe` gom các test cùng một chức năng vào một nhóm.
- `test.beforeEach` là phần Pre-Condition: chạy trước mỗi test trong nhóm, ví dụ mở sẵn màn hình đăng nhập.
- `test.step` là một bước trong test case, hiện thành mục riêng trong báo cáo; khi test đỏ, báo cáo ghi rõ bước nào FAILED nên PM và dev không biết code cũng đọc hiểu.

## Quy tắc vàng "mỗi test độc lập" nghĩa là gì?

Test số 2 không được phụ thuộc vào việc test số 1 đã chạy, vì Playwright chạy nhiều test song song và thứ tự không đảm bảo. Nếu test "Sửa sản phẩm" cần một sản phẩm tồn tại, chính nó phải tự tạo sản phẩm đó trong phần chuẩn bị, chứ không trông chờ test "Tạo sản phẩm" chạy trước.

# Locator — trái tim của automation

## Vì sao nói locator trong Playwright là "lời hứa" chứ không phải kết quả?

Khi viết `page.getByRole('button', { name: 'Lưu' })`, Playwright chưa đi tìm element nào cả — nó chỉ ghi lại "khi nào cần, hãy tìm nút tên Lưu". Đến lúc bạn gọi `.click()`, nó mới tìm, và nếu chưa thấy thì tìm lại liên tục cho đến khi thấy hoặc hết giờ. Nhờ vậy locator không "chết" khi trang render lại, và bạn có thể khai báo locator ngay từ constructor, trước cả khi trang được mở.

## Thứ tự ưu tiên khi chọn locator trong Playwright là gì?

Ưu tiên cách người dùng nhận ra element, tránh cách phụ thuộc chi tiết kỹ thuật mà dev có thể đổi bất cứ lúc nào:

- Ưu tiên 1: `getByRole` — cho nút, link, ô nhập, heading, checkbox, gần như mọi thứ bấm được; độ bền rất cao.
- Ưu tiên 2: `getByLabel` — cho ô nhập trong form có nhãn.
- Ưu tiên 3: `getByPlaceholder` — cho ô nhập không có nhãn, chỉ có chữ mờ bên trong.
- Ưu tiên 4: `getByText` — cho đoạn chữ, thông báo, nội dung tĩnh; độ bền trung bình.
- Ưu tiên 5: `getByTestId` — khi dev đã gắn `data-testid`; bền nhất nếu có.
- Ưu tiên 6: CSS qua `locator('input[name="email"]')` — khi 5 cách trên không dùng được.
- Ưu tiên 7: XPath — độ bền rất thấp, gần như luôn có cách tốt hơn.

## Lỗi "strict mode violation" là gì và cách sửa đúng là gì?

Lỗi này nghĩa là locator của bạn trúng nhiều element (ví dụ 20 nút "Xoá" trong một bảng) và Playwright từ chối đoán bừa — đây là tính năng bảo vệ, không phải lỗi. Cách sửa đúng là mô tả chính xác element cần tìm: thu hẹp vào đúng dòng bằng `filter({ hasText: ... })` rồi mới tìm nút bên trong dòng đó, để dữ liệu đổi thứ tự vẫn đúng. Dùng `.first()` chỉ là chữa cháy: hôm nào dòng đầu bảng đổi là thao tác nhầm dữ liệu; chỉ dùng `.first()`, `.last()`, `.nth()` khi thứ tự chính là điều đang test.

## Khi một bảng có 20 nút "Xoá" giống nhau, làm sao bấm đúng nút của một dòng cụ thể?

Hãy tìm đúng dòng trước, rồi tìm nút bên trong dòng đó — kỹ thuật này gọi là chaining (nối locator), đọc là "tìm bên trong A". Ví dụ: lọc các dòng có chứa tên "Dự án Ecopark" bằng `filter({ hasText: 'Dự án Ecopark' })`, sau đó gọi `getByRole('button', { name: 'Xoá' })` trên dòng đó. Ngoài `hasText`, `filter` còn lọc theo element con (`has`) và loại trừ bằng `hasNotText`. Cách này luôn tốt hơn viết một CSS selector dài loằng ngoằng.

## Locator bền và locator dễ vỡ khác nhau ở đâu?

Locator bền bám vào ý nghĩa và chức năng của element, ví dụ `getByRole('button', { name: 'Lưu' })`, `getByLabel('Số điện thoại')`, `getByTestId('project-row')` hay `locator('input[name="email"]')` — dev đổi màu, đổi khung, đổi vị trí thì test vẫn chạy. Locator dễ vỡ bám vào chi tiết trình bày như class sinh tự động `.css-1x2h9k`, chuỗi `div > div > div:nth-child(3)`, XPath tuyệt đối dài, hay class tiện ích `.flex.items-center.px-4` — chỉ cần dev bọc thêm một thẻ div là hỏng hàng loạt test.

# Hành động và kiểm chứng

## Auto-waiting là gì, và vì sao không nên dùng `waitForTimeout(3000)`?

Trước mỗi hành động, Playwright tự kiểm tra element đã sẵn sàng chưa: đã xuất hiện trong DOM, đang hiển thị, không bị element khác che, đã ngừng chuyển động và không bị disabled; nếu chưa, nó chờ và thử lại, mặc định cho đến khi test hết giờ (30 giây), có thể đặt riêng bằng `actionTimeout`. Ngược lại, `waitForTimeout(3000)` là chờ mù theo thời gian cứng: máy nhanh thì phí 3 giây mỗi lần, máy chậm thì 3 giây vẫn không đủ và test vẫn đỏ — vừa chậm hơn vừa không hết flaky. Cách đúng là chờ theo điều kiện, ví dụ chờ thông báo "Lưu thành công" hiện ra bằng một assertion có retry.

## Cái bẫy lớn nhất khi viết web-first assertion là gì?

Bẫy là lấy giá trị ra trước rồi mới expect: gọi `isVisible()` để chụp một khoảnh khắc thành biến boolean, rồi `expect(biến đó).toBe(true)` — cách này không có retry nên rất flaky. Cách đúng là để nguyên locator bên trong `expect`, ví dụ `await expect(page.getByText('Thành công')).toBeVisible()`: Playwright sẽ thử lại liên tục cho tới khi đúng hoặc hết giờ. Câu thần chú: để locator vào bên trong expect, đừng lấy giá trị ra trước.

# Debug khi test đỏ

## Khi một test Playwright bị đỏ, bạn có những công cụ debug nào và nên dùng theo thứ tự nào?
<!-- id: khi-test-do-ban-co-nhung-cong-cu-debug-nao-va-nen-dung-theo-thu-tu-nao -->

- UI Mode (`npx playwright test --ui`): công cụ mặc định, cho xem danh sách test, tua lại từng bước và dùng Pick locator; người mới nên dành 90% thời gian ở đây.
- Chạy bằng mắt thường: `--headed` mở trình duyệt thật để nhìn, `--debug` chạy từng bước một.
- Trace Viewer (`npx playwright show-trace`): bản ghi đầy đủ từng bước, ảnh chụp DOM, network và console — dùng khi test đỏ trên CI mà máy mình chạy lại xanh; dự án bật sẵn `trace: 'retain-on-failure'` nên test đỏ sẽ tự lưu trace.
- Báo cáo HTML (`npx playwright show-report`): có ảnh chụp lúc lỗi và video, là bằng chứng đính vào bug report gửi dev.

Quan trọng nhất: mỗi khi test đỏ phải trả lời được câu "đây là bug của sản phẩm hay lỗi của code test?" trước khi sửa test cho xanh, vì sửa test để né một bug thật sẽ biến bộ automation thành đồ trang trí.

# Xây framework

## Page Object Model giải quyết vấn đề gì, và vì sao hàm `login()` trong Page Object không tự kiểm chứng kết quả?

Nếu 30 bài test cùng lặp lại locator đăng nhập, dev đổi một thuộc tính là phải sửa 30 file và bộ test chết dần. Page Object Model gom hết locator và hành động của một màn hình vào một class: dev đổi locator thì chỉ sửa đúng một chỗ, còn file spec đọc như test case. Hàm `login()` cố tình không kiểm chứng đăng nhập thành công hay không, vì cùng một hành động đó được dùng cho cả case "đăng nhập đúng thì vào trang chủ" lẫn case "đăng nhập sai thì báo lỗi" — Page Object mô tả màn hình làm được gì, còn spec mới quyết định kết quả mong đợi.

## Fixture trong Playwright là gì và nó thay đổi cách viết test ra sao?

Không có fixture, mỗi test phải tự viết `const loginPage = new LoginPage(page)`. Fixture khai báo một lần trong file như `test-fixtures.ts`, sau đó test chỉ cần "gọi tên" trong tham số là nhận được page object đã tạo sẵn, ví dụ `async ({ loginPage }) => { ... }`. Điểm hay nhầm: file spec phải import `test` từ file fixture của dự án, không import từ `@playwright/test`, nếu không sẽ không nhận được các fixture đã khai báo.

## Vì sao không được viết cứng URL, email, mật khẩu và dữ liệu thật vào code test?

Vì cùng một bộ test phải chạy được trên nhiều môi trường (TEST, STAGING) và không được lộ thông tin. Cách làm đúng là để URL và tài khoản trong file `.env.test`, đọc trong code bằng `process.env.*`, và thêm `.env.*` vào `.gitignore` để không commit lên git. Ngoài ra, dữ liệu test luôn phải là dữ liệu giả — không bao giờ copy dữ liệu khách hàng thật vào test, kể cả tên, số điện thoại hay CCCD.
