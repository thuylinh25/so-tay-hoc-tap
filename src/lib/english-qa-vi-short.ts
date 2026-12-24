// Bản tiếng Việt của bản rút gọn ~30 giây và câu hỏi đào sâu cho 146 câu hỏi–đáp kỹ thuật QA
// (ghép theo id với QA_SHORT / QA_FOLLOW_UPS trong english-qa-short.ts; gộp vào QA_VI ở english-qa-vi.ts).

export const QA_VI_SHORT: Record<string, { short: string; followUps?: { question: string; answer: string }[] }> = {
  // ——— Kiến thức nền tảng ———
  'qa-f01': {
    short:
      'Severity là mức ảnh hưởng kỹ thuật — lỗi làm hỏng hệ thống đến đâu. Priority là độ gấp về nghiệp vụ — cần sửa sớm đến mức nào. Trang thanh toán bị crash thì cả hai đều cao; lỗi chính tả dễ thấy ở trang chủ thì severity thấp nhưng priority có thể cao. QA (Quality Assurance — đảm bảo chất lượng) đánh giá severity, còn priority chốt cùng product owner.',
    followUps: [
      {
        question: 'Nếu developer không đồng ý thì ai sửa severity của lỗi?',
        answer:
          'Severity là đánh giá kỹ thuật, nên tester đề xuất kèm bằng chứng, developer có thể phản biện bằng dữ kiện, ví dụ có cách làm tạm giảm ảnh hưởng. Nếu vẫn chưa thống nhất thì test lead hoặc buổi họp triage quyết định, và lý do được ghi lên ticket để truy vết được.',
      },
    ],
  },
  'qa-f02': {
    short:
      'Verification hỏi "mình làm có đúng cách không?" — rà soát tài liệu, thiết kế và code so với đặc tả mà không chạy phần mềm. Validation hỏi "mình làm có đúng thứ người dùng cần không?" — chạy phần mềm để xem nó có đáp ứng nhu cầu thật.',
  },
  'qa-f03': {
    short:
      'Sáu giai đoạn: phân tích yêu cầu, lập kế hoạch, thiết kế test, chuẩn bị môi trường, thực thi kèm ghi nhận lỗi, và đóng chu trình với báo cáo tổng kết cùng bài học rút ra. Trong Agile, chu trình này lặp lại ở dạng gọn hơn sau mỗi sprint.',
  },
  'qa-f04': {
    short:
      'Smoke test rộng và nông: build mới có đủ ổn định để test không? Nếu fail thì trả build về. Sanity test hẹp và sâu hơn: sau một bản sửa nhỏ, đúng khu vực đó có chạy đúng và không làm hỏng phần liên quan trực tiếp không.',
  },
  'qa-f05': {
    short:
      'Retest là chạy lại đúng các case đã fail sau khi sửa để xác nhận lỗi đã hết. Regression là chạy lại các test đã pass quanh phần thay đổi để chắc không có gì khác bị hỏng. Retest nhắm vào lỗi; regression nhắm vào ảnh hưởng xung quanh.',
    followUps: [
      {
        question: 'Bạn chọn phạm vi regression sau một bản sửa như thế nào?',
        answer:
          'Dựa vào phân tích ảnh hưởng: các module và dữ liệu bị thay đổi chạm tới, các tính năng dùng chung component hoặc bảng, và các luồng cốt lõi luôn phải chạy được. Vùng rủi ro cao chạy regression đầy đủ; vùng xa chỉ smoke. Bộ regression tự động luôn phủ phần lõi ổn định mỗi lần.',
      },
    ],
  },
  'qa-f06': {
    short:
      'New, Assigned, Open khi developer đang xử lý, Fixed, rồi tester kiểm lại: pass thì Verified và Closed, chưa đạt thì Reopened. Các nhánh phụ là Deferred, Rejected và Duplicate. Trạng thái rõ ràng giúp cả nhóm hiểu thống nhất việc nào thật sự xong.',
  },
  'qa-f07': {
    short:
      'Entry criteria quy định khi nào được bắt đầu test — yêu cầu đã rà soát, môi trường ổn định, dữ liệu sẵn sàng, build qua smoke. Exit criteria quy định khi nào được dừng — đã chạy các case quan trọng, đạt tỉ lệ pass đã thống nhất, không còn lỗi blocker, xong báo cáo tổng kết. Cả hai được ghi vào test plan từ đầu.',
    followUps: [
      {
        question: 'Đến ngày release mà exit criteria chưa đạt thì bạn làm gì?',
        answer:
          'Tôi báo khoảng thiếu bằng ngôn ngữ nghiệp vụ — tiêu chí nào chưa đạt, rủi ro nào còn lại, lỗi nào còn mở — và đưa ra phương án: lùi lịch, release kèm cách xử lý tạm có ghi nhận, hoặc release phạm vi thu hẹp. Các bên liên quan quyết định dựa trên thông tin đó, và quyết định được ghi lại.',
      },
    ],
  },
  'qa-f08': {
    short:
      'Black-box kiểm hành vi qua đầu vào và đầu ra mà không nhìn code. White-box thiết kế test từ cấu trúc code — đường đi, nhánh — thường nằm trong unit test của developer. Grey-box dùng hiểu biết một phần, như kiểm database hay hợp đồng API (Application Programming Interface — giao diện lập trình ứng dụng) trong lúc test như người dùng.',
  },
  'qa-f09': {
    short:
      'Exploratory testing là vừa tìm hiểu, vừa thiết kế, vừa thực thi test thay vì đi theo kịch bản viết sẵn. Tôi dùng khi yêu cầu chưa rõ, thời gian gấp hoặc khu vực mới và nhiều rủi ro — chia thành phiên có giới hạn thời gian và charter (mục tiêu phiên), rồi chuyển phát hiện quan trọng thành regression case.',
    followUps: [
      {
        question: 'Bạn báo cáo kết quả một phiên exploratory như thế nào?',
        answer:
          'Gồm charter, thời gian đã dùng, khu vực đã phủ, lỗi và câu hỏi tìm được, và phần chưa test. Bản tổng kết ngắn đó giúp exploratory đo đếm được và cho cả nhóm biết nên nhìn tiếp vào đâu.',
      },
    ],
  },
  'qa-f10': {
    short:
      'Bốn phần quyết định thành bại: phạm vi kèm phần ngoài phạm vi ghi rõ, entry và exit criteria, môi trường và dữ liệu test, rủi ro cùng cách giảm thiểu. Cách tiếp cận, lịch, phân công và sản phẩm bàn giao nằm quanh bốn phần đó. Giữ kế hoạch ngắn, luôn cập nhật và có người đọc thật.',
  },

  // ——— Thiết kế & chiến lược test ———
  'qa-d01': {
    short:
      'Luồng đúng trước, rồi các case sai — sai mật khẩu, bỏ trống, email chưa đăng ký — với thông báo lỗi không lộ phần nào sai. Tiếp theo là bảo mật: che mật khẩu, SQL (Structured Query Language — ngôn ngữ truy vấn dữ liệu) injection, khoá tài khoản sau nhiều lần sai, hết phiên. Cuối cùng là khả dụng: thứ tự Tab, phím Enter, ghi nhớ đăng nhập, giao diện trên mobile.',
    followUps: [
      {
        question: 'Nếu đăng nhập dùng single sign-on hoặc xác thực hai lớp thì bạn test thêm gì?',
        answer:
          'Tôi thêm các luồng của nhà cung cấp định danh: chuyển hướng, mã hết hạn hoặc dùng lại, nhập sai mã nhiều lần bị khoá, đổi thiết bị, và khi nhà cung cấp không phản hồi. Tôi cũng kiểm phiên chỉ được tạo khi mọi lớp xác thực đều thành công, và đăng xuất thì phiên phía hệ thống mình cũng kết thúc.',
      },
    ],
  },
  'qa-d02': {
    short:
      'Kiểm thử dựa trên rủi ro: test trước và sâu nhất ở nơi ảnh hưởng nghiệp vụ và khả năng lỗi cao nhất — luồng tiền, hành trình chính, phần code mới đổi. Sau đó nói rõ phần nào không test và rủi ro đi kèm, để quyết định là của chung và có ghi nhận.',
    followUps: [
      {
        question: 'Làm sao để đánh giá rủi ro khách quan, không chỉ là ý kiến của bạn?',
        answer:
          'Tôi chấm điểm ảnh hưởng và khả năng xảy ra với đầu vào từ người khác: product owner cho mức ảnh hưởng nghiệp vụ, developer cho độ phức tạp của thay đổi, lịch sử lỗi và sự cố cho khả năng xảy ra. Ghi điểm ra và thống nhất cùng nhau biến một phỏng đoán cá nhân thành quyết định chung.',
      },
    ],
  },
  'qa-d03': {
    short:
      'Phân vùng tương đương để gom các đầu vào cư xử giống nhau, giá trị biên vì lỗi hay tập trung ở mép, bảng quyết định cho quy tắc nghiệp vụ kết hợp, và chuyển trạng thái cho luồng công việc. Kết hợp lại cho độ phủ tốt với số case ít hơn nhiều.',
  },
  'qa-d04': {
    short:
      'Hỏi sớm và ghi lại giả định để cả nhóm sửa nếu sai. Tận dụng mọi nguồn — mockup, tính năng tương tự, tài liệu API (Application Programming Interface — giao diện lập trình ứng dụng) — rồi khám phá các giả định rủi ro nhất và tạo ticket làm rõ. Tôi không bao giờ tự đoán kết quả mong đợi mà không nói ra.',
  },
  'qa-d05': {
    short:
      'Test strategy ở cấp tổ chức, ổn định, trả lời "test như thế nào" — loại test, công cụ, môi trường, thước đo chất lượng. Test plan cho từng dự án hoặc release, thay đổi theo dự án, trả lời test gì, ai làm, khi nào — phạm vi, lịch, nguồn lực, entry và exit criteria.',
  },
  'qa-d06': {
    short:
      'Chia nhỏ công việc — phân tích, thiết kế, dữ liệu, thực thi, retest và regression, báo cáo — rồi ước lượng từng phần. Phần chưa chắc dùng ước lượng ba điểm, cộng thêm khoảng dự phòng cho các vòng sửa lỗi và làm rõ yêu cầu, rồi so ước lượng với thực tế để lần sau chuẩn hơn.',
  },
  'qa-d07': {
    short:
      'Thanh toán thành công với từng phương thức, kiểm xác nhận, trạng thái đơn và bản ghi trong database. Rồi thẻ bị từ chối, thẻ hết hạn, hết thời gian chờ mà không bị trừ tiền hai lần. Kiểm tính lũy đẳng bằng cách gửi hai lần, hoàn tiền, đối chiếu số tiền bằng SQL (Structured Query Language — ngôn ngữ truy vấn dữ liệu), và webhook trong sandbox của cổng thanh toán.',
    followUps: [
      {
        question: 'Bạn test hoàn tiền cho đơn trả một phần bằng voucher, một phần bằng thẻ như thế nào?',
        answer:
          'Tôi tính trước phần chia mong đợi: bao nhiêu trả về thẻ, voucher được hoàn lại hay đã hết hạn, phí và làm tròn xử lý ra sao. Sau đó test hoàn toàn phần và một phần, hoàn tiền lặp lại nhiều lần, hoàn tiền sau khi voucher hết hạn, và đối chiếu số tiền trong database cũng như ở cổng thanh toán.',
      },
    ],
  },
  'qa-d08': {
    short:
      'Ưu tiên công sức test theo ảnh hưởng nhân khả năng xảy ra. Trang checkout thiết kế lại có ảnh hưởng lớn và dễ lỗi nên được test sâu nhất; báo cáo quản trị ít dùng chỉ kiểm nhẹ. Thứ tự ưu tiên được nói rõ và thống nhất với các bên liên quan.',
  },
  'qa-d09': {
    short:
      'Giữ chắc các luồng sống còn, thống nhất bằng văn bản phạm vi thu hẹp với product owner, làm song song khi có thể, và báo trạng thái trung thực, thường xuyên. Điều tôi không bao giờ làm là âm thầm bỏ qua phần test rồi cầu may.',
  },
  'qa-d10': {
    short:
      'Developer tái hiện được mà không phải hỏi lại tôi: tiêu đề rõ, môi trường và build, các bước chính xác, kết quả mong đợi so với thực tế, bằng chứng như ảnh chụp hay log, tần suất xảy ra, và đánh giá severity ban đầu.',
    followUps: [
      {
        question: 'Khi không tái hiện được lỗi một cách ổn định thì bạn làm gì?',
        answer:
          'Tôi vẫn ghi nhận lỗi, đánh dấu rõ là lúc có lúc không, kèm tần suất, môi trường chính xác, thời điểm, log hoặc video. Sau đó tôi tìm quy luật — dữ liệu, thời điểm, thao tác đồng thời, một thiết bị cụ thể — và cập nhật ticket khi khoanh vùng dần.',
      },
    ],
  },
  'qa-d11': {
    short:
      'Phân tích ảnh hưởng trước: thay đổi chạm vào module, bảng dữ liệu và luồng nào. Rồi thương lượng lại phạm vi hoặc lịch, tập trung thực thi vào luồng cốt lõi cùng sanity và regression ở vùng bị ảnh hưởng, và gửi kế hoạch cập nhật đi duyệt lại để rủi ro còn lại là quyết định chung.',
  },
  'qa-d12': {
    short:
      'Phạm vi cùng các bên liên quan, ước lượng công sức, nhu cầu môi trường và dữ liệu test, và các rủi ro tôi phát hiện khi đọc yêu cầu. Trong lúc thực thi, tôi giữ kế hoạch luôn sống — cập nhật phạm vi, theo dõi entry và exit criteria, báo rủi ro còn lại cho quyết định release.',
  },
  'qa-d13': {
    short:
      'Dừng test khi tiếp tục chỉ tốn công: lỗi blocker ở luồng chính, môi trường không ổn định, API (Application Programming Interface — giao diện lập trình ứng dụng) cốt lõi trả lỗi 500 liên tục, hoặc dữ liệu lệch đến mức không test tiếp được. Điều kiện dừng và điều kiện chạy lại được thống nhất trong test plan từ đầu.',
    followUps: [
      {
        question: 'Ai quyết định tạm dừng test?',
        answer:
          'Test lead hoặc tester senior đề xuất dựa trên điều kiện dừng đã thống nhất, và báo ngay cho project manager kèm lý do và điều kiện chạy lại. Vì điều kiện đã có trong kế hoạch, đây là một bước của quy trình, không phải tranh luận cá nhân.',
      },
    ],
  },
  'qa-d14': {
    short:
      'Có, nhưng là bản gọn một hai trang cho mỗi sprint: mục tiêu sprint, các story cần test, môi trường và dữ liệu, Definition of Done (tiêu chí hoàn thành), entry và exit criteria, và regression cuối sprint. Phần ổn định nằm trong test strategy.',
  },

  // ——— Automation testing ———
  'qa-a01': {
    short:
      'Chia tầng: lõi gồm khởi tạo driver, cấu hình và báo cáo; page hoặc component object che cấu trúc UI (User Interface — giao diện người dùng); tầng dữ liệu test; và test viết bằng ngôn ngữ nghiệp vụ. Cấu hình theo môi trường, chạy song song, chụp màn hình khi fail — và framework được đối xử như một sản phẩm.',
  },
  'qa-a02': {
    short:
      'Tự động hoá các kiểm tra ổn định, lặp lại và giá trị cao: smoke, regression luồng chính, kiểm tra nhiều dữ liệu. Không tự động hoá tính năng còn đổi mỗi sprint, kiểm tra chạy một lần, hay thứ cần đánh giá của con người như thiết kế hình ảnh. Chạy nhiều lần trên vùng ổn định thì automation mới đáng.',
  },
  'qa-a03': {
    short:
      'Test chập chờn là lỗi của bộ test, vì mọi người sẽ thôi tin vào nó. Tôi làm cho nó hiện rõ, sửa các nguyên nhân thường gặp — chờ sai cách, dùng chung dữ liệu, test phụ thuộc nhau — và cách ly test kèm ticket nếu chưa ổn định được ngay.',
    followUps: [
      {
        question: 'Tự động chạy lại test bị fail có phải cách sửa tốt cho test chập chờn không?',
        answer:
          'Chỉ là lưới an toàn tạm thời, và số lần chạy lại phải hiện trong báo cáo. Chạy lại âm thầm che mất lỗi thật, kể cả lỗi tranh chấp thời gian có thật trong sản phẩm. Cách sửa thật là xử lý gốc: cách chờ, tách dữ liệu, hoặc sự phụ thuộc giữa các test.',
      },
    ],
  },
  'qa-a04': {
    short:
      'Tuỳ bối cảnh. Playwright cho dự án web mới: tự chờ, chạy song song nhanh, trace viewer, nhiều context. Selenium có hệ sinh thái lớn và hỗ trợ nhiều ngôn ngữ hơn, và một bộ Selenium đã trưởng thành thường nên cải thiện chứ không viết lại.',
  },
  'qa-a05': {
    short:
      'Mẫu thiết kế trong đó mỗi trang hoặc component là một class cung cấp phần tử và thao tác của nó, nên test gọi loginPage.loginAs(user) thay vì locator thô. Locator đổi thì chỉ sửa một class. Bộ test lớn thì tách thành các component object nhỏ hơn.',
    followUps: [
      {
        question: 'Có nên đặt assertion bên trong page object không?',
        answer:
          'Thường là không. Page object mô tả trang làm được gì; test mới quyết định điều mong đợi. Giữ assertion trong test giúp test dễ đọc và page object dùng lại được cho nhiều kịch bản. Ngoại lệ nhỏ là kiểm tra trang đã tải xong.',
      },
    ],
  },
  'qa-a06': {
    short:
      'Unit test và bộ smoke nhanh chạy trên mỗi pull request, fail là chặn merge. Regression đầy đủ chạy hằng đêm và trên nhánh release, song song. Kết quả gửi vào kênh của nhóm và lỗi được điều tra ngay sáng hôm sau — mục tiêu là phản hồi nhanh.',
  },
  'qa-a07': {
    short:
      'Mỗi test tự tạo dữ liệu riêng, không trùng, qua API (Application Programming Interface — giao diện lập trình ứng dụng) hoặc seed database, không dựa vào bản ghi dùng chung, nên chạy song song không đụng nhau. Test tự dọn dữ liệu của mình, và dữ liệu luôn là dữ liệu giả, không bao giờ là dữ liệu khách hàng thật.',
    followUps: [
      {
        question: 'Bạn test với dữ liệu tốn công tạo, như một khách hàng đã xác minh đầy đủ, thế nào?',
        answer:
          'Tôi giữ một nhóm nhỏ tài khoản chuyên dùng có trạng thái đã biết và được ghi lại, test chỉ đọc hoặc khôi phục trạng thái sau khi dùng. Khi có thể, tôi tạo trạng thái đó qua API hoặc seed database thay vì đi hết hành trình người dùng.',
      },
    ],
  },
  'qa-a08': {
    short:
      'Không dùng sleep cố định. Dựa vào cơ chế tự chờ, còn lại thì chờ một điều kiện có nghĩa — phần tử hiện ra, request hoàn tất, URL (Uniform Resource Locator — địa chỉ trang) thay đổi. Dùng locator ổn định như role, label, test ID thay vì XPath bám bố cục, và báo phần tử khó với tới như một vấn đề về khả năng test.',
    followUps: [
      {
        question: 'Trong Playwright bạn chọn loại locator nào trước, vì sao?',
        answer:
          'Role kèm tên truy cập được, như getByRole với tên nút, vì nó khớp cách người dùng và công nghệ hỗ trợ nhìn trang và không gãy khi bố cục đổi. Sau đó là label, rồi test ID đã thống nhất. CSS hay XPath bám bố cục là lựa chọn cuối cùng.',
      },
    ],
  },
  'qa-a09': {
    short:
      'So chi phí xây và bảo trì bộ test với công sức thủ công nó thay thế và chi phí các lỗi nó bắt sớm, đồng thời theo dõi lỗi lọt ở vùng đã tự động hoá. Tôi báo các con số này định kỳ, vì automation không chứng minh được giá trị sẽ mất ngân sách bảo trì.',
  },
  'qa-a10': {
    short:
      'Test dễ đọc bằng ngôn ngữ nghiệp vụ, component nhỏ dùng lại thay vì copy-paste, và refactor được lên kế hoạch như việc thật. Review code test như code sản phẩm, xoá test không còn bảo vệ gì, và theo dõi sức khoẻ bộ test: thời gian chạy, độ chập chờn, nguyên nhân fail.',
  },
  'qa-a11': {
    short:
      'Cùng một logic test chạy với nhiều bộ dữ liệu từ file, bảng hoặc fixture — rất hợp với quy tắc kiểm tra như hai mươi mã giảm giá trong một test. Giữ dữ liệu dễ đọc và kết quả mong đợi ngay trên từng dòng, để khi fail thấy ngay bộ dữ liệu nào hỏng.',
  },
  'qa-a12': {
    short:
      'Trước hết test phải độc lập: không dùng chung tài khoản, dữ liệu, hay giả định thứ tự chạy. Sau đó chia test cho nhiều worker và nhiều job CI (Continuous Integration — tích hợp liên tục), và giữ từng test ngắn, vì một test dài sẽ thành nút thắt cổ chai.',
  },

  // ——— API testing ———
  'qa-p01': {
    short:
      'API (Application Programming Interface — giao diện lập trình ứng dụng) testing kiểm logic nghiệp vụ trực tiếp ở tầng dịch vụ — nhanh, ổn định và làm được trước khi có giao diện. UI testing phủ trải nghiệm thật nhưng chậm và dễ gãy hơn. Phần lớn kiểm tra logic nên nằm ở tầng API; tầng UI giữ một số ít hành trình đầu-cuối.',
  },
  'qa-p02': {
    short:
      '400 là dữ liệu gửi lên không hợp lệ, 401 là chưa xác định được danh tính, 403 là đã biết bạn là ai nhưng không được phép — như đổi mã tài khoản sang của người khác. Ngoài ra: 200 và 201 cho thành công, 404 không tìm thấy, 409 xung đột, và lỗi 500 không bao giờ nên xuất hiện khi test bình thường.',
    followUps: [
      {
        question: 'Khi người dùng không được phép xem tài nguyên thì nên trả 404 hay 403?',
        answer:
          'Nhiều API bảo mật trả 404 cho cả hai trường hợp, để kẻ tấn công không dò được mã nào tồn tại. Điều quan trọng là cách xử lý nhất quán và đã thống nhất: tôi kiểm tài nguyên của người khác không bao giờ được trả về, và phản hồi không để lộ gợi ý nào về việc nó có tồn tại hay không.',
      },
    ],
  },
  'qa-p03': {
    short:
      'Xác thực: token hợp lệ, sai, hết hạn và không có token đều trả đúng mã trạng thái. Phân quyền: thử nhiều vai trò, người dùng thường không được vào endpoint quản trị hay dữ liệu của người khác bằng cách đổi ID. Token cũng phải hết hiệu lực sau khi đăng xuất hoặc đổi mật khẩu.',
    followUps: [
      {
        question: 'Bạn test token hết hạn thế nào mà không phải chờ cả tiếng?',
        answer:
          'Tôi xin cấu hình test có thời hạn token ngắn, hoặc dùng một token đã hết hạn, rồi test luồng làm mới: refresh hợp lệ cho token mới, refresh hết hạn hoặc đã thu hồi bị từ chối, và access token cũ thôi dùng được.',
      },
    ],
  },
  'qa-p04': {
    short:
      'Thiếu trường bắt buộc, sai kiểu dữ liệu, vượt biên, JSON (JavaScript Object Notation) sai cú pháp, body rỗng, chuỗi rất dài, ký tự đặc biệt, sai phương thức HTTP và content type không hỗ trợ. API phải trả lỗi 400 gọn gàng, không bao giờ là 500.',
  },
  'qa-p05': {
    short:
      'Contract testing kiểm bên gọi và bên cung cấp API (Application Programming Interface — giao diện lập trình ứng dụng) thống nhất về endpoint, trường và kiểu dữ liệu mà không cần môi trường tích hợp đầy đủ. Với công cụ như Pact, bên gọi ghi lại kỳ vọng và bên cung cấp xác minh trong CI, nên thay đổi phá vỡ lộ ra trong vài phút.',
    followUps: [
      {
        question: 'Contract testing có thay được integration testing không?',
        answer:
          'Không. Contract test chứng minh hình dạng request và response vẫn khớp, nhanh và sớm. Nó không chứng minh luồng nghiệp vụ chạy đúng qua nhiều dịch vụ, nên tôi vẫn giữ một bộ nhỏ test tích hợp đầu-cuối cho các hành trình quan trọng.',
      },
    ],
  },
  'qa-p06': {
    short:
      'Ngoài mã trạng thái: body và schema — đúng trường, đúng kiểu, không lộ dữ liệu nhạy cảm; thời gian phản hồi so với SLA (Service-Level Agreement — cam kết mức dịch vụ); header như content type và header bảo mật; và đối chiếu database xem thứ API trả về có đúng là thứ đã lưu.',
  },
  'qa-p07': {
    short:
      'Gửi lặp lại cùng một yêu cầu có tác dụng như gửi một lần. API thanh toán dùng khoá lũy đẳng. Tôi test bấm đúp và gửi đồng thời nhiều yêu cầu trùng cùng khoá: tài khoản chỉ bị trừ đúng một lần, yêu cầu trùng trả kết quả đầu tiên hoặc lỗi trùng lặp rõ ràng.',
    followUps: [
      {
        question: 'Cùng một khoá lũy đẳng nhưng gửi số tiền khác thì hệ thống nên xử lý ra sao?',
        answer:
          'Máy chủ nên từ chối kèm lỗi rõ ràng, vì cùng một khoá phải là cùng một yêu cầu. Âm thầm trả kết quả lần đầu sẽ che lỗi phía client, còn thực thi nó thì mất ý nghĩa của khoá. Tôi test riêng trường hợp này.',
      },
    ],
  },
  'qa-p08': {
    short:
      'Đúng kích thước trang, các trang không trùng và không sót bản ghi, các trang biên như trang 0 và trang sau trang cuối, kết hợp nhiều bộ lọc và bộ lọc không khớp gì, tổng số khớp với dữ liệu, và thứ tự sắp xếp ổn định giữa các trang.',
  },
  'qa-p09': {
    short:
      'Khi hết thời gian chờ, giao dịch phải chuyển sang PENDING chứ không phải FAILED, vì đối tác có thể đã trừ tiền. Sau đó test luồng phục hồi: thử lại không tạo giao dịch trùng, callback hoặc tra cứu trạng thái đến muộn, và job đối soát chốt đúng trạng thái cuối cùng.',
    followUps: [
      {
        question: 'Làm sao chứng minh job đối soát chốt đúng các giao dịch PENDING?',
        answer:
          'Tôi tạo các giao dịch PENDING mà kết quả thật ở phía đối tác đã biết trước — thành công, thất bại, không tìm thấy — chạy job, rồi kiểm mỗi giao dịch về đúng trạng thái cuối, tiền chỉ dịch chuyển đúng một lần, và trường hợp job không khớp được thì báo là ngoại lệ chứ không tự đoán.',
      },
    ],
  },

  // ——— Quy trình & lãnh đạo ———
  'qa-l01': {
    short:
      'Coi đó là cuộc trao đổi về bằng chứng, không phải mâu thuẫn. Tái hiện trực tiếp kèm các bước, log và ảnh hưởng tới người dùng, và đọc lại yêu cầu. Nếu yêu cầu mơ hồ thì product owner quyết định và quyết định được ghi lên ticket.',
    followUps: [
      {
        question: 'Nếu product owner quyết định hành vi đó chấp nhận được thì sao?',
        answer:
          'Khi đó tôi chấp nhận quyết định, ghi lên ticket, và đảm bảo yêu cầu hoặc tiêu chí chấp nhận được cập nhật để câu hỏi không lặp lại. Nếu tôi vẫn thấy rủi ro thật cho người dùng, tôi nói rõ một lần rồi tôn trọng quyết định.',
      },
    ],
  },
  'qa-l02': {
    short:
      'Khi regression tìm ra lỗi nghiêm trọng sát ngày release, tôi đưa dữ liệu thay vì chỉ nói "không": tỉ lệ lỗi, ảnh hưởng nghiệp vụ, và thời gian cần để sửa và test lại. Các bên chấp nhận phản biện khi QA mang theo con số và phương án.',
  },
  'qa-l03': {
    short:
      'Test cặp với các bạn và nói to cách mình suy nghĩ, review test case và bug report cụ thể, tử tế, rồi dần giao vùng phụ trách riêng cùng mục tiêu nhỏ như viết test tự động đầu tiên hoặc dẫn một vòng test nhỏ.',
  },
  'qa-l04': {
    short:
      'Trước hết là tỉ lệ lỗi lọt ra production, rồi độ phủ automation của regression, tỉ lệ test chập chờn, và thời gian từ báo lỗi đến xác nhận đã sửa. Tôi chuyển chúng thành mức tự tin release cho phía nghiệp vụ, và chỉ giữ chỉ số nào giúp thay đổi quyết định.',
  },
  'qa-l05': {
    short:
      'Đưa việc chất lượng lên sớm hơn, nơi sửa lỗi rẻ nhất: QA tham gia rà soát yêu cầu và thiết kế, đặt câu hỏi về khả năng test trước khi có code, tiêu chí chấp nhận có ví dụ, và test API (Application Programming Interface — giao diện lập trình ứng dụng) sẵn sàng khi có endpoint. Nó ngăn làm sai tính năng, không chỉ ngăn bug.',
  },
  'qa-l06': {
    short:
      'Sign-off dựa vào exit criteria trong test plan. Tôi viết báo cáo rõ ràng — đã test gì, chưa test gì và vì sao, rủi ro còn lại, khuyến nghị của tôi. Nếu còn lỗi nghiêm trọng, tôi khuyến nghị không release, nói bằng ngôn ngữ nghiệp vụ, để nếu cấp trên vẫn quyết thì đó là quyết định có đủ thông tin.',
    followUps: [
      {
        question: 'Nếu cấp trên vẫn release trái khuyến nghị của bạn thì sao?',
        answer:
          'Tôi đảm bảo rủi ro được ghi lại và có người xác nhận, rồi giúp giảm rủi ro: theo dõi chặt vùng có vấn đề, sẵn kế hoạch rollback, và đội hỗ trợ nắm trước lỗi đã biết. Phản biện chuyên nghiệp rồi giúp bản release thành công cũng là một phần vai trò.',
      },
    ],
  },
  'qa-l07': {
    short:
      'Tìm điểm đau lớn nhất bằng dữ liệu, rồi đổi từng thứ một với mục tiêu rõ — ví dụ thêm bộ smoke vào CI (Continuous Integration — tích hợp liên tục) khi build cứ đến tay tester trong trạng thái hỏng. Thử nghiệm, đo, rồi mới mở rộng. Cải tiến nhỏ đã chứng minh thì bền; thay đổi ồ ạt thì thất bại.',
  },
  'qa-l08': {
    short:
      'Với product owner: sự rõ ràng — tham gia refinement sớm, tiêu chí chấp nhận dạng ví dụ, cảnh báo yêu cầu không test được. Với developer: sự đồng hành — chia sẻ ý tưởng test, thống nhất test ID và hợp đồng API, review chéo. QA nên là người cộng tác từ ngày đầu, không phải người kiểm duyệt ở cuối.',
  },
  'qa-l09': {
    short:
      'Tái hiện nhanh từ log và tài khoản test, xác nhận nguyên nhân, và hỗ trợ quyết định rollback hoặc sửa nóng. Sau đó dẫn phần khắc phục: kịch bản bị thiếu được đưa vào regression và quy trình có thêm chốt chặn, như checklist hoặc canary release (phát hành thử cho một nhóm nhỏ).',
  },
  'qa-l10': {
    short:
      'Quay về rủi ro và ảnh hưởng nghiệp vụ, và làm rõ sự đánh đổi: liệt kê việc, ước lượng cái giá của việc lùi từng việc, thống nhất thứ tự bằng văn bản. Giữ sự tập trung, và nếu vẫn bất khả thi thì nói sớm kèm phương án.',
  },
  'qa-l11': {
    short:
      'Riêng tư, kịp thời và nói về công việc chứ không về con người, kèm ví dụ cụ thể và một điểm cải thiện đã thống nhất — rồi theo dõi và ghi nhận tiến bộ. Tôi cũng tự hỏi liệu hướng dẫn hay template của mình có làm khó họ trước không.',
  },
  'qa-l12': {
    short:
      'Tôi kết hợp kỹ năng test thực chiến sâu với thói quen của một người dẫn dắt: thiết kế được chiến lược, xây automation, và vẫn trực tiếp khám phá khi bản release có rủi ro, đồng thời nói về chất lượng bằng ngôn ngữ nghiệp vụ. Điều đó biến QA từ chi phí thành người đồng hành đáng tin.',
  },

  // ——— Database & kỹ thuật chuyên sâu ———
  'qa-t01': {
    short:
      'Ba cách dùng: chuẩn bị và kiểm dữ liệu test, xác nhận ứng dụng lưu đúng giá trị sau một thao tác, và điều tra lỗi bằng cách so database với giao diện. JOIN, hàm tổng hợp và subquery giúp tôi chỉ ra đúng bản ghi sai trong bug report.',
  },
  'qa-t02': {
    short:
      'Tái hiện ổn định và thu hẹp phạm vi — môi trường, trình duyệt, tài khoản, dữ liệu nào. Rồi kiểm từng tầng theo thứ tự: console và network của trình duyệt, phản hồi API, log server, database. Mỗi lần đổi một biến và ghi lại điều học được.',
    followUps: [
      {
        question: 'Làm sao biết một lần fail là lỗi của test hay lỗi của sản phẩm?',
        answer:
          'Tôi tái hiện thủ công ngoài automation. Nếu sản phẩm chạy sai thì đó là lỗi sản phẩm. Nếu chỉ fail trong script, tôi kiểm thời điểm, dữ liệu và môi trường. Log và network trace thường cho thấy phía nào hỏng.',
      },
    ],
  },
  'qa-t03': {
    short:
      'Performance testing là khái niệm bao trùm về tốc độ và độ ổn định. Load test kiểm ở mức cao điểm dự kiến thời gian phản hồi có nằm trong giới hạn đã thống nhất. Stress test đẩy quá mức cao điểm để tìm điểm gãy và xem hệ thống có tự phục hồi. Luôn test với khối lượng dữ liệu giống production.',
    followUps: [
      {
        question: 'Bạn báo cáo những con số nào từ một đợt load test?',
        answer:
          'Phân vị thời gian phản hồi như p95 và p99, không chỉ trung bình; thông lượng; tỉ lệ lỗi; và mức dùng tài nguyên của server. Tôi so với mục tiêu đã thống nhất và với lần đo trước, vì xu hướng có ích hơn một lần chạy riêng lẻ.',
      },
    ],
  },
  'qa-t04': {
    short:
      'Phần cơ bản QA nào cũng nên phủ: xác thực và phiên đăng nhập, phân quyền như vào được dữ liệu người khác chỉ bằng đổi ID, kiểm tra đầu vào chống injection và XSS (Cross-Site Scripting — chèn mã độc vào trang), và dữ liệu nhạy cảm trong phản hồi, log, thông báo lỗi. Phần sâu hơn thì phối hợp chuyên gia bảo mật.',
  },
  'qa-t05': {
    short:
      'Lỗi nằm ở chỗ các dịch vụ tương tác với nhau. Test API của từng dịch vụ, dùng contract test để bên cung cấp đổi gì cũng không âm thầm làm hỏng bên gọi, giữ vài hành trình đầu-cuối quan trọng có mã truy vết xuyên dịch vụ, và test khi một dịch vụ chết hoặc chậm.',
  },
  'qa-t06': {
    short:
      'Lập ma trận từ số liệu người dùng thật, không test tất cả. Các tổ hợp hàng đầu được test đầy đủ, phần đuôi dài chỉ smoke trên dịch vụ thiết bị đám mây. Chú ý webview trong ứng dụng và Android đời cũ, và luôn có thiết bị thật khi test release.',
  },
  'qa-t07': {
    short:
      'Thống nhất quy tắc ánh xạ kèm ví dụ trước. Test trên khối lượng giống production, vì lỗi migration hay lộ ra khi dữ liệu lớn và ở các bản ghi cũ hiếm gặp. Kiểm số lượng, tổng và mẫu bản ghi bằng SQL (Structured Query Language — ngôn ngữ truy vấn dữ liệu), test kế hoạch rollback, và kiểm ứng dụng chạy đúng trên dữ liệu đã chuyển.',
  },
  'qa-t08': {
    short:
      'Unit test có ngưỡng độ phủ, phân tích tĩnh không thêm lỗi nghiêm trọng, bộ smoke trên mỗi pull request, và regression đầy đủ cùng test API trước khi build release được đẩy lên. Cổng nào fail thì pipeline dừng. Các cổng phải nhanh và đáng tin.',
  },
  'qa-t09': {
    short:
      'Tôi không tin thông báo thành công trên màn hình. Trong database tôi kiểm số dư — trừ đúng số tiền cộng phí, cộng đúng số tiền — trạng thái chuyển đúng và không bị kẹt, hoàn tiền nếu lỗi giữa chừng, và chi tiết như làm tròn, múi giờ, mã tham chiếu, nhật ký kiểm toán.',
    followUps: [
      {
        question: 'Bạn test giao dịch lỗi sau khi đã trừ tiền nhưng chưa cộng tiền thế nào?',
        answer:
          'Tôi ép lỗi trên môi trường test — dừng dịch vụ nhận tiền hoặc chèn lỗi — rồi kiểm tài khoản nguồn được hoàn tiền hoặc giao dịch nằm an toàn ở trạng thái chờ, không bao giờ mất. Tôi cũng kiểm nhật ký kiểm toán và việc đối soát có báo trường hợp này.',
      },
    ],
  },
  'qa-t10': {
    short:
      'Bản ghi trùng: GROUP BY theo khoá nghiệp vụ kèm HAVING COUNT(*) > 1. Bản ghi mồ côi: LEFT JOIN sang bảng cha và giữ các dòng có khoá cha IS NULL, hoặc dùng NOT EXISTS. Tôi chạy cả hai sau import, migration và batch job, vì bản ghi trùng làm tính tiền hai lần còn bản ghi mồ côi biến mất khỏi báo cáo.',
    followUps: [
      {
        question: 'Vì sao NOT IN có thể cho kết quả sai khi tìm bản ghi mồ côi?',
        answer:
          'Nếu subquery trả về bất kỳ giá trị NULL nào, NOT IN sẽ không trả dòng nào cả, vì so sánh với NULL cho kết quả không xác định. NOT EXISTS hoặc LEFT JOIN kèm IS NULL không gặp vấn đề này, nên tôi dùng chúng để tìm bản ghi mồ côi.',
      },
    ],
  },
  'qa-t11': {
    short:
      'DELETE xoá các dòng thoả điều kiện, có ghi log và rollback được trong transaction. TRUNCATE làm rỗng cả bảng rất nhanh, đặt lại bộ đếm tự tăng và thường không rollback được. DROP xoá luôn cả bảng. Khi dọn dữ liệu test, tôi ưu tiên DELETE với điều kiện chính xác hoặc khôi phục snapshot.',
  },
  'qa-t12': {
    short:
      'Ba lớp: số bản ghi giữa nguồn và đích, có tính cả dòng bị loại; tổng tiền khớp báo cáo đối soát đến từng đơn vị; và các trường hợp biên — giờ chốt sổ, NULL, dữ liệu trùng, chạy lại job mà không tính hai lần. Lần chạy lỗi phải hiện rõ và chạy tiếp được.',
  },

  // ——— AI trong kiểm thử ———
  'qa-ai01': {
    short:
      'AI (Artificial Intelligence — trí tuệ nhân tạo) hỗ trợ suốt vòng đời: tìm điểm mơ hồ trong yêu cầu, soạn nháp test case và dữ liệu, phân tích log và lần chạy fail, soạn bản tổng kết. Nguyên tắc của tôi đơn giản — AI soạn nháp, tôi quyết định; không gì vào kế hoạch hay báo cáo mà chưa qua tôi duyệt.',
  },
  'qa-ai02': {
    short:
      'Tôi coi kết quả của AI như việc của một tester làm nhanh nhưng còn non kinh nghiệm. Tự kiểm độ phủ so với yêu cầu, bỏ case trùng và mơ hồ, và tự thiết kế case cho vùng rủi ro cao, chỉ dùng AI để phản biện. Bộ test cuối cùng là của tôi.',
  },
  'qa-ai03': {
    short:
      'Sai một cách tự tin — bịa ra quy tắc hay kết quả mong đợi; độ phủ nông mà trông như đầy đủ; và quyền riêng tư nếu dán dữ liệu khách hàng thật vào. Tôi giảm rủi ro bằng cách đối chiếu với tài liệu gốc, giữ danh sách rủi ro do người phụ trách, dùng dữ liệu giả, và không bao giờ để AI là nguồn duy nhất của kết quả mong đợi.',
    followUps: [
      {
        question: 'Làm sao phát hiện một quy tắc nghiệp vụ do AI bịa ra trong test case?',
        answer:
          'Mọi kết quả mong đợi phải truy được về nguồn: yêu cầu, thiết kế hoặc quyết định trên ticket. Khi review, với mỗi quy tắc tôi hỏi "cái này lấy từ đâu?"; thứ gì không có nguồn sẽ thành câu hỏi mở, không thành test case.',
      },
    ],
  },
  'qa-ai04': {
    short:
      'Kết quả không cố định, nên tôi test các thuộc tính: đúng chủ đề cho phép, không lộ chỉ dẫn hệ thống hay dữ liệu người dùng, biết từ chối yêu cầu ngoài phạm vi, nhất quán với dữ liệu nguồn. Một bộ đánh giá cố định chạy mỗi khi đổi model hoặc prompt, cùng các kiểm tra thường lệ về độ trễ, phương án dự phòng và chi phí.',
    followUps: [
      {
        question: 'Bạn chấm điểm câu trả lời trong bộ đánh giá LLM (Large Language Model — mô hình ngôn ngữ lớn) thế nào?',
        answer:
          'Bằng tiêu chí rõ cho từng case — đúng sự thật so với nguồn, đúng chủ đề, an toàn, đúng định dạng — chấm bằng kiểm tra đơn giản khi có thể, dùng thêm một model khác khi hữu ích, và một mẫu do người chấm để giữ việc chấm điểm trung thực.',
      },
    ],
  },
  'qa-ai05': {
    short:
      'Automation chạy các kiểm tra định sẵn một cách cố định — cùng script, cùng kết luận — đúng thứ regression cần. AI mang tính sinh nội dung, thay đổi theo lần chạy và cần người duyệt. Hai thứ kết hợp tốt: AI giúp viết và phân loại lỗi automation, còn bản thân bộ test vẫn cố định.',
  },
  'qa-ai06': {
    short:
      'Bối cảnh và ràng buộc quan trọng hơn câu chữ khéo: yêu cầu thật, vai trò, quy tắc nghiệp vụ, và định dạng kết quả mong muốn. Yêu cầu AI tách riêng giả định và câu hỏi mở, rồi lặp lại với câu "chỗ nào có thể sai?". Một prompt tốt chính là một bản brief test rõ ràng.',
  },
  'qa-ai07': {
    short:
      'Không đưa dữ liệu production, thông tin khách hàng thật, thông tin đăng nhập hay tài liệu nhạy cảm vào công cụ AI bên ngoài — chỉ dùng ví dụ ẩn danh hoặc dữ liệu giả. Trước khi cả nhóm dùng, tôi kiểm dữ liệu đi đâu, có bị dùng để huấn luyện không, và có cần bản doanh nghiệp không.',
  },
  'qa-ai08': {
    short:
      'Đo kết quả chứ không đo mức sử dụng: thời gian ra test case đã duyệt, lỗi tìm được trước release, lỗi lọt, và bao nhiêu phần bản nháp giữ nguyên sau review. Nếu soạn nhanh hơn mà lỗi lọt tăng thì AI chỉ đang tạo ra số lượng.',
  },
  'qa-ai09': {
    short:
      'Có, để tạo đầu vào đa dạng — tên, giá trị biên, định dạng sai trông như thật. Giới hạn là tính nhất quán và độ thật khi dữ liệu lớn: thường phá vỡ ràng buộc tham chiếu giữa các bảng và thiếu các kiểu dữ liệu bẩn của hệ thống cũ. Với test nặng về database, tôi vẫn tạo dữ liệu bằng SQL theo đúng schema thật.',
  },
  'qa-ai10': {
    short:
      'AI giỏi việc tìm quy luật: gom các lỗi giống nhau, tóm tắt log dài, gợi ý nguyên nhân khả dĩ từ thông báo lỗi và stack trace. Nhưng tôi kiểm mọi nguyên nhân được gợi ý bằng log, dữ liệu và tái hiện — một lời giải thích nghe hợp lý chưa phải nguyên nhân gốc.',
  },
  'qa-ai11': {
    short:
      'Nó thay một phần việc thủ công, không thay tester. Kiểm tra lặp lại và soạn case thường ngày giao cho AI; hiểu rủi ro, chất vấn yêu cầu, nhận ra điều chưa ai đặc tả, và quyết định release vẫn là của con người. Tester làm chủ chất lượng và dùng AI sẽ càng có giá trị.',
  },
  'qa-ai12': {
    short:
      'Bắt đầu nhỏ với một việc ít rủi ro, khối lượng lớn, thống nhất quy tắc review trước, và đặt hàng rào: chỉ dùng công cụ được duyệt, không dữ liệu production, mọi kết quả có người chịu trách nhiệm. Đo thử nghiệm trung thực rồi mới mở rộng, kèm mẫu prompt dùng chung.',
  },

  // ——— Kỹ thuật kiểm thử ———
  'qa-tt01': {
    short:
      'Gom các đầu vào mà hệ thống phải xử lý như nhau và test một đại diện cho mỗi nhóm, kể cả nhóm không hợp lệ. Giảm giá cho đơn từ 500.000 đến 2.000.000 VND: dưới, trong, trên khoảng, cộng giá trị âm hoặc chữ. Các nhóm được lấy từ quy tắc nghiệp vụ.',
  },
  'qa-tt02': {
    short:
      'Lỗi hay nằm ở mép, nên test đúng biên và một bước ở mỗi bên — trường 1 đến 100 ký tự: 0, 1, 2, 99, 100, 101. Áp dụng cho số tiền, hạn mức, ngày và số lượng, kết hợp phân vùng tương đương. Nó bắt lỗi lệch một đơn vị và dùng sai phép so sánh.',
    followUps: [
      {
        question: 'Phân tích giá trị biên hai giá trị và ba giá trị khác nhau thế nào?',
        answer:
          'Hai giá trị test đúng biên và giá trị gần nhất phía bên kia, như 100 và 101. Ba giá trị thêm giá trị gần nhất phía trong, như 99, 100 và 101. Ba giá trị bắt được nhiều lỗi dùng sai phép so sánh hơn, và tôi dùng nó cho số tiền và hạn mức.',
      },
    ],
  },
  'qa-tt03': {
    short:
      'Khi kết quả phụ thuộc vào tổ hợp nhiều điều kiện. Mỗi cột là một quy tắc — điều kiện ở trên, hành động ở dưới — nên không sót tổ hợp nào. Lập bảng thường làm lộ các tổ hợp mà yêu cầu chưa định nghĩa, và mỗi cột đã thống nhất thành một test case.',
  },
  'qa-tt04': {
    short:
      'Vẽ các trạng thái và chuyển đổi được phép, test mọi chuyển đổi hợp lệ và nhất là các chuyển đổi không hợp lệ — booking đã hoàn thành không được quay về chờ xác nhận. Test thêm ai được kích hoạt từng chuyển đổi, và thao tác lặp như xác nhận hai lần.',
    followUps: [
      {
        question: 'Độ phủ 0-switch trong kiểm thử chuyển trạng thái là gì?',
        answer:
          'Là mọi chuyển đổi đơn lẻ hợp lệ đều được chạy ít nhất một lần. Độ phủ 1-switch đi xa hơn, test mọi cặp chuyển đổi liên tiếp, nên tìm được lỗi phụ thuộc vào trạng thái trước đó. Tôi nhắm 0-switch cộng các chuyển đổi không hợp lệ, và 1-switch cho các vòng đời quan trọng.',
      },
    ],
  },
  'qa-tt05': {
    short:
      'Đi theo kịch bản thật của người dùng để đạt một mục tiêu, gồm cả luồng thay thế và ngoại lệ — thanh toán bị từ chối, voucher hết hạn, hết hàng ở bước cuối, hết phiên. Nó tìm được lỗi tích hợp và lỗi luồng nghiệp vụ mà kỹ thuật ở mức từng trường bỏ sót.',
  },
  'qa-tt06': {
    short:
      'Phủ mọi cặp giá trị tham số với số tổ hợp ít hơn rất nhiều, vì phần lớn lỗi đến từ một hai yếu tố tương tác. Hợp với vùng nhiều cấu hình như phương thức thanh toán, tiền tệ và loại khách hàng. Các tổ hợp rủi ro cao vẫn được test riêng.',
  },
  'qa-tt07': {
    short:
      'Dùng kinh nghiệm để đoán chỗ hay hỏng: đầu vào rỗng hoặc rất dài, gửi trùng, ký tự đặc biệt, hết phiên, số âm, thao tác lặp nhanh. Tôi làm nó có hệ thống bằng checklist xây từ lỗi thật và cập nhật sau mỗi lỗi lọt.',
  },
  'qa-tt08': {
    short:
      'Phiên có giới hạn thời gian, có charter và ghi chép: chuẩn bị dữ liệu và rủi ro trước, lần theo manh mối trong phiên, tổng kết sau phiên gồm lỗi, độ phủ và case nên đưa vào regression. Charter và ghi chép làm nó có trách nhiệm, không phải bấm ngẫu nhiên.',
  },
  'qa-tt09': {
    short:
      'Với chuyển tiền: phân vùng cho loại tài khoản và số tiền, giá trị biên ở mức tối thiểu, tối đa và hạn mức ngày, bảng quyết định cho trạng thái và tiền tệ, chuyển trạng thái cho vòng đời giao dịch, use case cho cả hành trình, đoán lỗi cho bấm đúp — và đối chiếu số dư trong database.',
  },
  'qa-tt10': {
    short:
      'Black-box thiết kế từ đặc tả, white-box từ cấu trúc code, experience-based từ hiểu biết nghiệp vụ và các lỗi thường gặp của tester. Ở mức hệ thống tôi chủ yếu dùng black-box và experience-based, còn độ phủ white-box do developer phụ trách trong unit test.',
  },
  'qa-tt11': {
    short:
      'Nó mô hình hoá cách các điều kiện đầu vào — nguyên nhân — kết hợp bằng AND, OR, NOT để tạo ra đầu ra — kết quả — rồi chuyển đồ thị thành bảng quyết định. Tôi dùng khi quy tắc nằm rải rác trong yêu cầu, vì vẽ ra là thấy ngay chỗ mâu thuẫn.',
  },
  'qa-tt12': {
    short:
      'Chia không gian đầu vào thành các khía cạnh như phương thức thanh toán hay loại khách hàng, chia mỗi khía cạnh thành các lớp, rồi tạo case bằng cách ghép một lớp từ mỗi khía cạnh. Cây làm độ phủ hiện ra trực quan, và thiếu một lớp thường là thiếu yêu cầu.',
  },
  'qa-tt13': {
    short:
      'Test định dạng đầu vào — email, số thẻ, ngày, payload. Bắt đầu với định dạng hợp lệ, rồi phá cú pháp có hệ thống: thiếu dấu phân cách, sai độ dài, ký tự không hợp lệ, sai checksum. Mong đợi lỗi rõ ràng, không lưu dở dang và không crash.',
  },
  'qa-tt14': {
    short:
      'Statement: mọi dòng đều được chạy. Branch: mọi quyết định đều đúng và sai. Condition: từng điều kiện đơn đều đúng và sai. MC/DC: chứng minh mỗi điều kiện tự nó làm đổi kết quả. Chọn mức theo rủi ro — và độ phủ là mức sàn, không phải mục tiêu.',
  },
  'qa-tt15': {
    short:
      'Phân tích giá trị biên xét từng biến một; domain testing xét biên trên nhiều đầu vào cùng lúc, như thu nhập và số tiền vay. Test điểm nằm trên biên, ngay trong và ngay ngoài biên — đặc biệt ở góc nơi hai biên gặp nhau.',
  },
  'qa-tt16': {
    short:
      'Khi không biết chính xác kết quả mong đợi, hãy test các quan hệ bắt buộc phải đúng. Thêm bộ lọc thì kết quả tìm kiếm không được tăng; đổi tiền đi rồi đổi về phải ra gần số ban đầu. Hữu ích cho tìm kiếm, tối ưu hoá và tính năng AI.',
  },
  'qa-tt17': {
    short:
      'Nó kiểm chính bộ test: công cụ cấy lỗi nhỏ vào code, nếu test vẫn pass thì mutant đó sống sót — bộ test không phát hiện được kiểu lỗi đó. Tốn tài nguyên nên tôi chỉ dùng cho module quan trọng. Nó làm lộ các test có assertion yếu.',
  },
  'qa-tt18': {
    short:
      'Xây mô hình của hệ thống, thường là máy trạng thái, rồi sinh test từ mô hình, nên độ phủ vẫn nhất quán khi yêu cầu đổi. Đáng làm với luồng nhiều trạng thái như đơn hàng, thẻ, phê duyệt — nhưng bản thân mô hình phải được kiểm cùng phía nghiệp vụ.',
  },
  'qa-tt19': {
    short:
      'Test thêm ngay ngoài khoảng hợp lệ và các giá trị cực trị — tuổi từ 18 đến 99 thì thêm 17, 100, số âm, 0, số rất lớn. Đầu vào không hợp lệ là nơi có crash, hỏng dữ liệu và lỗ hổng bảo mật, nên mong đợi lỗi rõ ràng, không đổi trạng thái, không để giao dịch dở dang.',
  },
  'qa-tt20': {
    short:
      'Mặc định dùng pairwise, vì phần lớn lỗi đến từ một hai yếu tố. Lên ba chiều hoặc ép tổ hợp cụ thể khi ba yếu tố thật sự tương tác, như phương thức thanh toán, tiền tệ và phân khúc khách cùng quyết định phí. Luôn thêm vào các tổ hợp mà phía nghiệp vụ lo nhất.',
  },

  // ——— API testing (tiếp) ———
  'qa-p10': {
    short:
      'Tài nguyên đặt tên bằng danh từ, còn phương thức HTTP (HyperText Transfer Protocol — giao thức truyền siêu văn bản) mang hành động; không lưu trạng thái — mỗi request tự mang token và chạy được trên bất kỳ server nào; và giao diện thống nhất — cách đặt tên, mã trạng thái và dạng lỗi nhất quán giữa các endpoint.',
  },
  'qa-p11': {
    short:
      'GET đọc, POST tạo, PUT thay toàn bộ, PATCH sửa các trường được gửi, DELETE xoá. Safe là không đổi trạng thái, như GET. Idempotent là lặp lại vẫn cùng kết quả: GET, PUT, DELETE — không phải POST, nên cần khoá lũy đẳng. Lỗi kinh điển: PATCH xoá mất các trường như PUT.',
  },
  'qa-p12': {
    short:
      'Xác nhận phiên bản được thể hiện thế nào và bản cũ vẫn chạy trong lúc client chuyển đổi. Chạy lại bộ contract và regression hiện có để bắt trường bị xoá, đổi kiểu hoặc kiểm tra chặt hơn, và kiểm việc ngừng hỗ trợ có báo hiệu rõ cùng thời gian chuyển đổi.',
  },
  'qa-p13': {
    short:
      'Gửi vượt giới hạn và mong đợi 429 Too Many Requests, tốt nhất kèm Retry-After. Kiểm giới hạn tính theo client hoặc token, tự đặt lại sau mỗi khung thời gian, không ảnh hưởng lưu lượng hợp lệ ngay dưới ngưỡng, và chặt hơn ở endpoint nhạy cảm như đăng nhập.',
  },
  'qa-p14': {
    short:
      'Thay đối tác bằng mock do mình kiểm soát để giả lập thành công, lỗi nghiệp vụ, hết thời gian chờ và phản hồi sai định dạng, nhờ đó vẫn test được phần xử lý lỗi và thử lại của mình. Contract test và kiểm định kỳ trên sandbox thật giữ cho mock không lệch.',
  },
  'qa-p15': {
    short:
      'Mỗi test tự tạo dữ liệu có định danh riêng và dọn sau khi chạy, nên các test độc lập và chạy song song an toàn. Bản ghi dùng chung bị sửa qua lại là nguyên nhân số một khiến bộ API chập chờn; dữ liệu tốn công như tài khoản đã xác minh lấy từ một nhóm nhỏ chuyên dùng.',
  },
  'qa-p16': {
    short:
      'Nối các lời gọi như client thật: đăng nhập lấy token, tạo và lấy ID, sửa và truy vấn, rồi xoá. Ở mỗi bước kiểm sự chuyển trạng thái, không chỉ mã trạng thái — sau khi xoá thì phải trả về 404.',
  },
  'qa-p17': {
    short:
      'Nhất quán — cùng một dạng ở mọi nơi với mã lỗi ổn định, thông điệp dễ hiểu và trường bị lỗi. An toàn — không lộ stack trace, câu SQL, đường dẫn file hay dữ liệu nhạy cảm. Lỗi trả về thiếu nhất quán hoặc để lộ thông tin là một defect, kể cả khi mã trạng thái đúng.',
  },
  'qa-p18': {
    short:
      'Upload: file hợp lệ, rồi kích thước tối đa, loại file cho phép, file rỗng, và file thực thi bị đổi đuôi phải bị chặn theo nội dung chứ không theo tên. Download: đúng content type và tên file, phân quyền để không ai lấy được file của tôi bằng cách đoán ID, và file lớn hoặc tải bị ngắt giữa chừng.',
  },
  'qa-p19': {
    short:
      'Với webhook gửi đến: từ chối chữ ký sai hoặc thiếu, xử lý lũy đẳng khi cùng một sự kiện đến hai lần, và chịu được sự kiện đến sai thứ tự như hoàn tiền đến trước xác nhận thanh toán. Test thêm khi endpoint của mình chậm hoặc lỗi, để xem bên cung cấp thử lại ra sao.',
  },
  'qa-p20': {
    short:
      'Một endpoint, client tự chọn trường cần lấy, nên tôi kiểm chỉ trường được yêu cầu mới trả về, truy vấn lồng nhau trả đúng, và phân quyền áp theo từng trường. Lỗi thường trả về 200 kèm mảng errors, nên chỉ kiểm mã trạng thái là không đủ. Cần giới hạn độ sâu và độ phức tạp truy vấn.',
  },

  // ——— Database testing ———
  'qa-db01': {
    short:
      'Kiểm dữ liệu được lưu, xử lý và truy xuất đúng và an toàn. Cấu trúc: schema, kiểu dữ liệu, khoá, ràng buộc, index. Chức năng: transaction, trigger và quy tắc nghiệp vụ trong dữ liệu. Phi chức năng: hiệu năng, bảo mật truy cập, sao lưu và phục hồi.',
  },
  'qa-db02': {
    short:
      'Atomicity: tất cả hoặc không gì — ngắt chuyển tiền giữa chừng thì không tài khoản nào đổi. Consistency: ràng buộc vẫn đúng sau mỗi giao dịch. Isolation: cập nhật song song không thấy phần làm dở của nhau. Durability: dữ liệu đã commit vẫn còn sau khi khởi động lại. Test riêng từng tính chất.',
    followUps: [
      {
        question: 'Không có quyền truy cập server thì bạn test atomicity thế nào?',
        answer:
          'Tôi dùng hook của môi trường test hoặc mock để làm một bước phía sau bị lỗi — ví dụ dịch vụ phía sau trả lỗi — rồi kiểm trong database mọi thay đổi trước đó trong cùng giao dịch đều đã được rollback.',
      },
    ],
  },
  'qa-db03': {
    short:
      'Thử phá từng loại: trùng khoá chính, khoá ngoại trỏ tới bản ghi cha không tồn tại, trùng email có ràng buộc unique, thiếu trường bắt buộc, ràng buộc check như số tiền âm. Test qua API để nhận lỗi 400 thân thiện và test thẳng bằng SQL, vì database là tuyến phòng thủ cuối cùng.',
  },
  'qa-db04': {
    short:
      'Bản ghi con phải luôn trỏ tới bản ghi cha có thật. Xoá hoặc đổi khoá cha rồi xem thiết kế xoá lan, đặt NULL hay chặn — và có khớp quy tắc nghiệp vụ không. Đếm số dòng bị xoá lan, và chạy kiểm tra bản ghi mồ côi sau mỗi lần import.',
  },
  'qa-db05': {
    short:
      'Stored procedure test như API: tham số hợp lệ, biên và không hợp lệ, kiểm đầu ra và tác động phụ. Trigger: tác động xảy ra đúng một lần và chỉ khi cần. View: kết quả khớp dữ liệu gốc và định nghĩa. Kiểm thêm quyền để không ai đi vòng qua chúng.',
  },
  'qa-db06': {
    short:
      'Đọc execution plan để xem có dùng index hay quét toàn bảng, và đo thời gian trên khối lượng dữ liệu thật. Sau khi thêm index, chạy lại để xác nhận nhanh hơn và kết quả không đổi — và nhớ index làm chậm thao tác ghi, nên truy vấn quan trọng phải nhanh mà ghi vẫn chấp nhận được.',
  },
  'qa-db07': {
    short:
      'Chạy nhiều phiên đồng thời trên cùng bản ghi và tìm dirty read, lost update, và deadlock không được rollback gọn. Case thực tế: hai lệnh rút tiền cùng lúc từ một tài khoản phải để lại số dư đúng và không bao giờ âm.',
    followUps: [
      {
        question: 'Làm sao tạo hai request thật sự đồng thời?',
        answer:
          'Bằng script hoặc công cụ tải bắn cả hai request cùng một thời điểm, thường lặp lại nhiều lần, vì lỗi tranh chấp có thể chỉ xuất hiện ở vài lần chạy. Hai người bấm cùng lúc thì quá chậm và không lặp lại được.',
      },
    ],
  },
  'qa-db08': {
    short:
      'Nhập giá trị đã biết rồi xác nhận từng trường vào đúng cột với đúng kiểu và giá trị, và ngược lại — tạo dữ liệu trong database rồi xem hiển thị ra sao. Chú ý ngày và múi giờ, làm tròn tiền, cờ đúng/sai, và bị cắt ngầm khi giao diện cho nhập dài hơn sức chứa của cột.',
  },
  'qa-db09': {
    short:
      'NULL khác chuỗi rỗng khác số 0; chuỗi dài tối đa có dấu tiếng Việt; dấu nháy và ký tự đặc biệt; ngày 29/2, cuối năm và mốc gần nửa đêm ở các múi giờ; và số tiền lớn nhất cùng số chữ số thập phân vượt mức cột chứa được.',
  },
  'qa-db10': {
    short:
      'Bản sao lưu chưa từng khôi phục chỉ là hy vọng, nên tôi test việc khôi phục: số dòng, số dư chính, ràng buộc tham chiếu, và ứng dụng chạy được trên đó. Rồi khôi phục về một thời điểm, thời gian lưu giữ so với mục tiêu phục hồi đã thống nhất, và cảnh báo khi sao lưu lỗi.',
  },
  'qa-db11': {
    short:
      'INNER chỉ giữ dòng khớp, LEFT giữ mọi dòng bên trái với NULL chỗ không khớp, RIGHT ngược lại, FULL giữ cả hai bên. LEFT JOIN kèm IS NULL tìm khách chưa có đơn hoặc dữ liệu mồ côi — còn dùng nhầm INNER sẽ âm thầm làm rơi dòng khỏi báo cáo.',
    followUps: [
      {
        question: 'Trong LEFT JOIN nên đặt điều kiện ở ON hay ở WHERE?',
        answer:
          'Điều kiện trên bảng bên phải nên đặt ở ON nếu muốn giữ các dòng bên trái không khớp. Đặt ở WHERE sẽ lọc mất các dòng NULL và âm thầm biến LEFT JOIN thành INNER JOIN — một lỗi báo cáo kinh điển.',
      },
    ],
  },
  'qa-db12': {
    short:
      'WHERE lọc từng dòng trước khi gom nhóm; HAVING lọc nhóm sau khi tính tổng hợp — như tài khoản có hơn năm giao dịch hôm nay. Hàm tổng hợp là công cụ đối soát: tổng theo tài khoản, theo ngày hoặc theo trạng thái phải khớp chính xác với báo cáo và tổng của API.',
  },
  'qa-db13': {
    short:
      'Khi một trạng thái khó hoặc không thể tạo qua giao diện — lịch sử dài, khoản vay đến hạn hôm nay, hoặc khối lượng lớn để test hiệu năng. Cách này bỏ qua kiểm tra của ứng dụng, nên phải giữ dữ liệu đúng quy tắc, gắn nhãn và dọn dữ liệu dùng chung, và vẫn dùng API cho test đầu-cuối.',
  },
  'qa-db14': {
    short:
      'Trường audit: tạo và sửa bằng các người dùng khác nhau, kiểm giá trị tạo và sửa, trường tạo không bao giờ đổi, múi giờ nhất quán. Xoá mềm: ẩn khỏi truy vấn, giao diện và báo cáo nhưng vẫn còn trong bảng kèm cờ — cộng tạo lại cùng giá trị unique và khôi phục.',
  },
  // ——— Bổ sung: mobile, accessibility, hiệu năng, Playwright, Agile ———
  'qa-f11': {
    short:
      "Kiểm thử chức năng xem hệ thống làm gì — từng tính năng có đúng yêu cầu không. Phi chức năng xem làm tốt tới đâu — hiệu năng, bảo mật, dễ dùng, khả năng tiếp cận, độ tin cậy, tương thích. Tính năng đúng chức năng vẫn có thể làm người dùng thất vọng, nên tôi ghi rõ mục tiêu phi chức năng và đo được.",
  },
  'qa-f12': {
    short:
      "Kiểm thử tĩnh là xem xét sản phẩm công việc mà không chạy phần mềm — yêu cầu, story, thiết kế, test case, code, cùng công cụ phân tích tĩnh. Khi review tôi tìm chỗ mơ hồ, thiếu quy tắc, mâu thuẫn và tiêu chí không test được. Lỗ hổng tìm ở đây chỉ tốn một cuộc trao đổi thay vì sửa, test lại và sự cố.",
  },
  'qa-t13': {
    short:
      "Mobile thêm gián đoạn (cuộc gọi, thông báo, chuyển app, khóa máy), thay đổi mạng (Wi-Fi sang dữ liệu di động, sóng yếu, mất mạng giữa chừng), quyền hệ điều hành bị cấp hoặc thu hồi, nhiều cỡ màn hình và phiên bản hệ điều hành, cử chỉ, pin và bộ nhớ, cùng luồng cài đặt và cập nhật. App bản cũ vẫn phải chạy được với backend hiện tại.",
    followUps: [
      {
        question: "Bạn test trên máy ảo (emulator) hay thiết bị thật?",
        answer:
          "Cả hai. Emulator và simulator nhanh, rẻ, hợp cho phát triển hằng ngày và automation. Thiết bị thật cần cho những thứ máy ảo tái hiện không tốt — hiệu năng, camera, cảm biến, mạng thật và hành vi riêng của từng hãng — nên kiểm thử trước phát hành luôn có một bộ thiết bị thật chọn theo số liệu người dùng.",
      },
    ],
  },
  'qa-t14': {
    short:
      "Cài bản trước, tạo trạng thái thật — phiên đăng nhập, cài đặt, dữ liệu offline — rồi nâng cấp, kiểm tra không mất gì và migration cục bộ chạy đúng. Test nhảy cóc nhiều phiên bản. Chạy app bản cũ với API mới, kiểm tra thông báo bắt buộc hoặc gợi ý cập nhật. Chỉ cài mới sẽ bỏ sót lỗi nâng cấp.",
  },
  'qa-t15': {
    short:
      "Test cả chuỗi: sự kiện kích hoạt, backend gửi, thiết bị nhận, hành động khi chạm. Kiểm tra khi app đang mở, chạy nền và đã tắt. Chạm vào phải mở đúng màn hình, kể cả khi đã đăng xuất hoặc mục đã bị xóa. Thêm từ chối quyền, cài đặt theo loại, trùng lặp, nội dung và ngôn ngữ, và không lộ dữ liệu nhạy cảm trên màn hình khóa.",
  },
  'qa-t16': {
    short:
      "Kiểm thử khả năng tiếp cận xem người khuyết tật có dùng được sản phẩm không — trình đọc màn hình, chỉ bàn phím, phóng to, thị lực kém. Chuẩn tham chiếu là WCAG với bốn nguyên tắc: nhận biết được, thao tác được, hiểu được, bền vững. Tôi kết hợp quét tự động, kiểm tra thủ công bằng bàn phím và trình đọc màn hình trên hành trình chính, và tiêu chí accessibility trong story.",
    followUps: [
      {
        question: "Các team thường nhắm tới mức accessibility nào?",
        answer:
          "Phần lớn team và nhiều quy định nhắm tới WCAG mức AA, bao phủ các vấn đề ảnh hưởng lớn nhất như độ tương phản, truy cập bằng bàn phím, nhãn và báo lỗi rõ ràng. Mức AAA khắt khe hơn và thường chỉ áp dụng cho một số nội dung cụ thể. Mục tiêu chính xác nên chốt với product owner và theo yêu cầu pháp lý, QA không tự giả định.",
      },
    ],
  },
  'qa-t17': {
    short:
      "Bàn phím: đi hết hành trình chính chỉ bằng Tab, Shift+Tab, Enter, Space, mũi tên và Escape — mọi thứ tới được, thứ tự focus hợp lý, viền focus luôn thấy, hộp thoại giữ và trả focus, không bị kẹt. Trình đọc màn hình: dùng NVDA hoặc VoiceOver, kiểm tra tên nút và liên kết, tiêu đề, nhãn và lỗi của form, và thông báo động có được đọc.",
  },
  'qa-t18': {
    short:
      "Tự động hóa kiểm tra theo quy tắc bằng axe-core trong Playwright hoặc CI: thiếu alt text và nhãn, tương phản thấp, thuộc tính ARIA sai, trùng ID, thiếu ngôn ngữ trang — và cho build fail khi có vi phạm nghiêm trọng mới. Công cụ không đánh giá được alt text có ý nghĩa không, thứ tự focus, hay luồng có hợp lý với trình đọc màn hình không.",
  },
  'qa-t19': {
    short:
      "Bắt đầu từ câu hỏi và mục tiêu đã thống nhất, như thời gian phản hồi p95 lúc cao điểm. Dựng mô hình tải từ số liệu thực tế — tỉ lệ hành trình, số người đồng thời, tốc độ yêu cầu. Dùng môi trường và dữ liệu giống production, ghi số liệu nền, rồi chọn test load, stress hoặc soak và chỉ số máy chủ cần theo dõi.",
  },
  'qa-t20': {
    short:
      "Phía client: throughput, phân vị thời gian phản hồi như p95 và p99, và tỉ lệ lỗi — đọc cùng nhau, không chỉ nhìn trung bình vì nó che phần đuôi chậm. Phía máy chủ: CPU, bộ nhớ, garbage collection, thread pool và connection pool, thời gian database, hàng đợi, để xem cái gì bão hòa trước. Phản hồi tăng dần khi tải không đổi gợi ý rò rỉ.",
    followUps: [
      {
        question: "Vì sao p95 hữu ích hơn trung bình?",
        answer:
          "Trung bình trộn nhiều yêu cầu nhanh với vài yêu cầu rất chậm, nên có thể trông ổn trong khi một phần đáng kể người dùng phải chờ lâu. p95 cho biết mức thời gian mà 95 phần trăm yêu cầu nằm dưới, tức là mô tả trải nghiệm của gần như mọi người, kể cả phần chậm hơn mà người dùng hay phàn nàn.",
      },
    ],
  },
  'qa-t21': {
    short:
      "Correlation — lấy giá trị động như token, mã đơn từ phản hồi trước cho yêu cầu sau. Tham số hóa — mỗi người dùng ảo một tài khoản và dữ liệu khác, không dồn vào một bản ghi đã cache. Có thời gian nghỉ và tăng tải dần như người thật. Kiểm tra cả nội dung phản hồi, vì trang lỗi trả nhanh không phải thành công.",
  },
  'qa-t22': {
    short:
      "Tìm mức tải bắt đầu xấu đi và yêu cầu nào bị ảnh hưởng — tất cả thì nghi tài nguyên dùng chung, một số thì nghi code hoặc truy vấn cụ thể. Đối chiếu với chỉ số máy chủ: CPU, bộ nhớ, pool cạn, truy vấn chậm, khóa, hàng đợi phình. Trace APM cho thấy thời gian tiêu ở đâu trong yêu cầu chậm. Đổi từng thứ một rồi chạy lại.",
  },
  'qa-a13': {
    short:
      "Trước thao tác, Playwright chờ phần tử đã gắn vào trang, hiển thị, đứng yên, được bật và nhận được sự kiện. Web-first assertion như toHaveText, toBeVisible thử lại tới khi đúng hoặc hết giờ. Nhờ vậy bỏ được hầu hết lệnh chờ và sleep cố định. Lỗi hay gặp là đọc giá trị trước rồi expect thường, làm mất cơ chế thử lại.",
  },
  'qa-a14': {
    short:
      "Đừng đăng nhập qua giao diện ở mọi test. Đăng nhập một lần trong setup project — qua giao diện hoặc nhanh hơn qua API — rồi lưu cookie và local storage bằng storageState. Các project khác phụ thuộc vào setup và bắt đầu ở trạng thái đã đăng nhập. Mỗi vai trò một file, không đưa vào version control; luồng đăng nhập vẫn có test riêng.",
    followUps: [
      {
        question: "Khi test làm thay đổi dữ liệu của tài khoản dùng chung thì sao?",
        answer:
          "Trạng thái đã lưu khiến nhiều test dùng chung một tài khoản, nên test làm đổi dữ liệu tài khoản có thể giẫm chân nhau khi chạy song song. Với những test đó tôi dùng mỗi worker một tài khoản, tạo hoặc giữ chỗ trong một fixture phạm vi worker, để mỗi worker có dữ liệu riêng, còn test chỉ đọc vẫn dùng chung trạng thái cho nhanh.",
      },
    ],
  },
  'qa-a15': {
    short:
      "page.route() cho phép trả phản hồi giả, sửa hoặc hủy request, hay xem app gửi gì. Tôi mock để tới trạng thái khó tạo — danh sách rỗng, lỗi máy chủ, timeout, giá trị dài, bên thứ ba không có môi trường test — và để test giao diện ổn định. Mock có thể lệch so với API thật, nên hành trình quan trọng vẫn chạy đầu-cuối.",
  },
  'qa-a16': {
    short:
      "Fixture là phần chuẩn bị dùng lại được, Playwright tạo khi cần và tự dọn; page và request là fixture có sẵn. Với test.extend tôi thêm trang đã đăng nhập, page object, hoặc người dùng test tạo và xóa qua API. Phần dọn dẹp vẫn chạy khi test fail. Phạm vi có thể theo từng test, hoặc theo worker cho tài nguyên tốn kém.",
  },
  'qa-a17': {
    short:
      "Giữ bằng chứng trên CI: trace ở lần chạy lại đầu, ảnh và video khi fail, xuất thành artifact. Trace viewer cho xem từng thao tác kèm ảnh DOM, request mạng và log console. Rồi so môi trường — headless, cỡ màn hình, CPU chậm, worker song song, múi giờ, thiếu dữ liệu — tái hiện với cùng thiết lập, và sửa nguyên nhân thay vì thêm retry.",
  },
  'qa-l13': {
    short:
      "Definition of Done là danh sách chung mà mọi hạng mục phải đạt mới được tính là xong — code đã review, tiêu chí chấp nhận đã test, test tự động pass, không còn lỗi nghiêm trọng. Tiêu chí chấp nhận riêng từng story; Definition of Done áp dụng cho tất cả. QA làm rõ phần kiểm thử trong đó và nêu lỗ hổng ở retrospective.",
    followUps: [
      {
        question: "Definition of Ready là gì?",
        answer:
          "Đó là thỏa thuận của team về những gì một story cần có trước khi vào sprint — ví dụ tiêu chí chấp nhận rõ ràng, có thiết kế, biết phụ thuộc, xác định được dữ liệu test. Nhiều team dùng nó như hướng dẫn làm việc chứ không phải cổng chặn cứng. Với QA nó hữu ích, vì story mơ hồ bị phát hiện giữa sprint thường là chỗ thời gian test bị ép lại.",
      },
    ],
  },
  'qa-l14': {
    short:
      "Refinement: làm lộ quy tắc thiếu và trường hợp biên, giúp viết tiêu chí test được, thường qua buổi three amigos. Planning: tính công test, dữ liệu và môi trường vào ước lượng. Daily scrum: nêu vướng mắc sớm. Review: trình diễn hành vi đã test và giới hạn đã biết. Retrospective: mang dữ kiện chất lượng như lỗi lọt và test chập chờn.",
  },
  'qa-l15': {
    short:
      "Đó là mini-waterfall trong sprint; cách sửa nằm ở dòng chảy. Chia story thành lát nhỏ, giới hạn việc làm dở để hạng mục tới tay test liên tục, thiết kế test ngay khi đang phát triển, test build sớm, làm cặp với developer về automation. Nếu mọi thứ vẫn dồn vào ngày cuối, mang số liệu ra retrospective như vấn đề của cả team.",
  },
};
