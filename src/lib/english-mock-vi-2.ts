// Bản tiếng Việt mock interview mi-31..mi-60 (ghép theo id với MOCK_ITEMS trong english-mock.ts).
export const MOCK_VI_2: Record<string, { q: string; a: string; short: string; followUps?: { question: string; answer: string }[] }> = {
  'mi-31': {
    q: 'Bạn tiếp cận exploratory testing như thế nào?',
    a: 'Tôi chạy theo các phiên có charter và giới hạn thời gian: một nhiệm vụ rõ ràng — ví dụ khám phá việc hủy đặt lịch trên app, dashboard của nhà cung cấp và cổng quản trị — rồi đi theo các rủi ro phát hiện được thay vì một kịch bản cố định. Tôi ghi chú trong lúc test, và mỗi phát hiện đều trở thành một defect hoặc một test case có kịch bản để kiến thức không bị mất. Exploratory testing là nơi tôi tìm ra những defect mà không ai viết requirement cho: trạng thái không nhất quán giữa các client, xử lý lỗi không rõ ràng, các luồng đúng về kỹ thuật nhưng không dùng được. Test có kịch bản xác nhận những điều đã biết; khám phá phát hiện những điều chưa biết. Tester senior cần cả hai.',
    short: 'Các phiên có charter, giới hạn thời gian, nhiệm vụ rõ ràng — ví dụ hủy đặt lịch trên app, dashboard và cổng quản trị. Tôi đi theo rủi ro phát hiện được, ghi chú, và biến phát hiện thành defect hoặc test case có kịch bản. Test có kịch bản xác nhận điều đã biết; khám phá phát hiện điều chưa biết.',
  },
  'mi-32': {
    q: 'Bạn xây dựng và duy trì bộ regression test như thế nào?',
    a: 'Tôi chọn regression test theo rủi ro, không theo thói quen: các luồng nghiệp vụ cốt lõi, đường đi của tiền và dữ liệu, những khu vực từng hỏng, và các module hay thay đổi. Bộ test được phân lớp — một bộ smoke nhanh trước để chấp nhận bản build, rồi mới đến regression đầy đủ. Tôi cắt tỉa thường xuyên: case lỗi thời, trùng lặp, và những kiểm tra không bao giờ fail cũng không bảo vệ điều gì sẽ bị loại bỏ hoặc gộp lại. Phần ổn định, lặp đi lặp lại được chuyển sang automation — API collection, Playwright, Maestro — để công sức thủ công dồn vào khu vực mới và rủi ro. Trong dự án nâng cấp hệ thống y tế cũ, regression là lưới an toàn của chúng tôi, và giữ nó gọn nhẹ, đáng tin cậy là toàn bộ cuộc chơi.',
    short: 'Chọn theo rủi ro: luồng cốt lõi, đường đi của tiền và dữ liệu, khu vực từng hỏng, module hay thay đổi. Phân lớp — smoke nhanh trước, rồi regression đầy đủ. Tôi cắt tỉa case lỗi thời và trùng lặp, tự động hóa phần cốt lõi ổn định để công sức thủ công dồn vào khu vực mới và rủi ro.',
    followUps: [
      {
        question: 'Bạn quyết định loại bỏ regression test nào như thế nào?',
        answer: 'Ứng viên là những test không bao giờ fail, trùng lặp với độ phủ khác, hoặc bảo vệ khu vực rủi ro thấp không còn thay đổi. Tôi rà soát việc loại bỏ cùng team và không bao giờ cắt tỉa các đường đi liên quan đến tiền, dữ liệu hay hồ sơ pháp lý chỉ để tiết kiệm thời gian. Mục tiêu là bộ test nhanh vì tập trung, không phải vì mỏng.',
      },
      {
        question: 'Regression nên mất bao lâu?',
        answer: 'Phân lớp: bộ smoke trong vài phút để chấp nhận bản build, và regression đầy đủ nằm trong cửa sổ release mà không chặn team nhiều ngày. Nếu regression đầy đủ quá lâu, đó là tín hiệu để tự động hóa phần cốt lõi ổn định và cắt tỉa — không phải để bỏ qua dưới áp lực.',
      },
    ],
  },
  'mi-33': {
    q: 'Bạn quản lý test data như thế nào?',
    a: 'Tôi chuẩn bị dữ liệu cho mọi vai trò và trạng thái mà test cần — trên marketplace là phụ huynh, nhà cung cấp và quản trị viên, với các lượt đặt lịch ở từng trạng thái từ đang chờ đến đã hoàn thành. Tôi dùng SQL để thiết lập trạng thái chính xác và kiểm chứng kết quả, gồm cả dữ liệu biên: số dư bằng không, số tiền tối đa, thẻ hết hạn, danh sách rỗng. Tôi không bao giờ dùng dữ liệu production thật, đặc biệt trong ngân hàng và y tế, nơi cả quyền riêng tư lẫn tính đúng đắn đều quan trọng. Và tôi làm cho dữ liệu lặp lại được — test không nên fail vì lần chạy hôm qua đã thay đổi trạng thái. Test data tốt thì vô hình; test data xấu tạo ra defect giả và những ngày lãng phí.',
    short: 'Tôi chuẩn bị dữ liệu cho mọi vai trò và trạng thái — phụ huynh, nhà cung cấp, quản trị viên; đặt lịch ở từng trạng thái — dùng SQL để thiết lập trạng thái chính xác và giá trị biên. Không bao giờ dùng dữ liệu production thật, đặc biệt trong ngân hàng và y tế. Dữ liệu phải lặp lại được để test không fail vì lần chạy hôm qua.',
  },
  'mi-34': {
    q: 'Bạn đảm bảo độ phủ test và khả năng truy vết như thế nào?',
    a: 'Tôi ánh xạ requirement tới test case để mọi requirement đều có độ phủ nhìn thấy được, và rà soát các khoảng trống cùng product owner — một requirement chưa được phủ nên là quyết định rủi ro rõ ràng, không phải tai nạn. Nhưng tôi đo độ phủ theo rủi ro, không chỉ theo phần trăm: phủ một trăm phần trăm các màn hình tầm thường kém giá trị hơn phủ sâu các luồng thanh toán và dữ liệu. Tôi cũng theo dõi defect leakage — những gì lọt ra production và vì sao — vì điều đó cho tôi biết mô hình độ phủ của mình sai ở đâu. Khả năng truy vết là thứ giúp tôi trả lời câu hỏi release bằng bằng chứng thay vì ý kiến.',
    short: 'Tôi ánh xạ requirement tới test case và rà soát khoảng trống cùng product owner, để requirement chưa phủ là quyết định rủi ro rõ ràng. Nhưng tôi đo độ phủ theo rủi ro, không chỉ phần trăm, và theo dõi defect leakage để thấy mô hình độ phủ của mình sai ở đâu.',
  },
  'mi-35': {
    q: 'Là tester thủ công, bạn kiểm tra những gì về phi chức năng và bảo mật?',
    a: 'Ngoài tính đúng đắn chức năng, tôi kiểm tra tính dễ dùng — luồng có rõ ràng không, thông báo lỗi có hữu ích không; khả năng tương thích trên trình duyệt và thiết bị, gồm bố cục responsive; hành vi hiệu năng ở các endpoint quan trọng, điều tôi đã làm trong các đợt tích hợp đại lý; và các yếu tố accessibility cơ bản như nhãn, độ tương phản, dùng bàn phím. Về bảo mật, ở mức thủ công tôi kiểm chứng xác thực và hết hạn phiên, phân quyền theo vai trò — người dùng thường không được chạm tới chức năng quản trị bằng cách đổi URL hay ID — kiểm tra đầu vào chống các nỗ lực injection, và đảm bảo response API không lộ dữ liệu nhạy cảm. Kiểm thử xâm nhập sâu thuộc về chuyên gia, nhưng tester senior phải bắt được những lỗ hổng hiển nhiên.',
    short: 'Tính dễ dùng, tương thích trình duyệt và thiết bị, hiệu năng ở endpoint quan trọng, accessibility cơ bản. Bảo mật ở mức thủ công: xác thực và hết hạn phiên, phân quyền theo vai trò — đổi URL hay ID không được chạm tới chức năng quản trị — kiểm tra đầu vào, và không lộ dữ liệu nhạy cảm trong response API.',
  },
  'mi-36': {
    q: 'Ngày mai release mà test chưa xong. Bạn làm gì?',
    a: 'Tôi ưu tiên theo rủi ro ngay lập tức: luồng người dùng cốt lõi, khu vực đã thay đổi, và đường đi của tiền hoặc dữ liệu được test trước; khu vực thẩm mỹ rủi ro thấp chờ sau. Rồi tôi truyền đạt trung thực và sớm — cái gì đã test, cái gì chưa, và cái gì có thể hỏng — kèm các lựa chọn: giảm phạm vi release, hoãn lại, hoặc release với các rủi ro được nêu tên và được phía nghiệp vụ chấp nhận. Điều tôi không bao giờ làm là lặng lẽ bỏ qua test rồi báo xanh. Việc của tester senior trong khoảnh khắc đó là làm cho rủi ro hiện rõ để quyết định release có đủ thông tin, không phải âm thầm gánh áp lực.',
    short: 'Ưu tiên theo rủi ro ngay: luồng cốt lõi, khu vực đã thay đổi, đường đi của tiền và dữ liệu trước. Rồi truyền đạt trung thực — đã test, chưa test, cái gì có thể hỏng — kèm lựa chọn: giảm phạm vi, hoãn, hoặc release với rủi ro được nêu tên. Tôi không bao giờ lặng lẽ bỏ test rồi báo xanh.',
    followUps: [
      {
        question: 'Nếu ban quản lý vẫn khăng khăng release mọi thứ đúng hạn thì sao?',
        answer: 'Khi đó tôi làm cho rủi ro rõ ràng và có văn bản: cái gì chưa được test, cái gì có thể hỏng, và khuyến nghị của tôi được ghi lại. Nếu phía nghiệp vụ chấp nhận rủi ro đó với đôi mắt mở, tôi hỗ trợ release một cách chuyên nghiệp — gồm kiểm chứng trên production và kế hoạch rollback. Việc của tôi là quyết định có đủ thông tin, không phải phủ quyết.',
      },
      {
        question: 'Bạn quyết định cắt cái gì trước như thế nào?',
        answer: 'Theo rủi ro: tác động tới người dùng, liên quan đến tiền hoặc dữ liệu, quy mô thay đổi, và lịch sử defect của khu vực. Khu vực thẩm mỹ và ít lưu lượng bị cắt trước luồng cốt lõi. Tôi nêu danh sách cắt giảm công khai để các bên liên quan thấy chính xác họ đang từ bỏ lớp bảo vệ nào.',
      },
    ],
  },
  'mi-37': {
    q: 'Bạn phát hiện một bug nghiêm trọng ngay trước release. Bạn xử lý thế nào?',
    a: 'Trước hết là bằng chứng chắc chắn: các bước tái hiện, người dùng bị ảnh hưởng, tác động dữ liệu, và có cách xử lý tạm thời hay không. Rồi tôi báo ngay cho product owner kèm các lựa chọn — sửa, test lại và regression với ước lượng thời gian; tắt tính năng; hoặc release với cách xử lý tạm thời và kế hoạch hotfix — cùng khuyến nghị rõ ràng của tôi. Nếu bug làm hỏng tiền hoặc dữ liệu cá nhân, khuyến nghị của tôi là không release, và tôi nói thẳng như vậy. Nếu phía nghiệp vụ vẫn quyết định release, việc chấp nhận rủi ro được ghi thành văn bản. Kết cục tệ nhất không phải release bị hoãn; mà là bất ngờ trên production.',
    short: 'Bằng chứng trước: tái hiện, người dùng bị ảnh hưởng, tác động dữ liệu, cách xử lý tạm thời. Rồi báo product owner kèm lựa chọn — sửa và regression có ước lượng, tắt tính năng, hoặc release với xử lý tạm thời và kế hoạch hotfix — cùng khuyến nghị rõ ràng. Nếu nó làm hỏng tiền hay dữ liệu cá nhân, khuyến nghị của tôi là không release.',
  },
  'mi-38': {
    q: 'Một bug bạn bỏ sót đã lên production. Chuyện gì xảy ra tiếp theo?',
    a: 'Tôi nhận phần của mình mà không đổ lỗi: hỗ trợ tái hiện, kiểm chứng hotfix, và chạy regression quanh bản sửa. Rồi phân tích nguyên nhân gốc — đó là khoảng trống requirement, khoảng trống thiết kế test, khác biệt môi trường, hay một đường đi không ai nghĩ tới? Mỗi đáp án dẫn tới một cải tiến khác nhau: một regression case mới, một charter khám phá, test data tốt hơn, hay cập nhật checklist. Tôi theo dõi defect leakage theo thời gian, vì một mẫu hình lọt bug lặp lại nghĩa là mô hình độ phủ của tôi cần thay đổi. Team trừng phạt bug lọt sẽ nhận được bug bị giấu; team học từ chúng sẽ có testing tốt hơn.',
    short: 'Nhận phần của mình, kiểm chứng hotfix và regression, rồi phân tích nguyên nhân gốc: khoảng trống requirement, thiết kế, khác biệt môi trường, hay đường đi chưa ai nghĩ tới? Mỗi đáp án cải thiện một thứ — regression case, charter, dữ liệu tốt hơn. Tôi theo dõi defect leakage; mẫu hình lặp lại nghĩa là mô hình độ phủ cần thay đổi.',
    followUps: [
      {
        question: 'Bạn phân tích nguyên nhân gốc mà không đổ lỗi như thế nào?',
        answer: 'Chúng tôi dựng lại dòng thời gian và hỏi điều gì trong quy trình đã để defect lọt qua: requirement không rõ, thiếu thiết kế test, khoảng trống môi trường, hay đường đi không ai nghĩ tới. Trọng tâm nằm ở hệ thống, không phải con người — đổ lỗi khiến người ta giấu defect tiếp theo, và defect bị giấu là loại đắt nhất.',
      },
      {
        question: 'Làm sao bạn biết cải tiến thực sự hiệu quả?',
        answer: 'Tôi theo dõi defect leakage và sự tái diễn: cùng một loại defect có lọt lại nữa không? Cải tiến trở thành regression case, charter hoặc checklist, và tôi rà soát xu hướng leakage theo từng release. Nếu xu hướng không nhúc nhích, cải tiến đó chỉ là diễn kịch và chúng tôi thử cách khác.',
      },
    ],
  },
  'mi-39': {
    q: 'Bạn làm việc trong team Agile thế nào — vai trò của QA trong sprint là gì?',
    a: 'Vai trò của QA bắt đầu ở refinement, không phải cuối sprint. Tôi chất vấn tiêu chí chấp nhận, đưa ra các trường hợp biên, và ước lượng công sức test ngay khi story đang được định hình — nền tảng phân tích nghiệp vụ của tôi hữu ích ở đó. Trong sprint, tôi test story ngay khi chúng hoàn thành, phối hợp với developer về khả năng kiểm thử, và giữ regression bền vững để chất lượng không sụp đổ dưới tốc độ bàn giao. Definition of Done phải gồm đã test, có bằng chứng. Shift-left với tôi không phải khẩu hiệu; đơn giản là tìm ra hiểu lầm trong buổi refinement rẻ hơn nhiều so với trên production.',
    short: 'QA bắt đầu ở refinement, không phải cuối sprint: chất vấn tiêu chí chấp nhận, đưa ra trường hợp biên, ước lượng công sức test. Trong sprint tôi test story ngay khi hoàn thành và giữ regression bền vững. Definition of Done gồm đã test, có bằng chứng. Tìm hiểu lầm ở refinement rẻ hơn trên production.',
  },
  'mi-40': {
    q: 'Môi trường test hoặc bản build không ổn định và chặn việc test. Bạn làm gì?',
    a: 'Tôi báo cáo kèm bằng chứng — log, các bước, tần suất — và tách vấn đề môi trường khỏi defect sản phẩm để đúng người sửa đúng việc. Trong lúc bị chặn, tôi không ngồi không: thiết kế test, chuẩn bị dữ liệu, kiểm tra ở tầng API và các khu vực không bị ảnh hưởng vẫn tiếp tục. Tôi leo thang tác động lịch trình sớm, tính bằng số giờ test bị chặn, để nó hiện rõ trong kế hoạch. Dài hạn, tôi thúc đẩy tiêu chí đầu vào — một cổng smoke test trước khi bản build tới QA — vì môi trường không ổn định lặng lẽ phá hủy cả độ phủ lẫn tinh thần.',
    short: 'Báo cáo kèm bằng chứng — log, các bước, tần suất — tách vấn đề môi trường khỏi defect sản phẩm. Trong lúc bị chặn, tôi tiếp tục thiết kế test, chuẩn bị dữ liệu, kiểm tra API và khu vực không ảnh hưởng, đồng thời leo thang số giờ bị chặn sớm. Dài hạn, tôi thúc đẩy cổng smoke trước khi build tới QA.',
  },
  'mi-41': {
    q: 'Bạn hướng dẫn tester junior và chia sẻ kiến thức như thế nào?',
    a: 'Tôi rà soát test case và báo cáo defect với phản hồi cụ thể, mang tính xây dựng — không chỉ sửa cái gì, mà vì sao: rủi ro đằng sau test, bằng chứng mà developer cần. Tôi cặp đôi trong các phiên khám phá để junior thấy cách tôi đi theo một rủi ro, và chia sẻ kiến thức miền cùng checklist để chất lượng không phụ thuộc vào trí nhớ của một người. Viết tài liệu hướng dẫn người dùng và demo cho các bên liên quan đã dạy tôi cách giải thích rõ ràng, đó cũng là kỹ năng hướng dẫn cần. Tester senior giấu kiến thức là nút thắt cổ chai; người nhân sức mạnh của team là tài sản.',
    short: 'Rà soát cụ thể, xây dựng test case và báo cáo defect — không chỉ sửa cái gì, mà rủi ro đằng sau. Cặp đôi trong phiên khám phá, chia sẻ kiến thức miền và checklist để chất lượng không phụ thuộc trí nhớ một người. Senior giấu kiến thức là nút thắt; người nhân sức mạnh team là tài sản.',
  },
  'mi-42': {
    q: 'Bạn thấy mình ở đâu trong ba năm nữa?',
    a: 'Nắm chiến lược chất lượng cho một mảng sản phẩm — định hướng cách tiếp cận test, hướng dẫn các tester khác, và là người các bên liên quan tin tưởng cho quyết định release. Về kỹ thuật, tôi muốn đào sâu automation với Playwright và Maestro cùng testing hỗ trợ bởi AI, đồng thời giữ nghề thủ công tìm ra những gì script không tìm được. Chứng chỉ ISTQB Test Manager của tôi cũng chỉ cùng hướng đó. Tôi không chạy theo chức danh vì chính nó; tôi muốn phạm vi mà quyền sở hữu cấp senior là công việc, và muốn trưởng thành vào đó cùng một team coi trọng chất lượng.',
    short: 'Nắm chiến lược chất lượng cho một mảng sản phẩm — cách tiếp cận test, hướng dẫn người khác, quyết định release đáng tin — đồng thời đào sâu Playwright, Maestro và testing hỗ trợ AI bên cạnh nghề thủ công. Hướng ISTQB Test Manager của tôi cũng chỉ cùng đường. Tôi muốn phạm vi mà sở hữu cấp senior là công việc.',
  },
  'mi-43': {
    q: 'Developer nói "máy tôi chạy được" và không tái hiện được bug của bạn. Bạn làm gì?',
    a: 'Tôi coi đó là vấn đề dữ liệu, không phải cuộc tranh luận. Trước hết tôi kiểm tra những khác biệt hiển nhiên: phiên bản build, môi trường, test data, vai trò người dùng và các bước chính xác — hầu hết trường hợp không tái hiện được chết ở đó. Tôi chia sẻ bằng chứng của mình: ảnh chụp hoặc video, dữ liệu request và response, và trạng thái database trước và sau. Nếu vẫn không tái hiện được, chúng tôi cặp đôi trực tiếp, trên môi trường của tôi rồi của họ. Bug chập chờn đặc biệt cần kỷ luật này — thời gian, caching và trạng thái dữ liệu thường là biến ẩn. Bug chỉ thỉnh thoảng mới xảy ra vẫn là bug; việc của tôi là làm cho nó xảy ra theo yêu cầu.',
    short: 'Tôi coi đó là vấn đề dữ liệu: kiểm tra phiên bản build, môi trường, test data, vai trò, các bước chính xác, và chia sẻ bằng chứng — video, request và response, trạng thái database. Nếu vẫn không tái hiện được, chúng tôi cặp đôi trực tiếp trên cả hai môi trường. Bug chập chờn vẫn là bug; việc của tôi là làm nó xảy ra theo yêu cầu.',
  },
  'mi-44': {
    q: 'Bạn vào một dự án hoàn toàn không có tài liệu test. Bạn bắt đầu từ đâu?',
    a: 'Tôi bắt đầu bằng việc học sản phẩm như một người dùng: khám phá các luồng cốt lõi, hỏi developer và bộ phận hỗ trợ xem nó hỏng ở đâu và người dùng phàn nàn gì, và đọc bất cứ thứ gì tồn tại — ticket, ghi chú release, lịch sử defect cũ. Rồi tôi xây bản đồ rủi ro: các luồng di chuyển tiền, dữ liệu hoặc hồ sơ pháp lý được viết test case có tài liệu trước; phần còn lại dùng charter khám phá. Tôi không cố tài liệu hóa mọi thứ cùng lúc. Trong những release đầu tiên, tôi thiết lập nền tảng: bộ smoke, lõi regression, quy trình defect, và báo cáo chất lượng mà mọi người tin được. Tài liệu lớn lên ở nơi rủi ro tồn tại.',
    short: 'Học sản phẩm như người dùng, hỏi developer và hỗ trợ xem nó hỏng ở đâu, đọc ticket và lịch sử defect. Xây bản đồ rủi ro: luồng tiền, dữ liệu, pháp lý được viết case có tài liệu trước, phần còn lại dùng charter khám phá. Trong các release đầu: bộ smoke, lõi regression, quy trình defect, báo cáo đáng tin.',
  },
  'mi-45': {
    q: 'Requirement thay đổi muộn trong sprint. Bạn phản ứng thế nào?',
    a: 'Trước hết là phân tích tác động trước cảm xúc: chính xác cái gì đã thay đổi, nó chạm tới hành vi và test case hiện có nào, và tạo ra rủi ro mới gì. Tôi cập nhật các test case bị ảnh hưởng, thêm case cho chính thay đổi, và xác định phạm vi regression quanh nó. Rồi tôi nêu rõ chi phí test — thay đổi này cần từng này test lại, vậy hoặc ngày dời đi, hoặc phạm vi thu hẹp, hoặc chúng ta chấp nhận rủi ro được nêu tên. Thay đổi muộn đôi khi là quyết định nghiệp vụ đúng; vai trò của tôi là định giá chúng trung thực, không chặn chúng hay lặng lẽ gánh lấy.',
    short: 'Phân tích tác động trước: cái gì thay đổi, chạm tới hành vi và test case nào, rủi ro mới gì xuất hiện. Cập nhật case, thêm độ phủ cho thay đổi, xác định phạm vi regression, rồi nêu rõ chi phí test — ngày dời, phạm vi hẹp lại, hoặc rủi ro được nêu tên được chấp nhận. Tôi định giá thay đổi trung thực thay vì lặng lẽ gánh lấy.',
  },
  'mi-46': {
    q: 'Bạn là tester duy nhất trong team. Bạn xử lý độ phủ và khối lượng công việc thế nào?',
    a: 'Tôi đã sống điều này — ở cổng dịch vụ chính phủ, tôi là tester duy nhất và cũng là nhà phân tích nghiệp vụ. Chìa khóa là ưu tiên tàn nhẫn theo rủi ro và làm độ phủ hiện rõ: các bên liên quan thấy cái gì đã test, cái gì chỉ mới khám phá, và cái gì chưa phủ, để không điều gì bị mặc nhiên cho là đã xong. Tôi dựa vào developer cho kiểm tra ở mức unit, giữ lõi regression gọn nhẹ, và tự động hóa việc kiểm chứng lặp lại nhất. Tôi cũng bảo vệ các cổng chất lượng — tiêu chí smoke, quy trình defect rõ ràng — vì khi bạn một mình, quy trình là cặp mắt thứ hai. Và tôi nói sớm khi khối lượng vượt quá một người; giả vờ ngược lại không giúp ai.',
    short: 'Tôi đã sống điều đó — tester duy nhất và BA ở cổng dịch vụ chính phủ. Ưu tiên tàn nhẫn theo rủi ro và độ phủ hiện rõ: các bên thấy cái gì đã test, mới khám phá, hay chưa phủ. Lõi regression gọn, kiểm tra unit của developer, cổng chất lượng mạnh. Và nói sớm khi khối lượng vượt quá một người.',
  },
  'mi-47': {
    q: 'Mọi bên liên quan đều nói tính năng của họ ưu tiên hàng đầu. Bạn ưu tiên test thế nào?',
    a: 'Tôi đưa cuộc trò chuyện về tác động: bao nhiêu người dùng, bao nhiêu tiền hoặc dữ liệu gặp rủi ro, một sự cố có thể đảo ngược tới mức nào, và release thực sự phụ thuộc vào điều gì. Tôi trình bày năng lực test trung thực — đây là những gì một chu kỳ có thể phủ tốt — và để các bên liên quan xếp hạng lẫn nhau với các đánh đổi hiện rõ, thay vì mỗi người xếp hạng chống lại tôi. Rồi tôi test theo thứ tự đã thỏa thuận và báo cáo theo đó. Nếu mọi thứ đều ưu tiên một, thì không thứ gì là ưu tiên cả; việc của tester senior là làm cho sự thật đó thảo luận được bằng bằng chứng, không phải lời phàn nàn.',
    short: 'Tôi đưa về tác động: người dùng bị ảnh hưởng, tiền hay dữ liệu gặp rủi ro, khả năng đảo ngược, phụ thuộc của release — và nêu năng lực test trung thực. Các bên xếp hạng lẫn nhau với đánh đổi hiện rõ, thay vì mỗi người xếp hạng chống lại tôi. Nếu mọi thứ đều ưu tiên một, không thứ gì là ưu tiên.',
  },
  'mi-48': {
    q: 'Bạn ước lượng công sức test thế nào khi requirement còn mơ hồ?',
    a: 'Tôi ước lượng theo khoảng với giả định được nêu rõ, không bao giờ một con số tự tin duy nhất xây trên sương mù. Tôi chia nhỏ công việc: rà soát requirement, thiết kế test, chuẩn bị dữ liệu và môi trường, thực thi, regression, và test lại defect — người ta quên ba phần cuối rồi thắc mắc sao test trễ. Tôi dựa khoảng ước lượng vào các tính năng tương tự trước đây và vào rủi ro: luồng tiền và tích hợp tốn kém hơn màn hình. Khi requirement rõ dần, tôi thu hẹp ước lượng và nói điều gì đã thay đổi. Một khoảng trung thực thu hẹp dần thắng một con số chính xác vốn là hư cấu.',
    short: 'Khoảng ước lượng với giả định nêu rõ, không bao giờ một con số tự tin xây trên sương mù. Tôi chia nhỏ rà soát, thiết kế, chuẩn bị dữ liệu và môi trường, thực thi, regression và test lại — những phần người ta hay quên. Dựa trên tính năng tương tự và rủi ro, thu hẹp khi requirement rõ dần.',
    followUps: [
      {
        question: 'Nếu ước lượng của bạn bị chất vấn là quá cao thì sao?',
        answer: 'Tôi trình bày phần chia nhỏ — thiết kế, dữ liệu, thực thi, regression, test lại — và các giả định đằng sau. Rồi tôi đưa lựa chọn trung thực: giảm phạm vi, chấp nhận rủi ro được nêu tên, hoặc thêm nguồn lực. Điều tôi không làm là lặng lẽ nén con số xuống và để chất lượng gánh phần chênh lệch một cách vô hình.',
      },
      {
        question: 'Ước lượng của bạn thường chính xác tới đâu?',
        answer: 'Chúng bắt đầu là khoảng và thu hẹp khi requirement rõ dần, đó là mẫu hình trung thực. Tôi so sánh ước lượng với thực tế sau các release, đặc biệt nơi defect và test lại ngốn thời gian, để ước lượng tiếp theo được hiệu chỉnh bằng bằng chứng thay vì lạc quan.',
      },
    ],
  },
  'mi-49': {
    q: 'Một bên liên quan gây áp lực để bạn ký duyệt phần test mà bạn không tự tin. Bạn phản ứng thế nào?',
    a: 'Tôi tách quyết định khỏi áp lực. Tôi trình bày sự thật: cái gì đã test, cái gì chưa, các defect đang mở theo mức độ nghiêm trọng, và rủi ro cụ thể của việc release lúc này — bằng ngôn ngữ nghiệp vụ, không phải thuật ngữ test. Tôi đưa lựa chọn kèm hệ quả, và nêu khuyến nghị rõ ràng. Nếu phía nghiệp vụ vẫn chọn release, đó là quyền của họ — nhưng việc chấp nhận rủi ro được ghi thành văn bản với tên của họ, không chôn trong chữ ký duyệt của tôi. Tôi sẽ không bao giờ đánh dấu test đạt khi nó chưa đạt; chữ ký của tôi phải có ý nghĩa, nếu không nó vô giá trị với mọi người.',
    short: 'Tôi trình bày sự thật: đã test, chưa test, defect đang mở theo mức nghiêm trọng, rủi ro release cụ thể bằng ngôn ngữ nghiệp vụ — kèm lựa chọn và khuyến nghị rõ ràng. Nếu nghiệp vụ vẫn release, chấp nhận rủi ro được ghi văn bản với tên họ. Tôi không bao giờ đánh dấu test đạt khi chưa đạt; chữ ký của tôi phải có ý nghĩa.',
    followUps: [
      {
        question: 'Bạn đã bao giờ từ chối ký duyệt một release chưa?',
        answer: 'Tôi đã đưa khuyến nghị không release rõ ràng khi bằng chứng cho thấy rủi ro không chấp nhận được — ví dụ defect toàn vẹn dữ liệu trong luồng tiền — luôn kèm lựa chọn và chi phí của từng lựa chọn. Ký duyệt là tuyên bố chuyên nghiệp; nếu tôi không bảo vệ được nó bằng bằng chứng, tôi không ký, và quyết định rủi ro chuyển sang phía nghiệp vụ kèm văn bản.',
      },
      {
        question: 'Nếu release vẫn diễn ra và thất bại thì sao?',
        answer: 'Khi đó tôi hỗ trợ sự cố toàn diện — tái hiện, kiểm chứng hotfix, regression — và sau đó chúng tôi rà soát quyết định với các rủi ro đã ghi văn bản trên bàn. Mục đích của văn bản là học hỏi, không phải nói "tôi đã bảo rồi". Team rà soát trung thực sẽ quyết định release tốt hơn lần sau.',
      },
    ],
  },
  'mi-50': {
    q: 'Người dùng cuối trong UAT phát hiện vấn đề nghiêm trọng muộn. Bạn xử lý thế nào?',
    a: 'Trước hết, phân loại cùng người dùng: phát hiện nào là defect thật, nào là hiểu lầm requirement, và nào là vấn đề đào tạo hay dữ liệu — mỗi loại có cách sửa và người phụ trách khác nhau. Defect nghiêm trọng được xử lý như mọi bug nghiêm trọng: bằng chứng, tác động, lựa chọn. Rồi tôi đặt câu hỏi khó chịu: vì sao testing của chúng ta không bắt được điều người dùng bắt được? Thường đáp án là dữ liệu thực tế hoặc quy trình thật mà chúng ta chưa từng mô phỏng. Tôi đưa những kịch bản đó vào thiết kế test để UAT ngừng là nơi đầu tiên thực tế xuất hiện. Hỗ trợ trực tiếp người dùng cuối, như tôi đã làm ở cổng dịch vụ chính phủ, dạy tôi giá trị của phản hồi đó.',
    short: 'Phân loại cùng người dùng: defect thật, hiểu lầm requirement, hay vấn đề đào tạo và dữ liệu — mỗi loại một người phụ trách. Rồi hỏi vì sao testing của chúng ta bỏ sót điều người dùng bắt được; thường là dữ liệu thực tế hay quy trình chưa từng mô phỏng. Những kịch bản đó vào thiết kế test để UAT ngừng là nơi thực tế xuất hiện đầu tiên.',
  },
  'mi-51': {
    q: 'Một module liên tục sinh defect trong khi các module khác sạch. Bạn làm gì?',
    a: 'Defect tập trung là tín hiệu, không phải xui xẻo. Tôi nhìn vào mẫu hình: các defect quanh một quy tắc nghiệp vụ, một tích hợp, khu vực của một developer, hay requirement không rõ? Tôi tăng độ sâu test ở đó — thêm charter khám phá, case biên và tiêu cực, kiểm tra ở tầng dữ liệu — và nêu nó trong triage như một rủi ro chất lượng, không chỉ các ticket riêng lẻ. Đôi khi đáp án đúng là refactor hoặc viết lại module đó, và dữ liệu test là bằng chứng thuyết phục ban quản lý. Sửa hai mươi triệu chứng trong một module ốm đắt hơn sửa chính module.',
    short: 'Tập trung defect là tín hiệu, không phải xui xẻo. Tôi tìm mẫu hình — một quy tắc, một tích hợp, requirement không rõ — đào sâu test ở đó, và nêu trong triage như rủi ro chất lượng. Đôi khi refactor module là đáp án, và dữ liệu defect là bằng chứng thuyết phục ban quản lý.',
  },
  'mi-52': {
    q: 'Bạn thuyết phục ban quản lý đầu tư vào automation hay cải tiến QA thế nào?',
    a: 'Bằng con số từ chính công việc của chúng ta, không phải xu hướng. Tôi chỉ ra thời gian regression thủ công đi đâu mỗi release, phản hồi mất bao lâu, và defect lọt tốn kém thế nào — hotfix, tải hỗ trợ, niềm tin người dùng. Rồi tôi đề xuất một khởi đầu nhỏ, đo được: tự động hóa bộ smoke hoặc các luồng regression đau nhất, và báo cáo thời gian tiết kiệm sau hai release. Ở dự án hiện tại của tôi, regression di động bằng Maestro và API collection chính là loại đầu tư có mục tiêu đó. Ban quản lý tài trợ cho lợi nhuận đã chứng minh; việc của tôi là làm lợi nhuận hiện rõ và bước đầu ít rủi ro.',
    short: 'Bằng con số của chính chúng ta: thời gian regression thủ công mỗi release, độ trễ phản hồi, chi phí defect lọt. Rồi một khởi đầu nhỏ đo được — tự động hóa smoke hoặc luồng đau nhất — và báo cáo thời gian tiết kiệm sau hai release. Ban quản lý tài trợ lợi nhuận đã chứng minh; tôi làm lợi nhuận hiện rõ và bước đầu ít rủi ro.',
  },
  'mi-53': {
    q: 'Bạn bất đồng với trưởng nhóm hoặc quản lý về một quyết định chất lượng. Bạn làm gì?',
    a: 'Tôi bất đồng bằng dữ liệu, riêng tư trước: đây là rủi ro, đây là bằng chứng, đây là điều tôi khuyến nghị và vì sao. Quản lý thường thấy những ràng buộc tôi không thấy — ngân sách, hợp đồng, hạn chót — nên tôi lắng nghe những điều đó trước khi khăng khăng. Nếu quyết định vẫn đi hướng khác, tôi thực thi chuyên nghiệp và đảm bảo rủi ro được chấp nhận có văn bản, để team học từ kết quả dù thế nào. Điều tôi không làm là phàn nàn với team hay lặng lẽ phá hoại quyết định. Cấp senior nghĩa là thẳng thắn hướng lên và trung thành sau khi quyết định đã đưa ra.',
    short: 'Bất đồng bằng dữ liệu, riêng tư trước: rủi ro, bằng chứng, khuyến nghị. Quản lý thấy ràng buộc tôi có thể không thấy, nên tôi lắng nghe trước khi khăng khăng. Nếu quyết định đi hướng khác, tôi thực thi chuyên nghiệp với rủi ro chấp nhận có văn bản. Thẳng thắn hướng lên, trung thành sau quyết định.',
  },
  'mi-54': {
    q: 'Bạn kiểm chứng một release trên production thế nào, ví dụ đằng sau feature flag?',
    a: 'Cẩn thận và với checklist: smoke các luồng cốt lõi bằng tài khoản test, kiểm chứng flag hoạt động đúng cho người dùng được bật và không được bật, và kiểm tra dữ liệu release tạo ra — bản ghi, trạng thái, và mọi chuyển động tiền — trực tiếp khi có thể. Tôi theo dõi log và tỷ lệ lỗi cùng team trong lúc triển khai, và xác nhận đường rollback hoạt động trước khi cần đến nó. Kiểm chứng production không thay thế test trước release; nó là lưới an toàn cuối cùng. Trên marketplace chẳng hạn, một lượt đặt lịch phải nhất quán trên app, dashboard nhà cung cấp và cổng quản trị ngay cả trên production, không chỉ trong môi trường test.',
    short: 'Kỷ luật checklist: smoke luồng cốt lõi bằng tài khoản test, hành vi flag cho người dùng bật và tắt, kiểm chứng dữ liệu tạo ra trực tiếp, theo dõi log và tỷ lệ lỗi khi triển khai, xác nhận rollback hoạt động trước khi cần. Kiểm chứng production là lưới an toàn cuối, không thay thế test trước release.',
  },
  'mi-55': {
    q: 'Điểm yếu lớn nhất của bạn là gì?',
    a: 'Trước đây trong sự nghiệp, tôi quá sâu vào thực thi — tôi test kỹ nhưng nêu rủi ro muộn hơn mức nên làm. Tôi đã chủ động sửa điều đó: giờ tôi gắn cờ rủi ro chất lượng trong refinement và trong báo cáo trạng thái ngay khi thấy, kể cả khi tin tức khó chịu. Một mảng thứ hai tôi vẫn cải thiện là độ sâu automation: tôi dùng Playwright và Maestro và đang trưởng thành ở đó, nhưng sức mạnh sâu nhất của tôi vẫn là test thủ công, API và database. Tôi thà trung thực về đường cong đó còn hơn bán quá mức — và thành tích của tôi cho thấy tôi lấp khoảng trống nhanh khi cam kết.',
    short: 'Trước đây tôi nêu rủi ro muộn hơn mức nên; giờ tôi gắn cờ chúng trong refinement và báo cáo trạng thái ngay khi thấy. Tôi cũng vẫn đào sâu automation với Playwright và Maestro — độ sâu cốt lõi của tôi là test thủ công, API và database, và tôi thà trung thực về đường cong đó còn hơn bán quá mức.',
    followUps: [
      {
        question: 'Chính xác bạn đang cải thiện điểm yếu đó thế nào?',
        answer: 'Hai cách. Về nêu rủi ro sớm hơn: giờ tôi gắn cờ rủi ro chất lượng trong refinement và báo cáo trạng thái ngay khi thấy, kể cả khi khó chịu. Về độ sâu automation: tôi thực hành với Playwright và Maestro trên các luồng thật và tiếp tục mở rộng phần tự động hóa, trong khi độ sâu thủ công, API và database vẫn là sức mạnh cốt lõi.',
      },
      {
        question: 'Nền tảng thủ công có phải điểm yếu cho vai trò senior không?',
        answer: 'Không — đó là nền móng. Công việc chất lượng cấp senior là phán đoán rủi ro, thiết kế test và bằng chứng; automation là một cơ chế bàn giao cho các kiểm tra. Tôi mang nghề thủ công sâu cộng automation đang lớn dần, đó là tổ hợp mạnh hơn script mà không có tư duy testing đằng sau.',
      },
    ],
  },
  'mi-56': {
    q: 'Bạn giữ kỹ năng testing cập nhật thế nào?',
    a: 'Ba thói quen. Thứ nhất, học có cấu trúc: tôi đạt ba chứng chỉ ISTQB Advanced và một CCBA về phân tích nghiệp vụ, và học các khóa automation trước khi chuyển sang Playwright và Maestro trong công việc. Thứ hai, xây dựng: nền tảng bách khoa toàn thư khoa học cá nhân của tôi giữ tôi gần với cách phần mềm web hiện đại thực sự được xây và triển khai. Thứ ba, thử nghiệm AI trong testing hằng ngày — phân tích requirement, thiết kế test, soạn defect — đồng thời rà soát mọi thứ nó tạo ra. Testing thay đổi nhanh; tester senior ngừng học năm năm trước là rủi ro cho sản phẩm, và tôi không định là rủi ro đó.',
    short: 'Ba thói quen: học có cấu trúc — ba chứng chỉ ISTQB Advanced, một CCBA, các khóa automation; xây dựng — tôi duy trì một nền tảng khoa học cá nhân, giữ tôi gần cách phần mềm thực sự được xây; và thử nghiệm AI trong testing hằng ngày, luôn rà soát đầu ra của nó.',
  },
  'mi-57': {
    q: 'Kể về một lần bạn cải tiến quy trình testing.',
    a: 'Ở dự án ERP, defect ví tiền được tìm thấy muộn và từng cái một. Sau khi các truy vấn đối soát của tôi phơi bày chênh lệch số dư lặng lẽ, tôi biến những kiểm tra đó thành thói quen thường trực: mỗi release, số dư ví được đối soát với tổng giao dịch trước khi ký duyệt, và kiểm tra toàn vẹn dữ liệu trở thành một phần của regression thay vì điều tra một lần. Tổng quát hơn, tôi cải tiến quy trình ở nơi nỗi đau lặp lại: tiêu chí smoke trước khi build tới QA, chuẩn bằng chứng defect rõ ràng hơn, và cắt tỉa bộ regression để chúng nhanh và đáng tin. Cải tiến quy trình với tôi không phải giấy tờ; nó là loại bỏ một chế độ thất bại tái diễn.',
    short: 'Ở dự án ERP, sau khi truy vấn đối soát phơi bày chênh lệch ví lặng lẽ, tôi biến những kiểm tra đó thành thói quen release thường trực và một phần của regression. Tổng quát, tôi cải tiến nơi nỗi đau lặp lại: tiêu chí smoke trước khi build tới QA, chuẩn bằng chứng defect, cắt tỉa regression để nó đáng tin.',
  },
  'mi-58': {
    q: 'Bạn cộng tác với nhà phân tích nghiệp vụ và product owner thế nào?',
    a: 'Chặt chẽ, và sớm. Với nền tảng CCBA, tôi nói ngôn ngữ của họ: tôi rà soát requirement tìm sự mơ hồ, quy tắc nghiệp vụ thiếu, và phát biểu không kiểm thử được trước khi phát triển bắt đầu, và mang đến các trường hợp biên từ phía dữ liệu mà màn hình không cho thấy. Trong sprint, tôi cập nhật cho họ rủi ro chất lượng bằng ngôn ngữ nghiệp vụ, không phải thuật ngữ test. Ở cổng dịch vụ chính phủ, tôi vừa là tester vừa là BA, làm việc trực tiếp với người dùng cuối — trải nghiệm đó dạy tôi rằng hầu hết defect đắt đỏ sinh ra từ hiểu lầm requirement. Tester senior là hệ thống cảnh báo sớm của product owner, không chỉ người báo defect.',
    short: 'Chặt chẽ và sớm. Với nền tảng CCBA, tôi rà soát requirement tìm mơ hồ và phát biểu không kiểm thử được trước khi phát triển, mang trường hợp biên phía dữ liệu, và báo cáo rủi ro chất lượng bằng ngôn ngữ nghiệp vụ. Từng vừa là tester vừa là BA, tôi biết hầu hết defect đắt đỏ sinh ra từ hiểu lầm requirement.',
  },
  'mi-59': {
    q: 'Bạn test một luồng thanh toán hay giao dịch tiền từ đầu đến cuối thế nào?',
    a: 'Luồng tiền nhận phần test sâu nhất của tôi. Tôi kiểm chứng đường hạnh phúc, rồi các đường nguy hiểm: gửi trùng lặp — nhấp đúp, thử lại, hết thời gian và gửi lại — không bao giờ được tạo hai giao dịch; thất bại một phần không được để tiền bị trừ mà không có bản ghi, hay bản ghi mà không trừ tiền; số tiền ở biên, bằng không, âm, và tối đa; và mọi chuyển trạng thái trong vòng đời giao dịch. Rồi tôi đối soát trong database: số dư bằng tổng giao dịch, mọi khoản ghi nợ có khoản ghi có tương ứng, và báo cáo khớp dữ liệu thô. Dự án ngân hàng và ví dạy tôi rằng giao diện nói dối lịch sự là chuyện thường — dữ liệu nói sự thật.',
    short: 'Luồng tiền nhận phần test sâu nhất: gửi trùng lặp không bao giờ tạo hai giao dịch, thất bại một phần không được trừ tiền mà thiếu bản ghi, số tiền biên, mọi chuyển trạng thái — rồi đối soát database: số dư bằng tổng giao dịch, ghi nợ khớp ghi có. Giao diện có thể nói dối lịch sự; dữ liệu nói sự thật.',
  },
  'mi-60': {
    q: 'Bạn viết một báo cáo bug tốt thế nào?',
    a: 'Báo cáo tốt giúp developer tái hiện và phán đoán tác động mà không cần hỏi tôi điều gì: tiêu đề rõ ràng nêu sự cố, các bước chính xác, kết quả kỳ vọng so với thực tế, môi trường và bản build, test data và vai trò tài khoản, và bằng chứng — ảnh chụp, video, request và response, và bản ghi database khi liên quan dữ liệu. Tôi thêm đánh giá mức nghiêm trọng và tác động nghiệp vụ: ai bị ảnh hưởng và có cách xử lý tạm thời không. Tôi cũng cô lập trước khi báo: một người dùng, một trạng thái dữ liệu, một trình duyệt? Báo cáo chính xác được sửa nhanh hơn và ít tranh cãi hơn. Chất lượng defect là một phần nghề testing cấp senior.',
    short: 'Báo cáo mà developer tái hiện và phán đoán được mà không cần hỏi tôi: tiêu đề rõ, bước chính xác, kỳ vọng so với thực tế, môi trường, dữ liệu, vai trò, và bằng chứng — ảnh chụp, request, bản ghi database. Cộng mức nghiêm trọng và tác động nghiệp vụ. Báo cáo chính xác được sửa nhanh hơn, ít tranh cãi hơn.',
  },
};
