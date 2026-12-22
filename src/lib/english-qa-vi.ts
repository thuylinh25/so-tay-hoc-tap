// Bản tiếng Việt của 60 câu hỏi–đáp kỹ thuật QA (ghép theo id với QA_ITEMS trong english-qa.ts).
export const QA_VI: Record<string, { q: string; a: string }> = {
  'qa-f01': {
    q: 'Severity và priority khác nhau như thế nào?',
    a: 'Severity là mức độ ảnh hưởng kỹ thuật của defect lên hệ thống — chức năng bị hỏng nghiêm trọng đến đâu. Priority là mức độ khẩn cấp về mặt nghiệp vụ của việc sửa — cần sửa sớm đến mức nào. Ví dụ, trang thanh toán bị crash là severity cao và priority cao, trong khi lỗi chính tả trên trang chủ có thể severity thấp nhưng priority cao nếu khách hàng rất dễ nhìn thấy. Là QA, tôi đánh giá severity, còn priority cuối cùng thường được quyết định cùng product owner.',
  },
  'qa-f02': {
    q: 'Verification và validation khác nhau như thế nào?',
    a: 'Verification kiểm tra xem chúng ta có đang làm sản phẩm đúng cách không — rà soát tài liệu, thiết kế và code theo specification mà không chạy phần mềm. Validation kiểm tra xem chúng ta có đang làm đúng sản phẩm không — thực sự chạy phần mềm để xem nó có đáp ứng nhu cầu người dùng hay không. Cách nhớ đơn giản của tôi là: verification hỏi "Chúng ta có đang làm đúng cách không?", còn validation hỏi "Chúng ta có đang làm đúng thứ cần làm không?"',
  },
  'qa-f03': {
    q: 'Hãy giải thích vòng đời kiểm thử phần mềm (STLC).',
    a: 'STLC có sáu giai đoạn chính: phân tích yêu cầu, lập kế hoạch test, thiết kế test case, chuẩn bị môi trường, thực thi test và kết thúc kiểm thử. Ở giai đoạn phân tích yêu cầu, chúng tôi nghiên cứu những gì cần test và sớm xác định các điểm chưa rõ. Sau đó, chúng tôi lập chiến lược, thiết kế test case, chuẩn bị môi trường và dữ liệu, thực thi test đồng thời ghi nhận defect, cuối cùng kết thúc chu kỳ bằng báo cáo tổng kết và bài học kinh nghiệm. Trong Agile, các giai đoạn này lặp lại ở quy mô nhỏ hơn trong mỗi sprint.',
  },
  'qa-f04': {
    q: 'Smoke testing và sanity testing khác nhau như thế nào?',
    a: 'Smoke testing là kiểm tra rộng nhưng nông để xem các chức năng chính của một build mới có hoạt động được hay không — nếu không đạt, chúng tôi từ chối build. Sanity testing hẹp và sâu hơn: sau một thay đổi nhỏ hoặc bản sửa, chúng tôi kiểm tra khu vực cụ thể đó có hoạt động và không làm hỏng những phần liên quan trực tiếp hay không. Vì vậy, smoke testing trả lời câu hỏi "Build đã đủ ổn định để test chưa?", còn sanity testing trả lời "Bản sửa cụ thể này có hợp lý không?". Trong thực tế, team tôi chạy smoke test tự động trên mọi build và kiểm tra sanity sau các hotfix.',
  },
  'qa-f05': {
    q: 'Regression testing và retesting khác nhau như thế nào?',
    a: 'Retesting là chạy lại chính các test case đã fail sau khi defect được sửa để xác nhận bản sửa hoạt động. Regression testing rộng hơn: chúng tôi chạy lại các test trước đó đã pass ở những khu vực có thể bị ảnh hưởng bởi thay đổi, để bảo đảm không có phần nào khác bị hỏng. Retesting tập trung vào chính defect; regression tập trung vào tác động xung quanh nó. Trong các dự án của tôi, retesting được làm thủ công và có trọng tâm, còn regression phần lớn được tự động hóa.',
  },
  'qa-f06': {
    q: 'Hãy mô tả vòng đời của defect.',
    a: 'Defect bắt đầu ở trạng thái New khi tester ghi nhận. Sau đó nó được Assigned cho developer, người này chuyển sang Open khi đang xử lý. Sau khi sửa, defect chuyển thành Fixed và tester retest: nếu pass, nó thành Verified rồi Closed; nếu không, nó được Reopened. Defect cũng có thể bị Deferred sang release sau, Rejected nếu không phải vấn đề hợp lệ, hoặc đánh dấu Duplicate của một ticket khác. Việc chuyển trạng thái rõ ràng giúp cả team thống nhất về những gì thực sự đã hoàn thành.',
  },
  'qa-f07': {
    q: 'Entry criteria và exit criteria trong kiểm thử là gì?',
    a: 'Entry criteria là các điều kiện phải đáp ứng trước khi có thể bắt đầu test — ví dụ yêu cầu đã được rà soát, môi trường test đã sẵn sàng và build đã pass smoke test. Exit criteria xác định khi nào kiểm thử được coi là hoàn thành — ví dụ mọi test case priority cao đã được thực thi, tỷ lệ pass trên 95 phần trăm và không còn defect critical nào đang mở. Có cả hai trong test plan sẽ tránh bắt đầu quá sớm và dừng lại dựa trên cảm tính.',
  },
  'qa-f08': {
    q: 'Black-box, white-box và grey-box testing khác nhau như thế nào?',
    a: 'Trong black-box testing, chúng tôi kiểm tra chức năng mà không biết code bên trong, tập trung vào đầu vào và đầu ra. Trong white-box testing, chúng tôi biết cấu trúc code và thiết kế test quanh các đường đi, nhánh và câu lệnh — việc này thường do developer thực hiện bằng unit test. Grey-box nằm ở giữa: tester có hiểu biết một phần, chẳng hạn quyền truy cập database hoặc API contract; đó chính là cách tôi thường làm khi kiểm tra dữ liệu trực tiếp bằng SQL trong lúc test UI như một người dùng.',
  },
  'qa-f09': {
    q: 'Exploratory testing là gì và bạn sử dụng nó khi nào?',
    a: 'Exploratory testing là quá trình đồng thời tìm hiểu, thiết kế test và thực thi — tester tự do khám phá hệ thống thay vì làm theo các bước viết sẵn. Tôi dùng nó khi yêu cầu chưa rõ, thời gian ít, hoặc một khu vực còn mới và có rủi ro cao. Để vẫn có cấu trúc, tôi làm việc theo các phiên có giới hạn thời gian kèm charter, ví dụ "Khám phá checkout với dữ liệu thanh toán không hợp lệ trong 90 phút". Cách này thường phát hiện những defect mà scripted test bỏ sót, và sau đó tôi chuyển các phát hiện quan trọng thành regression test case.',
  },
  'qa-f10': {
    q: 'Một test plan tốt nên chứa những gì?',
    a: 'Test plan tốt bao gồm phạm vi — những gì sẽ và sẽ không được test — cách tiếp cận và các loại kiểm thử, entry và exit criteria, môi trường và dữ liệu test cần thiết, nguồn lực và trách nhiệm, lịch trình, cùng các rủi ro và kế hoạch giảm thiểu. Nó cũng nên xác định các sản phẩm bàn giao như báo cáo tổng kết test và quy trình quản lý defect. Tôi giữ nó là tài liệu sống: ngắn gọn, cập nhật mỗi release và thực sự được team đọc — không phải một file năm mươi trang không ai mở.',
  },
  'qa-d01': {
    q: 'Bạn sẽ test một trang đăng nhập như thế nào?',
    a: 'Tôi bắt đầu với happy path: username và password hợp lệ giúp người dùng đăng nhập và đến đúng trang. Sau đó tôi bao phủ các trường hợp negative — sai password, để trống trường, email chưa đăng ký — và kiểm tra thông báo lỗi rõ ràng, không tiết lộ phần nào sai. Tiếp theo, tôi test boundary và bảo mật: che password, các nỗ lực SQL injection, khóa do brute-force sau nhiều lần thất bại và session timeout. Cuối cùng, tôi kiểm tra khả năng sử dụng và tương thích: thứ tự tab, phím Enter, hành vi remember-me và bố cục trên trình duyệt di động.',
  },
  'qa-d02': {
    q: 'Bạn quyết định test những gì khi không có thời gian test mọi thứ?',
    a: 'Tôi dùng risk-based testing. Trước tiên, tôi xác định các khu vực có tác động nghiệp vụ cao nhất và khả năng fail cao nhất — thường là luồng tiền như thanh toán, các hành trình người dùng cốt lõi và code mới thay đổi. Những khu vực đó được test trước và sâu nhất. Sau đó tôi trao đổi rõ với stakeholder về những gì sẽ không được test và rủi ro của việc đó, để quyết định được chia sẻ và ghi lại. Trong một release, cách này giúp chúng tôi cắt phạm vi test 40 phần trăm mà vẫn phát hiện mọi vấn đề critical trước production.',
  },
  'qa-d03': {
    q: 'Bạn dùng những kỹ thuật nào để thiết kế test case?',
    a: 'Tôi chủ yếu dùng equivalence partitioning để nhóm các đầu vào có hành vi giống nhau, và boundary value analysis vì defect thường tập trung ở các điểm biên — ví dụ trường chấp nhận từ 1 đến 100 ký tự sẽ được test tại 0, 1, 100 và 101. Với business rule phức tạp, tôi dùng decision table; với workflow, tôi dùng state transition testing. Kết hợp các kỹ thuật này cho coverage mạnh với số test case ít hơn nhiều so với test ngẫu nhiên.',
  },
  'qa-d04': {
    q: 'Bạn test một tính năng như thế nào khi yêu cầu chưa rõ hoặc bị thiếu?',
    a: 'Trước tiên, tôi đặt câu hỏi sớm và ghi lại các giả định của mình để team có thể sửa nếu sai. Tôi tìm mọi nguồn sẵn có: mockup thiết kế, tính năng tương tự trong sản phẩm, hành vi của đối thủ và tài liệu API. Sau đó tôi test bằng các phiên exploratory tập trung vào những giả định rủi ro nhất, đồng thời tạo defect hoặc ticket làm rõ cho bất cứ điều gì mơ hồ. Tôi không bao giờ lặng lẽ đoán kết quả mong đợi — một giả định không được ghi lại mà hóa ra sai sẽ đắt hơn nhiều về sau.',
  },
  'qa-d05': {
    q: 'Test strategy là gì và khác test plan như thế nào?',
    a: 'Test strategy là tài liệu cấp cao, thường ở cấp tổ chức hoặc sản phẩm: nó xác định cách tiếp cận tổng thể về chất lượng — các loại kiểm thử chúng tôi thực hiện, công cụ được chuẩn hóa, môi trường và cách đo chất lượng. Test plan dành riêng cho một dự án hoặc release: phạm vi, lịch trình, nguồn lực, entry và exit criteria. Tôi coi strategy là playbook và plan là lịch thi đấu. Là senior QA, tôi đã chịu trách nhiệm strategy cho sản phẩm của mình và viết plan cho từng release.',
  },
  'qa-d06': {
    q: 'Bạn ước lượng công sức kiểm thử như thế nào?',
    a: 'Tôi chia công việc thành từng phần: phân tích yêu cầu, thiết kế test, chuẩn bị môi trường và dữ liệu, thực thi, regression và báo cáo. Với mỗi phần, tôi ước lượng dựa trên quy mô, độ phức tạp của tính năng và dữ liệu lịch sử từ các công việc tương tự. Tôi cộng thêm khoảng dự phòng cho retest defect và sự cố môi trường, hai bất ngờ phổ biến nhất. Sau đó tôi theo dõi ước lượng so với thời gian thực tế và điều chỉnh mô hình — các ước lượng của tôi đã chính xác trong khoảng 15 phần trăm.',
  },
  'qa-d07': {
    q: 'Bạn sẽ test một tính năng thanh toán end to end như thế nào?',
    a: 'Tôi bắt đầu với happy path: thanh toán thành công bằng từng phương thức được hỗ trợ, kiểm tra xác nhận, trạng thái đơn hàng và dữ liệu trong database. Sau đó là các đường negative: thẻ bị từ chối, số dư không đủ, thẻ hết hạn và timeout mạng giữa lúc thanh toán — bảo đảm không thể bị trừ tiền hai lần. Tôi test idempotency bằng cách gửi cùng một thanh toán hai lần, kiểm tra hoàn tiền và hoàn một phần, đồng thời đối chiếu số tiền bằng SQL với bảng transactions. Cuối cùng, tôi phối hợp với sandbox của payment gateway và test webhook callback, vì thông báo bất đồng bộ là nơi bug thanh toán thường ẩn náu.',
  },
  'qa-d08': {
    q: 'Risk-based testing là gì? Hãy cho một ví dụ.',
    a: 'Risk-based testing nghĩa là ưu tiên công sức test theo tích của tác động và xác suất: điều gì sẽ gây hại lớn nhất cho doanh nghiệp nếu fail, và khả năng nó fail cao đến đâu. Với một release thương mại điện tử, thanh toán thất bại có tác động rất lớn, còn checkout được thiết kế lại có xác suất defect cao, nên nó được test sâu nhất. Một báo cáo admin hiếm khi dùng có tác động thấp hơn, nên được kiểm tra nhẹ hơn. Điểm quan trọng là thứ tự ưu tiên phải rõ ràng và được thống nhất với stakeholder, không chỉ là cảm tính của tester.',
  },
  'qa-d09': {
    q: 'Bạn xử lý việc kiểm thử như thế nào khi deadline rất gấp?',
    a: 'Trước tiên tôi bảo vệ các critical path: những luồng doanh nghiệp không thể để hỏng. Tôi đánh giá rủi ro cùng product owner và thống nhất phạm vi rút gọn bằng văn bản, để mọi người biết phần nào chưa được bao phủ. Tôi làm song song khi có thể — ví dụ test trên staging trong lúc automation chạy regression suite. Và tôi duy trì báo cáo trạng thái ngắn gọn, trung thực hai lần mỗi ngày để không có bất ngờ ở deadline. Điều tôi không bao giờ làm là lặng lẽ bỏ qua kiểm thử rồi chỉ hy vọng.',
  },
  'qa-d10': {
    q: 'Điều gì tạo nên một bug report tốt?',
    a: 'Bug report tốt giúp developer tái hiện vấn đề mà không cần hỏi tester bất cứ điều gì. Nó có tiêu đề rõ ràng gồm khu vực và triệu chứng, môi trường và số build, các bước tái hiện chính xác, kết quả mong đợi so với kết quả thực tế, cùng bằng chứng như screenshot, video hoặc log. Tôi cũng bổ sung tần suất xảy ra và đánh giá severity ban đầu. Khi báo cáo của tôi theo định dạng này, developer sửa vấn đề nhanh hơn và gần như không bao giờ trả ticket lại để xin thêm thông tin.',
  },
  'qa-a01': {
    q: 'Bạn thiết kế một automation framework như thế nào?',
    a: 'Tôi xây dựng theo các lớp: lớp core gồm thiết lập driver, cấu hình và báo cáo; lớp page hoặc component ẩn cấu trúc UI; lớp test data; và chính các test, được viết bằng ngôn ngữ nghiệp vụ. Tôi dùng Page Object Model để khi UI thay đổi, tôi sửa một nơi thay vì năm mươi test. Framework đọc cấu hình từ file môi trường, hỗ trợ chạy song song và tạo báo cáo dễ đọc kèm screenshot khi fail. Quan trọng nhất, nó được coi như một sản phẩm: được review code, quản lý phiên bản và refactor thường xuyên.',
  },
  'qa-a02': {
    q: 'Bạn nên tự động hóa những gì và không nên tự động hóa những gì?',
    a: 'Ứng viên tốt là các luồng ổn định, lặp lại và có giá trị cao: smoke test, regression của các hành trình cốt lõi và những kiểm tra nhiều dữ liệu gây tốn công khi làm thủ công. Tôi tránh tự động hóa tính năng vẫn thay đổi mỗi sprint, kiểm tra chỉ làm một lần và những test cần phán đoán của con người như thiết kế trực quan hay khả năng sử dụng. Một quy tắc đơn giản tôi dùng là: nếu một test sẽ chạy ít nhất năm lần và khu vực đó ổn định, automation thường đáng đầu tư. Ngược lại, exploratory testing thủ công mang lại nhiều giá trị hơn.',
  },
  'qa-a03': {
    q: 'Bạn xử lý flaky test như thế nào?',
    a: 'Trước tiên, tôi coi flakiness là defect của test suite, không phải thứ có thể bỏ qua — một suite không ai tin thì vô dụng. Tôi theo dõi flaky test trên dashboard để những test tệ nhất được nhìn thấy rõ. Nguyên nhân phổ biến là wait kém, dữ liệu test dùng chung và các test phụ thuộc lẫn nhau, vì vậy tôi sửa bằng explicit wait đúng cách, dữ liệu riêng cho từng test và thiết kế test độc lập. Nếu một test không thể ổn định nhanh, tôi quarantine nó kèm ticket để nó ngừng chặn pipeline trong lúc chúng tôi sửa triệt để.',
  },
  'qa-a04': {
    q: 'Vì sao bạn thích Playwright hơn Selenium — hoặc ngược lại?',
    a: 'Tôi đã dùng cả hai. Playwright là lựa chọn mặc định của tôi cho dự án mới: nó có auto-waiting tích hợp, chạy song song nhanh, debugger và trace viewer tốt, đồng thời xử lý tốt web app hiện đại và nhiều browser context. Selenium có hệ sinh thái lớn hơn, hỗ trợ nhiều ngôn ngữ và trình duyệt hơn, và nhiều công ty đã có Selenium suite lớn không đáng viết lại. Vì vậy câu trả lời của tôi phụ thuộc vào bối cảnh: kiểm thử web greenfield thì tôi chọn Playwright; Selenium grid hiện có đã trưởng thành thì tôi cải thiện nó thay vì migrate theo trào lưu.',
  },
  'qa-a05': {
    q: 'Page Object Model là gì?',
    a: 'Page Object Model là design pattern trong đó mỗi page hoặc component của ứng dụng được biểu diễn bằng một class cung cấp các element và action của nó. Test gọi các method có ý nghĩa như loginPage.loginAs(user) thay vì trực tiếp xử lý locator. Lợi ích là khả năng bảo trì: nếu locator của một nút thay đổi, tôi cập nhật một class và mọi test dùng nó vẫn hoạt động. Trong các suite lớn hơn, tôi phát triển nó thành các component object nhỏ hơn, vì page class khổng lồ trở nên khó bảo trì.',
  },
  'qa-a06': {
    q: 'Bạn tích hợp automated test vào CI/CD như thế nào?',
    a: 'Với mỗi pull request, chúng tôi chạy unit test và một smoke suite nhanh — nếu chúng fail, việc merge bị chặn. Regression suite đầy đủ chạy hằng đêm và trên release branch, theo cách song song, nên hoàn thành trong khoảng hai mươi phút. Kết quả được công bố thành báo cáo và gửi tới kênh của team, còn các failure tạo nhiệm vụ điều tra ngay trong buổi sáng. Nguyên tắc là phản hồi nhanh: developer biết về lỗi trong vài phút đối với kiểm tra critical, không phải vài ngày sau từ báo cáo QA.',
  },
  'qa-a07': {
    q: 'Bạn xử lý test data trong automation như thế nào?',
    a: 'Test nên tự tạo dữ liệu của mình và không phụ thuộc vào bản ghi dùng chung có sẵn — đó là quy tắc ngăn ngừa phần lớn flakiness. Tôi dùng API call hoặc seed database để thiết lập dữ liệu nhanh thay vì click qua UI, và mỗi test có dữ liệu duy nhất, thường kèm hậu tố ngẫu nhiên, để các lần chạy song song không bao giờ xung đột. Để dọn dẹp, test xóa những gì nó đã tạo và môi trường được làm mới thường xuyên. Dữ liệu nhạy cảm không bao giờ là dữ liệu khách hàng thật; chúng tôi tạo dữ liệu tổng hợp có hành vi tương tự.',
  },
  'qa-a08': {
    q: 'Bạn xử lý dynamic element và wait như thế nào?',
    a: 'Tôi tránh hoàn toàn fixed sleep — chúng khiến test chậm mà vẫn flaky. Các framework hiện đại như Playwright tự động chờ element có thể tương tác, và với phần còn lại tôi dùng explicit wait theo điều kiện có ý nghĩa: element trở nên visible, một network request hoàn thành hoặc URL thay đổi. Tôi cũng ưu tiên locator ổn định — role, label và test ID thống nhất với developer — hơn XPath dễ vỡ dựa trên bố cục. Nếu một element thực sự khó tiếp cận, tôi nêu nó là vấn đề testability, vì khó tự động hóa thường cũng đồng nghĩa khó sử dụng.',
  },
  'qa-a09': {
    q: 'Bạn đo ROI của test automation như thế nào?',
    a: 'Tôi so sánh chi phí xây dựng và bảo trì suite với công sức thủ công mà nó thay thế và chi phí của những defect nó phát hiện sớm. Một cách nhìn đơn giản: nếu một chu kỳ regression mất hai ngày thủ công và ba giờ tự động, đồng thời chúng tôi release mỗi hai tuần, thời gian tiết kiệm được rất dễ tính. Tôi cũng tính defect thoát ra ở khu vực đã tự động hóa so với khu vực thủ công. Tôi báo cáo các con số này cho ban quản lý mỗi quý, vì automation không chứng minh được giá trị thường sẽ mất ngân sách bảo trì.',
  },
  'qa-a10': {
    q: 'Bạn giữ một automation suite dễ bảo trì như thế nào khi nó lớn lên?',
    a: 'Ba điều quan trọng nhất: test dễ đọc được viết bằng ngôn ngữ nghiệp vụ, các component nhỏ có thể tái sử dụng thay vì sao chép bước, và refactor thường xuyên được coi là công việc có kế hoạch chứ không phải xa xỉ. Chúng tôi review automation code như production code, loại bỏ test không còn bảo vệ điều gì có giá trị và giữ quy ước đặt tên để bất kỳ ai cũng tìm được test từ một yêu cầu. Tôi cũng theo dõi các chỉ số sức khỏe của suite — thời lượng, tỷ lệ flaky và nguyên nhân failure — trên dashboard mà cả team đều thấy.',
  },
  'qa-a11': {
    q: 'Data-driven testing là gì?',
    a: 'Data-driven testing nghĩa là cùng một logic test chạy với nhiều bộ dữ liệu đầu vào khác nhau, thường đọc từ file, bảng hoặc fixture được tạo ra. Nó hoàn hảo cho các quy tắc validation — ví dụ test trường coupon với hai mươi mã hợp lệ và không hợp lệ bằng một test thay vì hai mươi test riêng. Kỷ luật quan trọng là giữ dữ liệu dễ đọc và đặt kết quả mong đợi cạnh mỗi hàng, để failure cho thấy ngay bộ dữ liệu nào bị hỏng.',
  },
  'qa-a12': {
    q: 'Bạn chạy automated test song song như thế nào?',
    a: 'Trước tiên, các test phải độc lập: không dùng chung account, không dùng chung dữ liệu, không giả định thứ tự. Sau đó framework có thể chia test cho các worker hoặc máy — Playwright làm việc này nguyên bản, còn trong CI tôi shard suite qua nhiều job. Tôi cũng giữ từng test ngắn, vì một test mười phút sẽ thành nút thắt bất kể tôi thêm bao nhiêu worker. Với thiết lập này, regression đầy đủ của chúng tôi giảm từ ba giờ xuống khoảng hai mươi phút.',
  },
  'qa-p01': {
    q: 'API testing khác UI testing như thế nào?',
    a: 'API testing xác thực business logic trực tiếp ở tầng service, không cần giao diện người dùng. Nó nhanh hơn, ổn định hơn và có thể chạy sớm hơn nhiều — ngay cả trước khi UI tồn tại. UI testing kiểm tra toàn bộ trải nghiệm người dùng nhưng chậm và dễ vỡ hơn. Trong test pyramid lành mạnh, hầu hết kiểm tra logic nằm ở tầng API, còn tầng UI giữ một tập nhỏ hơn các hành trình end-to-end. Tôi dùng API test nhiều cho validation dữ liệu với các tổ hợp đầu vào khác nhau mà nếu qua UI sẽ rất vất vả.',
  },
  'qa-p02': {
    q: 'Bạn kiểm tra những HTTP status code nào thường xuyên nhất trong API testing?',
    a: 'Với đường thành công: 200 cho GET hoặc update thành công, 201 cho tạo resource và 204 cho xóa thành công không có nội dung. Với lỗi client: 400 cho đầu vào không hợp lệ, 401 cho thiếu authentication, 403 cho đã xác thực nhưng không có quyền, 404 cho resource không tồn tại và 409 cho xung đột như tạo trùng. Còn 500 không bao giờ nên xuất hiện trong kiểm thử thông thường — khi nó xuất hiện, tôi kiểm tra server log và tạo defect kèm request gây ra nó.',
  },
  'qa-p03': {
    q: 'Bạn test authentication và authorization của API như thế nào?',
    a: 'Với authentication, tôi test token hợp lệ và không hợp lệ, token hết hạn và không có token — mỗi trường hợp phải cho status code đúng. Với authorization, tôi dùng account có vai trò khác nhau và xác minh người dùng thường không thể truy cập endpoint admin hoặc dữ liệu của người dùng khác bằng cách đổi ID trong URL. Kiểm tra cuối cùng đó, insecure direct object reference, là một trong những bug bảo mật thực tế phổ biến nhất tôi phát hiện. Tôi cũng xác minh token bị từ chối sau khi logout hoặc đổi password.',
  },
  'qa-p04': {
    q: 'Bạn chạy những negative test nào trên API?',
    a: 'Tôi gửi thiếu trường bắt buộc, sai kiểu dữ liệu, giá trị vượt boundary và JSON không đúng định dạng — API nên trả về response 400 gọn gàng, không bao giờ là 500. Tôi test với body rỗng, chuỗi rất dài và ký tự đặc biệt để thăm dò validation và an toàn injection. Tôi cũng kiểm tra hành vi với HTTP method sai và content type không được hỗ trợ. API được xây dựng tốt sẽ fail một cách nhẹ nhàng và nhất quán, và negative testing là cách chúng ta chứng minh điều đó.',
  },
  'qa-p05': {
    q: 'Contract testing là gì và vì sao nó quan trọng?',
    a: 'Contract testing xác minh consumer và provider của một API thống nhất về hình dạng giao tiếp — endpoint, trường và kiểu dữ liệu — mà không cần môi trường tích hợp đầy đủ. Nó quan trọng trong microservices, nơi một team thay đổi một trường có thể lặng lẽ làm hỏng năm team khác. Với công cụ như Pact, consumer ghi lại kỳ vọng của mình và provider xác minh chúng trong CI, nên thay đổi gây vỡ được phát hiện trong vài phút thay vì trong giai đoạn tích hợp đau đớn.',
  },
  'qa-p06': {
    q: 'Bạn dùng công cụ nào cho API testing?',
    a: 'Để khám phá và kiểm tra nhanh, tôi dùng Postman — nó nhanh khi xây dựng request và chia sẻ collection với team. Với regression tự động, tôi thích test dựa trên code: REST Assured trong dự án Java hoặc API testing của Playwright trong dự án TypeScript, vì chúng nằm cùng repository và CI với UI test. Tôi xác thực response bằng kiểm tra JSON schema và kiểm tra dữ liệu kết quả trong database bằng SQL khi business logic phức tạp.',
  },
  'qa-p07': {
    q: 'Idempotency là gì và bạn test nó như thế nào?',
    a: 'Một thao tác có tính idempotent nếu gọi nhiều lần vẫn có cùng tác động như gọi một lần. GET, PUT và DELETE nên idempotent; POST thường không, đó là lý do payment API dùng idempotency key. Để test, tôi gửi cùng một request nhiều lần và xác minh trạng thái hệ thống không thay đổi sau lần gọi đầu tiên — ví dụ retry một yêu cầu thanh toán không bao giờ được tạo hai khoản trừ tiền. Điều này rất quan trọng trong hệ thống thực vì mạng có thể fail và client tự động retry.',
  },
  'qa-p08': {
    q: 'Bạn test một API có pagination và filtering như thế nào?',
    a: 'Tôi xác minh những điều cơ bản trước: page size được tôn trọng, các page không chồng lấp và không bản ghi nào bị bỏ qua giữa các page. Sau đó tôi test giá trị biên — page zero, page vượt quá page cuối và page size lớn hơn tổng số bản ghi. Với filtering, tôi kết hợp nhiều filter, dùng giá trị không khớp gì cả và kiểm tra tổng số lượng trong response khớp với dữ liệu đã lọc. Cuối cùng, tôi xác minh thứ tự sắp xếp ổn định qua các page, vì sắp xếp không ổn định khiến bản ghi xuất hiện hai lần hoặc biến mất.',
  },
  'qa-l01': {
    q: 'Bạn làm gì khi developer từ chối bug của bạn?',
    a: 'Trước tiên, tôi giữ bình tĩnh và coi đó là cuộc thảo luận về bằng chứng, không phải xung đột cá nhân. Tôi tái hiện vấn đề trực tiếp, trình bày các bước, log và tác động lên người dùng, đồng thời kiểm tra lại yêu cầu để chắc chắn mình đúng. Nếu chính yêu cầu mơ hồ, tôi mời product owner quyết định và ghi lại quyết định trên ticket. Theo kinh nghiệm của tôi, hầu hết lần từ chối là hiểu lầm về hành vi mong đợi — và bằng chứng rõ ràng sẽ giải quyết nhanh chóng.',
  },
  'qa-l02': {
    q: 'Hãy kể về một lần bạn phản đối một release.',
    a: 'Hai ngày trước một release lớn, regression của chúng tôi phát hiện bug thanh toán làm thất bại khoảng hai mươi phần trăm giao dịch khi tải cao. Phía nghiệp vụ vẫn muốn phát hành. Tôi trình bày dữ liệu rõ ràng: tỷ lệ thất bại, tác động doanh thu ước tính và việc bản sửa chỉ cần một ngày cộng retest. Release bị hoãn hai ngày, bản sửa được đưa vào và chúng tôi phát hành với sự tự tin. Tôi học được rằng stakeholder chấp nhận phản đối khi QA đưa ra con số và lựa chọn, không chỉ một câu "không".',
  },
  'qa-l03': {
    q: 'Bạn hướng dẫn các junior QA engineer như thế nào?',
    a: 'Tôi bắt đầu bằng việc làm cùng: chúng tôi test cùng nhau và tôi nói to suy nghĩ của mình — cách tôi chọn scenario và nhận diện rủi ro. Sau đó tôi review test case và bug report của họ với phản hồi cụ thể, tử tế, rồi dần giao cho họ khu vực riêng để chịu trách nhiệm. Tôi cũng đặt mục tiêu nhỏ, như tự động hóa test đầu tiên hoặc dẫn dắt một chu kỳ test cho release nhỏ. Hai junior tôi hướng dẫn giờ tự vận hành khu vực sản phẩm của mình, điều tôi coi là một trong những kết quả tốt nhất của mình với vai trò senior.',
  },
  'qa-l04': {
    q: 'Bạn theo dõi những chỉ số chất lượng nào?',
    a: 'Tôi theo dõi defect leakage — bao nhiêu defect đến production so với số được phát hiện trước release — vì nó đo hiệu quả thực sự. Tôi cũng theo dõi automation coverage của regression suite, tỷ lệ flaky test và thời gian trung bình từ bug report đến bản sửa đã xác minh. Với phía nghiệp vụ, tôi chuyển các chỉ số này thành mức độ tự tin khi release: ví dụ "defect thoát ra giảm 40 phần trăm trong quý này". Chỉ số chỉ hữu ích nếu chúng thay đổi quyết định, vì vậy tôi review chúng cùng team mỗi sprint và chọn một cải tiến tại một thời điểm.',
  },
  'qa-l05': {
    q: '"Shift left" trong thực tế nghĩa là gì?',
    a: 'Shift left nghĩa là chuyển các hoạt động chất lượng sớm hơn trong quá trình phát triển, nơi defect rẻ nhất để sửa. Trong thực tế, team QA của tôi tham gia review yêu cầu và thảo luận thiết kế, đặt câu hỏi về testability trước khi có bất kỳ code nào và thống nhất acceptance criteria kèm ví dụ. Developer viết unit test, còn API test sẵn sàng khi endpoint sẵn sàng. Kết quả không chỉ là ít bug hơn — mà là ít tính năng sai được xây dựng hơn, vì hiểu lầm được phát hiện khi chúng vẫn chỉ là câu chữ trong tài liệu.',
  },
  'qa-l06': {
    q: 'Bạn quyết định một release đã sẵn sàng như thế nào — quyết định sign-off?',
    a: 'Tôi dựa sign-off vào exit criteria đã thống nhất trong test plan: các test theo kế hoạch đã thực thi, tỷ lệ pass và tình trạng defect đang mở. Sau đó tôi viết báo cáo chất lượng rõ ràng: những gì đã test, những gì chưa test và vì sao, các rủi ro còn lại và khuyến nghị của tôi. Nếu defect critical vẫn còn mở, tôi khuyến nghị không release nhưng trình bày rủi ro bằng ngôn ngữ nghiệp vụ để ban quản lý có thể quyết định sáng suốt nếu họ chọn ghi đè. Quyết định cuối cùng có thể là của họ, nhưng nó không bao giờ là bất ngờ.',
  },
  'qa-l07': {
    q: 'Bạn cải thiện một quy trình kiểm thử đang không hiệu quả như thế nào?',
    a: 'Tôi bắt đầu bằng việc tìm điểm đau lớn nhất bằng dữ liệu: defect thoát ra ở đâu, team chờ ở đâu, điều gì lặp lại mỗi release. Sau đó tôi thay đổi một thứ tại một thời điểm với mục tiêu rõ ràng — ví dụ thêm smoke suite vào CI khi build liên tục đến trong tình trạng hỏng. Tôi thử nghiệm thay đổi trên một team hoặc một release, đo lường nó, rồi mới triển khai rộng. Thay đổi quy trình kiểu big-bang thường thất bại; cải tiến nhỏ, đã được chứng minh mới bền vững. Ở vai trò trước, cách này giúp chúng tôi cắt thời gian regression từ hai ngày xuống ba giờ trong hai quý.',
  },
  'qa-l08': {
    q: 'Với vai trò QA lead, bạn làm việc với product owner và developer như thế nào?',
    a: 'Với product owner, tôi tập trung vào sự rõ ràng: tham gia refinement sớm, yêu cầu acceptance criteria bằng ví dụ cụ thể và cảnh báo yêu cầu rủi ro hoặc không thể test trước khi phát triển bắt đầu. Với developer, tôi tập trung vào quan hệ đối tác: chia sẻ ý tưởng test, thống nhất test ID và API contract, review công việc của nhau. Tôi cũng tổ chức buổi đồng bộ chất lượng ngắn hằng tuần để cùng xem xu hướng defect. Chất lượng cải thiện nhanh nhất khi QA là cộng sự từ ngày đầu tiên, không phải người kiểm tra ở cuối.',
  },
  'qa-l09': {
    q: 'Hãy kể về một sự cố production critical mà bạn từng tham gia xử lý.',
    a: 'Một release từng làm hỏng checkout đối với người dùng có địa chỉ đã lưu — khoảng mười phần trăm đơn hàng của chúng tôi. Tôi tái hiện nó trong ba mươi phút bằng production log và tài khoản test, xác nhận nguyên nhân là data migration, và chúng tôi rollback trước giờ cao điểm. Sau đó, tôi dẫn dắt việc theo dõi: chúng tôi thêm scenario còn thiếu vào regression suite, thêm checklist migration và giới thiệu canary release cho thay đổi checkout. Sự cố rất đau, nhưng mỗi sự cố nên khiến quy trình mạnh hơn.',
  },
  'qa-l10': {
    q: 'Bạn ưu tiên như thế nào khi mọi thứ đều khẩn cấp?',
    a: 'Tôi quay lại rủi ro và tác động nghiệp vụ, đồng thời làm cho các đánh đổi trở nên rõ ràng. Tôi liệt kê các công việc cạnh tranh, ước lượng rủi ro khi trì hoãn từng việc và thống nhất thứ tự với quản lý hoặc product owner — bằng văn bản. Sau đó tôi bảo vệ sự tập trung: mỗi người một việc lớn tại một thời điểm, vì chuyển đổi liên tục phá hủy nhiều thời gian hơn bất kỳ công việc đơn lẻ nào. Nếu khối lượng vẫn không thể thực hiện, tôi nói sớm kèm các lựa chọn, ví dụ giảm phạm vi hoặc thêm người review, thay vì lặng lẽ thất bại ở deadline.',
  },
  'qa-l11': {
    q: 'Bạn góp ý như thế nào cho thành viên team có công việc yếu?',
    a: 'Tôi góp ý riêng tư, kịp thời và về công việc — không bao giờ về con người. Tôi dùng ví dụ cụ thể: "Trong ba bug report này, các bước bị thiếu nên developer phải quay lại hỏi bạn; chúng ta hãy thêm template." Sau đó chúng tôi thống nhất một cải tiến cụ thể và tôi kiểm tra lại sau để ghi nhận tiến bộ. Hầu hết vấn đề chất lượng trong team là vấn đề quy trình hoặc sự rõ ràng, vì vậy tôi cũng tự hỏi liệu hướng dẫn của tôi hay template của chúng tôi đã khiến họ gặp khó trước hay không.',
  },
  'qa-l12': {
    q: 'Vì sao chúng tôi nên tuyển bạn cho vị trí Senior QA này?',
    a: 'Vì tôi kết hợp kiểm thử thực hành sâu với thói quen của một lead. Tôi có thể thiết kế test strategy, xây dựng automation framework và vẫn nhảy vào exploratory testing khi release gặp rủi ro. Kết quả của tôi đo lường được: thời gian regression giảm từ hai ngày xuống ba giờ, defect thoát ra giảm 40 phần trăm và hai tester junior được hướng dẫn thành người chịu trách nhiệm độc lập. Và tôi truyền đạt chất lượng bằng ngôn ngữ nghiệp vụ, điều biến QA từ trung tâm chi phí thành đối tác mà team tin cậy.',
  },
  'qa-t01': {
    q: 'Bạn dùng SQL trong công việc kiểm thử như thế nào?',
    a: 'Tôi dùng SQL theo ba cách: chuẩn bị và xác minh test data, xác thực ứng dụng đã ghi đúng giá trị — ví dụ kiểm tra tổng đơn hàng và trạng thái sau thanh toán — và điều tra bug bằng cách so sánh database chứa gì với UI hiển thị gì. Tôi viết join, aggregation và subquery thoải mái; chẳng hạn tìm mức lương cao thứ hai theo từng phòng ban là query kinh điển tôi có thể viết ngay tại chỗ. Xác minh dữ liệu trực tiếp làm bug report của tôi mạnh hơn nhiều vì tôi có thể chỉ ra chính xác bản ghi sai.',
  },
  'qa-t02': {
    q: 'Bạn debug một failure như thế nào — cách tiếp cận của bạn là gì?',
    a: 'Tôi bắt đầu bằng việc tái hiện nó một cách đáng tin cậy và thu hẹp phạm vi: nó xảy ra trên một môi trường, một trình duyệt, một account hay một bộ dữ liệu? Sau đó tôi kiểm tra các lớp theo thứ tự — browser console và network tab, API response, server log và cuối cùng là database. Tôi thay đổi một biến tại một thời điểm và ghi lại những gì mình học được, để không tự đuổi theo chính mình. Một failure tôi có thể tái hiện trong ba bước chính xác đã được sửa một nửa.',
  },
  'qa-t03': {
    q: 'Load, stress và performance testing khác nhau như thế nào?',
    a: 'Performance testing là khái niệm bao trùm: hệ thống nhanh và ổn định đến đâu dưới tải. Load testing kiểm tra hệ thống ở mức đỉnh dự kiến — ví dụ 1.000 người dùng đồng thời — để xác nhận thời gian phản hồi vẫn trong giới hạn đã thống nhất. Stress testing đẩy vượt mức đỉnh để tìm điểm gãy và xem hệ thống có phục hồi nhẹ nhàng không. Tôi đã dùng JMeter cho cả hai, và tôi luôn test với khối lượng dữ liệu giống production, vì hệ thống nhanh trên database rỗng không chứng minh được gì.',
  },
  'qa-t04': {
    q: 'Là QA, bạn thực hiện kiểm thử bảo mật nào?',
    a: 'Tôi không phải penetration tester, nhưng mọi QA nên bao phủ những điều cơ bản: authentication và xử lý session, kiểm tra authorization như truy cập dữ liệu người dùng khác bằng cách đổi ID, validation đầu vào chống injection và cross-site scripting, cùng việc lộ dữ liệu nhạy cảm trong response và log. Tôi cũng xác minh thông báo lỗi không làm lộ chi tiết hệ thống. Với kiểm tra sâu hơn, tôi làm việc cùng chuyên gia bảo mật, nhưng những điều cơ bản này phát hiện số lượng đáng ngạc nhiên các lỗ hổng thực tế trước release.',
  },
  'qa-t05': {
    q: 'Bạn test một hệ thống microservices như thế nào?',
    a: 'Thách thức là failure ẩn trong tương tác, không phải từng service riêng lẻ. Tôi test API của mỗi service độc lập, sau đó dùng contract testing để thay đổi của provider không thể lặng lẽ làm hỏng consumer. Với luồng end-to-end, tôi giữ một tập nhỏ các hành trình critical và dựa vào observability — tracing ID trong log — để debug xuyên service. Tôi cũng test hành vi khi fail: điều gì xảy ra khi một service ngừng hoạt động hoặc chậm, vì khả năng phục hồi là tính năng người dùng cảm nhận ngay lập tức.',
  },
  'qa-t06': {
    q: 'Bạn tiếp cận cross-browser và cross-device testing như thế nào?',
    a: 'Tôi bắt đầu từ dữ liệu người dùng thực: analytics cho chúng tôi biết trình duyệt và thiết bị nào thực sự quan trọng, và tôi xây dựng ma trận từ đó thay vì test mọi thứ. Các tổ hợp hàng đầu được test đầy đủ; phần đuôi dài được smoke coverage, thường qua cloud device lab. Tôi đặc biệt chú ý webview trong ứng dụng và các phiên bản Android cũ, vì đó là nơi khác biệt bố cục và hành vi thực sự xuất hiện. Emulator đáp ứng hầu hết nhu cầu phát triển, nhưng kiểm thử release cuối cùng luôn gồm thiết bị thật.',
  },
  'qa-t07': {
    q: 'Bạn test data migration như thế nào?',
    a: 'Trước tiên, tôi thống nhất quy tắc mapping và acceptance criteria kèm ví dụ: bản ghi cũ nào trở thành bản ghi mới nào. Sau đó tôi test với bản sao dữ liệu giống production — khối lượng quan trọng, vì bug migration thường chỉ xuất hiện ở quy mô lớn hoặc trên bản ghi legacy hiếm. Tôi xác minh số lượng, tổng số và kiểm tra mẫu bản ghi đã biến đổi bằng SQL, đồng thời test kế hoạch rollback chứ không chỉ happy path. Cuối cùng, tôi kiểm tra ứng dụng hoạt động đúng trên dữ liệu đã migrate, đặc biệt bản ghi cũ thiếu trường tùy chọn.',
  },
  'qa-t08': {
    q: 'Bạn đặt những quality gate nào trong CI/CD pipeline?',
    a: 'Pipeline tiêu chuẩn của tôi có bốn gate: unit test với ngưỡng coverage, static analysis không có vấn đề critical mới, automated smoke suite trên mỗi pull request, và regression đầy đủ cộng API suite trước khi release build được promote. Gate fail sẽ dừng pipeline — không ghi đè thủ công nếu không có quyết định được ghi lại. Tôi cũng thêm kiểm tra performance smoke trên endpoint chính, vì regression chậm dễ bị bỏ sót. Gate chỉ hiệu quả nếu nhanh và đáng tin, vì vậy tôi review chúng mỗi quý và loại bỏ kiểm tra không còn phát hiện được gì.',
  },
};
