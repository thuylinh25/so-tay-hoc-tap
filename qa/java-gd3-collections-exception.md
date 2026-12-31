# Bài 1 — List và ArrayList

## Vì sao cần List thay cho array khi xử lý kết quả từ trang web, và cách đếm số phần tử của List khác array và String thế nào?

Array có kích thước cố định nên không phù hợp khi lấy các hàng của một bảng mà chưa biết trước có bao nhiêu hàng. `List` thêm được bao nhiêu phần tử cũng được bằng `add()` mà không cần khai báo trước số lượng. Cách đếm cũng khác nhau theo từng kiểu và rất dễ lẫn: array dùng thuộc tính `arr.length` (không có ngoặc), String dùng method `s.length()`, còn List dùng method `list.size()`. Khai báo chuẩn là khai báo theo interface và tạo bằng class cụ thể, ví dụ `List<String> ketQua = new ArrayList<>();` — đây chính là polymorphism: List là interface, ArrayList là class implement nó, và dấu `<>` ở bên phải là diamond operator để Java tự suy ra kiểu từ bên trái.

## findElement và findElements khác nhau thế nào khi không tìm thấy phần tử, và khác biệt đó sinh ra mẫu kiểm tra tồn tại nào?

Hai method xử lý trái ngược nhau khi không tìm thấy gì. `findElement` (số ít) ném `NoSuchElementException`, còn `findElements` (số nhiều) không bao giờ ném exception mà trả về list rỗng với `size() == 0`. Nhờ vậy cách kiểm tra phần tử có tồn tại hay không được viết gọn và không cần try/catch:

```java
public boolean isPresent(By locator) {
    return !driver.findElements(locator).isEmpty();
}
```

Thiết kế này có lý do: findElement dùng khi tin chắc phần tử phải có ở đó, còn findElements dùng khi số lượng chính là câu trả lời — 0 là một đáp án hợp lệ chứ không phải lỗi.

## Vì sao xóa phần tử trong lúc đang lặp bằng enhanced for lại crash, và có những cách sửa nào?

Xóa phần tử khỏi list ngay trong vòng enhanced for sẽ ném `ConcurrentModificationException` lúc chạy, vì cấu trúc của list bị thay đổi trong lúc đang duyệt. Có ba cách làm đúng: dùng `removeIf(...)` là gọn nhất, dùng `Iterator` và gọi `it.remove()` theo cách kinh điển, hoặc lặp ngược theo chỉ số từ cuối về đầu — cách này đúng vì xóa ở vị trí `i` chỉ làm dịch các phần tử phía sau, mà những phần tử đó đã được đi qua rồi. Một bẫy liên quan là với `List<Integer>`: `remove(1)` xóa theo vị trí còn `remove(Integer.valueOf(20))` mới xóa theo giá trị, hai overload này rất dễ gọi nhầm.

# Bài 2 — Generics ở mức đọc hiểu

## Generics mang lại lợi ích gì so với raw type, và nó thay đổi thời điểm phát hiện lỗi ra sao?

Cặp ngoặc nhọn trong khai báo như `List<String>` hay `Map<String, Integer>` cho compiler biết collection chứa loại phần tử nào. Nhờ vậy thêm sai kiểu, ví dụ thêm số nguyên vào `List<String>`, sẽ bị lỗi biên dịch ngay; còn lấy phần tử ra không cần ép kiểu. Nếu dùng raw type không có generics, compiler cho phép trộn lẫn các kiểu vào cùng một list, và lỗi chỉ lộ ra lúc chạy bằng `ClassCastException` khi ép kiểu. Nói cách khác generics chuyển lỗi từ lúc chạy sang lúc biên dịch — với automation là khác biệt giữa việc compiler báo ngay và việc test fail trên CI lúc nửa đêm. Nguyên tắc là luôn viết kiểu trong ngoặc nhọn.

## Vì sao không viết được `List<int>`, và autoboxing che giấu một bẫy NullPointerException nào?
<!-- id: vi-sao-khong-viet-duoc-list-int-va-autoboxing-che-giau-mot-bay-nullpointerexcept -->

Generics chỉ nhận kiểu reference, không nhận primitive, nên phải dùng wrapper class tương ứng: `int` thành `Integer`, `double` thành `Double`, `boolean` thành `Boolean`, `char` thành `Character`, `long` thành `Long`. Java tự chuyển qua lại giữa primitive và wrapper gọi là autoboxing, nên thêm số 5 vào `List<Integer>` vẫn chạy. Bẫy nằm ở chỗ wrapper là reference nên có thể null: `Map.get(...)` với khóa không tồn tại trả về null, và gán null đó vào biến `int` sẽ ném NullPointerException dù dòng code trông như một phép gán số bình thường. Cũng vì là reference nên so sánh hai Integer phải dùng `.equals()` chứ không dùng `==`.

# Bài 3 — Map và HashMap

## Mẫu đếm số lần xuất hiện bằng Map hoạt động thế nào và vì sao nó thay được nhiều biến đếm rời?

Mẫu đếm dùng một dòng duy nhất trong vòng lặp, kết hợp `getOrDefault` để lấy số đếm hiện tại hoặc 0 nếu khóa chưa có, cộng thêm 1 rồi `put` trở lại:

```java
for (String kq : ketQua) {
    dem.put(kq, dem.getOrDefault(kq, 0) + 1);
}
```

Với danh sách kết quả test, đoạn này cho ra map kiểu `{PASS=3, FAIL=2, BLOCKED=1}`. Ưu điểm là nó chạy với bất kỳ tập giá trị nào, kể cả những giá trị chưa biết trước như đếm bug theo severity hay theo người xử lý, thay vì phải khai báo sẵn từng biến đếm cho từng loại. Lưu ý khóa trong Map là duy nhất: `put` cùng một khóa lần nữa sẽ ghi đè giá trị cũ chứ không thêm khóa mới.

## HashMap, LinkedHashMap và TreeMap khác nhau ở điểm nào, và khi làm báo cáo nên chọn loại nào?

Cả ba cùng là Map nhưng khác nhau về thứ tự phần tử. `HashMap` không đảm bảo thứ tự nào cả, thứ tự in ra tùy thuộc nội bộ và không nên dựa vào dù trông có vẻ ổn định. `LinkedHashMap` giữ đúng thứ tự thêm vào, còn `TreeMap` sắp xếp theo khóa. Với báo cáo cần thứ tự ổn định giữa các lần chạy thì nên dùng LinkedHashMap hoặc TreeMap thay cho HashMap, nếu không báo cáo sẽ in ra thứ tự lộn xộn và có thể thay đổi khi dữ liệu khác đi, gây khó đọc và khó so sánh.

# Bài 4 — Set và equals/hashCode

## Set trong Java khác List ở những điểm nào và giá trị trả về của add() được tận dụng ra sao?
<!-- id: set-khac-list-o-nhung-diem-nao-va-gia-tri-tra-ve-cua-add-duoc-tan-dung-ra-sao -->

Set là tập hợp không chứa phần tử trùng lặp: thêm `"TC001"` hai lần thì `size()` vẫn chỉ đếm một lần cho giá trị đó. Method `add()` trả về boolean — `true` nếu phần tử là mới, `false` nếu đã có — nên mẫu kiểm tra trùng viết rất gọn: `if (!daXuLy.add(caseId))` nghĩa là case này đã chạy rồi. Set không có thứ tự vị trí nên không có `get(index)`. Ba loại thường gặp là HashSet (nhanh nhất, không thứ tự), LinkedHashSet (giữ thứ tự thêm vào) và TreeSet (sắp xếp). Một ứng dụng thực tế là lọc trùng danh sách case id hoặc tìm các id bị trùng trong file test case.

## Vì sao HashSet chứa các object tự viết lại cần equals và hashCode đúng, và cơ chế hai bước của nó là gì?

HashSet và HashMap hoạt động theo hai bước: trước tiên dùng `hashCode()` để xác định ô lưu trữ, rồi mới dùng `equals()` để so sánh trong ô đó. Nếu hai object bằng nhau theo `equals()` nhưng `hashCode()` khác nhau, chúng rơi vào hai ô khác nhau và `equals()` không bao giờ được gọi, dẫn tới việc bỏ object vào Set rồi `contains()` lại trả về false. Đó là lý do quy tắc "override equals thì phải override hashCode" tồn tại. Với class tự viết như Bug mà không override cả hai, hai object cùng id vẫn bị HashSet coi là khác nhau vì bản mặc định của equals chỉ so sánh địa chỉ; override đúng theo id thì Set mới nhận ra chúng là một.

# Bài 5 — Exception: cơ bản

## Cây phân loại exception trong Java có những nhánh nào quan trọng nhất đối với người làm automation?

Gốc là `Throwable`, tách thành `Error` và `Exception`. Nhánh Error là lỗi hệ thống không nên bắt, và đáng chú ý là `AssertionError` — chính là thứ TestNG/JUnit ném ra khi assert fail — thuộc nhánh Error chứ không phải Exception. Nhánh Exception gồm các checked exception như `IOException`, `InterruptedException` và nhánh `RuntimeException` là unchecked, chứa NullPointerException, IllegalArgumentException cùng toàn bộ exception của Selenium vì `WebDriverException` cũng thuộc nhánh này. Hai hệ quả thực tế: mọi exception của Selenium đều là unchecked nên gọi `findElement` không cần try/catch hay khai báo throws, và `catch (Exception e)` không bắt được assertion fail của TestNG.

## Checked exception và unchecked exception khác nhau thế nào về yêu cầu của compiler và về bản chất lỗi?

Checked exception bị compiler bắt buộc xử lý: hoặc bắt bằng try/catch tại chỗ, hoặc khai báo `throws` trong method, nếu không sẽ lỗi biên dịch. Unchecked exception thì compiler không quan tâm, không ai phải khai báo throws cho NullPointerException cả. Ý tưởng phía sau là checked dành cho những việc có thể thất bại vì lý do bên ngoài như file không tồn tại hay mạng đứt, buộc lập trình viên phải nghĩ tới từ trước; còn unchecked dành cho lỗi logic trong chính code của mình, mà cách sửa đúng là sửa code chứ không phải bắt exception.

## Khi bắt nhiều loại exception, thứ tự các khối catch phải tuân theo quy tắc nào, và finally có tính chất gì?

Các khối catch phải xếp từ cụ thể tới tổng quát, ví dụ `NoSuchElementException` trước `WebDriverException` rồi mới tới `Exception`. Đảo ngược thứ tự là lỗi biên dịch vì nhánh cha đã bắt hết mọi thứ thì nhánh con không bao giờ tới được. Khi nhiều loại exception được xử lý giống hệt nhau thì có thể gộp bằng multi-catch với dấu `|` giữa các loại. Còn khối `finally` luôn luôn chạy — kể cả khi có lệnh `return` trong try, kể cả khi exception không được bắt — nên nó dùng cho việc dọn dẹp như đóng file hay gọi `driver.quit()`. Một điều cấm kỵ liên quan là không bao giờ `return` trong finally, vì nó sẽ ăn mất return ở khối try.

# Bài 6 — throw và custom exception

## throw và throws khác nhau thế nào?

Hai từ này khác hẳn nhau dù viết gần giống. `throws` nằm ở phần khai báo method, là danh sách các checked exception mà method đó có thể ném ra cho bên gọi xử lý. `throw` là một câu lệnh nằm trong thân method, thực hiện việc ném một exception cụ thể ngay tại thời điểm đó, ví dụ `throw new IllegalArgumentException("Thời gian không thể âm: " + giay);` khi setter nhận giá trị âm. Chỉ checked exception mới cần khai báo trong `throws`; ném RuntimeException thì không cần khai báo gì. Nguyên tắc khi tự ném là thất bại sớm và thất bại rõ ràng: phát hiện dữ liệu sai thì dừng ngay tại đó, thay vì để nó đi tiếp và gây lỗi ở một chỗ hoàn toàn khác.

## Vì sao custom exception cho framework test nên extends RuntimeException, và khi bọc exception phải giữ lại thứ gì?

Custom exception thường được tạo bằng cách extends `RuntimeException` và có hai constructor: một constructor chỉ nhận message, và một constructor nhận cả message lẫn cause, cả hai đều gọi `super(...)`. Chọn unchecked là quyết định đúng cho framework test vì nếu locator sai thì test phải fail chứ không có cách xử lý nào cứu được, bắt buộc mọi lời gọi phải try/catch chỉ làm code rối thêm. Giá trị của custom exception là thông báo lỗi nói theo ngôn ngữ nghiệp vụ, ví dụ "Không tìm thấy nút Đăng nhập" hữu ích hơn nhiều so với thông báo locator thô của Selenium khi đọc log fail trên CI. Khi bọc một exception khác, bắt buộc truyền exception gốc làm tham số cause để stack trace vẫn hiện dòng `Caused by:`; bỏ nó đi là mất toàn bộ thông tin nguyên nhân gốc.

# Bài 7 — Exception của Selenium

## StaleElementReferenceException xảy ra theo cơ chế nào, và nguyên tắc phòng tránh là gì?

`findElement` trả về một tham chiếu tới một node cụ thể trong DOM. Nếu sau đó trang re-render — Ajax load lại bảng, React cập nhật state, form vẽ lại sau khi validate — node cũ bị thay bằng node mới, nhưng biến WebElement vẫn trỏ vào node cũ đã rời khỏi DOM, nên gọi method trên nó sẽ ném StaleElementReferenceException. Điểm gây bối rối là phần tử vẫn hiện trên màn hình trông y nguyên, nhưng đó thực chất là một node khác. Nguyên tắc phòng tránh là tìm element càng gần lúc dùng càng tốt: đừng lưu WebElement vào field, đừng cache rồi dùng lại sau khi trang thay đổi, mà tìm lại sau mỗi lần trang đổi. Trường hợp vòng lặp mà mỗi lần click làm bảng re-render thì phải lặp theo chỉ số và tìm lại danh sách ở mỗi vòng lặp.

## PageFactory xử lý việc tìm element theo cơ chế proxy nào, và @CacheLookup nguy hiểm ra sao?

Với PageFactory, field khai báo `@FindBy` không phải WebElement thật mà là một proxy trung gian. Lúc `PageFactory.initElements(driver, this)` chạy thì chưa có element nào được tìm cả; element chỉ được tìm khi bạn gọi method đầu tiên trên nó, nên lỗi không xuất hiện ở lúc khởi tạo mà xuất hiện muộn hơn ở dòng sử dụng. Mặc định proxy gọi lại findElement cho mỗi lần gọi method, nên nó luôn lấy node hiện tại của DOM và stale ít xảy ra hơn. Annotation `@CacheLookup` làm ngược lại: proxy nhớ element sau lần tìm đầu tiên và dùng lại mãi, nên chỉ cần trang re-render là gần như chắc chắn stale — chỉ nên dùng cho phần tử không bao giờ thay đổi như logo hay header tĩnh. Nếu gặp stale khó hiểu trong code PageFactory, `@CacheLookup` là nghi phạm số một cần kiểm tra.

## Vì sao Thread.sleep() bị coi là dấu hiệu xấu và explicit wait hơn nó ở những điểm nào?

`Thread.sleep(3000)` luôn chờ đủ 3 giây bất kể trang đã sẵn sàng hay chưa: chờ dư khi trang nhanh, nhân với hàng trăm test case là rất nhiều thời gian lãng phí, và vẫn chờ thiếu khi mạng chậm nên test vẫn flaky. Explicit wait bằng WebDriverWait chờ đúng một điều kiện cụ thể và đi tiếp ngay khi điều kiện đạt, ví dụ chờ element hiển thị với `ExpectedConditions.visibilityOf(...)`. Thêm nữa, Thread.sleep còn ném checked exception InterruptedException nên bản thân nó cũng làm code rối vì phải try/catch hoặc khai báo throws. Với PageFactory cần lưu ý chọn đúng họ method của ExpectedConditions: bản nhận WebElement như `visibilityOf(element)` dùng cho proxy, còn bản `visibilityOfElementLocated(By)` chỉ dùng khi có sẵn một By.

# Bài 8 — Nguyên tắc xử lý exception trong test

## Nguyên tắc gốc khi xử lý exception trong code test là gì, và những trường hợp nào catch mới hợp lý?

Nguyên tắc gốc là test fail thì phải fail: mục đích của test là phát hiện vấn đề, nên bắt exception rồi bỏ qua sẽ tạo ra test luôn pass kể cả khi chức năng hỏng, tệ hơn cả không có test vì nó tạo cảm giác an toàn giả. Catch chỉ hợp lý trong vài trường hợp cụ thể: retry một hành động không ổn định với số lần giới hạn và lần cuối vẫn ném exception ra; dọn dẹp trong teardown để lỗi khi đóng driver không che mất lỗi thật của test; hoặc bổ sung thêm thông tin ngữ cảnh rồi ném lại, giữ nguyên exception gốc làm cause. Riêng việc kiểm tra phần tử có tồn tại hay không thì không dùng catch mà dùng `findElements(...).isEmpty()`. Một bẫy liên quan là SoftAssert: nếu quên gọi `assertAll()` ở cuối thì test luôn pass dù các assert con đã fail, nên dòng đó là bắt buộc.
