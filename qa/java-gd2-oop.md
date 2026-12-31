# Bài 1 — Class và object

## Class và object khác nhau thế nào, và hai object tạo từ cùng một class có độc lập không?

Class là bản thiết kế: nó chỉ nói một đối tượng gồm những thông tin gì, ví dụ class `TestCase` khai báo các field `id`, `tenChucNang`, `ketQua`, `thoiGianGiay` chứ chưa phải một test case cụ thể nào. Object là thực thể tạo ra từ bản thiết kế bằng từ khóa `new`, ví dụ `new TestCase()` tạo một object mới trong bộ nhớ và trả về địa chỉ của nó. Hai object tạo từ cùng class là hai object độc lập — gán `tc1.id = "TC001"` và `tc2.id = "TC002"` thì sửa cái này không ảnh hưởng cái kia, vì mỗi biến giữ một địa chỉ riêng.

## Vì sao method không static trong class dùng được field trực tiếp mà không cần truyền tham số?

Vì method không static luôn thuộc về một object cụ thể, nên nó biết field của object đó. Ví dụ method `laPass()` trong class TestCase đọc thẳng field `ketQua` để kiểm tra `"PASS".equals(ketQua)`, và khi gọi `tc.laPass()` thì Java biết phải đọc `ketQua` của đúng object `tc` đứng trước dấu chấm. Đây cũng là lời giải cho câu hỏi static ở Giai đoạn 1: method static không gắn với object nào nên không có sẵn field để dùng như vậy. Ngoài ra field khác biến cục bộ ở chỗ field tự có giá trị mặc định (`String` là null, `int` là 0, `boolean` là false), nên gọi `tc.id.length()` khi chưa gán `id` sẽ ném NullPointerException.

# Bài 2 — Constructor

## Constructor có những đặc điểm nhận dạng nào, và điều gì xảy ra với constructor mặc định khi bạn tự viết một constructor có tham số?

Constructor có ba đặc điểm: tên trùng chính xác với tên class, không có kiểu trả về (không phải `void` mà là không có gì cả), và được gọi tự động khi dùng `new`. Nó giải quyết việc object tồn tại ở trạng thái không hoàn chỉnh vì quên gán field khi tạo bằng constructor rỗng rồi gán tay từng field. Nếu class không khai báo constructor nào, Java tự tạo một constructor rỗng không tham số; nhưng ngay khi bạn khai báo một constructor có tham số thì constructor rỗng đó mất đi, nên `new TestCase()` sẽ lỗi biên dịch; nếu muốn dùng cả hai dạng thì phải viết cả hai.

## Từ khóa this dùng để làm gì trong constructor, và lỗi thiếu this biểu hiện ra sao?

`this` nghĩa là "object hiện tại", dùng để phân biệt field với tham số khi hai tên trùng nhau: `this.id = id;` nghĩa là field `id` nhận giá trị của tham số `id`. Nếu viết `id = id;` thì Java hiểu là gán tham số cho chính nó — không lỗi biên dịch, nhưng field vẫn là null, và lỗi chỉ lộ ra sau đó bằng NullPointerException ở một chỗ hoàn toàn khác nên rất khó truy nguyên. Ngoài ra `this(...)` ở dòng đầu tiên của một constructor dùng để gọi một constructor khác của cùng class, ví dụ constructor chỉ nhận `id` gọi lại constructor đầy đủ với giá trị mặc định `"NOT RUN"` và `0`, để logic khởi tạo chỉ nằm ở một chỗ.

# Bài 3 — Encapsulation

## Encapsulation dùng private kết hợp getter/setter giải quyết vấn đề gì, và setter khác getter ở chỗ nào về mặt bảo vệ dữ liệu?

Khi field để mở, bất kỳ đoạn code nào cũng gán được giá trị vô nghĩa, ví dụ gán thời gian chạy là số âm hoặc gán `ketQua = "abcxyz"`. Để field là `private` thì chỉ code trong class truy cập được, bên ngoài buộc phải đi qua method, và method có thể kiểm tra: setter của thời gian ném `IllegalArgumentException` ngay khi nhận giá trị âm, thay vì để dữ liệu sai đi tiếp và gây lỗi ở chỗ khác. Quy ước đặt tên là `getTenField()` / `setTenField()`, riêng boolean thường dùng `isDaFix()`. Field chỉ có getter mà không có setter nghĩa là read-only sau khi khởi tạo.

## Vì sao sinh getter/setter cho mọi field là cách làm sai, và Page Object áp dụng encapsulation thế nào?

Nếu mọi field đều có setter công khai thì `private` chẳng bảo vệ được gì, chỉ thêm việc gõ; nguyên tắc là chỉ mở ra những gì bên ngoài thật sự cần. Mục đích sâu hơn của encapsulation không phải che field mà là đảm bảo object luôn ở trạng thái hợp lệ — ví dụ method `themKetQua(boolean pass)` tự tăng cả số case lẫn số pass nên không thể tạo ra trạng thái vô nghĩa kiểu số pass lớn hơn số case. Với Page Object, class LoginPage giữ `driver` và các locator ở dạng private không có getter, chỉ phơi ra hành động như `enterEmail(...)`; nhờ vậy test đọc như tiếng người và không bị phụ thuộc vào chi tiết nội bộ của page.

# Bài 4 — Inheritance

## extends giải quyết vấn đề lặp code gì trong các Page Object, và extends BaseTest nghĩa là gì?

Các page như LoginPage, SearchPage đều cần các thao tác chung `click`, `type`, `getText` cùng field `driver`; nếu mỗi page tự viết thì có bao nhiêu page là bấy nhiêu bản copy, sửa một chỗ phải sửa khắp nơi. Đặt phần chung vào `BasePage` rồi cho từng page `extends BasePage` thì class con có tất cả field và method của class cha cộng thêm phần riêng của nó, ví dụ LoginPage gọi thẳng `type(emailInput, email)` mà không cần viết lại. Tương tự, `extends BaseTest` nghĩa là class test thừa hưởng toàn bộ phần setup/teardown driver đã viết một lần trong BaseTest.

## Trong constructor của class con, super() có những quy tắc gì cần nhớ?

Constructor không được thừa hưởng, nên class con phải có constructor riêng và trong đó gọi `super(...)` để phần của class cha được khởi tạo, ví dụ `super(driver)` trong LoginPage gọi constructor của BasePage. `super(...)` bắt buộc phải là câu lệnh đầu tiên trong constructor. Nếu không viết, Java tự chèn `super()` không tham số, và nếu class cha không có constructor rỗng thì sẽ lỗi biên dịch — đây là lỗi rất hay gặp khi mới viết BasePage. Ngoài constructor, `super` còn dùng để gọi method của cha, ví dụ `super.waitForLoad()` khi muốn làm phần của cha trước rồi thêm phần của mình.

## Override và overload trong Java khác nhau thế nào?
<!-- id: override-va-overload-khac-nhau-the-nao-day-la-cau-hoi-phong-van-kinh-dien-can-ph -->

Hai khái niệm khác hẳn nhau dù tên gần giống. Override là class con viết lại method của class cha với chữ ký giống hệt (cùng tên, cùng tham số) để đổi hành vi, và bản nào chạy được quyết định lúc chạy theo object thật; nên luôn ghi annotation `@Override` để compiler bắt lỗi nếu gõ sai tên hoặc sai tham số. Overload là nhiều method cùng tên trong cùng một class (hoặc cả cha con) nhưng khác tham số, ví dụ `click(By locator)` và `click(By locator, int timeout)`, nhằm có nhiều cách gọi tiện lợi, và việc chọn bản nào được quyết định lúc biên dịch theo tham số truyền vào.

# Bài 5 — Polymorphism

## Trong dòng BasePage page = new LoginPage(driver); kiểu khai báo và kiểu thật quyết định những gì khác nhau?

Khi một biến kiểu cha giữ object kiểu con, có hai kiểu cùng lúc: kiểu khai báo là `BasePage`, quyết định bạn được phép gọi những method nào; kiểu thật là `LoginPage`, quyết định bản method nào thực sự chạy. Vì vậy `page.click(locator)` hợp lệ vì BasePage có `click`, nhưng `page.enterEmail(...)` lỗi biên dịch vì BasePage không có method đó, dù object thật có. Với method đã override, compiler cho phép gọi vì kiểu khai báo có method đó, còn runtime chạy bản của object thật — cơ chế này gọi là dynamic dispatch. Ghi nhớ: compiler quyết định gọi được gì, runtime quyết định chạy cái nào.

## Vì sao polymorphism hữu ích trong framework automation, lấy ví dụ method tạo driver theo tên browser?

Nhờ polymorphism, một method có thể trả về kiểu cha duy nhất trong khi object thật thay đổi theo điều kiện: method `createDriver(String browser)` trả về `WebDriver` nhưng bên trong có thể `return new ChromeDriver()` hoặc `return new FirefoxDriver()` tùy cấu hình. Toàn bộ code test sau đó viết theo `WebDriver` mà không cần biết browser cụ thể, nên đổi browser chỉ sửa một dòng cấu hình chứ không sửa test. Cùng nguyên lý, một mảng `BasePage[]` chứa lẫn LoginPage, SearchPage, DashboardPage có thể lặp và gọi `waitForLoad()` — mỗi page tự chạy bản override của mình mà không cần câu lệnh if nào.

# Bài 6 — Abstract class và interface

## Abstract class buộc class con phải làm gì, và giá trị thật của method abstract nằm ở đâu?

Class khai báo `abstract` thì không tạo được object trực tiếp, ví dụ `new BasePage(driver)` sẽ lỗi vì một BasePage chung chung không đại diện cho màn hình cụ thể nào. Abstract class vẫn có constructor, field và method thường có sẵn thân, nhưng method khai báo `abstract` thì không có thân và class con bắt buộc phải cài đặt, ví dụ mọi page phải tự viết `isLoaded()` theo cách kiểm tra riêng của page đó. Giá trị thật là biến một quy ước miệng "mỗi page nên có cách kiểm tra đã load xong" thành ràng buộc do compiler kiểm tra: ai viết page mới mà quên `isLoaded()` thì không build được.

## Interface khác abstract class ở bản chất nào, và một class có thể kết hợp extends với implements ra sao?

Interface là bản hợp đồng: chủ yếu nói có những method gì chứ không nói làm thế nào. Method không có thân trong interface tự động là `public abstract`; từ Java 8, interface có thêm `default` và `static` method có thân. Field tự động là `public static final` nên interface không dùng để chứa dữ liệu của object. Nhờ vậy hai class không có quan hệ cha con như Bug và TestCase vẫn cùng `implements Reportable` và được xử lý chung qua một method nhận `Reportable[]`. Khác biệt lớn nhất với kế thừa là `extends` chỉ được một class, còn `implements` được nhiều interface, và làm được cả hai cùng lúc, ví dụ `public class LoginPage extends BasePage implements Loadable`.

## Khi nào chọn abstract class, khi nào chọn interface — nêu các tiêu chí quyết định?

Chọn abstract class khi cần chia sẻ code dùng chung, cần chia sẻ field như `driver`, hoặc quan hệ "là một" rõ ràng — vì vậy BasePage và BaseTest là abstract class. Chọn interface khi chỉ cần định nghĩa một hợp đồng, khi một class cần nhiều nguồn khả năng, hoặc quan hệ là "có khả năng làm gì đó" như Reportable, Loadable, Retryable. Trường hợp mọi page đều phải có `isLoaded()` nhưng cách kiểm tra khác nhau thì dùng method abstract trong abstract class, vì BasePage đã tồn tại và các page vẫn cần field driver dùng chung.

# Bài 7 — static, final và Object

## Mọi class trong Java đều thừa hưởng từ Object — điều đó cho bạn những method gì và vì sao phải override equals thì phải override cả hashCode?

Class nào không extends gì thì Java tự cho extends `Object`, nên mọi object đều có sẵn `toString()`, `equals()` và `hashCode()`. Bản mặc định của `toString()` in ra dạng vô dụng như `Bug@1b6d3586`, còn `equals()` mặc định so sánh địa chỉ giống hệt `==`, nên hai object Bug cùng id vẫn không bằng nhau nếu class không tự override. Quy tắc bắt buộc là override `equals()` thì phải override cả `hashCode()`, và hai object bằng nhau phải có cùng hashCode; vi phạm sẽ gây lỗi khi dùng HashMap/HashSet ở Giai đoạn 3, kiểu bỏ object vào rồi tìm không thấy. Trong IntelliJ có thể sinh cặp method này bằng Alt+Insert → equals() and hashCode().

## Field static khác field thường thế nào, và dùng static trong automation cần cẩn thận điều gì khi chạy song song?

Field và method không static thuộc về từng object — 10 object có 10 bản riêng; còn static thuộc về class, chỉ có một bản duy nhất dùng chung cho toàn bộ chương trình và gọi qua tên class mà không cần `new`, ví dụ một biến đếm static tăng tổng cộng 3 lần qua hai object trong khi biến riêng của mỗi object chỉ tăng theo số lần của object đó. Trong automation, static hợp cho hàm tiện ích không cần trạng thái và hằng số cấu hình dạng `public static final`. Nhưng phải cẩn thận với biến static bị nhiều thread cùng sửa khi chạy test song song — đó là lý do framework song song dùng ThreadLocal cho WebDriver thay vì một biến static WebDriver dùng chung.

# Bài 8 — Package và tổ chức code

## Package và access modifier nên được chọn theo nguyên tắc nào trong project automation?

Package là thư mục chứa class, khai báo `package` phải khớp đường dẫn thật của file, và class ở package khác muốn dùng phải `import`, còn cùng package thì không cần. Cấu trúc Maven chuẩn tách `src/main/java` cho code hỗ trợ (pages, utils, models, driver) và `src/test/java` cho test (base, tests), mỗi package một trách nhiệm và pages không được biết gì về tests. Với access modifier, nguyên tắc là chọn mức hẹp nhất còn dùng được: field để `private`, `driver` trong BasePage để `protected` vì class con cần dùng, locator trong LoginPage để `private` vì test không bao giờ nên thấy locator, method cho test gọi thì `public`, và hằng số như DEFAULT_TIMEOUT khai báo `public static final`.

# Bài 9 — Page Object Model

## Bí mật nào giúp viết được chuỗi gọi .enterEmail(...).enterPassword(...) nối liền nhau?

Bí mật nằm ở kiểu trả về: mỗi method hành động trả về chính object hiện tại bằng `return this;`, ví dụ `enterEmail` khai báo trả về `LoginPage` nên kết quả của nó gọi tiếp được `.enterPassword(...)`. Từ khóa `this` ở đây chính là "object hiện tại" đã học ở phần constructor. Khi một hành động chuyển sang màn hình khác thì method trả về page mới thay vì `this`, ví dụ `clickLogin()` trả về `new DashboardPage(driver)`; nhờ vậy kiểu trả về mô tả luôn luồng chuyển màn hình và compiler kiểm tra giúp — nếu gán kết quả clickLogin vào biến LoginPage trong khi thực tế nó sang dashboard thì lỗi biên dịch ngay. Hệ quả lớn nhất của mô hình này là test không chứa dòng `driver.findElement` nào, locator đổi thì chỉ sửa đúng một chỗ trong Page Object.
