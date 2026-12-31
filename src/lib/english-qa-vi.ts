// Bản tiếng Việt của 181 câu hỏi–đáp kỹ thuật QA (ghép theo id với QA_ITEMS trong english-qa.ts): câu hỏi và trả lời mẫu;
// bản 30 giây và câu hỏi đào sâu nằm ở english-qa-vi-short.ts, gộp vào cuối file.
import { JMETER_VI } from './english-qa-jmeter-vi';
import { QA_VI_SHORT } from './english-qa-vi-short';

export const QA_VI: Record<string, { q: string; a: string; short?: string; followUps?: { question: string; answer: string }[] }> = {
  'qa-f01': {
    q: 'Severity và priority khác nhau ở điểm nào?',
    a: 'Severity nói về mức độ nghiêm trọng về mặt kỹ thuật: lỗi làm hỏng chức năng đến đâu. Priority nói về độ gấp về mặt nghiệp vụ: cần sửa sớm đến mức nào. Ví dụ trang thanh toán bị crash thì cả severity lẫn priority đều cao. Còn lỗi chính tả ở trang chủ severity thấp, nhưng nếu khách hàng nhìn thấy ngay thì priority lại cao. Thường QA (Quality Assurance — đảm bảo chất lượng) đánh giá severity, còn priority thì chốt cùng product owner.',
  },
  'qa-f02': {
    q: 'Verification và validation khác nhau ở điểm nào?',
    a: 'Verification là kiểm tra xem mình có đang làm đúng cách không: rà tài liệu, thiết kế, code so với yêu cầu, chưa cần chạy phần mềm. Validation là kiểm tra xem mình có đang làm đúng thứ người dùng cần không: phải chạy phần mềm thật để xem nó có đáp ứng nhu cầu không. Tôi hay nhớ thế này: verification hỏi "Làm có đúng không?", validation hỏi "Làm có đúng cái cần làm không?".',
  },
  'qa-f03': {
    q: 'STLC (Software Testing Life Cycle — vòng đời kiểm thử phần mềm) gồm những giai đoạn nào?',
    a: 'STLC có 6 giai đoạn: phân tích yêu cầu, lập kế hoạch test, thiết kế test case, chuẩn bị môi trường, chạy test và tổng kết. Lúc phân tích yêu cầu, mình đọc kỹ xem cần test những gì, chỗ nào chưa rõ thì hỏi sớm. Sau đó lên kế hoạch, viết test case, chuẩn bị môi trường và dữ liệu, chạy test và log bug, cuối cùng viết báo cáo tổng kết kèm bài học rút ra. Làm Agile thì 6 giai đoạn này lặp lại trong mỗi sprint, chỉ là thu nhỏ lại.',
  },
  'qa-f04': {
    q: 'Smoke test và sanity test khác nhau ở điểm nào?',
    a: 'Smoke test là kiểm tra nhanh trên diện rộng: các chức năng chính của build mới có chạy được không. Smoke fail là trả build luôn, chưa test tiếp. Sanity test thì hẹp và sâu hơn: sau một bản sửa nhỏ, kiểm tra đúng chỗ vừa sửa xem có ổn không, có làm hỏng phần liên quan không. Nói ngắn gọn, smoke trả lời "Build này có đủ ổn để test không?", sanity trả lời "Bản sửa này có ổn không?". Team tôi chạy smoke tự động cho mọi build, còn sanity thì kiểm tra sau mỗi hotfix.',
  },
  'qa-f05': {
    q: 'Regression test và retest khác nhau ở điểm nào?',
    a: 'Retest là chạy lại đúng những test case đã fail, sau khi bug được sửa, để xác nhận là sửa xong thật. Regression rộng hơn: chạy lại các test từng pass ở những khu vực có thể bị ảnh hưởng bởi thay đổi, để chắc chắn không có chỗ nào khác bị hỏng theo. Retest nhìn vào chính cái bug, regression nhìn vào ảnh hưởng xung quanh nó. Trong các dự án của tôi, retest làm tay cho kỹ, còn regression phần lớn đã tự động hóa.',
  },
  'qa-f06': {
    q: 'Vòng đời của một defect diễn ra như thế nào?',
    a: 'Tester log bug thì nó ở trạng thái New. Sau đó bug được Assigned cho developer, dev bắt tay vào sửa thì chuyển Open. Sửa xong chuyển Fixed, tester test lại: pass thì Verified rồi Closed, chưa pass thì Reopened. Ngoài ra bug có thể bị Deferred (để release sau sửa), Rejected (không phải bug thật) hoặc Duplicate (trùng với ticket khác). Trạng thái rõ ràng thì cả team nhìn vào là biết việc đã xong đến đâu, khỏi tranh cãi.',
  },
  'qa-f07': {
    q: 'Entry criteria và exit criteria là gì?',
    a: 'Entry criteria là điều kiện phải đủ trước khi bắt đầu test: yêu cầu hoặc user story đã review và chốt, môi trường test ổn định, dữ liệu mẫu sẵn sàng, bản build đã qua smoke test — chúng ngăn tester lãng phí thời gian trên bản build chưa sẵn sàng. Exit criteria định nghĩa khi nào test được coi là xong: toàn bộ test case mức critical và high đã chạy, tỉ lệ pass đạt mức đã cam kết như từ 95% trở lên, không còn bug blocker hay critical đang mở, và báo cáo tổng kết test đã hoàn tất. Cả hai đều nằm trong test plan, thống nhất với các bên từ đầu, để bắt đầu và kết thúc là quyết định dựa trên bằng chứng, không phải cảm tính hay áp lực deadline.',
  },
  'qa-f08': {
    q: 'Black-box, white-box và grey-box testing khác nhau ở điểm nào — xét theo mức tester biết về bên trong hệ thống?',
    a: 'Black-box là test chức năng mà không biết code bên trong, chỉ nhìn đầu vào và đầu ra. White-box thì biết cấu trúc code, thiết kế test theo các nhánh, các đường chạy trong code — phần này thường dev làm bằng unit test. Grey-box nằm ở giữa: tester biết một phần bên trong, ví dụ được vào database hay xem API (Application Programming Interface — giao diện lập trình ứng dụng) contract. Tôi hay làm kiểu này: vừa test UI (User Interface — giao diện người dùng) như người dùng thật, vừa chọc vào database bằng SQL (Structured Query Language — ngôn ngữ truy vấn dữ liệu) để kiểm tra dữ liệu.',
  },
  'qa-f09': {
    q: 'Exploratory testing là gì, khi nào bạn dùng?',
    a: 'Exploratory testing là vừa tìm hiểu hệ thống, vừa nghĩ test, vừa chạy test cùng lúc — tester tự do khám phá thay vì đi theo từng bước viết sẵn. Tôi dùng khi yêu cầu chưa rõ, thời gian ít, hoặc gặp khu vực mới, rủi ro cao. Để không bị lan man, tôi chia thành các phiên có giới hạn thời gian và mục tiêu rõ, ví dụ "Khám phá checkout với dữ liệu thanh toán sai trong 90 phút". Cách này hay bắt được những bug mà test viết sẵn bỏ sót, sau đó tôi biến các phát hiện quan trọng thành test case regression.',
  },
  'qa-f10': {
    q: 'Một test plan tốt cần có những gì?',
    a: 'Test plan có thể có mười mục, nhưng bốn phần quyết định thành bại. Thứ nhất, phạm vi — test cái gì và ghi rõ không test cái gì — để không hiểu lầm với quản lý dự án hay khách hàng. Thứ hai, entry và exit criteria: khi nào được bắt đầu test, để không nhận bản build hỏng, và khi nào được kết thúc, để release là quyết định chứ không phải hy vọng. Thứ ba, môi trường và dữ liệu test, nơi kiểm thử tích hợp và API (Application Programming Interface — giao diện lập trình ứng dụng) thường thành hay bại. Thứ tư, rủi ro và phương án xử lý, thống nhất trước khi sự cố xảy ra. Bao quanh đó là cách tiếp cận, lịch trình, người phụ trách và đầu ra bàn giao như báo cáo tổng kết. Tôi giữ kế hoạch ngắn, sống và thật sự được đọc.',
  },
  'qa-d01': {
    q: 'Bạn test một trang đăng nhập như thế nào?',
    a: 'Đầu tiên là happy path: nhập đúng username, password thì đăng nhập được và vào đúng trang. Sau đó đến các trường hợp sai: sai mật khẩu, bỏ trống, email chưa đăng ký — và kiểm tra thông báo lỗi có rõ ràng không, có để lộ là sai ở phần nào không. Tiếp theo là các điểm biên và bảo mật: mật khẩu có được che không, thử SQL (Structured Query Language — ngôn ngữ truy vấn dữ liệu) injection, nhập sai nhiều lần có bị khóa không, session có hết hạn đúng lúc không. Cuối cùng kiểm tra trải nghiệm và tương thích: thứ tự phím Tab, phím Enter, chức năng ghi nhớ đăng nhập, giao diện trên điện thoại.',
  },
  'qa-d02': {
    q: 'Không đủ thời gian test hết mọi thứ thì bạn quyết định test cái gì?',
    a: 'Tôi test theo rủi ro. Trước hết xác định chỗ nào hỏng thì thiệt hại lớn nhất và chỗ nào dễ hỏng nhất — thường là luồng tiền như thanh toán, các luồng chính của người dùng và phần code vừa thay đổi. Những chỗ đó test trước và test kỹ nhất. Sau đó tôi nói rõ với stakeholder phần nào sẽ không test và rủi ro là gì, để quyết định là của cả team và có ghi lại. Có lần nhờ cách này mà phạm vi test cắt được 40% mà vẫn bắt hết lỗi critical trước khi lên production.',
  },
  'qa-d03': {
    q: 'Bạn dùng kỹ thuật nào để thiết kế test case?',
    a: 'Tôi hay dùng phân vùng tương đương (equivalence partitioning) để gom các đầu vào có hành vi giống nhau thành một nhóm, và phân tích giá trị biên (boundary value analysis) vì bug hay nằm ở các điểm biên — ví dụ trường cho nhập 1 đến 100 ký tự thì test ở 0, 1, 100 và 101. Business rule phức tạp thì dùng bảng quyết định (decision table), còn luồng có nhiều trạng thái thì dùng kiểm thử chuyển trạng thái (state transition). Kết hợp các kỹ thuật này cho độ bao phủ tốt mà số test case ít hơn nhiều so với test mò.',
  },
  'qa-d04': {
    q: 'Yêu cầu chưa rõ hoặc thiếu thì bạn test tính năng đó thế nào?',
    a: 'Việc đầu tiên là hỏi sớm, và ghi lại các giả định của mình để team sửa nếu tôi hiểu sai. Tôi tìm mọi nguồn có sẵn: bản thiết kế, tính năng tương tự đã có trong sản phẩm, cách đối thủ làm, tài liệu API (Application Programming Interface — giao diện lập trình ứng dụng). Sau đó test exploratory, tập trung vào những giả định rủi ro nhất, đồng thời tạo ticket hỏi rõ những chỗ còn mơ hồ. Tôi không bao giờ tự đoán kết quả mong đợi rồi im lặng — giả định sai mà không ai biết thì về sau sửa rất tốn kém.',
  },
  'qa-d05': {
    q: 'Test strategy là gì, khác test plan ở điểm nào?',
    a: 'Chúng khác nhau ở ba điểm. Phạm vi: test strategy ở cấp tổ chức hoặc chương trình, định nghĩa cách tiếp cận chất lượng tổng thể — các loại test, công cụ chuẩn, môi trường, cách đo chất lượng — còn test plan cụ thể cho một dự án hay một release. Tính ổn định: strategy tương đối tĩnh và dùng chung cho nhiều dự án; plan mang tính động, cập nhật theo tiến độ thực tế. Mục tiêu: strategy trả lời test như thế nào; plan trả lời test cái gì, ai làm và khi nào xong — phạm vi, lịch, người phụ trách, entry và exit criteria. Trong đội Agile tinh gọn, strategy thường được lồng thành phần mở đầu của test plan. Ở vai trò senior QA (Quality Assurance — đảm bảo chất lượng), tôi phụ trách strategy cho sản phẩm của mình và viết plan cho từng release.',
  },
  'qa-d06': {
    q: 'Bạn ước lượng công sức test như thế nào?',
    a: 'Tôi kết hợp cấu trúc với kinh nghiệm. Trước hết là chia nhỏ công việc: phân tích yêu cầu, thiết kế test, chuẩn bị môi trường và dữ liệu gồm cả việc SQL (Structured Query Language — ngôn ngữ truy vấn dữ liệu), chạy test lần đầu, retest và regression, rồi báo cáo — mỗi phần ước lượng riêng, vì một con số đoán gộp sẽ giấu mất thời gian thật sự đi đâu. Với phần bất định, tôi dùng ước lượng ba điểm: tốt nhất, khả thi nhất và xấu nhất, kết hợp theo công thức (O + 4M + P) / 6. Sau đó cộng thêm 15 đến 20% dự phòng cho vòng sửa bug và làm rõ nghiệp vụ — hai thứ hay phát sinh nhất. Cuối cùng tôi đối chiếu ước lượng với thực tế và điều chỉnh; vòng phản hồi đó mới làm ước lượng đáng tin.',
  },
  'qa-d07': {
    q: 'Bạn test một tính năng thanh toán từ đầu đến cuối như thế nào?',
    a: 'Bắt đầu bằng happy path: thanh toán thành công với từng phương thức được hỗ trợ, kiểm tra thông báo xác nhận, trạng thái đơn hàng và dữ liệu trong database. Sau đó là các trường hợp lỗi: thẻ bị từ chối, không đủ số dư, thẻ hết hạn, mất mạng giữa chừng — và quan trọng nhất là không được trừ tiền hai lần. Tôi test tính idempotency (gửi lại cùng một yêu cầu nhiều lần vẫn chỉ xử lý một lần, không trừ tiền hai lần) bằng cách gửi cùng một yêu cầu thanh toán hai lần, kiểm tra hoàn tiền toàn bộ và một phần, đối chiếu số tiền bằng SQL (Structured Query Language — ngôn ngữ truy vấn dữ liệu) với bảng giao dịch. Cuối cùng là test với sandbox của cổng thanh toán và webhook callback, vì thông báo bất đồng bộ là chỗ bug thanh toán hay trốn nhất.',
  },
  'qa-d08': {
    q: 'Risk-based testing là gì? Cho một ví dụ.',
    a: 'Risk-based testing là ưu tiên test theo mức rủi ro, tức là xét cả hai mặt: hỏng thì thiệt hại lớn đến đâu, và khả năng hỏng cao đến đâu. Ví dụ một release thương mại điện tử: thanh toán mà hỏng thì thiệt hại rất lớn, mà checkout lại vừa thiết kế lại nên khả năng có bug cao — vậy checkout phải test kỹ nhất. Còn trang báo cáo admin ít người dùng, thiệt hại thấp hơn thì kiểm tra nhẹ tay hơn. Điểm quan trọng là thứ tự ưu tiên phải nói rõ và thống nhất với stakeholder, chứ không chỉ dựa vào cảm tính của tester.',
  },
  'qa-d09': {
    q: 'Deadline rất gấp thì bạn xử lý việc test thế nào?',
    a: 'Trước hết tôi giữ các luồng critical — những luồng nghiệp vụ không được phép hỏng. Tôi ngồi với product owner đánh giá rủi ro và thống nhất phạm vi rút gọn bằng văn bản, để ai cũng biết phần nào chưa được test. Việc nào làm song song được thì làm, ví dụ tôi test trên staging trong lúc automation chạy regression. Tôi cũng báo cáo tình hình ngắn gọn, trung thực hai lần mỗi ngày để đến deadline không ai bị bất ngờ. Điều tôi không bao giờ làm là âm thầm bỏ qua test rồi cầu may.',
  },
  'qa-d10': {
    q: 'Một bug report tốt cần có những gì?',
    a: 'Bug report tốt là dev đọc xong tự tái hiện được, không phải quay lại hỏi tester câu nào. Cần tiêu đề rõ ràng nêu khu vực và hiện tượng, môi trường và số build, các bước tái hiện cụ thể, kết quả mong đợi so với kết quả thực tế, kèm bằng chứng như ảnh chụp, video hoặc log. Tôi ghi thêm tần suất xảy ra và đánh giá severity ban đầu. Viết theo mẫu này thì dev sửa nhanh hơn hẳn, và gần như không bao giờ bị trả ticket lại xin thêm thông tin.',
  },
  'qa-a01': {
    q: 'Bạn thiết kế một automation framework như thế nào?',
    a: 'Tôi chia framework thành các lớp: lớp lõi lo driver, cấu hình và báo cáo; lớp page/component che đi cấu trúc UI (User Interface — giao diện người dùng); lớp dữ liệu test; và trên cùng là các test viết theo ngôn ngữ nghiệp vụ. Tôi dùng Page Object Model để UI thay đổi thì sửa một chỗ, thay vì sửa 50 test. Framework đọc cấu hình theo môi trường, chạy song song được, và xuất báo cáo dễ đọc, có ảnh chụp màn hình khi test fail. Quan trọng nhất là coi framework như một sản phẩm thật: có review code, quản lý phiên bản và refactor thường xuyên.',
  },
  'qa-a02': {
    q: 'Nên tự động hóa cái gì, không nên tự động hóa cái gì?',
    a: 'Đáng tự động hóa là những luồng ổn định, phải chạy đi chạy lại và quan trọng: smoke test, regression của các luồng chính, những kiểm tra nhiều dữ liệu mà làm tay rất cực. Tôi tránh tự động hóa tính năng còn thay đổi mỗi sprint, kiểm tra chỉ làm một lần, và những thứ cần mắt người đánh giá như giao diện hay trải nghiệm. Quy tắc tôi hay dùng: test nào chạy ít nhất 5 lần và khu vực đó đã ổn định thì tự động hóa thường đáng công. Ngoài ra thì test exploratory bằng tay mang lại giá trị hơn.',
  },
  'qa-a03': {
    q: 'Bạn xử lý flaky test như thế nào?',
    a: 'Trước hết tôi coi flaky test là một lỗi của bộ test, không phải chuyện bỏ qua được — bộ test mà không ai tin nữa thì vô dụng. Tôi đưa flaky test lên dashboard để những test hay chập chờn nhất lộ rõ. Nguyên nhân thường gặp là chờ (wait) không đúng cách, dùng chung dữ liệu test và các test phụ thuộc lẫn nhau; tôi sửa bằng explicit wait cho đúng, dữ liệu riêng cho từng test và thiết kế test độc lập. Test nào chưa ổn định được ngay thì tôi tạm cách ly (quarantine) kèm ticket, để nó không chặn pipeline trong lúc chờ sửa hẳn.',
  },
  'qa-a04': {
    q: 'Vì sao bạn chọn Playwright thay vì Selenium, hoặc ngược lại?',
    a: 'Tôi dùng cả hai rồi. Dự án mới thì Playwright là lựa chọn mặc định của tôi: có sẵn auto-wait, chạy song song nhanh, debugger và trace viewer rất tốt, xử lý web app hiện đại và nhiều browser context cũng ngon. Selenium thì hệ sinh thái lớn hơn, hỗ trợ nhiều ngôn ngữ và trình duyệt hơn, và nhiều công ty đã có bộ Selenium lớn, viết lại không đáng. Nên câu trả lời tùy bối cảnh: làm mới từ đầu thì tôi chọn Playwright; đã có Selenium grid chạy ổn thì tôi cải tiến nó chứ không migrate theo trào lưu.',
  },
  'qa-a05': {
    q: 'Page Object Model là gì?',
    a: 'Page Object Model là một mẫu thiết kế trong đó mỗi trang hoặc component của ứng dụng được gói thành một class, chứa các element và thao tác của nó. Test gọi những hàm có ý nghĩa như loginPage.loginAs(user) thay vì tự mò locator. Lợi ích là dễ bảo trì: locator của một nút thay đổi thì sửa một class, mọi test dùng nó vẫn chạy tốt. Bộ test lớn hơn thì tôi tách nhỏ thành các component object, vì class trang phình quá to cũng khó bảo trì.',
  },
  'qa-a06': {
    q: 'Bạn tích hợp test tự động vào CI/CD (Continuous Integration/Continuous Delivery — tích hợp và triển khai liên tục) như thế nào?',
    a: 'Mỗi pull request đều chạy unit test và một bộ smoke nhanh — fail là chặn merge. Bộ regression đầy đủ chạy hằng đêm và trên release branch, chạy song song nên xong trong khoảng 20 phút. Kết quả được xuất báo cáo và gửi vào kênh của team, test nào fail thì sáng hôm sau có người điều tra ngay. Nguyên tắc là phản hồi nhanh: kiểm tra quan trọng thì dev biết lỗi trong vài phút, chứ không phải vài ngày sau mới nghe QA (Quality Assurance — đảm bảo chất lượng) báo.',
  },
  'qa-a07': {
    q: 'Bạn xử lý dữ liệu test trong automation như thế nào?',
    a: 'Test phải tự tạo dữ liệu của mình, không dựa vào dữ liệu có sẵn dùng chung — đó là quy tắc tránh được phần lớn flaky. Tôi tạo dữ liệu bằng API (Application Programming Interface — giao diện lập trình ứng dụng) hoặc seed thẳng vào database cho nhanh, thay vì click qua UI (User Interface — giao diện người dùng), và mỗi test dùng dữ liệu riêng, thường thêm hậu tố ngẫu nhiên, để chạy song song không đụng nhau. Chạy xong test tự xóa dữ liệu đã tạo, môi trường cũng được làm mới thường xuyên. Dữ liệu nhạy cảm thì tuyệt đối không dùng dữ liệu khách hàng thật, mà tạo dữ liệu giả có hành vi tương tự.',
  },
  'qa-a08': {
    q: 'Bạn xử lý element động và việc chờ (wait) như thế nào?',
    a: 'Tôi không dùng fixed sleep bao giờ — nó làm test chậm mà vẫn flaky. Framework hiện đại như Playwright tự chờ element sẵn sàng để thao tác; phần còn lại tôi dùng explicit wait theo một điều kiện có ý nghĩa: element hiện ra, một request mạng xong, hay URL (Uniform Resource Locator) thay đổi. Tôi cũng ưu tiên locator ổn định — role, label và test ID thống nhất với dev — thay vì XPath bám vào bố cục rất dễ vỡ. Element nào thật sự khó chạm tới, tôi nêu thành vấn đề về khả năng kiểm thử (testability), vì khó tự động hóa thường cũng đồng nghĩa khó dùng.',
  },
  'qa-a09': {
    q: 'Bạn đo hiệu quả đầu tư (ROI) của automation như thế nào?',
    a: 'Tôi so chi phí xây dựng và bảo trì bộ test với công sức làm tay mà nó thay thế, cộng thêm chi phí của những bug nó bắt được sớm. Cách tính đơn giản: một vòng regression làm tay mất 2 ngày, tự động hóa còn 3 giờ, mà 2 tuần release một lần thì thời gian tiết kiệm được tính ra ngay. Tôi cũng đếm bug lọt ra production ở khu vực đã tự động hóa so với khu vực test tay. Mỗi quý tôi báo cáo các con số này cho quản lý, vì automation không chứng minh được giá trị thì dễ mất ngân sách bảo trì.',
  },
  'qa-a10': {
    q: 'Bộ automation lớn dần thì bạn giữ cho nó dễ bảo trì thế nào?',
    a: 'Ba điều quan trọng nhất: test viết dễ đọc bằng ngôn ngữ nghiệp vụ, component nhỏ dùng lại được thay vì copy-paste các bước, và refactor thường xuyên coi như việc đã lên kế hoạch chứ không phải xa xỉ. Team tôi review code automation như code production, bỏ những test không còn bảo vệ điều gì đáng giá, và giữ quy ước đặt tên để ai cũng tìm được test từ yêu cầu. Tôi cũng theo dõi sức khỏe bộ test — thời gian chạy, tỉ lệ flaky, nguyên nhân fail — trên dashboard cả team đều thấy.',
  },
  'qa-a11': {
    q: 'Data-driven testing là gì?',
    a: 'Data-driven testing là cùng một logic test nhưng chạy với nhiều bộ dữ liệu đầu vào khác nhau, thường đọc từ file, bảng hoặc dữ liệu sinh sẵn. Nó rất hợp cho các quy tắc kiểm tra dữ liệu: ví dụ test ô mã giảm giá với 20 mã đúng và sai bằng một test duy nhất, thay vì viết 20 test riêng. Điểm cần giữ kỷ luật là dữ liệu phải dễ đọc và kết quả mong đợi nằm ngay cạnh từng dòng, để test fail là thấy ngay bộ dữ liệu nào có vấn đề.',
  },
  'qa-a12': {
    q: 'Bạn chạy test tự động song song như thế nào?',
    a: 'Trước hết các test phải độc lập với nhau: không dùng chung tài khoản, không dùng chung dữ liệu, không phụ thuộc thứ tự chạy. Sau đó framework mới chia test cho nhiều worker hoặc nhiều máy được — Playwright làm việc này sẵn, còn trên CI (Continuous Integration — tích hợp liên tục) tôi chia bộ test thành nhiều job (shard). Tôi cũng giữ từng test ngắn, vì một test chạy 10 phút sẽ thành nút thắt dù có thêm bao nhiêu worker đi nữa. Nhờ vậy bộ regression đầy đủ của team giảm từ 3 giờ xuống khoảng 20 phút.',
  },
  'qa-p01': {
    q: 'Test API (Application Programming Interface — giao diện lập trình ứng dụng) khác test UI (User Interface — giao diện người dùng) ở điểm nào?',
    a: 'Test API kiểm tra logic nghiệp vụ thẳng ở tầng service, không qua giao diện. Nó nhanh hơn, ổn định hơn và chạy được sớm hơn nhiều — kể cả khi UI chưa có. Test UI kiểm tra toàn bộ trải nghiệm người dùng nhưng chậm và dễ vỡ hơn. Trong kim tự tháp kiểm thử (test pyramid) lành mạnh, phần lớn kiểm tra logic nằm ở tầng API, còn tầng UI chỉ giữ một số ít luồng end-to-end. Tôi dùng test API nhiều cho việc kiểm tra dữ liệu với đủ tổ hợp đầu vào, những thứ mà test qua UI sẽ rất cực.',
  },
  'qa-p02': {
    q: 'Khi test API (Application Programming Interface — giao diện lập trình ứng dụng), bạn hay kiểm tra những mã trạng thái HTTP (HyperText Transfer Protocol) nào nhất?',
    a: 'Ba mã tôi phân biệt cẩn thận nhất trong API (Application Programming Interface — giao diện lập trình ứng dụng) ngân hàng là 400, 401 và 403. 400 Bad Request nghĩa là dữ liệu gửi lên không hợp lệ — số tiền âm, thiếu trường bắt buộc, sai định dạng ngày. 401 Unauthorized nghĩa là chưa xác thực được danh tính — thiếu token, token sai hoặc hết hạn. 403 Forbidden nghĩa là biết bạn là ai, nhưng bạn không được làm việc này — ví dụ dùng token của mình mà sửa mã tài khoản trong yêu cầu thành tài khoản của khách khác, chính là lỗi bảo mật IDOR (Insecure Direct Object Reference — tham chiếu đối tượng trực tiếp không an toàn). Bao quanh đó: 200 và 201 cho thành công, 404 cho tài nguyên không tồn tại, 409 cho xung đột như tạo trùng, và 500 không bao giờ được xuất hiện trong kiểm thử bình thường.',
  },
  'qa-p03': {
    q: 'Bạn test xác thực (authentication) và phân quyền (authorization) của API (Application Programming Interface — giao diện lập trình ứng dụng) như thế nào?',
    a: 'Về xác thực, tôi test token đúng, token sai, token hết hạn và không gửi token — mỗi trường hợp phải trả đúng mã trạng thái. Về phân quyền, tôi dùng các tài khoản với vai trò khác nhau và kiểm tra người dùng thường không vào được endpoint của admin, cũng không xem được dữ liệu của người khác bằng cách sửa ID trên URL (Uniform Resource Locator). Kiểm tra cuối này — lỗi IDOR (insecure direct object reference) — là một trong những bug bảo mật thực tế tôi gặp nhiều nhất. Tôi cũng kiểm tra token bị từ chối sau khi đăng xuất hoặc đổi mật khẩu.',
  },
  'qa-p04': {
    q: 'Bạn chạy những test negative nào cho API (Application Programming Interface — giao diện lập trình ứng dụng)?',
    a: 'Tôi gửi thiếu trường bắt buộc, sai kiểu dữ liệu, giá trị vượt giới hạn, JSON (JavaScript Object Notation) sai định dạng — API phải trả 400 gọn gàng, tuyệt đối không phải 500. Tôi test body rỗng, chuỗi rất dài, ký tự đặc biệt để dò khả năng kiểm tra dữ liệu và chống injection. Tôi cũng kiểm tra khi gọi sai HTTP (HyperText Transfer Protocol) method hoặc content type không được hỗ trợ. API làm tốt là API hỏng một cách nhẹ nhàng và nhất quán, và test negative là cách chứng minh điều đó.',
  },
  'qa-p05': {
    q: 'Contract testing là gì, vì sao nó quan trọng?',
    a: 'Contract testing là kiểm tra xem bên gọi API (Application Programming Interface — giao diện lập trình ứng dụng) (consumer) và bên cung cấp API (provider) có thống nhất với nhau về hình dạng giao tiếp không — endpoint, các trường dữ liệu, kiểu dữ liệu — mà không cần dựng môi trường tích hợp đầy đủ. Nó quan trọng trong microservices, nơi một team sửa một trường dữ liệu có thể âm thầm làm hỏng năm team khác. Với công cụ như Pact, consumer ghi lại kỳ vọng của mình, provider kiểm chứng các kỳ vọng đó ngay trong CI (Continuous Integration — tích hợp liên tục), nên thay đổi gây vỡ được phát hiện trong vài phút thay vì đến giai đoạn tích hợp mới tá hỏa.',
  },
  'qa-p06': {
    q: 'Ngoài mã trạng thái, khi test API trên Postman bạn kiểm tra thêm những gì?',
    a: 'Mã trạng thái chỉ là khởi đầu. Trên Postman tôi kiểm tra thêm bốn thứ. Thứ nhất, nội dung và cấu trúc phản hồi: đúng tên trường và kiểu dữ liệu — số tiền là số, không phải chuỗi — thông báo lỗi rõ ràng, và không lộ dữ liệu nhạy cảm như số thẻ đầy đủ, mật khẩu hay dấu vết lỗi của code. Thứ hai, thời gian phản hồi so với SLA (Service-Level Agreement — cam kết mức dịch vụ) đã thỏa thuận, ví dụ dưới một đến hai giây cho một giao dịch thanh toán. Thứ ba, tiêu đề phản hồi: kiểu nội dung, tiêu đề bảo mật và hành vi làm mới token. Thứ tư, đối chiếu với database bằng SQL (Structured Query Language — ngôn ngữ truy vấn dữ liệu): API trả về gì phải khớp với dữ liệu thật đã lưu. Với regression tự động, tôi chuyển các kiểm tra này vào code — Playwright API test hoặc REST (Representational State Transfer) Assured — để chạy trong CI (Continuous Integration — tích hợp liên tục) ở mọi bản dựng.',
  },
  'qa-p07': {
    q: 'Idempotency (tính lũy đẳng — gửi lặp lại cùng một yêu cầu vẫn chỉ xử lý một lần) là gì, bạn test nó như thế nào?',
    a: 'Tính lũy đẳng đảm bảo gửi lặp lại cùng một yêu cầu cho kết quả như gửi một lần. API (Application Programming Interface — giao diện lập trình ứng dụng) thanh toán đạt điều đó bằng khóa lũy đẳng: phía gọi gửi một mã duy nhất cho mỗi giao dịch dự định, máy chủ chỉ thực thi yêu cầu đầu tiên mang mã đó. Để test, tôi giả lập đúng tình huống thật — người dùng bấm đúp nút chuyển tiền khi mạng yếu, và gửi đồng thời nhiều yêu cầu giống hệt nhau với cùng khóa lũy đẳng qua Postman hoặc công cụ tải. Tài khoản chỉ được trừ tiền đúng một lần; yêu cầu trùng lặp trả về kết quả của giao dịch đầu tiên hoặc lỗi trùng lặp rõ ràng, không bao giờ trừ lần hai. GET, PUT và DELETE lũy đẳng theo thiết kế; thanh toán bằng POST cần khóa này.',
  },
  'qa-p08': {
    q: 'API (Application Programming Interface — giao diện lập trình ứng dụng) có phân trang và lọc dữ liệu thì bạn test thế nào?',
    a: 'Trước hết kiểm tra những điều cơ bản: kích thước trang có đúng không, các trang có chồng lấn nhau không, có bản ghi nào bị nhảy mất giữa hai trang không. Sau đó là các giá trị biên: trang 0, trang vượt quá trang cuối, kích thước trang lớn hơn tổng số bản ghi. Với lọc dữ liệu, tôi kết hợp nhiều điều kiện lọc, thử giá trị không khớp bản ghi nào, và kiểm tra tổng số lượng trong response có khớp dữ liệu đã lọc không. Cuối cùng kiểm tra thứ tự sắp xếp có ổn định giữa các trang không, vì sắp xếp không ổn định làm bản ghi lúc xuất hiện hai lần, lúc biến mất.',
  },
  'qa-l01': {
    q: 'Developer từ chối bug của bạn thì bạn làm gì?',
    a: 'Trước hết tôi giữ bình tĩnh và coi đây là trao đổi về bằng chứng, không phải xung đột cá nhân. Tôi tái hiện lỗi ngay trước mặt, đưa ra các bước, log và ảnh hưởng tới người dùng, đồng thời rà lại yêu cầu để chắc chắn mình đúng. Nếu chính yêu cầu còn mơ hồ, tôi mời product owner vào quyết định và ghi lại quyết định đó trên ticket. Theo kinh nghiệm của tôi, phần lớn lần từ chối là do hiểu khác nhau về hành vi mong đợi — bằng chứng rõ ràng là giải quyết nhanh.',
  },
  'qa-l02': {
    q: 'Kể một lần bạn phản đối việc release.',
    a: 'Hai ngày trước một đợt release lớn, regression phát hiện bug thanh toán làm khoảng 20% giao dịch thất bại khi tải cao. Phía nghiệp vụ vẫn muốn phát hành. Tôi trình bày số liệu rõ ràng: tỉ lệ thất bại, thiệt hại doanh thu ước tính, và bản sửa chỉ cần một ngày cộng thời gian test lại. Release lùi 2 ngày, bản sửa được đưa vào, và chúng tôi phát hành trong yên tâm. Tôi rút ra là stakeholder chấp nhận phản đối khi QA (Quality Assurance — đảm bảo chất lượng) đưa ra con số và phương án, chứ không chỉ nói "không".',
  },
  'qa-l03': {
    q: 'Bạn hướng dẫn các bạn QA (Quality Assurance — đảm bảo chất lượng) junior như thế nào?',
    a: 'Tôi bắt đầu bằng cách làm cùng: hai người test chung, tôi nói to cách mình suy nghĩ — chọn scenario thế nào, nhận diện rủi ro ra sao. Sau đó tôi review test case và bug report của các bạn với góp ý cụ thể, nhẹ nhàng, rồi dần giao hẳn một khu vực để các bạn tự chịu trách nhiệm. Tôi cũng đặt mục tiêu nhỏ, như tự động hóa test đầu tiên, hay dẫn dắt một vòng test cho release nhỏ. Hai bạn junior tôi hướng dẫn giờ đã tự vận hành khu vực sản phẩm của mình — đó là một trong những kết quả tôi hài lòng nhất ở vai trò senior.',
  },
  'qa-l04': {
    q: 'Bạn theo dõi những chỉ số chất lượng nào?',
    a: 'Tôi theo dõi defect leakage — số bug lọt ra production so với số bắt được trước release — vì nó đo đúng hiệu quả thật. Ngoài ra là độ bao phủ automation của bộ regression, tỉ lệ flaky test, và thời gian trung bình từ lúc log bug đến lúc xác nhận sửa xong. Với phía nghiệp vụ, tôi dịch các chỉ số này thành mức độ yên tâm khi release, ví dụ "bug lọt ra production quý này giảm 40%". Chỉ số chỉ có ích khi nó làm thay đổi quyết định, nên mỗi sprint tôi cùng team xem lại và chọn một điểm để cải thiện.',
  },
  'qa-l05': {
    q: '"Shift left" trong thực tế nghĩa là gì?',
    a: 'Shift left là đưa các hoạt động chất lượng lên sớm hơn trong quá trình phát triển, nơi sửa lỗi rẻ nhất. Cụ thể, team QA (Quality Assurance — đảm bảo chất lượng) của tôi tham gia review yêu cầu và thảo luận thiết kế, hỏi về khả năng kiểm thử (testability) trước khi có dòng code nào, và thống nhất tiêu chí chấp nhận (acceptance criteria) kèm ví dụ. Developer viết unit test, test API (Application Programming Interface — giao diện lập trình ứng dụng) sẵn sàng ngay khi endpoint xong. Kết quả không chỉ là ít bug hơn, mà còn ít tính năng làm sai hướng hơn, vì hiểu lầm được phát hiện khi nó vẫn chỉ là mấy dòng chữ trong tài liệu.',
  },
  'qa-l06': {
    q: 'Bạn quyết định một release đã sẵn sàng hay chưa — quyết định sign-off — như thế nào?',
    a: 'Tôi dựa vào exit criteria đã thống nhất trong test plan: test theo kế hoạch đã chạy chưa, tỉ lệ pass ra sao, bug đang mở ở tình trạng nào. Sau đó tôi viết báo cáo chất lượng rõ ràng: đã test những gì, chưa test những gì và vì sao, rủi ro còn lại, và khuyến nghị của tôi. Nếu còn bug critical đang mở, tôi khuyến nghị chưa release, nhưng trình bày rủi ro bằng ngôn ngữ nghiệp vụ để ban quản lý quyết định có căn cứ nếu họ vẫn muốn phát hành. Quyết định cuối cùng có thể là của họ, nhưng không bao giờ được là điều bất ngờ.',
  },
  'qa-l07': {
    q: 'Quy trình test đang không hiệu quả thì bạn cải thiện thế nào?',
    a: 'Tôi bắt đầu bằng cách tìm điểm đau lớn nhất bằng số liệu: bug hay lọt ra ở đâu, team hay phải chờ ở đâu, việc gì lặp lại mỗi release. Sau đó thay đổi từng thứ một với mục tiêu rõ ràng — ví dụ build gửi sang hay hỏng thì thêm smoke suite vào CI (Continuous Integration — tích hợp liên tục). Tôi thử thay đổi trên một team hoặc một release, đo kết quả, rồi mới nhân rộng. Đổi quy trình kiểu đập đi xây lại thường thất bại; cải tiến nhỏ mà chứng minh được hiệu quả mới bền. Ở công ty trước, cách này giúp team cắt thời gian regression từ 2 ngày xuống 3 giờ trong hai quý.',
  },
  'qa-l08': {
    q: 'Ở vai trò QA (Quality Assurance — đảm bảo chất lượng) lead, bạn làm việc với product owner và developer như thế nào?',
    a: 'Với product owner, tôi tập trung vào sự rõ ràng: tham gia refinement từ sớm, yêu cầu tiêu chí chấp nhận bằng ví dụ cụ thể, và cảnh báo những yêu cầu rủi ro hoặc không test được trước khi bắt đầu làm. Với developer, tôi tập trung vào tinh thần đồng đội: chia sẻ ý tưởng test, thống nhất test ID và API (Application Programming Interface — giao diện lập trình ứng dụng) contract, review việc của nhau. Tôi cũng tổ chức buổi đồng bộ chất lượng ngắn hằng tuần để cùng xem xu hướng bug. Chất lượng cải thiện nhanh nhất khi QA là cộng sự ngay từ ngày đầu, chứ không phải người kiểm tra ở cuối quy trình.',
  },
  'qa-l09': {
    q: 'Kể về một sự cố production nghiêm trọng bạn từng tham gia xử lý.',
    a: 'Có lần một bản release làm hỏng checkout đối với người dùng có địa chỉ đã lưu — khoảng 10% đơn hàng của chúng tôi. Tôi tái hiện được lỗi trong 30 phút nhờ log production và tài khoản test, xác định nguyên nhân là đợt migrate dữ liệu, và team rollback trước giờ cao điểm. Sau đó tôi dẫn dắt phần xử lý tiếp theo: bổ sung scenario còn thiếu vào bộ regression, thêm checklist cho migrate dữ liệu, và áp dụng canary release cho các thay đổi ở checkout. Sự cố thì đau, nhưng mỗi sự cố phải để lại một quy trình chắc chắn hơn.',
  },
  'qa-l10': {
    q: 'Mọi việc đều gấp thì bạn ưu tiên thế nào?',
    a: 'Tôi quay lại hai tiêu chí rủi ro và ảnh hưởng nghiệp vụ, đồng thời làm cho sự đánh đổi hiện rõ. Tôi liệt kê các việc đang tranh nhau, ước lượng rủi ro nếu trì hoãn từng việc, rồi thống nhất thứ tự với quản lý hoặc product owner — bằng văn bản. Sau đó tôi bảo vệ sự tập trung: mỗi người một việc lớn tại một thời điểm, vì nhảy việc liên tục tốn thời gian hơn bất kỳ việc đơn lẻ nào. Nếu khối lượng vẫn không kham nổi, tôi nói sớm kèm phương án, ví dụ cắt phạm vi hoặc thêm người review, thay vì im lặng rồi trễ deadline.',
  },
  'qa-l11': {
    q: 'Thành viên trong team làm việc chưa tốt, bạn góp ý thế nào?',
    a: 'Tôi góp ý riêng, kịp thời, và nói về công việc — không bao giờ nói về con người. Tôi dùng ví dụ cụ thể: "Ba bug report này thiếu các bước tái hiện nên dev phải quay lại hỏi bạn; mình thêm mẫu sẵn nhé." Sau đó hai bên thống nhất một điểm cải thiện cụ thể, và tôi theo dõi tiếp để ghi nhận tiến bộ. Phần lớn vấn đề chất lượng trong team là vấn đề quy trình hoặc sự rõ ràng, nên tôi cũng tự hỏi liệu hướng dẫn của tôi hay mẫu biểu của team đã làm khó các bạn trước không.',
  },
  'qa-l12': {
    q: 'Vì sao chúng tôi nên tuyển bạn cho vị trí Senior QA này?',
    a: 'Vì tôi kết hợp được tay nghề test thực tế với thói quen của một người dẫn dắt. Tôi thiết kế được chiến lược test, xây được automation framework, và khi release gặp rủi ro thì vẫn nhảy vào test exploratory như thường. Kết quả của tôi đo được bằng số: thời gian regression từ 2 ngày xuống 3 giờ, bug lọt ra production giảm 40%, hai bạn tester junior được hướng dẫn thành người tự chịu trách nhiệm độc lập. Và tôi trao đổi về chất lượng bằng ngôn ngữ nghiệp vụ — đó là điều biến QA (Quality Assurance — đảm bảo chất lượng) từ một khoản chi phí thành đối tác mà team tin tưởng.',
  },
  'qa-t01': {
    q: 'Bạn dùng SQL (Structured Query Language — ngôn ngữ truy vấn dữ liệu) trong công việc test như thế nào?',
    a: 'Tôi dùng SQL vào ba việc: chuẩn bị và kiểm tra dữ liệu test; xác minh ứng dụng ghi đúng giá trị, ví dụ kiểm tra tổng tiền và trạng thái đơn hàng sau thanh toán; và điều tra bug bằng cách so sánh database đang chứa gì với UI (User Interface — giao diện người dùng) đang hiển thị gì. Tôi viết join, hàm tổng hợp (aggregation) và subquery thoải mái — chẳng hạn tìm mức lương cao thứ hai theo từng phòng ban là câu query kinh điển tôi viết được ngay tại chỗ. Kiểm tra dữ liệu trực tiếp làm bug report của tôi thuyết phục hơn nhiều, vì tôi chỉ ra được đúng bản ghi nào sai.',
  },
  'qa-t02': {
    q: 'Gặp một lỗi, bạn debug theo cách nào?',
    a: 'Tôi bắt đầu bằng cách tái hiện lỗi cho ổn định và thu hẹp phạm vi: lỗi chỉ xảy ra ở một môi trường, một trình duyệt, một tài khoản hay một bộ dữ liệu? Sau đó kiểm tra từng lớp theo thứ tự: console và tab network của trình duyệt, response của API (Application Programming Interface — giao diện lập trình ứng dụng), log server, cuối cùng là database. Mỗi lần tôi chỉ thay đổi một biến và ghi lại những gì đã biết, để không tự đuổi theo chính mình. Một lỗi tái hiện được trong đúng 3 bước thì coi như đã sửa được một nửa.',
  },
  'qa-t03': {
    q: 'Load test, stress test và performance test khác nhau ở điểm nào?',
    a: 'Performance test là khái niệm bao trùm: hệ thống nhanh và ổn định đến đâu khi có tải. Load test kiểm tra hệ thống ở mức tải đỉnh dự kiến — ví dụ 1.000 người dùng cùng lúc — để xác nhận thời gian phản hồi vẫn trong giới hạn đã thống nhất. Stress test đẩy tải vượt mức đỉnh để tìm điểm gãy và xem hệ thống có hồi phục nhẹ nhàng không. Tôi đang học JMeter, công cụ làm được cả hai loại này. Dù dùng công cụ nào cũng cần test với khối lượng dữ liệu giống production, vì hệ thống chạy nhanh trên database trống thì chẳng chứng minh được gì.',
  },
  'qa-t04': {
    q: 'Là QA (Quality Assurance — đảm bảo chất lượng), bạn làm những kiểm tra bảo mật nào?',
    a: 'Tôi không phải chuyên gia kiểm thử xâm nhập (penetration tester), nhưng QA nào cũng nên bao phủ những điều cơ bản: xác thực và xử lý session, kiểm tra phân quyền như xem dữ liệu của người khác bằng cách sửa ID, kiểm tra dữ liệu đầu vào chống injection và cross-site scripting, và việc lộ dữ liệu nhạy cảm trong response hay log. Tôi cũng kiểm tra thông báo lỗi có làm lộ chi tiết hệ thống không. Kiểm tra sâu hơn thì tôi phối hợp với chuyên gia bảo mật, nhưng riêng những điều cơ bản này đã bắt được kha khá lỗ hổng thật trước khi release.',
  },
  'qa-t05': {
    q: 'Bạn test một hệ thống microservices như thế nào?',
    a: 'Cái khó là lỗi hay ẩn ở chỗ các service tương tác với nhau, chứ không nằm trong từng service riêng lẻ. Tôi test API (Application Programming Interface — giao diện lập trình ứng dụng) của từng service độc lập, rồi dùng contract testing để thay đổi ở phía provider không âm thầm làm hỏng consumer. Với luồng end-to-end, tôi giữ một số ít hành trình critical và dựa vào khả năng quan sát hệ thống — tracing ID trong log — để debug xuyên qua các service. Tôi cũng test hành vi khi có sự cố: một service sập hoặc chậm thì chuyện gì xảy ra, vì khả năng chống chịu là thứ người dùng cảm nhận ngay lập tức.',
  },
  'qa-t06': {
    q: 'Bạn tiếp cận kiểm thử đa trình duyệt, đa thiết bị như thế nào?',
    a: 'Tôi bắt đầu từ dữ liệu người dùng thật: số liệu analytics cho biết trình duyệt và thiết bị nào thực sự quan trọng, tôi dựng ma trận test từ đó thay vì test tất cả. Các tổ hợp phổ biến nhất được test đầy đủ; phần còn lại ít người dùng thì chỉ smoke test, thường qua dịch vụ thiết bị trên cloud. Tôi đặc biệt để ý webview trong ứng dụng và các bản Android cũ, vì đó là nơi khác biệt về bố cục và hành vi hay xuất hiện nhất. Máy ảo (emulator) đáp ứng phần lớn nhu cầu lúc phát triển, nhưng test release cuối cùng luôn phải có thiết bị thật.',
  },
  'qa-t07': {
    q: 'Bạn test việc migrate dữ liệu như thế nào?',
    a: 'Trước hết tôi thống nhất quy tắc chuyển đổi và tiêu chí chấp nhận kèm ví dụ: bản ghi cũ nào sẽ thành bản ghi mới nào. Sau đó test trên bản sao dữ liệu giống production — khối lượng rất quan trọng, vì bug migrate thường chỉ lộ ra khi dữ liệu lớn hoặc gặp bản ghi cũ hiếm. Tôi kiểm tra số lượng, tổng số và lấy mẫu bản ghi đã chuyển đổi bằng SQL (Structured Query Language — ngôn ngữ truy vấn dữ liệu), đồng thời test cả kế hoạch rollback chứ không chỉ đường thuận lợi. Cuối cùng, kiểm tra ứng dụng chạy đúng trên dữ liệu đã migrate, nhất là các bản ghi cũ thiếu trường tùy chọn.',
  },
  'qa-t08': {
    q: 'Bạn đặt những quality gate nào trong pipeline CI/CD (Continuous Integration/Continuous Delivery — tích hợp và triển khai liên tục)?',
    a: 'Pipeline chuẩn của tôi có bốn gate: unit test kèm ngưỡng coverage, phân tích tĩnh (static analysis) không có vấn đề critical mới, bộ smoke tự động chạy trên mỗi pull request, và regression đầy đủ cộng bộ test API (Application Programming Interface — giao diện lập trình ứng dụng) trước khi bản release được duyệt qua. Gate nào fail là pipeline dừng — không bỏ qua bằng tay nếu không có quyết định ghi lại rõ ràng. Tôi cũng thêm kiểm tra hiệu năng nhanh cho các endpoint chính, vì hệ thống chậm dần rất dễ bị bỏ sót. Gate chỉ có tác dụng khi nó nhanh và đáng tin, nên mỗi quý tôi rà lại và bỏ những kiểm tra không còn bắt được lỗi gì nữa.',
  },
  'qa-ai01': {
    q: 'Hiện tại bạn dùng AI (Artificial Intelligence / trí tuệ nhân tạo) trong công việc test như thế nào?',
    a: 'Tôi dùng AI xuyên suốt vòng đời kiểm thử, nhưng luôn coi nó là trợ lý chứ không thay thế phán đoán của mình. Khi đọc yêu cầu, tôi nhờ AI liệt kê những điểm chưa rõ, quy tắc còn thiếu và các trường hợp biên mình có thể bỏ sót. Khi thiết kế test, AI soạn nháp test case và dữ liệu test từ tài liệu, còn tôi rà lại, cắt bớt và tự bổ sung những case rủi ro. Lúc chạy test, AI giúp phân tích log và các lần chạy automation bị fail; sau đó nó soạn nháp báo cáo tổng kết từ ghi chú của tôi. Nguyên tắc của tôi rất đơn giản: AI soạn nháp, tôi quyết định — không có gì vào kế hoạch test hay báo cáo mà chưa qua tay tôi kiểm tra.',
  },
  'qa-ai02': {
    q: 'Làm sao bạn chắc chắn test case do AI (Artificial Intelligence / trí tuệ nhân tạo) tạo ra là đáng tin?',
    a: 'Tôi đối xử với đầu ra của AI như việc của một tester nhanh nhẹn nhưng còn ít kinh nghiệm: hữu ích, nhưng không bao giờ tin mù quáng. Trước hết, tôi tự đối chiếu độ phủ với yêu cầu — AI giỏi đường thuận lợi và các trường hợp âm hiển nhiên, nhưng hay bỏ sót quy tắc nghiệp vụ nằm ngoài tài liệu. Sau đó tôi loại bỏ case trùng lặp và những case mơ hồ, không thực thi hay kiểm chứng được. Với những vùng rủi ro cao, tôi tự thiết kế case và chỉ dùng AI để phản biện. Bộ test cuối cùng là của tôi; AI chỉ giúp tôi có bản nháp đầu tiên nhanh hơn.',
  },
  'qa-ai03': {
    q: 'Rủi ro khi dùng AI (Artificial Intelligence / trí tuệ nhân tạo) trong kiểm thử là gì, và bạn giảm thiểu thế nào?',
    a: 'Rủi ro lớn nhất là sai mà rất tự tin — AI có thể bịa ra một quy tắc nghiệp vụ, một trường dữ liệu hay một kết quả mong đợi nghe rất hợp lý nhưng hoàn toàn sai, và điều đó rất nguy hiểm khi nó nằm trong tiêu chí kiểm chứng. Rủi ro thứ hai là độ phủ hời hợt: bộ case trông đầy đủ nhưng thiếu đúng kịch bản làm mất tiền. Thứ ba là bảo mật dữ liệu, nếu tester dán dữ liệu khách hàng thật vào công cụ bên ngoài. Tôi giảm thiểu bằng cách đối chiếu mọi thứ với tài liệu gốc, tự giữ danh sách rủi ro của riêng mình, chỉ dùng dữ liệu đã ẩn danh hoặc dữ liệu giả, và không bao giờ để AI là nguồn duy nhất của kết quả mong đợi.',
  },
  'qa-ai04': {
    q: 'Bạn sẽ test một tính năng dùng AI (Artificial Intelligence / trí tuệ nhân tạo) hoặc LLM (Large Language Model — mô hình ngôn ngữ lớn) như thế nào?',
    a: 'Cái khó là đầu ra không cố định, nên không thể khẳng định một kết quả mong đợi duy nhất. Thay vào đó, tôi kiểm tra các tính chất: câu trả lời phải nằm trong phạm vi chủ đề cho phép, không được lộ chỉ dẫn hệ thống hay dữ liệu của người dùng khác, phải từ chối hoặc chuyển cho người xử lý khi yêu cầu ngoài phạm vi, và phải đúng với dữ liệu nguồn. Tôi xây một bộ đánh giá cố định gồm các prompt tiêu biểu và cả prompt cố tình phá, chạy lại mỗi khi đổi model hay đổi prompt, và chấm theo tiêu chí rõ ràng — đôi khi kèm mẫu rà soát thủ công. Phần hệ thống xung quanh vẫn test bình thường: độ trễ, timeout, hành vi dự phòng khi model sập, và giới hạn chi phí.',
  },
  'qa-ai05': {
    q: 'Kiểm thử có AI (Artificial Intelligence / trí tuệ nhân tạo) hỗ trợ khác gì với automation testing?',
    a: 'Automation thực thi các kiểm tra đã định sẵn, lặp lại được và cho kết quả cố định — cùng một script cho cùng một phán quyết ở mọi lần chạy, đúng điều regression testing cần. AI hỗ trợ thì mang tính tạo sinh: nó giúp tôi suy nghĩ, soạn nháp và phân tích, nhưng đầu ra thay đổi và cần người rà lại. Trong thực tế hai thứ kết hợp rất tốt: AI giúp tôi viết và bảo trì script automation, chẳng hạn với Playwright, và giúp phân loại lỗi khi suite fail, trong khi bản thân bộ automation vẫn cố định và đáng tin. Tôi sẽ không bao giờ thay một bộ regression bằng một AI "nhìn" ứng dụng rồi đưa ra ý kiến.',
  },
  'qa-ai06': {
    q: 'Bạn viết prompt cho AI (Artificial Intelligence / trí tuệ nhân tạo) thế nào để hiệu quả trong việc QA (Quality Assurance — đảm bảo chất lượng)?',
    a: 'Ngữ cảnh và ràng buộc quan trọng hơn câu chữ khéo léo. Tôi đưa cho AI yêu cầu thật, vai trò người dùng, các quy tắc nghiệp vụ và định dạng đầu ra tôi muốn — ví dụ một bảng gồm điều kiện tiên quyết, các bước và kết quả mong đợi. Tôi yêu cầu nó liệt kê riêng các giả định và câu hỏi còn mở, để những chỗ thiếu lộ rõ thay vì bị âm thầm bịa lấp. Sau đó tôi đào sâu tiếp: "chỗ này có thể hỏng theo cách nào?" và "còn thiếu case nào cho hoàn tiền và thanh toán một phần?". Một prompt tốt thực chất là một bản giao việc test rõ ràng; nếu tôi chưa giao việc được cho AI, có lẽ chính tôi chưa hiểu yêu cầu đủ sâu.',
  },
  'qa-ai07': {
    q: 'Bạn xử lý vấn đề bảo mật dữ liệu thế nào khi dùng công cụ AI (Artificial Intelligence / trí tuệ nhân tạo)?',
    a: 'Tôi không bao giờ dán dữ liệu production, thông tin khách hàng thật, mật khẩu hay tài liệu nhạy cảm chưa công bố vào công cụ AI bên ngoài. Khi thiết kế test, tôi dùng ví dụ đã ẩn danh hoặc dữ liệu giả giữ đúng cấu trúc nhưng không chứa giá trị thật. Trước khi đưa một công cụ vào dùng cho cả đội, tôi kiểm tra chính sách của công ty: dữ liệu đi đâu, có bị dùng để huấn luyện không, và có cần bản doanh nghiệp với kiểm soát dữ liệu hay không. Trong những lĩnh vực bị quản chặt như ngân hàng và y tế, đây không phải thủ tục rườm rà — một lần dán nhầm có thể thành sự cố tuân thủ.',
  },
  'qa-ai08': {
    q: 'Bạn đo thế nào để biết AI (Artificial Intelligence / trí tuệ nhân tạo) có thật sự giúp ích cho việc test không?',
    a: 'Tôi đo kết quả, không đo mức độ sử dụng. Những tín hiệu đáng tin là: thời gian từ lúc có yêu cầu đến khi có bộ test case đã rà xong, tỉ lệ phát hiện defect trước khi release, số defect lọt ra production, và bao nhiêu phần bản nháp của AI sống sót qua vòng rà soát mà không phải sửa. Nếu soạn nhanh hơn nhưng defect lọt ra nhiều hơn, AI không giúp gì cả — nó chỉ tạo ra số lượng. Tôi cũng ghi lại những gợi ý của AI thật sự tìm ra vấn đề, chẳng hạn một trường hợp biên bị thiếu rồi thành defect thật. Sau vài sprint, số liệu thường cho thấy AI giúp nhiều nhất ở khâu soạn nháp và phân tích, ít nhất ở phán đoán cuối cùng — đúng với cách tôi đang dùng nó.',
  },
  'qa-ai09': {
    q: 'AI (Artificial Intelligence / trí tuệ nhân tạo) có tạo được dữ liệu test không? Giới hạn của nó là gì?',
    a: 'Có, và đó là một trong những cách dùng an toàn nhất: AI giỏi tạo dữ liệu đa dạng, trông giống thật — tên, địa chỉ, giá trị biên, định dạng không hợp lệ và những tổ hợp tôi có thể không nghĩ ra. Giới hạn nằm ở tính nhất quán và độ thật ở quy mô lớn. Dữ liệu do AI tạo thường phá vỡ quan hệ giữa các bảng, và nó không tái hiện được những mẫu dữ liệu bẩn của hệ thống cũ thật. Vì vậy, với những bài test nặng về database, tôi vẫn dựng dữ liệu bằng SQL (Structured Query Language — ngôn ngữ truy vấn dữ liệu) và script trên schema thật, còn AI chủ yếu dùng cho sự đa dạng của dữ liệu đầu vào và các giá trị biên. Tôi cũng kiểm tra dữ liệu AI tạo trước khi dùng — một mã kiểm tra sai hay định dạng số định danh không hợp lệ có thể làm mất hàng giờ.',
  },
  'qa-ai10': {
    q: 'AI (Artificial Intelligence / trí tuệ nhân tạo) giúp gì được trong phân tích defect và tìm nguyên nhân gốc rễ?',
    a: 'AI mạnh ở việc nhận diện mẫu: gom các defect giống nhau, tóm tắt log dài, và gợi ý nguyên nhân khả thi từ thông báo lỗi và stack trace. Khi bộ automation fail qua đêm, nó có thể gom năm mươi lỗi thành ba nguyên nhân khả thi nhất, tiết kiệm rất nhiều thời gian phân loại. Nhưng tôi kiểm chứng mọi nguyên nhân được gợi ý bằng bằng chứng — log, dữ liệu và tái hiện lỗi — vì một lời giải thích nghe hợp lý chưa phải là nguyên nhân gốc rễ. Dùng theo cách đó, AI tăng tốc việc điều tra mà không thay thế kỷ luật chứng minh vì sao hệ thống hỏng.',
  },
  'qa-ai11': {
    q: 'AI (Artificial Intelligence / trí tuệ nhân tạo) có thay thế tester manual không?',
    a: 'Nó sẽ thay thế một phần công việc manual, chứ không thay thế tester. Kiểm tra lặp đi lặp lại, soạn những case thường quy và tóm tắt báo cáo là đúng việc AI làm tốt, và tôi sẵn lòng giao những việc đó đi. Phần còn lại là cốt lõi của kiểm thử cấp senior: hiểu rủi ro, chất vấn yêu cầu, nhận ra điều không ai đặc tả, và ra quyết định release khi thông tin chưa đầy đủ. Tester chỉ biết thực thi từng bước thì gặp rủi ro; tester chịu trách nhiệm chất lượng và dùng AI như một đòn bẩy thì càng có giá trị. Đó là hướng tôi đã chủ động đi theo.',
  },
  'qa-ai12': {
    q: 'Bạn sẽ đưa công cụ AI (Artificial Intelligence / trí tuệ nhân tạo) vào một đội QA (Quality Assurance — đảm bảo chất lượng) như thế nào?',
    a: 'Tôi bắt đầu nhỏ, với một việc ít rủi ro mà khối lượng lớn — chẳng hạn soạn nháp test case từ yêu cầu hoặc tóm tắt kết quả regression — và thống nhất quy tắc rà soát trước khi bất kỳ ai dùng. Sau đó đặt hàng rào bảo vệ: chỉ dùng công cụ đã được phê duyệt, không đưa dữ liệu production vào, và mọi đầu ra đều có người chịu trách nhiệm. Tôi đo thử nghiệm một cách trung thực trong vài sprint: thời gian tiết kiệm được, defect tìm thấy, defect lọt ra. Nếu số liệu ủng hộ, tôi mở rộng phạm vi và chia sẻ mẫu prompt cùng ví dụ cho cả đội. Việc áp dụng sẽ thất bại nếu bị ép từ trên xuống mà không có bằng chứng; nó thành công khi tester thấy nó gỡ bỏ đúng những việc họ không thích làm.',
  },
  'qa-tt01': {
    q: 'Phân vùng tương đương là gì, bạn áp dụng thế nào?',
    a: 'Phân vùng tương đương là gom các dữ liệu đầu vào mà hệ thống xử lý giống nhau thành từng nhóm, rồi chỉ test một giá trị đại diện cho mỗi nhóm thay vì test mọi giá trị. Ví dụ, nếu giảm giá áp dụng cho đơn hàng từ 500.000 đến 2.000.000 đồng, tôi chia các vùng dưới mức, trong mức và trên mức đó, cộng thêm các vùng không hợp lệ như số tiền âm hay nhập chữ vào ô số. Giả định ở đây là một giá trị trong vùng chạy đúng thì các giá trị còn lại cũng vậy — vì thế việc chia vùng dựa trên quy tắc nghiệp vụ quan trọng hơn số lượng test case. Tôi dùng kỹ thuật này cho các ô nhập liệu, vai trò người dùng, loại tài khoản và mọi quy tắc có phân loại.',
  },
  'qa-tt02': {
    q: 'Bạn dùng phân tích giá trị biên trong thực tế như thế nào?',
    a: 'Lỗi thường tụ ở rìa của các khoảng giá trị, nên tôi test đúng tại điểm biên và một bước ở mỗi phía. Với ô nhập nhận từ 1 đến 100 ký tự, đó là 0, 1, 2, 99, 100 và 101. Trong ngân hàng và thương mại điện tử, tôi áp dụng cho số tiền, hạn mức, ngày tháng và số lượng: số tiền chuyển tối thiểu và tối đa, ngày cuối của chương trình khuyến mãi, giỏ hàng không có món nào, hay số dư vừa đúng bằng khoản thanh toán. Tôi kết hợp nó với phân vùng tương đương — phân vùng cho tôi các nhóm, giá trị biên chỉ ra chỗ mỗi nhóm dễ hỏng nhất. Lỗi lệch một đơn vị và dùng sai toán tử so sánh là đúng thứ kỹ thuật này bắt được.',
  },
  'qa-tt03': {
    q: 'Khi nào bạn dùng kiểm thử bảng quyết định?',
    a: 'Khi kết quả phụ thuộc vào tổ hợp nhiều điều kiện, bảng quyết định là cách rõ ràng nhất để chắc chắn không tổ hợp nào bị bỏ sót hay mâu thuẫn. Mỗi cột là một quy tắc: điều kiện ở trên, hành động mong đợi ở dưới. Tôi dùng nó cho các quy tắc điều kiện hưởng và tính giá — ví dụ khách có được miễn phí vận chuyển hay không dựa trên giá trị đơn hàng, hạng thành viên và khu vực — và cho các quy tắc bảo hiểm hay tính phí có nhiều điều kiện tương tác với nhau. Việc dựng bảng thường làm lộ ra lỗ hổng ngay trong yêu cầu, như một tổ hợp chưa ai định nghĩa. Khi bảng đã thống nhất, mỗi cột thành một test case, và các tổ hợp không thể xảy ra được loại bỏ có chủ đích chứ không phải do vô tình.',
  },
  'qa-tt04': {
    q: 'Bạn test một luồng công việc bằng kiểm thử chuyển trạng thái như thế nào?',
    a: 'Trước hết tôi vẽ các trạng thái và những chuyển đổi được phép: với một lượt đặt chỗ là chờ xác nhận sang đã xác nhận sang hoàn thành, hoặc chờ xác nhận sang đã hủy. Sau đó tôi test mọi chuyển đổi hợp lệ, và quan trọng không kém là các chuyển đổi không hợp lệ — đặt chỗ đã hoàn thành không được quay về chờ xác nhận, đơn đã hủy không được thanh toán. Chuyển đổi không hợp lệ là nơi lỗi thật ẩn náu, vì lập trình viên thường làm đường thuận lợi mà quên chặn phần còn lại. Tôi cũng test ai được phép kích hoạt từng chuyển đổi, vì khách hàng và quản trị viên thường có quyền khác nhau, và điều gì xảy ra khi thao tác trùng lặp, như xác nhận hai lần hay hủy trong lúc thanh toán đang xử lý. Vòng đời thẻ ngân hàng — đã phát hành, đang hoạt động, bị khóa, hết hạn — là trường hợp kinh điển mà kỹ thuật này phát huy tác dụng.',
  },
  'qa-tt05': {
    q: 'Kiểm thử theo ca sử dụng là gì, nó phù hợp ở đâu?',
    a: 'Kiểm thử theo ca sử dụng đi theo các kịch bản người dùng thật thực hiện để đạt một mục tiêu, bao gồm cả luồng thay thế và luồng ngoại lệ, không chỉ đường thành công chính. Với thanh toán, luồng chính là trả tiền và nhận xác nhận; các luồng thay thế là thẻ bị từ chối, mã giảm giá hết hạn, hàng hết ở bước cuối, hay phiên đăng nhập hết hạn giữa chừng. Kỹ thuật này mạnh ở việc tìm lỗi tích hợp và lỗi luồng nghiệp vụ mà các kỹ thuật mức ô nhập liệu bỏ sót, vì nó test hệ thống đúng cách người dùng trải nghiệm. Tôi dùng nó để phủ đầu-cuối các hành trình quan trọng, kết hợp thêm case biên và case âm trong từng bước.',
  },
  'qa-tt06': {
    q: 'Kiểm thử pairwise là gì, khi nào đáng dùng?',
    a: 'Kiểm thử pairwise phủ mọi cặp giá trị của các tham số với số tổ hợp ít hơn nhiều so với test toàn bộ. Nếu một biểu mẫu có năm trường, mỗi trường bốn lựa chọn, tổ hợp đầy đủ là hơn một nghìn case; pairwise thường chỉ cần vài chục, dựa trên quan sát rằng hầu hết lỗi do một hoặc hai yếu tố tương tác gây ra. Tôi dùng nó cho những vùng nhiều cấu hình: phương thức thanh toán chéo với loại tiền và loại khách hàng, hay tổ hợp thiết bị, hệ điều hành và trình duyệt. Nó không thay thế phân tích rủi ro — các tổ hợp rủi ro cao nhất vẫn được test đích danh — nhưng nó cho độ phủ có hệ thống ở nơi không thể test toàn bộ.',
  },
  'qa-tt07': {
    q: 'Đoán lỗi (error guessing) là gì, bạn làm cho nó có hệ thống thế nào?',
    a: 'Đoán lỗi là dùng kinh nghiệm để dự đoán nơi lập trình viên và hệ thống thường hỏng: dữ liệu trống, gửi trùng lặp, văn bản rất dài, ký tự đặc biệt, phiên hết hạn, số âm, hay thao tác lặp lại thật nhanh. Tự nó nghe có vẻ thiếu cấu trúc, nên tôi biến nó thành hệ thống bằng một danh sách kiểm tra cá nhân xây từ những lỗi tôi đã thật sự gặp, chia theo vùng — xử lý đầu vào, luồng tiền, ngày tháng và múi giờ, phân quyền, và đồng thời. Tôi áp dụng danh sách này cho mọi tính năng và cập nhật nó sau mỗi lỗi lọt ra ngoài. Nó bổ trợ cho các kỹ thuật hình thức: kỹ thuật hình thức phủ những gì đã đặc tả, đoán lỗi tấn công những gì không ai đặc tả.',
  },
  'qa-tt08': {
    q: 'Bạn chạy kiểm thử thăm dò (exploratory) thế nào để không thành bấm ngẫu nhiên?',
    a: 'Tôi chạy theo phiên có giới hạn thời gian với một bản giao việc rõ ràng, chẳng hạn khám phá hành vi hoàn tiền cho đơn thanh toán một phần, và ghi lại mình đã thử gì, tìm thấy gì, còn câu hỏi nào. Trước phiên, tôi chuẩn bị dữ liệu test và nghĩ về rủi ro; trong phiên, tôi đi theo dấu vết — một thông báo lạ hay phản hồi chậm thường dẫn tới lỗi thật. Sau phiên, tôi tổng kết: lỗi đã ghi nhận, vùng đã phủ, và phần nào xứng đáng thành case regression có kịch bản. Kiểm thử thăm dò là nơi tôi tìm ra những lỗi không ai viết test case cho, nhất là ở tính năng mới và luồng phức tạp, nhưng bản giao việc và ghi chép mới là thứ làm nó có trách nhiệm thay vì ngẫu nhiên.',
  },
  'qa-tt09': {
    q: 'Bạn kết hợp các kỹ thuật kiểm thử cho một tính năng thế nào? Cho một ví dụ.',
    a: 'Lấy tính năng chuyển tiền làm ví dụ. Tôi bắt đầu từ quy tắc nghiệp vụ, dùng phân vùng tương đương cho loại tài khoản và khoảng số tiền, rồi giá trị biên ở mức tối thiểu, tối đa và hạn mức ngày. Bảng quyết định xử lý tổ hợp trạng thái người gửi, trạng thái người nhận và loại tiền để quyết định chuyển tiền có được phép không và phí bao nhiêu. Kiểm thử chuyển trạng thái phủ vòng đời giao dịch — đã tạo, đang chờ, hoàn thành, thất bại, đã đảo ngược — gồm cả các chuyển đổi không hợp lệ. Kịch bản ca sử dụng chạy trọn hành trình từ đăng nhập tới xác nhận, và đoán lỗi bổ sung gửi trùng lặp, phiên hết hạn giữa chừng, bấm đúp nút xác nhận. Cuối cùng tôi kiểm chứng dữ liệu trực tiếp: số dư trước và sau, cùng bản ghi giao dịch trong database. Mỗi kỹ thuật phủ một hình dạng rủi ro khác nhau, nên kết hợp lại cho độ phủ sâu mà không làm test case bùng nổ.',
  },
  'qa-tt10': {
    q: 'Kỹ thuật hộp đen, hộp trắng và dựa trên kinh nghiệm khác nhau thế nào?',
    a: 'Kỹ thuật hộp đen — phân vùng tương đương, giá trị biên, bảng quyết định, chuyển trạng thái, ca sử dụng — thiết kế test từ đặc tả mà không nhìn vào code, nên nó kiểm chứng hệ thống phải làm gì. Kỹ thuật hộp trắng dùng cấu trúc bên trong: độ phủ câu lệnh và độ phủ nhánh, kiểm thử đường chạy, chủ yếu ở mức unit và component, để kiểm chứng code hiện có thật sự được chạy qua. Kỹ thuật dựa trên kinh nghiệm — đoán lỗi và kiểm thử thăm dò — dựa vào hiểu biết của tester về lĩnh vực và các lỗi thường gặp. Trong công việc của tôi, tỉ trọng chủ yếu là hộp đen và dựa trên kinh nghiệm ở mức hệ thống, còn độ phủ hộp trắng do lập trình viên phụ trách trong unit test, tôi rà lại ở các module rủi ro. Tester senior chọn tỉ lệ kết hợp theo rủi ro, không theo thói quen.',
  },
  'qa-tt11': {
    q: 'Đồ thị nguyên nhân–kết quả là gì, nó liên quan thế nào tới bảng quyết định?',
    a: 'Đồ thị nguyên nhân–kết quả mô hình hóa cách các tổ hợp điều kiện đầu vào — nguyên nhân — tạo ra đầu ra — kết quả — bằng các quan hệ logic như AND, OR, NOT, cộng thêm các ràng buộc như điều kiện loại trừ lẫn nhau hay điều kiện bắt buộc. Sau đó đồ thị được chuyển thành bảng quyết định, mỗi cột thành một test case. Tôi dùng nó khi quy tắc nghiệp vụ rối và yêu cầu viết rải rác thành từng câu: vẽ đồ thị buộc mọi quan hệ và ràng buộc phải lộ rõ, mâu thuẫn hiện ra ngay. Với quy tắc đơn giản hơn, tôi đi thẳng tới bảng quyết định; đồ thị phát huy tác dụng khi không ai nêu được đầy đủ các quy tắc ở một chỗ.',
  },
  'qa-tt12': {
    q: 'Phương pháp cây phân loại giúp thiết kế test case thế nào?',
    a: 'Phương pháp cây phân loại chia không gian đầu vào thành các khía cạnh phân loại — những mặt quan trọng như phương thức thanh toán, loại khách hàng, giá trị đơn hàng — và mỗi khía cạnh thành các lớp, chẳng hạn thẻ, ví điện tử hay chuyển khoản. Test case được dựng bằng cách kết hợp một lớp từ mỗi khía cạnh, một cách có hệ thống thay vì theo cảm tính. Cây làm độ phủ hiện rõ: bạn thấy lớp nào chưa từng được kết hợp và tổ hợp nào không thể xảy ra. Tôi thấy nó đặc biệt hữu ích trong các buổi làm việc với chuyên viên phân tích nghiệp vụ, vì cây là một bức tranh ai cũng phản biện được, và lớp bị thiếu thường nghĩa là yêu cầu bị thiếu.',
  },
  'qa-tt13': {
    q: 'Kiểm thử cú pháp là gì, bạn test định dạng đầu vào không hợp lệ thế nào?',
    a: 'Kiểm thử cú pháp nhắm vào định dạng của đầu vào: các ô nhập, tập tin và thông điệp phải theo một cấu trúc định sẵn, như địa chỉ email, số thẻ, ngày tháng hay dữ liệu gửi tới API (Application Programming Interface — giao diện lập trình ứng dụng). Tôi test định dạng đúng, rồi phá cú pháp một cách có hệ thống — thiếu dấu phân cách, sai độ dài, ký tự không hợp lệ, đảo thứ tự trường, thừa khoảng trắng, và những giá trị trông đúng nhưng sai mã kiểm tra. Hành vi mong đợi quan trọng không kém việc từ chối: thông báo lỗi rõ ràng, không lưu dữ liệu dở dang, không sập hệ thống. Với API, tôi còn fuzz dữ liệu bằng sai kiểu và giá trị quá lớn, vì bộ phân tích cú pháp là nguồn lỗi bảo mật và ổn định kinh điển.',
  },
  'qa-tt14': {
    q: 'Giải thích các tiêu chí độ phủ hộp trắng: câu lệnh, nhánh, điều kiện và MC/DC.',
    a: 'Độ phủ câu lệnh đo những dòng code nào đã được chạy; độ phủ nhánh yêu cầu mỗi quyết định phải đi cả hai hướng đúng và sai. Độ phủ điều kiện đi xa hơn: từng điều kiện riêng lẻ trong một quyết định phải đúng và sai ít nhất một lần. MC/DC — Modified Condition/Decision Coverage, độ phủ điều kiện/quyết định sửa đổi — yêu cầu chứng minh mỗi điều kiện độc lập ảnh hưởng tới kết quả, đó là lý do nó bắt buộc trong các lĩnh vực an toàn trọng yếu như hàng không. Tiêu chí càng cao càng tìm được nhiều lỗi nhưng càng tốn công, nên tôi chọn tiêu chí theo rủi ro: độ phủ nhánh làm nền cho logic nghiệp vụ, tư duy điều kiện hoặc MC/DC cho quy tắc phức tạp liên quan tiền bạc hay an toàn. Độ phủ là sàn, không phải đích — phủ 100% mà khẳng định kiểm chứng yếu vẫn bỏ sót lỗi.',
  },
  'qa-tt15': {
    q: 'Kiểm thử miền dữ liệu là gì, khác phân tích giá trị biên thế nào?',
    a: 'Phân tích giá trị biên nhìn một biến tại một thời điểm; kiểm thử miền dữ liệu nhìn biên trên nhiều chiều cùng lúc, trong đó một miền là tập hợp các tổ hợp đầu vào được xử lý giống nhau. Một quy tắc cho vay có thể phụ thuộc đồng thời vào thu nhập và số tiền vay, nên biên là một đường thẳng trong không gian hai chiều, không phải một con số đơn lẻ. Tôi test các điểm trên biên, vừa trong biên và vừa ngoài biên, đặc biệt ở các góc nơi hai biên gặp nhau, vì lỗi so sánh ẩn ở đó. Đây là phần mở rộng tự nhiên của phân vùng tương đương và giá trị biên khi quy tắc kết hợp nhiều đầu vào số, điều xảy ra liên tục trong các phép tính ngân hàng và bảo hiểm.',
  },
  'qa-tt16': {
    q: 'Kiểm thử metamorphic là gì, khi nào bạn cần nó?',
    a: 'Kiểm thử metamorphic dành cho tình huống không biết chính xác đầu ra mong đợi — bài toán thiếu tiêu chí kiểm chứng — nhưng biết các quan hệ phải luôn đúng giữa đầu vào và đầu ra. Với chức năng tìm kiếm, thêm bộ lọc không bao giờ được làm tăng số kết quả; với bộ chuyển đổi tiền tệ, đổi đi rồi đổi lại phải cho xấp xỉ số tiền ban đầu; với tính năng gợi ý hay AI (Artificial Intelligence — trí tuệ nhân tạo), diễn đạt lại cùng một câu hỏi không được làm thay đổi câu trả lời về mặt sự thật. Tôi định nghĩa các quan hệ đó, chạy từng cặp test và kiểm tra quan hệ thay vì một giá trị cố định. Đây là một trong số ít kỹ thuật có hệ thống cho tìm kiếm, tối ưu hóa và các tính năng dùng AI.',
  },
  'qa-tt17': {
    q: 'Kiểm thử đột biến (mutation testing) là gì, nó cho bạn biết điều gì?',
    a: 'Kiểm thử đột biến đo chất lượng của chính bộ test. Công cụ cố tình tiêm những lỗi nhỏ vào code — lật một phép so sánh, đổi một toán tử, xóa một câu lệnh — tạo ra các bản đột biến, rồi chạy bộ test. Nếu bộ test vẫn pass, bản đột biến đó sống sót, nghĩa là bộ test không phát hiện được loại lỗi ấy. Điểm đột biến là tỉ lệ phần trăm bản đột biến bị giết. Kỹ thuật này tốn tài nguyên tính toán, nên tôi áp dụng chọn lọc cho các module trọng yếu thay vì toàn bộ code. Giá trị thật của nó là phơi bày khẳng định kiểm chứng yếu: test chạy qua code mà không kiểm tra gì có ý nghĩa trông rất đẹp trong báo cáo độ phủ, nhưng lộ ngay khi kiểm thử đột biến.',
  },
  'qa-tt18': {
    q: 'Kiểm thử dựa trên mô hình là gì, nó phát huy ở đâu?',
    a: 'Kiểm thử dựa trên mô hình là xây một mô hình trừu tượng của hệ thống — thường là máy trạng thái hay mô hình luồng công việc — rồi sinh test case từ mô hình thay vì viết tay từng case. Khi yêu cầu thay đổi, bạn cập nhật mô hình và sinh lại, độ phủ giữ nhất quán. Nó phát huy ở nơi hành vi nặng về trạng thái và sống lâu: vòng đời đơn hàng, quản lý thẻ, luồng phê duyệt, hay xử lý giao thức. Cái giá là xây và bảo trì mô hình, và chính mô hình cũng có thể sai, nên tôi đối chiếu nó với yêu cầu cùng đội nghiệp vụ. Với tính năng CRUD (Create, Read, Update, Delete — tạo, đọc, sửa, xóa) đơn giản thì thừa; với logic trạng thái phức tạp, nó tìm ra những đường đi con người hay quên.',
  },
  'qa-tt19': {
    q: 'Kiểm thử biên mở rộng (robust boundary) là gì, vì sao test cả biên không hợp lệ?',
    a: 'Kiểm thử biên thông thường kiểm tra rìa của khoảng hợp lệ; kiểm thử biên mở rộng đi xa hơn, vào vùng giá trị không hợp lệ, để chắc chắn hệ thống từ chối chúng an toàn. Với ô tuổi nhận từ 18 đến 99, kiểm thử mở rộng thêm 17 và 100, cộng các cực trị như số âm, số 0 và giá trị rất lớn. Điều này quan trọng vì xử lý đầu vào không hợp lệ là nơi trú ngụ của sập hệ thống, hỏng dữ liệu âm thầm và lỗ hổng bảo mật — số lượng âm tạo ra khoản hoàn tiền, hay số tiền tràn làm giá trị quay vòng thành số nhỏ. Tôi luôn kèm kiểm tra hành vi mong đợi: lỗi rõ ràng, không thay đổi trạng thái, không để lại giao dịch dở dang.',
  },
  'qa-tt20': {
    q: 'Bạn chọn độ mạnh kiểm thử tổ hợp thế nào — pairwise hay cao hơn?',
    a: 'Pairwise phủ mọi tương tác hai yếu tố; tổ hợp ba yếu tố phủ mọi bộ ba, với số test cao hơn nhiều. Tôi chọn dựa trên lịch sử lỗi và rủi ro: hầu hết lỗi ngoài thực tế đến từ một hoặc hai yếu tố, nên pairwise là mặc định của tôi cho kiểm thử cấu hình. Tôi nâng lên ba yếu tố, hoặc ép các tổ hợp cụ thể, ở nơi ba yếu tố thật sự tương tác — ví dụ phương thức thanh toán, loại tiền và phân khúc khách hàng cùng quyết định phí và hạn mức. Công cụ sinh tổ hợp theo cách nào cũng được; quyết định của tester senior là tiêu ngân sách ở đâu. Tôi cũng gieo vào bộ sinh tự động những tổ hợp nghiệp vụ sợ nhất, để độ phủ hệ thống không bao giờ lấn át rủi ro đã biết.',
  },
  'qa-d11': {
    q: 'Khi yêu cầu thay đổi hoặc Dev bàn giao code trễ sát ngày release, bạn xử lý test plan thế nào?',
    a: 'Tôi xử lý theo tư duy kiểm thử dựa trên rủi ro. Trước hết là phân tích tác động: thay đổi chạm vào module, bảng dữ liệu và hành trình nào? Sau đó thương lượng lại phạm vi hoặc tiến độ với quản lý dự án — nếu ngày release không lùi được, tôi đề xuất cắt phần ít rủi ro hoặc chuyển sang đợt sau, và cập nhật rõ mục ngoài phạm vi trong test plan. Khi chạy test, tập trung vào luồng chính và các tính năng cốt lõi như giao dịch tiền, tính toán số dư, cộng sanity và regression cho vùng bị ảnh hưởng, thay vì chạy dàn trải khắp nơi. Cuối cùng, bản kế hoạch đã cập nhật được gửi phê duyệt lại, để rủi ro còn lại là quyết định chung có ghi nhận — không phải bất ngờ phát hiện sau release.',
  },
  'qa-d12': {
    q: 'Bạn trực tiếp đóng góp gì vào một bản test plan?',
    a: 'Ở các vai trò của mình, tôi chịu trách nhiệm lập kế hoạch kiểm thử cho mảng sản phẩm phụ trách, nên đóng góp của tôi là trọn vẹn: chốt phạm vi với các bên liên quan, ước lượng công sức kiểm thử, nêu nhu cầu môi trường và dữ liệu test, và liệt kê rủi ro kỹ thuật, nghiệp vụ phát hiện được khi đọc yêu cầu. Trong lúc thực thi, tôi giữ kế hoạch sống — cập nhật phạm vi khi yêu cầu thay đổi, theo dõi entry và exit criteria, báo cáo rủi ro còn lại cho quyết định release. Ngay cả khi test lead giữ tài liệu tổng thể, tester senior vẫn đóng góp ước lượng, nhu cầu dữ liệu, danh sách rủi ro và độ phủ kịch bản cho phần việc của mình; kế hoạch viết mà không có người thực thi tham gia chỉ là tưởng tượng.',
  },
  'qa-d13': {
    q: 'Khi nào bạn quyết định tạm dừng kiểm thử — suspension criteria là gì?',
    a: 'Suspension criteria là điều kiện để dừng kiểm thử và trả bản build về cho Dev, thay vì tester lãng phí thời gian trên một bản build hỏng. Các tình huống điển hình: lỗi chặn ở luồng chính, chẳng hạn không đăng nhập được; môi trường test sập hoặc không ổn định; API (Application Programming Interface — giao diện lập trình ứng dụng) lõi liên tục trả lỗi 500; hoặc dữ liệu database sai lệch đến mức các bước sau không thể test có ý nghĩa. Tôi định nghĩa các tiêu chí này ngay trong test plan từ đầu, kèm tiêu chí tiếp tục lại — phải sửa gì và smoke test đạt gì mới test tiếp. Dừng sớm bảo vệ tiến độ tốt hơn nhiều so với giả vờ đang test.',
  },
  'qa-d14': {
    q: 'Trong Agile/Scrum với sprint một đến hai tuần, có cần test plan không?',
    a: 'Vẫn cần, nhưng không phải tài liệu Waterfall dài năm mươi trang. Trong Agile, test plan thành sprint test plan gọn nhẹ, thường một đến hai trang trên wiki của đội hoặc đính kèm bảng sprint: mục tiêu sprint, các user story cần test, môi trường và dữ liệu cần chuẩn bị, Definition of Done (định nghĩa hoàn thành), entry và exit criteria thu nhỏ theo sprint, và kế hoạch regression cuối sprint. Phần ổn định — cách tiếp cận tổng thể, công cụ, cổng chất lượng — nằm trong test strategy, nên kế hoạch mỗi sprint chỉ gồm phần thay đổi. Ngắn mà cập nhật thắng dài mà không ai đọc.',
  },
  'qa-t09': {
    q: 'Khi kiểm thử một giao dịch chuyển tiền, bạn kiểm tra những gì dưới database?',
    a: 'Tôi không tin thông báo thành công trên màn hình; tôi truy vấn trực tiếp các bảng liên quan — tài khoản, giao dịch, nhật ký kiểm toán — và kiểm tra bốn yếu tố. Thứ nhất, tính chính xác số dư: tài khoản nguồn bị trừ đúng số tiền chuyển cộng phí, tài khoản đích được cộng đúng số tiền chuyển. Thứ hai, trạng thái giao dịch: bản ghi chuyển đúng, ví dụ PENDING sang SUCCESS hoặc FAILED, không kẹt ở trạng thái dở dang. Thứ ba, tính toàn vẹn: nếu giao dịch thất bại giữa chừng, tiền ở tài khoản nguồn phải được hoàn lại — tiền bị trừ mà không tới nơi là lỗi tệ nhất trong ngân hàng. Thứ tư, định dạng và dấu vết kiểm toán: làm tròn số thập phân, thời gian và múi giờ, mã tham chiếu, lịch sử ghi log. Thói quen hộp xám đó là cách tôi bắt những lỗi giao diện che giấu.',
  },
  'qa-t10': {
    q: 'Bạn dùng câu lệnh SQL nào để tìm dữ liệu trùng lặp và dữ liệu mồ côi khi đối soát?',
    a: 'Tìm trùng lặp, tôi gom nhóm theo khóa nghiệp vụ và lọc nhóm có hơn một dòng:\nSELECT txn_id, COUNT(*) FROM transactions GROUP BY txn_id HAVING COUNT(*) > 1;\nTìm dữ liệu mồ côi — giao dịch trỏ tới tài khoản không tồn tại — tôi dùng left join và giữ lại dòng không khớp:\nSELECT t.txn_id FROM transactions t LEFT JOIN accounts a ON t.account_id = a.account_id WHERE a.account_id IS NULL;\nNOT EXISTS diễn đạt cùng kiểm tra đó. Khi đối soát, tôi chạy các câu này sau import, migration và batch job, vì trùng lặp làm tiền bị tính hai lần, còn dữ liệu mồ côi lặng lẽ biến mất khỏi các báo cáo dùng inner join.',
  },
  'qa-t11': {
    q: 'Trong SQL, DELETE, TRUNCATE và DROP khác nhau thế nào khi chuẩn bị hoặc dọn dẹp dữ liệu test?',
    a: 'DELETE xóa các dòng khớp điều kiện WHERE, từng dòng một; nó có ghi log nên rollback được trong transaction, và không reset bộ đếm tự tăng. TRUNCATE làm rỗng toàn bộ bảng rất nhanh, giữ nguyên cấu trúc bảng, reset bộ đếm tự tăng về đầu, và ở hầu hết database không rollback được — nên tôi chỉ dùng trên môi trường test do mình toàn quyền kiểm soát. DROP xóa sạch mọi thứ: dữ liệu, cấu trúc bảng, index và ràng buộc. Để dọn dữ liệu test, tôi ưu tiên DELETE với điều kiện chính xác, hoặc khôi phục từ bản chụp đã biết; TRUNCATE dành cho việc reset database test dùng một lần, còn DROP gần như không bao giờ thuộc về kịch bản test.',
  },
  'qa-t12': {
    q: 'Bạn kiểm thử quy trình tổng hợp dữ liệu cuối ngày (batch job/ETL) trong ngân hàng thế nào?',
    a: 'Ba lớp. Thứ nhất, số lượng bản ghi: số dòng ở nguồn và đích sau khi chạy job phải khớp với tiêu chí chọn kỳ vọng, dòng bị loại phải được hạch toán rõ, không lặng lẽ biến mất. Thứ hai, kiểm tra tổng tiền: SUM(amount) trong hệ thống giao dịch trong ngày phải bằng tổng trên báo cáo đối soát đến đơn vị cuối cùng — trong ngân hàng, lệch một đơn vị là lỗi, không phải nhiễu làm tròn. Thứ ba, biên và ngoại lệ: giao dịch đúng thời điểm cắt sổ như 23:59:59, ký tự đặc biệt, giá trị NULL, dữ liệu đầu vào trùng lặp, và chạy lại job để chứng minh không tính hai lần. Tôi cũng kiểm chứng xử lý khi job thất bại: lần chạy hỏng phải nhìn thấy được, chạy tiếp được, và không bao giờ để dữ liệu xử lý dở được trình bày như kết quả cuối.',
  },
  'qa-p09': {
    q: 'Khi API đối tác, như cổng thanh toán, bị chậm hoặc timeout, bạn kiểm thử những kịch bản nào?',
    a: 'Tôi giả lập phản hồi đối tác chậm vượt ngưỡng timeout bằng mock, và kiểm tra trạng thái giao dịch. Quy tắc trọng yếu: khi timeout, giao dịch phải về PENDING — chờ đối soát — chứ không báo FAILED ngay, vì đối tác có thể đã trừ tiền rồi. Sau đó tôi kiểm chứng các đường phục hồi: cơ chế gọi lại tự động mà không tạo thanh toán trùng, xử lý truy vấn trạng thái hoặc callback khi đối tác cuối cùng phản hồi, và job đối soát chốt các giao dịch đang chờ về trạng thái cuối đúng sự thật. Tôi cũng kiểm tra người dùng thấy gì trong lúc chờ, và nhân viên hỗ trợ có truy vết được giao dịch theo mã tham chiếu không.',
  },
  'qa-p10': {
    q: 'Khi kiểm thử API, bạn kiểm chứng những nguyên tắc REST (Representational State Transfer — kiến trúc truyền trạng thái đại diện) nào?',
    a: 'Tôi kiểm tra ba điểm chính. Thứ nhất, tài nguyên: URL (Uniform Resource Locator — địa chỉ tài nguyên) nên là danh từ, không phải động từ — /accounts/123/transactions chứ không phải /getTransactions — còn hành động để phương thức HTTP (HyperText Transfer Protocol — giao thức truyền siêu văn bản) đảm nhiệm. Thứ hai, không lưu trạng thái: mỗi request phải tự mang đủ thông tin server cần, như token xác thực, nên tôi kiểm tra API (Application Programming Interface — giao diện lập trình ứng dụng) vẫn chạy đúng khi request rơi vào các máy chủ khác nhau và sau khi khởi động lại. Thứ ba, giao diện thống nhất: cách đặt tên, mã trạng thái và định dạng lỗi nhất quán giữa các endpoint. Giữ được ba nguyên tắc này thì API dễ đoán cho phía client và dễ kiểm thử có hệ thống hơn nhiều.',
  },
  'qa-p11': {
    q: 'GET, POST, PUT, PATCH và DELETE khác nhau thế nào? Safe và idempotent nghĩa là gì?',
    a: 'GET để đọc, POST để tạo mới hoặc kích hoạt một hành động, PUT thay thế toàn bộ tài nguyên, PATCH chỉ cập nhật các trường được gửi lên, DELETE để xóa. Phương thức safe là phương thức không làm thay đổi trạng thái — GET là safe, gọi nó không bao giờ được tạo hay sửa dữ liệu, và tôi kiểm tra điều này một cách tường minh. Phương thức idempotent là gọi lặp lại vẫn cho cùng kết quả cuối: GET, PUT, DELETE mặc định là idempotent, còn POST thì không, nên các POST thanh toán cần khóa idempotency. Lỗi kinh điển tôi hay săn là PATCH hành xử như PUT — xóa mất các trường client không gửi — hoặc PUT lặng lẽ chấp nhận body thiếu trường.',
  },
  'qa-p12': {
    q: 'Bạn kiểm thử việc đánh phiên bản API và tính tương thích ngược thế nào?',
    a: 'Trước hết tôi xác nhận phiên bản được thể hiện ở đâu — trên URL (Uniform Resource Locator — địa chỉ tài nguyên) như /v1/ và /v2/, hay trong header — và phiên bản cũ vẫn chạy nguyên vẹn trong lúc client chuyển đổi. Sau đó tôi chạy bộ kiểm thử contract và regression hiện có trên phiên bản mới để bắt các thay đổi phá vỡ tương thích: trường bị xóa hoặc đổi tên, kiểu dữ liệu thay đổi, validation chặt hơn, mã lỗi khác đi. Thêm một trường tùy chọn mới thường an toàn; xóa trường hoặc biến trường tùy chọn thành bắt buộc thì không. Tôi cũng kiểm tra lộ trình khai tử: client dùng phiên bản cũ nhận được tín hiệu rõ ràng và thời gian chuyển đổi, chứ không đột ngột nhận 404.',
  },
  'qa-p13': {
    q: 'Bạn kiểm thử giới hạn tần suất gọi (rate limiting/throttling) trên API thế nào?',
    a: 'Tôi gửi request vượt giới hạn đã thỏa thuận và kiểm chứng API (Application Programming Interface — giao diện lập trình ứng dụng) trả về 429 Too Many Requests, tốt nhất kèm header Retry-After cho client biết khi nào nên gọi lại. Tôi kiểm tra giới hạn áp theo từng client hoặc từng token, để một client lạm dụng không làm đói tài nguyên của những người còn lại, và bộ đếm được reset sau khi hết cửa sổ thời gian. Tôi cũng kiểm chứng lưu lượng hợp lệ ngay dưới ngưỡng không bị ảnh hưởng, và các endpoint nhạy cảm như đăng nhập bị giới hạn chặt hơn nữa, vì đó là nơi tấn công dò mật khẩu nhắm vào. Cuối cùng, phản hồi không được lộ chi tiết nội bộ của hạ tầng giới hạn.',
  },
  'qa-p14': {
    q: 'Bạn kiểm thử thế nào khi API của bên thứ ba mà hệ thống phụ thuộc không khả dụng?',
    a: 'Tôi thay thế thành phần phụ thuộc bằng mock hoặc stub do mình kiểm soát, để giả lập được thành công, lỗi nghiệp vụ, timeout và phản hồi sai định dạng theo ý muốn — những trường hợp sandbox thật hiếm khi cho phép kích hoạt. WireMock hay Postman mock server đều dùng tốt, và kiểm thử contract giúp mock không lệch khỏi nhà cung cấp thật. Nhờ vậy team vẫn kiểm thử được logic của chính mình, nhất là xử lý lỗi và cơ chế gọi lại, mà không bị đối tác chặn. Rủi ro là mock bị trôi lệch, nên tôi kiểm chứng lại với sandbox thật định kỳ và mỗi khi nhà cung cấp thông báo thay đổi.',
  },
  'qa-p15': {
    q: 'Bạn quản lý dữ liệu kiểm thử cho API test thế nào?',
    a: 'Mỗi test tự tạo dữ liệu của mình qua API (Application Programming Interface — giao diện lập trình ứng dụng) hoặc endpoint chuẩn bị dữ liệu, dùng giá trị duy nhất như email hay mã tham chiếu được sinh tự động, và tự dọn dẹp sau khi xong — như vậy các test độc lập và chạy song song an toàn. Tôi tránh phụ thuộc vào bản ghi dùng chung mà tester hay test khác có thể sửa, vì đó là nguyên nhân số một gây flaky cho bộ API test. Với dữ liệu tốn công tạo, như tài khoản đã xác minh, tôi dùng một nhóm nhỏ tài khoản test chuyên dụng với trạng thái đã biết. Dọn dẹp quan trọng ngang chuẩn bị: dữ liệu sót lại lâu ngày sẽ phá vỡ kiểm tra phân trang, tìm kiếm và tính duy nhất.',
  },
  'qa-p16': {
    q: 'Bạn kiểm thử một kịch bản API nối chuỗi đầu-cuối thế nào?',
    a: 'Tôi nối các lời gọi như client thật: xác thực và lấy token, tạo tài nguyên và bắt lấy ID (Identifier — mã định danh) từ phản hồi, dùng ID đó để cập nhật hoặc truy vấn, rồi xóa đi để dọn dẹp. Trong Postman là biến và test script; trong code thì đơn giản là truyền giá trị giữa các request. Ở mỗi bước tôi kiểm chứng không chỉ mã trạng thái mà cả chuyển đổi trạng thái — tạo xong thì đọc được, thanh toán xong trạng thái là PAID, xóa xong trả về 404. Kịch bản nối chuỗi bắt được lỗi tích hợp mà test từng endpoint bỏ sót, ví dụ định dạng ID một endpoint trả ra nhưng endpoint khác lại từ chối.',
  },
  'qa-p17': {
    q: 'Với phản hồi lỗi của API, bạn kiểm tra những gì?',
    a: 'Nhất quán trước tiên: mọi lỗi nên theo cùng một định dạng — mã lỗi ổn định, thông điệp dễ hiểu, và tốt nhất chỉ rõ trường nào sai validation — để client xử lý lỗi bằng chương trình được. Tiếp theo là an toàn: phản hồi lỗi không bao giờ được lộ stack trace, câu lệnh SQL (Structured Query Language — ngôn ngữ truy vấn dữ liệu), đường dẫn file nội bộ hay dữ liệu nhạy cảm, vì kẻ tấn công đọc thông điệp lỗi rất kỹ. Tôi kích hoạt lỗi ở nhiều endpoint và so sánh định dạng của chúng, đồng thời kiểm tra thông điệp giúp được người dùng mà không hé lộ nội bộ hệ thống. Lỗi thiếu nhất quán hoặc rò rỉ thông tin là defect tôi log ngay cả khi mã trạng thái tự nó đã đúng.',
  },
  'qa-p18': {
    q: 'Bạn kiểm thử API tải file lên và tải file xuống thế nào?',
    a: 'Với tải lên, tôi test đường thành công bằng file hợp lệ, rồi đến các giới hạn: dung lượng tối đa, loại file được phép, file rỗng, và file mà phần mở rộng nói dối về nội dung — file thực thi đổi tên phải bị từ chối nhờ kiểm tra nội dung, không được tin vào cái tên. Tôi kiểm tra xử lý request multipart, ID (Identifier — mã định danh) hoặc URL (Uniform Resource Locator — địa chỉ tài nguyên) của file trả về, và file đã lưu lấy lại được nguyên vẹn. Với tải xuống, tôi kiểm chứng header content type, tên file, quyền truy cập — người dùng khác không được tải file của tôi bằng cách đoán ID — và hành vi với file lớn hay tải bị ngắt giữa chừng.',
  },
  'qa-p19': {
    q: 'Bạn kiểm thử webhook và callback thế nào?',
    a: 'Webhook là bất đồng bộ, nên tôi test cả hai chiều: hệ thống của mình gửi đúng, và mình xử lý webhook đến một cách an toàn. Với callback đến, tôi kiểm chứng xác thực chữ ký — request sai hoặc thiếu chữ ký phải bị từ chối — cùng với việc gửi trùng, vì nhà cung cấp sẽ gọi lại và cùng một sự kiện có thể đến hai lần, nên xử lý phải idempotent. Tôi cũng test sự kiện đến sai thứ tự, như hoàn tiền đến trước xác nhận thanh toán, và endpoint phía mình chậm hoặc lỗi để xem hành vi gọi lại của nhà cung cấp. Đường hầm cục bộ hoặc mock receiver giúp tôi bắt và phát lại payload thật.',
  },
  'qa-p20': {
    q: 'Kiểm thử API GraphQL khác kiểm thử REST (Representational State Transfer — kiến trúc truyền trạng thái đại diện) ở điểm nào?',
    a: 'Với GraphQL thường chỉ có một endpoint, client xin đúng các trường mình cần qua query và mutation, nên lấy thừa hay lấy thiếu dữ liệu gần như biến mất. Kiểm thử cũng dịch chuyển theo: tôi kiểm chứng mỗi query chỉ trả đúng trường được xin, các lựa chọn lồng nhau phân giải đúng, và phân quyền áp ở mức từng trường chứ không chỉ từng endpoint — người dùng có thể được xem đơn hàng nhưng không được xem email khách hàng nằm trong đó. Lỗi cũng khác: GraphQL thường trả 200 kèm mảng errors, nên chỉ kiểm tra mã trạng thái sẽ cho qua phản hồi hỏng. Tôi cũng để ý giới hạn độ sâu và độ phức tạp của query, vì một query lồng nhau đắt đỏ có thể thành vấn đề hiệu năng hoặc tấn công từ chối dịch vụ.',
  },
  'qa-db01': {
    q: 'Database testing là gì, gồm những loại chính nào?',
    a: 'Database testing kiểm chứng dữ liệu được lưu trữ, xử lý và truy xuất đúng và an toàn. Tôi chia thành ba loại. Kiểm thử cấu trúc xem chính schema: bảng, cột, kiểu dữ liệu, khóa, ràng buộc, index và stored procedure. Kiểm thử chức năng xem hành vi: transaction, trigger, và các quy tắc nghiệp vụ có giữ vững ở tầng dữ liệu không, ví dụ số dư không bao giờ âm. Kiểm thử phi chức năng bao gồm hiệu năng dưới tải, bảo mật truy cập, sao lưu và khôi phục. Trong các dự án của tôi, kiểm tra chức năng bằng đối soát SQL (Structured Query Language — ngôn ngữ truy vấn dữ liệu) là việc hằng ngày, còn kiểm tra cấu trúc làm mỗi khi schema thay đổi.',
  },
  'qa-db02': {
    q: 'Tính chất ACID là gì, bạn kiểm thử từng tính chất thế nào?',
    a: 'ACID là viết tắt của Atomicity (nguyên tử), Consistency (nhất quán), Isolation (cô lập) và Durability (bền vững). Nguyên tử: transaction thành công trọn vẹn hoặc không gì cả — tôi ngắt một giao dịch chuyển tiền giữa chừng và kiểm chứng cả hai tài khoản đều không đổi. Nhất quán: database chỉ chuyển giữa các trạng thái hợp lệ, nên ràng buộc như số dư không âm giữ vững sau mọi transaction. Cô lập: các transaction đồng thời không nhìn thấy công việc dở dang của nhau — tôi chạy cập nhật song song trên cùng bản ghi và kiểm tra kết quả cuối. Bền vững: đã commit thì dữ liệu sống sót qua sự cố — tôi kiểm chứng bản ghi đã commit còn nguyên sau khi khởi động lại. Hệ thống ngân hàng sống chết nhờ bốn tính chất này, nên tôi kiểm thử tường minh chứ không giả định.',
  },
  'qa-db03': {
    q: 'Bạn kiểm thử các ràng buộc (constraint) của database thế nào?',
    a: 'Tôi cố phá từng loại ràng buộc và kiểm chứng database từ chối dữ liệu xấu bằng lỗi sạch sẽ. Khóa chính: chèn ID (Identifier — mã định danh) trùng phải thất bại. Khóa ngoại: tạo đơn hàng cho khách hàng không tồn tại phải thất bại. Unique: đăng ký cùng một email hai lần phải thất bại. Not null: bỏ trống trường bắt buộc phải thất bại. Check constraint: số tiền âm hoặc ngày kết thúc trước ngày bắt đầu phải thất bại. Tôi test ở cả hai tầng — qua API (Application Programming Interface — giao diện lập trình ứng dụng), nơi phải validate trước và trả 400 thân thiện, và trực tiếp bằng SQL (Structured Query Language — ngôn ngữ truy vấn dữ liệu), vì database là tuyến phòng thủ cuối khi một đường ghi dữ liệu khác xuất hiện.',
  },
  'qa-db04': {
    q: 'Bạn kiểm thử toàn vẹn tham chiếu và hành vi cascade thế nào?',
    a: 'Toàn vẹn tham chiếu nghĩa là bản ghi con luôn trỏ tới một bản ghi cha có thật — không có đơn hàng mồ côi không thuộc khách hàng nào. Tôi kiểm tra điều gì xảy ra khi bản ghi cha bị xóa hoặc khóa của nó thay đổi: schema có cascade xóa xuống các bản ghi con, đặt tham chiếu của chúng thành null, hay chặn hẳn việc xóa, và đó có đúng quy tắc nghiệp vụ mong muốn không. Xóa cascade rất nguy hiểm, nên tôi kiểm chứng chính xác những bảng nào bị ảnh hưởng và bao nhiêu dòng biến mất. Tôi cũng chạy các câu truy vấn tìm dữ liệu mồ côi sau import và migration, vì nạp dữ liệu hàng loạt là nơi toàn vẹn lặng lẽ vỡ.',
  },
  'qa-db05': {
    q: 'Bạn kiểm thử stored procedure, trigger và view thế nào?',
    a: 'Với stored procedure, tôi đối xử như API (Application Programming Interface — giao diện lập trình ứng dụng): gọi với tham số hợp lệ, biên và không hợp lệ, kiểm chứng đầu ra, tập kết quả và tác động phụ lên các bảng. Với trigger, tôi thực hiện hành động kích hoạt — insert, update, delete — và kiểm tra hiệu ứng được kích hoạt xảy ra đúng một lần và chỉ khi cần; trigger đếm trùng một dòng audit là defect kinh điển. Với view, tôi kiểm chứng các dòng và cột trả về khớp dữ liệu gốc và định nghĩa nghiệp vụ, nhất là sau khi bảng nền thay đổi. Tôi cũng kiểm tra phân quyền: tài khoản ứng dụng không được vòng qua procedure để ghi thẳng vào bảng ở nơi bị cấm.',
  },
  'qa-db06': {
    q: 'Bạn kiểm thử index và hiệu năng truy vấn thế nào?',
    a: 'Tôi dùng EXPLAIN, tức kế hoạch thực thi, để xem truy vấn có dùng index hay rơi về quét toàn bảng, rồi đo thời gian truy vấn với khối lượng dữ liệu thực tế — index trông ổn trên một trăm dòng có thể gục trên mười triệu dòng. Sau khi thêm index, tôi chạy lại cùng truy vấn để xác nhận cải thiện và kiểm tra kết quả không đổi. Tôi cũng nhớ mặt chi phí: mỗi index làm insert và update chậm đi, nên đánh index quá tay trên bảng ghi nhiều sẽ phản tác dụng. Bài kiểm tra không phải "có index tồn tại" mà là "các truy vấn quan trọng đủ nhanh và ghi vẫn chấp nhận được".',
  },
  'qa-db07': {
    q: 'Bạn kiểm thử cô lập transaction và các vấn đề đồng thời thế nào?',
    a: 'Tôi chạy các phiên đồng thời trên cùng bản ghi và săn những bất thường kinh điển. Dirty read: một transaction nhìn thấy thay đổi chưa commit của transaction khác mà sau đó bị rollback. Lost update: hai người dùng sửa cùng bản ghi và lần lưu thứ hai lặng lẽ ghi đè lần thứ nhất. Deadlock: hai transaction khóa các dòng theo thứ tự ngược nhau và chặn lẫn nhau — hệ thống phải phát hiện, rollback một bên sạch sẽ và cho người dùng thử lại. Một bài test thực tế là hai lần rút tiền đồng thời từ một tài khoản: số dư cuối phải đúng và không bao giờ âm. Những lỗi này không bao giờ xuất hiện khi test một người dùng, nên trường hợp đồng thời luôn nằm trong kế hoạch của tôi cho mọi tính năng tiền bạc hay tồn kho.',
  },
  'qa-db08': {
    q: 'Bạn kiểm chứng ánh xạ dữ liệu giữa giao diện và database thế nào?',
    a: 'Tôi nhập giá trị đã biết qua UI (User Interface — giao diện người dùng) hoặc API (Application Programming Interface — giao diện lập trình ứng dụng), rồi truy vấn database để xác nhận từng trường rơi đúng cột với đúng kiểu và giá trị — và chiều ngược lại, gieo dữ liệu trong database rồi kiểm tra cách nó hiển thị. Tôi chú ý đặc biệt các biến đổi: ngày giờ và múi giờ, làm tròn thập phân cho tiền, cờ boolean, và văn bản dài có thể bị cột giới hạn lặng lẽ cắt cụt. Lệch độ dài trường giữa giao diện và database là defect tái diễn: UI nhận 100 ký tự, cột chỉ chứa 50, dữ liệu mất mà không có lỗi nào.',
  },
  'qa-db09': {
    q: 'Bạn kiểm thử những trường hợp dữ liệu biên nào trong database?',
    a: 'Null, chuỗi rỗng và số 0 là ba giá trị khác nhau và báo cáo xử lý chúng khác nhau, nên tôi kiểm chứng hệ thống lưu cái nào và truy vấn đếm ra sao. Chuỗi độ dài tối đa, kể cả tiếng Việt có dấu nhiều byte, vì cột tính theo byte có thể cắt cụt văn bản có dấu. Ký tự đặc biệt và dấu nháy, đồng thời thăm dò an toàn trước SQL (Structured Query Language — ngôn ngữ truy vấn dữ liệu) injection. Ngày ở biên: ngày nhuận, cuối năm, và mốc thời gian gần nửa đêm ở các múi giờ khác nhau. Và cực trị số: số tiền lớn nhất kiểu cột chứa được, giá trị nhiều chữ số thập phân hơn thang cho phép, xem chúng được làm tròn hay bị từ chối.',
  },
  'qa-db10': {
    q: 'Bạn kiểm thử sao lưu và khôi phục thế nào?',
    a: 'Bản sao lưu chưa từng được khôi phục chỉ là niềm hy vọng, nên tôi kiểm thử việc khôi phục chứ không phải dấu tick xanh của job sao lưu. Trong môi trường test, tôi khôi phục từ bản sao lưu và kiểm chứng số dòng, các số dư trọng yếu, toàn vẹn tham chiếu, cộng với ứng dụng chạy được trên database đã khôi phục. Tôi kiểm tra khôi phục theo thời điểm: khôi phục về ngay trước một thay đổi xấu đã biết và xác nhận dữ liệu sau mốc đó bị loại, dữ liệu trước mốc còn nguyên. Tôi cũng kiểm chứng thời gian sao lưu và thời hạn lưu giữ khớp mục tiêu khôi phục nghiệp vụ đã thỏa thuận, và thất bại phải báo cho ai đó thay vì lặng lẽ hỏng.',
  },
  'qa-db11': {
    q: 'Giải thích các phép join trong SQL (Structured Query Language — ngôn ngữ truy vấn dữ liệu) bằng một ví dụ kiểm thử thực tế.',
    a: 'Inner join chỉ trả các dòng khớp ở cả hai bảng; left join trả mọi dòng của bảng trái cộng phần khớp của bảng phải, chỗ không khớp thì null; right join là hình ảnh gương, còn full join giữ mọi thứ từ cả hai phía. Việc kiểm thử hằng ngày của tôi: tìm khách hàng chưa từng đặt đơn bằng left join từ khách hàng sang đơn hàng với điều kiện ID (Identifier — mã định danh) đơn hàng là null — đó cũng là cách tôi săn dữ liệu mồ côi hoặc thiếu khi đối soát. Chọn sai join là lỗi báo cáo phổ biến: inner join lặng lẽ loại khách hàng không có đơn, nên tổng số trông hợp lý nhưng sai.',
  },
  'qa-db12': {
    q: 'WHERE và HAVING khác nhau ở điểm nào? Bạn dùng hàm tổng hợp trong kiểm thử thế nào?',
    a: 'WHERE lọc dòng trước khi gom nhóm; HAVING lọc nhóm sau khi tổng hợp. Vậy "giao dịch trên một triệu" là điều kiện WHERE, còn "tài khoản có hơn năm giao dịch hôm nay" cần GROUP BY với HAVING COUNT(*) > 5. Trong kiểm thử, tôi dùng hàm tổng hợp để đối soát: SUM số tiền theo tài khoản, theo ngày hoặc theo trạng thái phải khớp chính xác với báo cáo hay tổng từ API (Application Programming Interface — giao diện lập trình ứng dụng). Gom nhóm theo trạng thái và so sánh số lượng cũng là cách tôi phát hiện bản ghi kẹt ở trạng thái bất thường sau một lần chạy batch.',
  },
  'qa-db13': {
    q: 'Khi nào bạn tạo dữ liệu kiểm thử bằng SQL (Structured Query Language — ngôn ngữ truy vấn dữ liệu) thay vì qua UI (User Interface — giao diện người dùng) hay API (Application Programming Interface — giao diện lập trình ứng dụng)?',
    a: 'Tôi dùng SQL khi cần những trạng thái chậm hoặc không thể tới được qua UI — tài khoản có năm năm lịch sử, khoản vay đúng ngày đáo hạn, hay hàng nghìn dòng cho kiểm tra hiệu năng. Nó nhanh và chính xác, nhưng vòng qua validation của ứng dụng, nên tôi có thể tạo dữ liệu mà hệ thống thật không bao giờ tạo; tôi giữ các câu insert nhất quán với quy tắc nghiệp vụ và ràng buộc. Trong database test dùng chung, tôi đánh dấu dữ liệu của mình bằng ký hiệu dễ nhận, dùng giá trị duy nhất và dọn dẹp sau đó để không phá tester khác. Với kịch bản đầu-cuối, tôi vẫn tạo dữ liệu qua API, vì chính đường đi đó đang được kiểm thử.',
  },
  'qa-db14': {
    q: 'Bạn kiểm thử trường audit và xóa mềm (soft delete) thế nào?',
    a: 'Với trường audit, tôi tạo và cập nhật bản ghi bằng các người dùng khác nhau và kiểm chứng created_at, created_by, updated_at, updated_by được đặt đúng, trường created không bao giờ thay đổi ở các lần cập nhật sau, và mốc thời gian dùng múi giờ nhất quán. Với xóa mềm, tôi xóa một bản ghi và kiểm chứng nó biến mất khỏi truy vấn thông thường và UI (User Interface — giao diện người dùng) nhưng vẫn còn trong bảng với cờ hoặc mốc thời gian đã xóa, các bản ghi liên quan giữ nhất quán, và báo cáo loại trừ nó. Tôi cũng test các biên khó: tạo lại bản ghi với cùng giá trị unique sau khi xóa mềm, và khôi phục bản ghi đã xóa nếu hệ thống hỗ trợ.',
  },
  'qa-m01': {
    q: 'Kiểm thử ứng dụng native, hybrid và mobile web khác nhau thế nào?',
    a: 'Ứng dụng native (viết riêng cho từng hệ điều hành) thì tôi kiểm thử hành vi riêng của từng nền tảng: quyền truy cập, giới hạn chạy nền, sinh trắc học và quy định của kho ứng dụng. Ứng dụng hybrid (web bọc trong vỏ native) thì phải kiểm thêm cầu nối giữa phần web và tính năng native như camera hay lưu trữ, vì lỗi hay nằm ở đó. Mobile web chạy trên trình duyệt, không cài đặt, không qua duyệt kho, nhưng phải phủ nhiều trình duyệt, kích thước màn hình và thao tác chạm. Phần nghiệp vụ dùng chung, khác nhau ở chỗ rủi ro nền tảng nằm đâu.',
    short: 'Native phải test riêng từng nền tảng về quyền, chạy nền và quy định kho ứng dụng. Hybrid thêm rủi ro ở cầu nối web–native. Mobile web cần phủ trình duyệt và kích thước màn hình thay cho test cài đặt. Nghiệp vụ dùng chung, dồn sức vào chỗ rủi ro.',
    followUps: [
      { question: 'Loại nào khó kiểm thử nhất?', answer: 'Theo kinh nghiệm của tôi là hybrid, vì lỗi có thể đến từ phần web, vỏ native hoặc cầu nối giữa hai bên mà thông báo lỗi hiếm khi chỉ rõ. Tôi cô lập bằng cách chạy cùng luồng trên trình duyệt thường và trong ứng dụng để xem hỏng ở đâu.' },
    ],
  },
  'qa-m02': {
    q: 'Bạn chọn ma trận thiết bị và hệ điều hành để kiểm thử mobile thế nào?',
    a: 'Tôi bắt đầu từ dữ liệu người dùng thật: họ dùng thiết bị và phiên bản hệ điều hành nào nhiều nhất, rồi chọn ma trận phủ phần lớn người dùng cộng các biên rủi ro — hệ điều hành cũ nhất còn hỗ trợ, bản mới nhất, một máy yếu ít bộ nhớ, và các kích thước màn hình phổ biến. Tôi dùng tư duy pairwise (kết hợp từng cặp yếu tố) để số tổ hợp không phình: luồng quan trọng chạy trên máy phổ biến nhất, phần còn lại kiểm tra nhanh. Ma trận rà lại mỗi bản phát hành vì tỷ lệ người dùng thay đổi.',
    short: 'Tôi dựng ma trận từ dữ liệu người dùng thật: thiết bị và hệ điều hành phổ biến nhất, cộng bản cũ nhất còn hỗ trợ, bản mới nhất và một máy yếu. Luồng quan trọng chạy trên máy chính, còn lại kiểm tra nhanh, rà lại mỗi bản phát hành.',
    followUps: [
      { question: 'Nếu nhóm chỉ có vài máy thật thì sao?', answer: 'Thì ưu tiên quyết liệt: máy phổ biến nhất cho regression đầy đủ, một máy yếu và một máy hệ điều hành mới nhất cho kiểm tra nhanh, còn độ phủ rộng dùng thiết bị đám mây hoặc giả lập. Mỗi sprint tôi luân phiên thêm một máy khác.' },
    ],
  },
  'qa-m03': {
    q: 'Khi nào dùng giả lập là đủ, khi nào bắt buộc máy thật?',
    a: 'Giả lập nhanh, rẻ và rất hợp cho giai đoạn đầu: bố cục, luồng cơ bản, nhiều phiên bản hệ điều hành và regression tự động. Nhưng giả lập không tái hiện đúng phần cứng thật — chất lượng camera, cảm biến vân tay, độ chính xác GPS (Global Positioning System — hệ thống định vị toàn cầu), hao pin, nóng máy, chuyển mạng hay tùy biến của hãng sản xuất. Nguyên tắc của tôi: khám phá và tự động hoá trên giả lập, xác nhận luồng quan trọng và tính năng chạm phần cứng trên máy thật, và luôn kiểm tra vòng cuối trên máy thật trước khi phát hành.',
    short: 'Giả lập để nhanh và phủ rộng: bố cục, luồng cơ bản, nhiều phiên bản hệ điều hành, regression tự động. Máy thật bắt buộc cho camera, sinh trắc học, GPS, pin, chuyển mạng và vòng kiểm tra cuối trước phát hành.',
    followUps: [
      { question: 'Lỗi nào giả lập hay bỏ sót?', answer: 'Vấn đề hiệu năng và bộ nhớ trên máy yếu. Ứng dụng chạy mượt trên máy tính mạnh giả lập có thể giật hoặc bị hệ điều hành tắt trên điện thoại hai gigabyte RAM (Random Access Memory — bộ nhớ truy cập ngẫu nhiên), nên tôi luôn giữ một máy thật yếu trong ma trận.' },
    ],
  },
  'qa-m04': {
    q: 'Bạn kiểm thử cài đặt, nâng cấp và gỡ ứng dụng mobile thế nào?',
    a: 'Cài mới thì tôi kiểm tra lần mở đầu tiên, thiết lập mặc định, và hành vi khi chưa có tài khoản, không có mạng. Nâng cấp mới là phần rủi ro: tôi cài bản production cũ, tạo dữ liệu thật — phiên đăng nhập, bản nháp, file đã tải, cài đặt — rồi nâng cấp và kiểm chứng dữ liệu còn nguyên, phiên còn dùng được hoặc đăng nhập lại nhẹ nhàng, chuyển đổi cơ sở dữ liệu không hỏng gì. Tôi cũng nâng cấp nhảy nhiều phiên bản chứ không chỉ một bước. Gỡ ứng dụng thì kiểm tra dữ liệu local đã xoá và cài lại không sống lại trạng thái cũ bất ngờ.',
    short: 'Cài mới: lần mở đầu, mặc định, chưa tài khoản, không mạng. Nâng cấp: cài bản cũ, tạo dữ liệu và phiên thật, nâng cấp rồi kiểm chứng dữ liệu và đăng nhập còn nguyên. Gỡ: dữ liệu local sạch, cài lại từ đầu.',
    followUps: [
      { question: 'Vì sao phải nâng cấp từ bản cũ xa, không chỉ bản liền trước?', answer: 'Vì nhiều người dùng bỏ qua bản cập nhật. Chuyển đổi dữ liệu chạy được từ bản liền trước vẫn có thể hỏng từ ba bản trước, nơi cấu trúc cơ sở dữ liệu khác nhiều hơn. Tôi test từ bản cũ nhất còn phổ biến trong người dùng.' },
    ],
  },
  'qa-m05': {
    q: 'Bạn kiểm thử quyền truy cập như camera, vị trí và thông báo thế nào?',
    a: 'Tôi kiểm thử trọn vòng đời quyền: lần xin đầu tiên có giải thích rõ, cho phép, từ chối, từ chối vĩnh viễn, và thu hồi sau đó trong cài đặt hệ thống khi ứng dụng đang chạy hoặc chạy nền. Ứng dụng phải xuống cấp nhẹ nhàng — tính năng cần camera thì giải thích lý do và chỉ đường tới cài đặt, không bao giờ crash (sập ứng dụng) hay xin quyền lặp vòng. Tôi cũng kiểm tra thời điểm xin: xin vị trí trước khi người dùng thấy giá trị thì dễ bị từ chối, nên phải xin đúng ngữ cảnh. Cuối cùng, cấp quyền trong cài đặt rồi quay lại thì tính năng phải chạy ngay, không cần khởi động lại ứng dụng.',
    short: 'Tôi test cho phép, từ chối, từ chối vĩnh viễn và thu hồi trong cài đặt giữa chừng. Ứng dụng phải giải thích, xuống cấp nhẹ nhàng, không crash hay xin lặp. Xin quyền đúng ngữ cảnh, cấp trong cài đặt xong quay lại phải dùng được ngay.',
    followUps: [
      { question: 'Lỗi quyền nào bạn gặp nhiều nhất?', answer: 'Ứng dụng chỉ kiểm tra quyền một lần lúc khởi động. Người dùng thu hồi trong cài đặt rồi quay lại thì tính năng crash hoặc trắng màn hình. Tôi luôn đưa ca thu hồi-rồi-quay-lại vào checklist.' },
    ],
  },
  'qa-m06': {
    q: 'Bạn kiểm thử gián đoạn và hành vi chạy nền/quay lại ứng dụng thế nào?',
    a: 'Tôi làm gián đoạn ứng dụng ở những thời điểm nhạy cảm: cuộc gọi đến lúc đang thanh toán, thông báo hiện khi đang gõ, báo thức kêu, cảnh báo pin yếu, chuyển sang ứng dụng khác giữa luồng. Sau đó kiểm tra trạng thái: dữ liệu đang nhập còn nguyên, thanh toán không bị nhân đôi, bộ đếm giờ và tải lên tiếp tục hoặc dừng sạch. Với chạy nền, tôi để ứng dụng ở nền vài phút rồi vài giờ, vì hệ điều hành có thể tắt nó; quay lại phải khôi phục màn hình và phiên, hoặc giải thích việc đăng nhập lại. Tôi cũng khoá màn hình giữa lúc xem video, tải file và dẫn đường.',
    short: 'Tôi gián đoạn ở thời điểm nhạy cảm — gọi đến lúc thanh toán, thông báo khi đang gõ, pin yếu, chuyển ứng dụng — và kiểm chứng trạng thái còn nguyên, không nhân đôi. Để nền vài phút đến vài giờ, quay lại phải khôi phục màn hình và phiên nhẹ nhàng.',
    followUps: [
      { question: 'Lỗi gián đoạn kinh điển là gì?', answer: 'Mất dữ liệu đang nhập hoặc nhân đôi giao dịch. Người dùng nghe điện thoại giữa lúc thanh toán, quay lại bấm trả lần nữa và bị trừ tiền hai lần. Vì vậy luồng thanh toán cần idempotency (gửi lại cùng một yêu cầu nhiều lần vẫn chỉ xử lý một lần) kèm khôi phục trạng thái.' },
    ],
  },
  'qa-m07': {
    q: 'Bạn kiểm thử điều kiện mạng, chế độ ngoại tuyến và đồng bộ dữ liệu trên mobile thế nào?',
    a: 'Tôi kiểm thử trên mạng bị bóp băng thông — 3G chậm, Wi-Fi chập chờn, mất gói nhiều — chứ không chỉ mất mạng hẳn, vì mạng chậm mới lộ lỗi timeout (hết thời gian chờ), thử lại và gửi trùng. Sau đó bật chế độ máy bay giữa hành động: gửi biểu mẫu, mất mạng, có mạng lại, kiểm chứng ứng dụng xếp hàng, thử lại đúng một lần và hiện trạng thái trung thực. Với đồng bộ, tôi tạo xung đột: sửa cùng bản ghi ngoại tuyến trên điện thoại và trực tuyến trên web, nối mạng lại và kiểm tra quy tắc xử lý xung đột — bản ghi cuối thắng, gộp, hay hỏi người dùng — được áp dụng và nhìn thấy được. Tôi cũng chuyển qua lại Wi-Fi và dữ liệu di động giữa lúc tải lên, tải xuống.',
    short: 'Tôi test mạng chậm và mất gói, không chỉ mất mạng hẳn, vì chúng lộ lỗi timeout và gửi trùng. Mất mạng giữa hành động phải xếp hàng và thử lại một lần. Đồng bộ thì tạo xung đột ngoại tuyến–trực tuyến và kiểm tra quy tắc xử lý.',
    followUps: [
      { question: 'Bạn giả lập mạng kém bằng cách nào?', answer: 'Bằng công cụ bóp băng thông và tuỳ chọn nhà phát triển trên máy, cộng một điểm sóng yếu thật để đối chứng. Tôi định nghĩa sẵn các hồ sơ mạng — 3G chậm, Wi-Fi mất gói, rớt mạng ngắn — để kết quả lặp lại được giữa các bản dựng.' },
    ],
  },
  'qa-m08': {
    q: 'Bạn kiểm tra cử chỉ, xoay màn hình và các kích thước màn hình khác nhau thế nào?',
    a: 'Về cử chỉ, tôi kiểm tra vùng chạm đủ lớn, vuốt, chụm phóng to, nhấn giữ và kéo để làm mới hoạt động nhất quán, và cử chỉ hệ thống — vuốt quay lại, thanh home — không xung đột cử chỉ trong ứng dụng. Về xoay màn hình, tôi xoay ở mọi màn hình chính giữa lúc đang làm: xem video, biểu mẫu đã gõ dữ liệu, hộp thoại đang mở; trạng thái phải còn và bố cục phải thích ứng chứ không kéo giãn. Về kích thước, tôi kiểm tra điện thoại nhỏ nhất còn hỗ trợ, máy lớn và máy tính bảng nếu có: chữ bị cắt, phần tử chồng nhau, bàn phím che ô nhập, vùng an toàn quanh tai thỏ. Tôi cũng tăng cỡ chữ hệ thống, vì cài đặt trợ năng hay làm vỡ bố cục lặng lẽ.',
    short: 'Cử chỉ: vùng chạm, vuốt, chụm, nhấn giữ, không xung đột cử chỉ hệ thống. Xoay màn hình giữa lúc đang nhập và mở hộp thoại, trạng thái phải còn. Kích thước từ máy nhỏ nhất tới máy tính bảng, chữ cắt, bàn phím che, tai thỏ, cỡ chữ lớn.',
    followUps: [
      { question: 'Lỗi bố cục nào chỉ xuất hiện trên màn hình nhỏ?', answer: 'Bàn phím che nút gửi hoặc ô đang gõ mà không cuộn được. Nó qua mặt trên máy test lớn và hỏng trên máy nhỏ, nên màn hình nhỏ nhất còn hỗ trợ luôn nằm trong ma trận của tôi.' },
    ],
  },
  'qa-m09': {
    q: 'Bạn kiểm thử thông báo đẩy (push notification) thế nào?',
    a: 'Tôi kiểm thử cả chuỗi: thời điểm xin quyền, đăng ký token (mã định danh thiết bị nhận thông báo), nhận thông báo khi ứng dụng đang mở, chạy nền và đã bị tắt hẳn, và bấm vào thì phải mở đúng nội dung chứ không chỉ về trang chủ. Tôi kiểm tra nội dung: tiêu đề, thân, ảnh, số huy hiệu, và dữ liệu nhạy cảm không hiện trên màn hình khoá. Sau đó là đường phủ định: từ chối quyền, tắt thông báo trong cài đặt, token hết hạn sau khi cài lại, thông báo trùng, và một loạt thông báo dồn dập. Tôi cũng kiểm chứng giờ yên lặng và thông báo tiếp thị tôn trọng việc từ chối ngay lập tức.',
    short: 'Tôi test xin quyền, đăng ký token, nhận khi đang mở, chạy nền và đã tắt hẳn, bấm vào mở đúng nội dung. Kiểm tra số huy hiệu, riêng tư màn hình khoá, từ chối quyền, cài lại, trùng và dồn dập.',
    followUps: [
      { question: 'Vì sao thông báo đến ở nền tảng này mà không đến nền tảng kia?', answer: 'Thường do cấu hình: chứng chỉ hoặc khoá của APNs (Apple Push Notification service — dịch vụ thông báo đẩy của Apple) so với FCM (Firebase Cloud Messaging — dịch vụ thông báo của Firebase), hoặc ứng dụng không đăng ký token sau đăng nhập. Tôi so nhật ký đăng ký token từng nền tảng trước khi đổ lỗi cho máy.' },
    ],
  },
  'qa-m10': {
    q: 'Bạn kiểm thử deep link (liên kết mở thẳng vào màn hình trong ứng dụng) thế nào?',
    a: 'Tôi kiểm thử liên kết từ mọi điểm vào: thông báo đẩy, email, SMS (Short Message Service — tin nhắn văn bản), mã QR (Quick Response — mã phản hồi nhanh) và ứng dụng khác. Mỗi liên kết phải mở đúng màn hình với đúng dữ liệu, cả khi ứng dụng đang chạy lẫn khởi động lạnh. Sau đó là ca khó: mở liên kết khi chưa đăng nhập — đăng nhập xong phải đi tiếp tới đích chứ không thả người dùng về trang chủ; liên kết hết hạn hoặc sai định dạng; liên kết tới nội dung đã xoá; và chưa cài ứng dụng thì chuyển tới kho ứng dụng hoặc trang web nhẹ nhàng. Tôi cũng kiểm tra nút quay lại từ màn hình mở bằng liên kết có hợp lý không.',
    short: 'Tôi mở liên kết từ thông báo, email, SMS, QR và ứng dụng khác, cả khi đang chạy và khởi động lạnh, kiểm chứng đúng màn hình và dữ liệu. Test chưa đăng nhập, hết hạn, sai định dạng, nội dung đã xoá và chưa cài ứng dụng.',
    followUps: [
      { question: 'Lỗi deep link nào làm người dùng khó chịu nhất?', answer: 'Bấm thông báo về một đơn hàng cụ thể mà rơi về trang chủ, phải tự tìm lại. Thường do tham số liên kết bị rơi lúc khởi động lạnh hoặc sau đăng nhập, nên tôi test riêng hai đường đó.' },
    ],
  },
  'qa-m11': {
    q: 'Bạn kiểm thử đăng nhập sinh trắc học và dự phòng bằng mã PIN thế nào?',
    a: 'Tôi kiểm thử đăng ký, mở khoá thành công, các lần thất bại và đường dự phòng: sau vài lần sinh trắc học sai, ứng dụng phải mời nhập PIN (Personal Identification Number — mã số cá nhân) hoặc mật khẩu, kèm khoá tạm hợp lý. Tôi kiểm tra ca biên: thêm vân tay mới trong cài đặt hệ thống thì ứng dụng nhạy cảm phải huỷ hoặc xác minh lại đăng nhập sinh trắc học; xoá hết vân tay; nhận diện khuôn mặt đeo kính hoặc trong tối; và hộp sinh trắc học hiện trên màn hình nhạy cảm sau khi chạy nền. Tôi cũng kiểm chứng sinh trắc học chỉ mở khoá lưu local — máy chủ vẫn ép hết hạn phiên — và huỷ hộp thoại không để ứng dụng ở trạng thái nửa đăng nhập.',
    short: 'Tôi test đăng ký, thành công, sai nhiều lần chuyển PIN và khoá tạm, thêm hoặc xoá vân tay trong cài đặt. Sinh trắc học chỉ mở khoá local, máy chủ vẫn ép hết hạn phiên, huỷ hộp thoại không được nửa đăng nhập.',
    followUps: [
      { question: 'Vì sao thêm vân tay mới lại quan trọng?', answer: 'Vì ai thêm được vân tay vào điện thoại đang mở khoá cũng mở được ứng dụng ngân hàng. Ứng dụng nhạy cảm phát hiện thay đổi đăng ký sinh trắc học và bắt nhập lại mật khẩu; tôi test đúng kịch bản đó.' },
    ],
  },
  'qa-m12': {
    q: 'Bạn kiểm thử thanh toán và mua hàng trong ứng dụng mobile thế nào?',
    a: 'Tôi kiểm thử bằng tài khoản sandbox (môi trường thử) và thẻ test: mua thành công, thẻ bị từ chối, không đủ số dư, và huỷ ở bảng thanh toán của kho ứng dụng. Kiểm tra quan trọng nằm ở gián đoạn và nhân đôi: tắt ứng dụng sau khi trả tiền nhưng trước xác nhận, mất mạng lúc kiểm chứng, bấm mua hai lần — người dùng phải nhận vật phẩm đúng một lần và bị trừ tiền đúng một lần. Tôi kiểm chứng hoá đơn được xác thực ở máy chủ, khôi phục giao dịch mua sau khi cài lại, hoàn tiền thu hồi quyền lợi, và các trạng thái gia hạn, ân hạn, hết hạn của gói đăng ký. Giá phải khớp kho ứng dụng, gồm tiền tệ và thuế theo vùng.',
    short: 'Tôi dùng tài khoản sandbox cho thành công, từ chối, thiếu số dư và huỷ. Tắt ứng dụng sau khi trả tiền và rớt mạng lúc kiểm chứng để chứng minh không trừ hai lần, không mất vật phẩm. Test cả khôi phục mua, hoàn tiền và trạng thái gói đăng ký.',
    followUps: [
      { question: 'Lỗi mua trong ứng dụng tệ nhất là gì?', answer: 'Trừ tiền mà không giao vật phẩm, thường khi ứng dụng chết giữa thanh toán ở kho và kiểm chứng ở máy chủ. Cách sửa là xác thực hoá đơn phía máy chủ kèm hàng đợi giao dịch chờ, và tôi test riêng đường khôi phục đó.' },
    ],
  },
  'qa-m13': {
    q: 'Bạn kiểm thử hiệu năng ứng dụng mobile: thời gian mở, pin, bộ nhớ và dung lượng thế nào?',
    a: 'Tôi đo khởi động lạnh, khởi động ấm và thời gian tới nội dung đầu tiên có ý nghĩa trên máy yếu, không chỉ máy cao cấp, và so với bản phát hành trước để bắt suy giảm. Về pin, tôi chạy phiên dùng thật — xem video, theo dõi vị trí, đồng bộ nền — và để ý giữ máy thức hay gọi mạng quá dày. Về bộ nhớ, tôi điều hướng sâu, mở nhiều ảnh, chạy nền rồi quay lại, kiểm tra rò rỉ bộ nhớ và bị hệ điều hành tắt. Dung lượng ứng dụng quan trọng với người dùng ít bộ nhớ và dữ liệu, nên tôi theo dõi dung lượng tải và cài đặt mỗi bản. Số liệu đưa vào báo cáo phát hành kèm thiết bị và điều kiện đo.',
    short: 'Tôi đo khởi động lạnh và ấm trên máy yếu, so với bản trước. Chạy phiên thật để đo pin, điều hướng sâu để tìm rò bộ nhớ và bị tắt, theo dõi dung lượng mỗi bản, luôn ghi thiết bị và điều kiện.',
    followUps: [
      { question: 'Vấn đề hiệu năng nào người dùng báo mà phòng lab bỏ sót?', answer: 'Hao pin do hành vi nền: kiểm tra vị trí quá dày hoặc đồng bộ thử lại liên tục trên mạng kém. Nó hiếm khi lộ trong test ngắn, nên trước bản lớn tôi thêm test để qua đêm và phiên mạng yếu.' },
    ],
  },
  'qa-m14': {
    q: 'Bạn xử lý kiểm thử crash, ANR và báo cáo lỗi trên mobile thế nào?',
    a: 'Với crash (sập ứng dụng), tôi tái hiện bằng bước chính xác, rồi thu thập stack trace (dấu vết lỗi), phiên bản ứng dụng, mẫu máy, phiên bản hệ điều hành, và có xảy ra trên máy khác không. ANR (Application Not Responding — ứng dụng không phản hồi) nghĩa là luồng chính bị chặn quá lâu, nên tôi ghi ứng dụng đang làm gì — việc nặng trên luồng giao diện, lưu trữ chậm, hay khoá lẫn nhau. Báo cáo lỗi mobile tốt gồm: các bước, kỳ vọng so với thực tế, thiết bị và hệ điều hành, bản dựng, điều kiện mạng, video hoặc ảnh chụp, và nhật ký kèm thời gian. Tôi cũng theo dõi tỷ lệ không crash sau phát hành và coi tăng đột biến là chặn mở rộng phát hành.',
    short: 'Tôi tái hiện crash bằng bước chính xác, thu stack trace, bản dựng, thiết bị, hệ điều hành và mạng. Với ANR, tìm cái chặn luồng chính. Báo cáo gồm bước, kỳ vọng so thực tế, video, nhật ký có thời gian; tỷ lệ không crash quyết định mở rộng phát hành.',
    followUps: [
      { question: 'Báo cáo crash nào là vô dụng?', answer: 'Chỉ nói \'ứng dụng crash trên điện thoại của tôi\' mà không phiên bản, thiết bị hay các bước. Không có chúng, lập trình viên không tái hiện được. Tôi đính kèm nhật ký và kiểm tra có riêng máy đó không trước khi tạo lỗi.' },
    ],
  },
  'qa-m15': {
    q: 'Bạn tiếp cận tự động hoá mobile bằng Appium và trang trại thiết bị đám mây thế nào?',
    a: 'Với Appium, tôi tự động hoá luồng ổn định, giá trị cao — đăng nhập, giao dịch cốt lõi, kiểm tra nhanh regression — dùng định danh trợ năng thay vì chữ hay toạ độ dễ vỡ, và thiết kế chống chập chờn: chờ tường minh theo trạng thái, không ngủ cố định, chỉ thử lại khi đã hiểu nguyên nhân. Giả lập trong tích hợp liên tục cho phản hồi nhanh; trang trại thiết bị đám mây (cloud device farm — dàn máy thật cho thuê qua mạng) cho độ phủ máy thật và phiên bản hệ điều hành trong lần chạy đêm hoặc trước phát hành. Tôi giữ bộ tự động nhỏ và đáng tin, vì bộ test chập chờn bị mọi người bỏ qua còn tệ hơn bộ nhỏ được tin tưởng. Kiểm thử khám phá thủ công vẫn phủ cử chỉ, gián đoạn và phần cứng.',
    short: 'Tôi tự động hoá luồng ổn định giá trị cao bằng Appium với định danh trợ năng và chờ tường minh, giả lập trong tích hợp liên tục cho nhanh, trang trại đám mây cho độ phủ máy thật ban đêm. Bộ test nhỏ và đáng tin; thủ công phủ phần cứng và gián đoạn.',
    followUps: [
      { question: 'Vì sao bộ tự động hoá mobile hay chập chờn?', answer: 'Do thời gian và môi trường: hiệu ứng chuyển động, mạng biến thiên, hộp thoại quyền và khác biệt thiết bị. Tôi chống bằng chờ theo trạng thái chứ không ngủ, đặt lại trạng thái ứng dụng giữa các test, và cách ly test chưa hiểu nguyên nhân chập chờn.' },
    ],
  },
  'qa-m16': {
    q: 'Bạn kiểm thử phát hành qua kho ứng dụng: kênh beta, phát hành theo giai đoạn và bắt buộc cập nhật thế nào?',
    a: 'Tôi kiểm thử qua đúng đường phân phối thật: bản kênh nội bộ hoặc TestFlight (kênh thử nghiệm của Apple) cài như người dùng nhận, vì ký và đóng gói của kho khác bản gỡ lỗi. Trước phát hành, tôi kiểm chứng trang giới thiệu, ảnh chụp, quyền khai báo và nhãn riêng tư khớp hành vi thật. Trong phát hành theo giai đoạn, tôi theo dõi tỷ lệ không crash, đánh giá và chỉ số phễu chính theo phiên bản, kèm kế hoạch dừng nếu xấu đi. Với bắt buộc cập nhật, tôi kiểm tra cổng phiên bản tối thiểu: bản cũ thấy nhắc nâng cấp rõ ràng, không lách vào luồng hỏng, và cổng không nhốt người dùng ở vùng kho chưa nhận được bản cập nhật.',
    short: 'Tôi test bản ký kho qua kênh nội bộ hoặc TestFlight, kiểm chứng giới thiệu và nhãn riêng tư khớp hành vi, theo dõi tỷ lệ không crash và phễu khi phát hành theo giai đoạn kèm kế hoạch dừng. Bắt buộc cập nhật phải chặn bản cũ rõ ràng, không nhốt người dùng.',
    followUps: [
      { question: 'Vì sao phải test bản kho nếu bản gỡ lỗi đã qua?', answer: 'Vì ký, thu gọn và đóng gói có thể làm hỏng thứ bản gỡ lỗi che giấu — làm rối mã phá phản chiếu, thiếu tài nguyên, sai quyền đặc biệt. Bản kho là bản người dùng chạy, nên đó là bản tôi ký duyệt.' },
    ],
  },
  'qa-m17': {
    q: 'Kiểm thử viên thủ công kiểm tra những điều cơ bản nào về bảo mật mobile?',
    a: 'Tôi kiểm tra phần quan sát được: dữ liệu nhạy cảm không lưu dạng chữ thường trên máy, token phiên hết hạn và bị thu hồi khi đăng xuất, ảnh chụp màn hình hay xem trước ứng dụng gần đây không lộ số tài khoản, và sao chép-dán hay bộ nhớ tạm không phơi trường nhạy cảm. Tôi kiểm tra ứng dụng cảnh báo hoặc chặn trên máy đã root hoặc jailbreak (bẻ khoá hệ điều hành) nếu chính sách yêu cầu, lưu lượng dùng HTTPS (HyperText Transfer Protocol Secure — giao thức truyền siêu văn bản bảo mật) khắp nơi và không dữ liệu nhạy cảm trong URL (Uniform Resource Locator — địa chỉ tài nguyên), và deep link không kích hoạt được hành động như chuyển tiền khi chưa xác thực. Ghim chứng chỉ và kiểm tra mức mã thuộc chuyên gia bảo mật, nhưng tôi kiểm chứng hành vi chúng tạo ra, như từ chối thiết lập proxy (máy chủ trung gian) nghe lén.',
    short: 'Tôi test bảo mật quan sát được: không lưu nhạy cảm dạng thường, token hết hạn và thu hồi khi đăng xuất, không lộ qua ảnh chụp hay xem trước, xử lý root/jailbreak theo chính sách, HTTPS khắp nơi, deep link nhạy cảm phải xác thực.',
    followUps: [
      { question: 'Kiểm thử bảo mật thủ công dừng ở đâu?', answer: 'Ở hành vi quan sát được. Tôi không dịch ngược mã nhị phân hay tấn công mật mã; tôi kiểm chứng lưu trữ, phiên, truyền tải và kiểm soát truy cập, rồi chuyển mối lo mức mã cho chuyên gia bảo mật kèm bước tái hiện cụ thể.' },
    ],
  },
  'qa-m18': {
    q: 'Bạn kiểm thử trợ năng và bản địa hoá trên mobile thế nào?',
    a: 'Về trợ năng, tôi bật trình đọc màn hình — VoiceOver hoặc TalkBack — và hoàn thành luồng chính bằng nghe: mọi điều khiển cần nhãn có nghĩa, thứ tự tiêu điểm theo thứ tự thị giác, ảnh cần mô tả hoặc đánh dấu trang trí. Tôi cũng kiểm tra cỡ chữ hệ thống lớn, chữ đậm, chế độ tối và giảm chuyển động, đảm bảo không cắt hay chồng chữ. Về bản địa hoá, tôi chuyển sang ngôn ngữ dài nhất được hỗ trợ, kiểm tra định dạng ngày, số và tiền tệ, bố cục phải-sang-trái nếu áp dụng, và chuỗi dịch vừa nút không bị cắt. Giả lập bản địa hoá sớm trong phát triển giúp bắt chuỗi cứng trước khi bản dịch thật về.',
    short: 'Tôi hoàn thành luồng chính bằng VoiceOver hoặc TalkBack, kiểm tra nhãn và thứ tự tiêu điểm, cộng cỡ chữ lớn, chế độ tối, giảm chuyển động. Bản địa hoá thì test ngôn ngữ dài nhất, định dạng ngày và tiền, bố cục phải-sang-trái, chuỗi vừa khung.',
    followUps: [
      { question: 'Lỗi trợ năng phổ biến nhất trên ứng dụng mobile là gì?', answer: 'Nút chỉ có biểu tượng mà không nhãn, trình đọc màn hình chỉ đọc \'nút\'. Sửa rẻ và dễ bắt bằng cách duyệt màn hình với trình đọc bật, việc nằm trong checklist của tôi.' },
    ],
  },
  'qa-m19': {
    q: 'Bạn xử lý phân mảnh hệ điều hành và hành vi riêng theo phiên bản thế nào?',
    a: 'Phân mảnh nghĩa là hành vi khác nhau theo phiên bản hệ điều hành và hãng sản xuất: giới hạn chạy nền, mô hình quyền, quy tắc thông báo và tối ưu pin đều thay đổi qua các phiên bản, và vài hãng tắt ứng dụng nền rất mạnh tay. Tôi giữ checklist hành vi nhạy phiên bản và kiểm thử trên bản cũ nhất còn hỗ trợ, bản nơi quy tắc thay đổi, và bản mới nhất. Khi hệ điều hành beta mới xuất hiện, tôi chạy kiểm tra nhanh sớm để tìm hỏng hóc trước khi người dùng nâng cấp. Tôi cũng đọc ghi chú phát hành về thay đổi hành vi — lưu trữ giới hạn, báo thức chính xác, bộ chọn ảnh — và biến mỗi thay đổi thành test đích thay vì hy vọng regression bắt được.',
    short: 'Tôi theo dõi hành vi nhạy phiên bản — giới hạn nền, quyền, thông báo, pin — và test trên bản cũ nhất, bản đổi quy tắc và bản mới nhất. Hệ điều hành beta mới được kiểm tra nhanh sớm, ghi chú phát hành thành test đích.',
    followUps: [
      { question: 'Cho ví dụ hỏng riêng theo phiên bản được không?', answer: 'Vị trí nền và báo thức chính xác bị siết ở Android mới, nên tính năng nhắc việc lặng lẽ ngừng kêu sau nâng cấp hệ điều hành. Mã ứng dụng không đổi, quy tắc nền tảng đổi. Vì vậy ghi chú phát hành hệ điều hành là đầu vào kiểm thử của tôi.' },
    ],
  },
  'qa-m20': {
    q: 'Chiến lược regression cho bản phát hành mobile của bạn là gì?',
    a: 'Tôi xếp lớp. Kiểm tra nhanh và luồng cốt lõi tự động chạy mọi bản dựng trên giả lập. Trước phát hành, regression thủ công tập trung vào phần tự động hoá không phủ được: quyền, gián đoạn, cử chỉ, phần cứng và nâng cấp từ bản production trước, trên các máy chính của ma trận. Rủi ro quyết định độ sâu: vùng vừa thay đổi và vùng hay hỏng được chú ý đầy đủ; vùng ổn định chỉ kiểm tra nhanh. Sau phát hành, chỉ số phát hành theo giai đoạn — tỷ lệ không crash, đánh giá kho, phiếu hỗ trợ — là tín hiệu regression cuối, kèm kế hoạch dừng và bản vá nóng sẵn sàng. Mỗi lỗi lọt ra ngoài thành test case hoặc mục checklist mới.',
    short: 'Tự động kiểm tra nhanh mọi bản dựng, regression thủ công tập trung trước phát hành cho quyền, gián đoạn, phần cứng và nâng cấp trên máy chính. Rủi ro quyết độ sâu, chỉ số phát hành theo giai đoạn là tín hiệu cuối, lỗi lọt thành test mới.',
    followUps: [
      { question: 'Làm sao regression mobile không phình mãi?', answer: 'Tôi tỉa theo giá trị: test không bao giờ hỏng và phủ vùng rủi ro thấp chuyển sang chạy thưa hơn, trùng lặp được gộp, tự động hoá hấp thụ kiểm tra ổn định. Mục tiêu là bộ regression vừa nhịp phát hành mà không cắt phủ quan trọng.' },
    ],
  },
  'qa-f11': {
    q: "Kiểm thử chức năng và phi chức năng khác nhau ở điểm nào?",
    a: "Kiểm thử chức năng kiểm tra hệ thống làm gì: từng tính năng có chạy đúng yêu cầu không, ví dụ lệnh chuyển tiền có chuyển đúng số tiền tới đúng tài khoản không. Kiểm thử phi chức năng kiểm tra hệ thống làm tốt tới đâu: hiệu năng, bảo mật, khả năng sử dụng, khả năng tiếp cận, độ tin cậy và tương thích. Một tính năng có thể qua hết test chức năng mà vẫn làm người dùng thất vọng vì mất mười giây mới phản hồi hoặc không dùng được bằng bàn phím. Vì vậy khi lập kế hoạch, tôi liệt kê rõ các yêu cầu phi chức năng, kèm mục tiêu đo được đã thống nhất với team, vì đây là loại yêu cầu hay bị bỏ ngỏ nhất.",
  },
  'qa-f12': {
    q: "Kiểm thử tĩnh là gì, và QA (Quality Assurance — đảm bảo chất lượng) tìm được gì khi review?",
    a: "Kiểm thử tĩnh là xem xét các sản phẩm công việc mà không chạy phần mềm: review yêu cầu, user story, thiết kế, test case và code, cộng với các công cụ phân tích tĩnh như linter. Khi review yêu cầu, tôi tìm chỗ mơ hồ, quy tắc còn thiếu, chỗ mâu thuẫn và tiêu chí chấp nhận không kiểm thử được, kiểu \"trang phải tải nhanh\" mà không có con số. Phát hiện lỗ hổng ở giai đoạn này chỉ tốn một cuộc trao đổi; phát hiện sau khi phát hành thì tốn công sửa, test lại, có khi thành sự cố. Vì thế tôi coi review là công việc kiểm thử thật sự, có ghi lại phát hiện, chứ không phải thủ tục.",
  },
  'qa-t16': {
    q: "Kiểm thử khả năng tiếp cận (accessibility testing) là gì, và bạn tiếp cận nó thế nào?",
    a: "Kiểm thử khả năng tiếp cận kiểm tra xem người khuyết tật có dùng được sản phẩm không — người dùng trình đọc màn hình, chỉ dùng bàn phím, phóng to màn hình, hoặc thị lực kém hay mù màu. Chuẩn tham chiếu thường dùng là WCAG (Web Content Accessibility Guidelines — hướng dẫn về khả năng tiếp cận nội dung web), dựa trên bốn nguyên tắc: nội dung phải nhận biết được, thao tác được, hiểu được và bền vững. Cách làm của tôi kết hợp ba lớp: quét tự động để bắt lỗi rõ ràng như thiếu nhãn hay độ tương phản thấp, kiểm tra thủ công bằng bàn phím và trình đọc màn hình trên các hành trình chính, và đưa tiêu chí accessibility vào user story để được thiết kế từ đầu thay vì vá lúc cuối. Công cụ tự động chỉ tìm được một phần vấn đề, nên lớp thủ công là bắt buộc.",
  },
  'qa-t17': {
    q: "Bạn kiểm thử điều hướng bằng bàn phím và hỗ trợ trình đọc màn hình thế nào?",
    a: "Với bàn phím, tôi cất chuột đi và đi hết các hành trình chính chỉ bằng Tab, Shift+Tab, Enter, Space, phím mũi tên và Escape. Tôi kiểm tra mọi phần tử tương tác đều tới được, thứ tự focus theo đúng thứ tự hiển thị, viền focus luôn nhìn thấy, hộp thoại giữ focus bên trong và trả focus về chỗ cũ khi đóng, và không có chỗ nào bị kẹt bàn phím. Với trình đọc màn hình, tôi dùng công cụ thật như NVDA (NonVisual Desktop Access — trình đọc màn hình miễn phí) trên Windows hoặc VoiceOver trên thiết bị Apple, và nghe xem nút và liên kết có tên rõ nghĩa không, tiêu đề và vùng trang có đúng không, nhãn ô nhập và thông báo lỗi có được đọc lên không, và các cập nhật động như thông báo thành công có được đọc không.",
  },
  'qa-t18': {
    q: "Những kiểm tra accessibility nào tự động hóa được, và giới hạn của chúng là gì?",
    a: "Tôi tự động hóa được các kiểm tra dựa trên quy tắc bằng thư viện như axe-core, chạy trong Playwright hoặc pipeline CI (Continuous Integration — tích hợp liên tục) trên các trang chính: thiếu alt text cho ảnh, thiếu nhãn cho ô nhập, độ tương phản màu không đủ, thuộc tính ARIA (Accessible Rich Internet Applications — chuẩn thuộc tính hỗ trợ tiếp cận) sai, trùng ID, thiếu khai báo ngôn ngữ trang. Tôi cho build fail khi có vi phạm nghiêm trọng mới, để bắt lỗi hồi quy sớm. Giới hạn là điều quan trọng: công cụ thấy được ảnh có alt text nhưng không biết nội dung đó có ý nghĩa không, và không đánh giá được thứ tự focus, luồng có hợp lý khi dùng trình đọc màn hình không, hay thông báo lỗi có dễ hiểu không. Những thứ đó vẫn cần kiểm tra thủ công trên hành trình chính.",
  },
  'qa-t19': {
    q: "Bạn lập kế hoạch kiểm thử hiệu năng thế nào?",
    a: "Tôi chưa chạy một bài load test đầy đủ ở dự án nào; tôi đang học phần này với JMeter, và đây là cách tôi sẽ lập kế hoạch. Tôi sẽ bắt đầu từ câu hỏi mà bài test phải trả lời, ví dụ \"luồng thanh toán có chịu được lúc cao điểm dự kiến với thời gian phản hồi p95 dưới hai giây không?\", và thống nhất các mục tiêu đó với team chứ không tự đặt ra. Sau đó tôi sẽ dựng mô hình tải từ số liệu thực tế trên production hoặc dự báo nghiệp vụ: những hành trình nào, tỉ lệ ra sao, bao nhiêu người dùng đồng thời và tốc độ yêu cầu đến. Môi trường nên càng giống production càng tốt, với khối lượng dữ liệu thực tế, và cần ghi lại số liệu nền trước mọi thay đổi để so sánh kết quả. Cuối cùng tôi sẽ chọn loại test — load ở mức cao điểm dự kiến, stress vượt quá mức đó, soak chạy kéo dài nhiều giờ — và các chỉ số máy chủ cần theo dõi trong lúc chạy.",
  },
  'qa-t20': {
    q: "Bạn xem những chỉ số nào trong báo cáo load test?",
    a: "Theo những gì tôi học được, các con số phải đọc cùng nhau. Phía client có throughput tính theo số yêu cầu hoặc giao dịch mỗi giây, các phân vị thời gian phản hồi như p90, p95 và p99, và tỉ lệ lỗi, vì throughput cao mà lỗi tăng thì không phải thành công. Tôi sẽ không dựa vào thời gian phản hồi trung bình, vì nó che mất phần đuôi chậm mà người dùng thật cảm nhận được. Phía máy chủ, tôi sẽ xem CPU (Central Processing Unit — bộ xử lý trung tâm), bộ nhớ, garbage collection, mức dùng thread pool và connection pool, thời gian truy vấn database và độ dài hàng đợi, để biết tài nguyên nào bão hòa trước. Tôi cũng sẽ xem xu hướng theo thời gian: thời gian phản hồi cứ tăng dần dù tải không đổi thường là dấu hiệu rò rỉ bộ nhớ hoặc hàng đợi phình ra.",
  },
  'qa-t21': {
    q: "Điều gì làm một kịch bản load test sát thực tế?",
    a: "Theo tôi hiểu khi học JMeter, ghi lại một hành trình một lần rồi phát lại với nhiều người dùng là chưa đủ. Kịch bản cần correlation — lấy các giá trị động như session token hay mã đơn hàng từ phản hồi trước để dùng cho yêu cầu sau — và parameterization (tham số hóa), để mỗi người dùng ảo đăng nhập bằng một tài khoản khác và tìm dữ liệu khác nhau, thay vì cùng đánh vào một bản ghi đã được cache. Kịch bản cũng cần think time (thời gian nghỉ giữa các bước) và tăng tải dần, vì người dùng thật không gửi yêu cầu liên tục hay cùng đổ vào trong một giây. Tôi cũng sẽ thêm kiểm tra nội dung phản hồi, vì một trang lỗi trả về nhanh không phải là giao dịch thành công.",
  },
  'qa-t22': {
    q: "Thời gian phản hồi xấu đi khi có tải. Bạn tìm điểm nghẽn thế nào?",
    a: "Tôi chưa làm việc này trên một bài load test đầy đủ, nhưng đây là cách tôi sẽ làm. Trước tiên tôi sẽ tìm mức tải mà từ đó hiệu năng bắt đầu xấu đi, và những yêu cầu nào bị ảnh hưởng — tất cả thì gợi ý một tài nguyên dùng chung, chỉ một số thì chỉ ra đoạn code hoặc câu truy vấn cụ thể. Sau đó tôi sẽ cùng developer và DevOps đối chiếu thời điểm đó với chỉ số máy chủ: CPU hoặc bộ nhớ chạm ngưỡng, connection pool hay thread pool cạn, truy vấn database chậm, chờ khóa, hoặc hàng đợi phình ra. Trace của APM (Application Performance Monitoring — giám sát hiệu năng ứng dụng) giúp được nhiều ở đây, vì nó cho thấy thời gian bị tiêu ở đâu bên trong một yêu cầu chậm, qua các service và lệnh gọi database. Team nên thay đổi từng thứ một rồi chạy lại đúng bài test đó, để biết bản sửa nào thực sự có tác dụng.",
  },
  'qa-a13': {
    q: "Cơ chế auto-waiting và web-first assertion của Playwright hoạt động thế nào?",
    a: "Trước một thao tác như click hay fill, Playwright tự chờ cho tới khi phần tử sẵn sàng thao tác: đã gắn vào trang, đang hiển thị, đứng yên chứ không đang chạy hiệu ứng, được bật, và nhận được sự kiện. Các web-first assertion như expect(locator).toHaveText() hay toBeVisible() liên tục thử lại cho tới khi điều kiện đúng hoặc hết thời gian chờ, thay vì kiểm tra một lần. Kết hợp lại, chúng loại bỏ hầu hết nhu cầu chờ tường minh và gần như mọi lệnh sleep cố định — một nguồn chính gây test chập chờn (flaky). Lỗi hay gặp là đọc giá trị trước, ví dụ bằng textContent(), rồi mới so sánh bằng expect thông thường, làm mất cơ chế thử lại và đưa sự chập chờn quay về.",
  },
  'qa-a14': {
    q: "Bạn xử lý đăng nhập và xác thực trong test Playwright thế nào?",
    a: "Đăng nhập qua UI (User Interface — giao diện người dùng) ở mọi test vừa chậm vừa khiến mọi test phụ thuộc vào trang đăng nhập. Thay vào đó, tôi đăng nhập một lần trong một setup project — qua UI, hoặc nhanh hơn là qua API (Application Programming Interface — giao diện lập trình ứng dụng) — và lưu trạng thái trình duyệt bằng storageState, tức là lưu cookie và local storage ra một file. Các test project khác khai báo phụ thuộc vào setup đó và dùng lại trạng thái đã lưu, nên bắt đầu là đã đăng nhập sẵn. Với nhiều vai trò, tôi giữ mỗi vai trò một file trạng thái, các file này không đưa vào version control, và bản thân luồng đăng nhập vẫn có test riêng.",
  },
  'qa-a15': {
    q: "Bạn mock request mạng trong Playwright thế nào và khi nào?",
    a: "Playwright chặn được request bằng page.route(): tôi có thể trả về phản hồi giả, sửa phản hồi thật, hủy request, hoặc chỉ chờ nó và xem app đã gửi gì. Tôi dùng mock để tới những trạng thái khó tạo bằng dữ liệu thật — danh sách rỗng, lỗi máy chủ năm trăm, timeout, tên rất dài, hoặc dịch vụ bên thứ ba không có môi trường test. Nó cũng làm test UI (User Interface — giao diện người dùng) nhanh và ổn định hơn khi backend không phải là thứ bài test đó cần kiểm tra. Rủi ro là mock lệch dần so với API (Application Programming Interface — giao diện lập trình ứng dụng) thật, nên tôi dựa dữ liệu mock trên contract thật và vẫn chạy test đầu-cuối với backend thật cho các hành trình quan trọng.",
  },
  'qa-a16': {
    q: "Fixture trong Playwright là gì, và vì sao nên dùng?",
    a: "Fixture là một phần chuẩn bị test dùng lại được, Playwright tạo ra khi cần và tự dọn dẹp. Những thứ có sẵn như page, context và request vốn đã là fixture; với test.extend tôi thêm fixture riêng, ví dụ một trang đã đăng nhập, một page object, hoặc một người dùng test được tạo qua API (Application Programming Interface — giao diện lập trình ứng dụng) và xóa sau khi test xong. Test chỉ khai báo cần fixture nào, nên phần chuẩn bị không bị chép đi chép lại giữa các file, và đoạn dọn dẹp sau use() vẫn chạy kể cả khi test fail. Fixture có thể có phạm vi test — tạo cho từng test — hoặc phạm vi worker — tạo một lần cho mỗi worker, hữu ích với tài nguyên tốn kém.",
  },
  'qa-a17': {
    q: "Một test Playwright chỉ fail trên CI (Continuous Integration — tích hợp liên tục). Bạn debug thế nào?",
    a: "Tôi cấu hình pipeline để giữ bằng chứng: trace ở lần chạy lại đầu tiên, ảnh chụp và video khi fail, tất cả xuất ra thành artifact. Trace viewer là công cụ hữu ích nhất, vì nó cho xem từng thao tác kèm ảnh chụp DOM (Document Object Model — cấu trúc trang) trước và sau, cùng request mạng và log console, nên tôi thấy được trang thực sự trông thế nào lúc fail. Sau đó tôi so CI với máy mình: chế độ headless, kích thước màn hình, CPU chậm hơn, nhiều worker chạy song song dùng chung dữ liệu, múi giờ, và dữ liệu test có ở máy mình mà CI không có. Tôi tái hiện ở máy với đúng các thiết lập đó, và nếu nguyên nhân là tranh chấp thời điểm hay dữ liệu dùng chung, tôi sửa test hoặc sửa app chứ không chỉ thêm retry.",
  },
  'qa-l13': {
    q: "Definition of Done là gì, và QA (Quality Assurance — đảm bảo chất lượng) đóng góp gì vào nó?",
    a: "Definition of Done là danh sách kiểm tra chung của team mà mọi hạng mục backlog phải đạt trước khi được tính là xong — ví dụ code đã review, tiêu chí chấp nhận đã test, test tự động đã thêm và đang pass, không còn lỗi nghiêm trọng đang mở, tài liệu đã cập nhật. Nó khác với tiêu chí chấp nhận, vốn riêng cho từng story; Definition of Done áp dụng cho tất cả. Là QA, tôi giúp làm cho các phần liên quan tới kiểm thử cụ thể và kiểm chứng được, như cần những cấp độ test nào và các lỗi nhỏ đã biết thì xử lý ra sao. Tôi cũng nêu ra ở buổi retrospective khi các hạng mục cứ được gọi là xong trong khi những bước kiểm tra quan trọng bị bỏ qua.",
  },
  'qa-l14': {
    q: "Kỹ sư QA (Quality Assurance — đảm bảo chất lượng) làm gì trong từng sự kiện Scrum?",
    a: "Trong buổi refinement backlog, tôi đặt câu hỏi để làm lộ ra quy tắc còn thiếu và trường hợp biên, và giúp viết tiêu chí chấp nhận kiểm thử được — thường qua một buổi three amigos ngắn với product owner và một developer. Trong sprint planning, tôi đảm bảo công sức test, dữ liệu test và nhu cầu môi trường được tính vào ước lượng, chứ không phải nghĩ tới sau. Trong daily scrum, tôi nêu sớm các vướng mắc, như môi trường hỏng hay một story chưa test được. Trong sprint review, tôi có thể trình diễn hành vi đã được test và nêu các giới hạn đã biết, còn ở retrospective tôi mang tới dữ kiện chất lượng — lỗi lọt ra production, test chập chờn, bàn giao muộn — để việc cải tiến dựa trên bằng chứng.",
  },
  'qa-l15': {
    q: "Làm sao để việc test không bị dồn hết vào mấy ngày cuối sprint?",
    a: "Tình trạng đó là một mini-waterfall bên trong sprint, và cách sửa chủ yếu nằm ở dòng chảy công việc, không phải ở việc tester làm nhanh hơn. Tôi khuyến khích chia story thành những lát nhỏ có thể làm xong và test trong vài ngày, và giới hạn số story làm dở cùng lúc, để các hạng mục tới tay test liên tục. Tôi bắt đầu thiết kế test ngay khi đang phát triển, test các build sớm hoặc nhánh tính năng, và làm cặp với developer về automation để test được viết cùng lúc với code. Nếu bảng công việc vẫn cho thấy mọi thứ đổ về vào ngày cuối, tôi mang số liệu đó ra retrospective, vì đây là vấn đề của cả team chứ không riêng QA.",
  },
  ...JMETER_VI,
};

for (const [id, extra] of Object.entries(QA_VI_SHORT)) {
  if (QA_VI[id]) Object.assign(QA_VI[id], extra);
}
