// Bản tiếng Việt mock interview mi-31..mi-60 (ghép theo id với MOCK_ITEMS trong english-mock.ts).
export const MOCK_VI_2: Record<string, { q: string; a: string; short: string; followUps?: { question: string; answer: string }[] }> = {
  'mi-31': {
    q: 'Bạn tiếp cận exploratory testing như thế nào?',
    a: 'Tôi test theo từng phiên ngắn, mỗi phiên có một mục tiêu rõ ràng và giới hạn thời gian — ví dụ hôm nay tập trung vào luồng hủy đặt lịch, kiểm tra cả trên app của phụ huynh, trang quản lý của nhà cung cấp và trang admin. Trong lúc test, tôi không bám cứng vào kịch bản viết sẵn mà đi theo những chỗ thấy rủi ro. Tôi ghi chú lại mọi phát hiện, rồi biến chúng thành bug hoặc test case để lần sau còn dùng lại được. Exploratory testing là cách tôi tìm ra những lỗi mà requirement không hề nhắc tới: dữ liệu lệch nhau giữa các màn hình, thông báo lỗi khó hiểu, hay luồng chạy đúng về kỹ thuật nhưng người dùng không dùng nổi. Test theo kịch bản giúp xác nhận những gì đã biết, còn khám phá giúp tìm ra những gì chưa ai nghĩ tới. Tester senior cần cả hai.',
    short: 'Tôi test theo từng phiên ngắn có mục tiêu và giới hạn thời gian, ví dụ tập trung vào luồng hủy đặt lịch trên cả app, trang nhà cung cấp và trang admin. Tôi đi theo những chỗ thấy rủi ro, ghi chú lại, rồi biến phát hiện thành bug hoặc test case. Test theo kịch bản xác nhận điều đã biết, khám phá tìm ra điều chưa ai nghĩ tới.',
  },
  'mi-32': {
    q: 'Bạn xây dựng và duy trì bộ regression test như thế nào?',
    a: 'Tôi chọn test case cho regression dựa trên mức rủi ro chứ không làm theo thói quen: ưu tiên các luồng chính, những chỗ liên quan đến tiền và dữ liệu, những khu vực từng có lỗi, và những module hay thay đổi. Bộ test được chia lớp: chạy smoke test nhanh trước để xem bản build có dùng được không, rồi mới chạy regression đầy đủ. Tôi cũng thường xuyên rà soát để bỏ bớt những case đã lỗi thời, trùng lặp, hoặc chạy mãi không bao giờ fail mà cũng chẳng bảo vệ được gì. Phần nào ổn định và lặp lại nhiều lần thì tôi chuyển sang automation — API (Application Programming Interface — giao diện lập trình ứng dụng) collection, Playwright, Maestro — để dành thời gian test tay cho tính năng mới và những chỗ rủi ro cao. Hồi nâng cấp hệ thống y tế cũ, regression chính là lưới an toàn của cả team, nên giữ cho nó gọn và đáng tin là việc quan trọng nhất.',
    short: 'Tôi chọn theo mức rủi ro: luồng chính, chỗ liên quan đến tiền và dữ liệu, khu vực từng có lỗi, module hay thay đổi. Chia lớp rõ ràng — smoke test nhanh trước, regression đầy đủ sau. Case lỗi thời hay trùng lặp thì bỏ, phần ổn định thì tự động hóa, để dành sức test tay cho tính năng mới và chỗ rủi ro.',
    followUps: [
      {
        question: 'Bạn quyết định bỏ regression test nào như thế nào?',
        answer: 'Những case chạy mãi không bao giờ fail, trùng với case khác, hoặc bảo vệ khu vực ít rủi ro và gần như không còn thay đổi nữa thì tôi cân nhắc bỏ. Tôi bàn với cả team trước khi bỏ, và tuyệt đối không cắt những case liên quan đến tiền, dữ liệu hay hồ sơ pháp lý chỉ để tiết kiệm thời gian. Mục tiêu là bộ test chạy nhanh vì tập trung đúng chỗ, chứ không phải vì mỏng.',
      },
      {
        question: 'Regression nên chạy trong bao lâu?',
        answer: 'Chia theo lớp: smoke test chỉ vài phút để quyết định bản build có nhận được không, còn regression đầy đủ phải chạy xong trong thời gian cho phép của đợt release, không để team chờ nhiều ngày. Nếu regression chạy quá lâu, đó là dấu hiệu cần tự động hóa phần ổn định và bỏ bớt case thừa — chứ không phải bỏ qua mỗi khi bị dí deadline.',
      },
    ],
  },
  'mi-33': {
    q: 'Bạn quản lý test data như thế nào?',
    a: 'Tôi chuẩn bị sẵn dữ liệu cho mọi vai trò và mọi trạng thái cần test. Ví dụ ở dự án marketplace, tôi có tài khoản phụ huynh, nhà cung cấp, admin, và các lượt đặt lịch ở đủ trạng thái từ đang chờ đến đã hoàn thành. Tôi dùng SQL (Structured Query Language — ngôn ngữ truy vấn dữ liệu) để tạo đúng trạng thái cần thiết và kiểm tra kết quả, kể cả các trường hợp biên như số dư bằng không, số tiền tối đa, thẻ hết hạn hay danh sách trống. Tôi không bao giờ lấy dữ liệu thật trên production để test, nhất là ở dự án ngân hàng và y tế, vì vừa liên quan đến quyền riêng tư vừa dễ gây sai lệch. Dữ liệu cũng phải dùng lại được nhiều lần, để test không fail chỉ vì lần chạy hôm qua đã làm thay đổi trạng thái. Test data tốt thì chẳng ai để ý, còn test data kém sẽ sinh ra cả đống bug giả và làm mất thời gian của mọi người.',
    short: 'Tôi chuẩn bị dữ liệu cho mọi vai trò và trạng thái — phụ huynh, nhà cung cấp, admin, đặt lịch ở đủ các trạng thái — dùng SQL (Structured Query Language — ngôn ngữ truy vấn dữ liệu) để tạo đúng trạng thái và các giá trị biên. Không bao giờ dùng dữ liệu thật trên production, nhất là ngân hàng và y tế. Dữ liệu phải dùng lại được để test không fail vì lần chạy trước.',
  },
  'mi-34': {
    q: 'Bạn đảm bảo độ phủ test và khả năng truy vết như thế nào?',
    a: 'Tôi gắn mỗi requirement với các test case tương ứng để nhìn thấy rõ requirement nào đã được test, requirement nào chưa. Chỗ nào còn trống, tôi trao đổi với product owner để cả hai cùng quyết định có chấp nhận rủi ro đó không, thay vì để sót một cách vô tình. Nhưng tôi không chạy theo con số phần trăm: test phủ kín những màn hình đơn giản thì ít giá trị hơn nhiều so với test kỹ các luồng thanh toán và dữ liệu. Tôi cũng theo dõi những bug lọt ra production và tìm hiểu vì sao lọt, vì đó là cách biết được cách mình đang phủ test còn thiếu ở đâu. Nhờ truy vết được như vậy, khi cần quyết định release, tôi đưa ra bằng chứng cụ thể chứ không nói theo cảm tính.',
    short: 'Tôi gắn requirement với test case để thấy rõ chỗ nào đã phủ, chỗ nào chưa, và bàn với product owner về những chỗ còn trống. Nhưng tôi đo độ phủ theo rủi ro chứ không chạy theo phần trăm, đồng thời theo dõi bug lọt ra production để biết mình còn thiếu ở đâu.',
  },
  'mi-35': {
    q: 'Là tester thủ công, bạn kiểm tra những gì về phi chức năng và bảo mật?',
    a: 'Ngoài việc tính năng chạy đúng, tôi còn xem luồng thao tác có dễ hiểu không, thông báo lỗi có giúp người dùng biết phải làm gì tiếp không. Tôi kiểm tra trên nhiều trình duyệt và thiết bị, gồm cả giao diện responsive, xem hiệu năng ở những endpoint quan trọng — việc này tôi từng làm trong các đợt tích hợp với đại lý — và những điểm accessibility cơ bản như nhãn, độ tương phản, thao tác bằng bàn phím. Về bảo mật, ở mức test tay tôi kiểm tra đăng nhập và hết hạn phiên, phân quyền theo vai trò — người dùng thường sửa URL (Uniform Resource Locator — địa chỉ tài nguyên trên web) hay đổi ID thì không được vào được chức năng admin — kiểm tra dữ liệu nhập vào để chống injection, và đảm bảo API (Application Programming Interface — giao diện lập trình ứng dụng) không trả về dữ liệu nhạy cảm. Kiểm thử xâm nhập chuyên sâu là việc của chuyên gia bảo mật, nhưng tester senior phải phát hiện được những lỗ hổng lộ rõ.',
    short: 'Tôi kiểm tra tính dễ dùng, tương thích trình duyệt và thiết bị, hiệu năng ở endpoint quan trọng, và accessibility cơ bản. Về bảo mật ở mức test tay: đăng nhập và hết hạn phiên, phân quyền theo vai trò — sửa URL (Uniform Resource Locator — địa chỉ tài nguyên trên web) hay đổi ID không vào được chức năng admin — kiểm tra dữ liệu nhập vào, và đảm bảo API (Application Programming Interface — giao diện lập trình ứng dụng) không lộ dữ liệu nhạy cảm.',
  },
  'mi-36': {
    q: 'Ngày mai release mà test chưa xong. Bạn làm gì?',
    a: 'Việc đầu tiên là sắp xếp lại thứ tự test theo rủi ro: luồng chính của người dùng, phần vừa thay đổi, và những chỗ liên quan đến tiền hoặc dữ liệu phải test trước; mấy chỗ thuần giao diện, ít rủi ro thì để sau. Sau đó tôi báo cáo thẳng thắn và báo sớm: phần nào đã test, phần nào chưa, và nếu release thì có thể hỏng ở đâu. Tôi đưa ra các lựa chọn — thu hẹp phạm vi release, lùi ngày, hoặc vẫn release nhưng phía nghiệp vụ phải biết rõ và chấp nhận rủi ro — kèm khuyến nghị của mình. Điều tôi tuyệt đối không làm là âm thầm bỏ qua test rồi báo là mọi thứ ổn. Trong tình huống như vậy, việc của tester senior là làm cho rủi ro hiện rõ để mọi người quyết định release dựa trên thông tin đầy đủ, chứ không phải tự mình gánh áp lực rồi im lặng.',
    short: 'Tôi sắp xếp lại theo rủi ro: luồng chính, phần vừa thay đổi, chỗ liên quan đến tiền và dữ liệu test trước. Rồi báo cáo thẳng: đã test gì, chưa test gì, release thì có thể hỏng ở đâu, kèm các lựa chọn thu hẹp phạm vi, lùi ngày, hoặc chấp nhận rủi ro đã nêu rõ. Tôi không bao giờ âm thầm bỏ test rồi báo ổn.',
    followUps: [
      {
        question: 'Nếu ban quản lý vẫn khăng khăng release mọi thứ đúng hạn thì sao?',
        answer: 'Khi đó tôi trình bày rõ rủi ro và ghi lại thành văn bản: phần nào chưa test, có thể hỏng ở đâu, và khuyến nghị của tôi là gì. Nếu phía nghiệp vụ vẫn quyết định release sau khi đã hiểu rõ rủi ro, tôi hỗ trợ hết mình — kiểm tra lại trên production và chuẩn bị sẵn phương án rollback. Việc của tôi là đảm bảo quyết định được đưa ra với đầy đủ thông tin, chứ không phải ngăn cản bằng mọi giá.',
      },
      {
        question: 'Bạn quyết định cắt phần test nào trước như thế nào?',
        answer: 'Dựa trên rủi ro: mức ảnh hưởng tới người dùng, có liên quan đến tiền hay dữ liệu không, phần thay đổi lớn đến đâu, và khu vực đó trước đây có hay sinh lỗi không. Mấy chỗ thuần giao diện, ít người dùng thì cắt trước, luồng chính giữ lại. Tôi công khai danh sách những phần sẽ cắt để các bên thấy rõ mình đang bỏ qua lớp bảo vệ nào.',
      },
    ],
  },
  'mi-37': {
    q: 'Bạn phát hiện một bug nghiêm trọng ngay trước release. Bạn xử lý thế nào?',
    a: 'Trước hết tôi chuẩn bị bằng chứng rõ ràng: các bước tái hiện, người dùng nào bị ảnh hưởng, dữ liệu bị tác động ra sao, và có cách xử lý tạm thời không. Sau đó tôi báo ngay cho product owner kèm các lựa chọn: sửa rồi test lại và chạy regression, ước lượng mất bao lâu; tắt tính năng đó đi; hoặc vẫn release với cách xử lý tạm thời và kế hoạch hotfix ngay sau. Tôi cũng nói rõ khuyến nghị của mình. Nếu bug làm sai lệch tiền bạc hay dữ liệu cá nhân, tôi sẽ nói thẳng là không nên release. Còn nếu phía nghiệp vụ vẫn quyết định release, việc chấp nhận rủi ro phải được ghi lại rõ ràng. Hoãn release một chút không phải điều tệ nhất — tệ nhất là lên production rồi mới bất ngờ phát hiện sự cố.',
    short: 'Tôi chuẩn bị bằng chứng trước: cách tái hiện, ai bị ảnh hưởng, dữ liệu ra sao, có cách xử lý tạm thời không. Rồi báo product owner kèm các lựa chọn — sửa và chạy regression kèm ước lượng thời gian, tắt tính năng, hoặc release với xử lý tạm thời và kế hoạch hotfix — cùng khuyến nghị rõ ràng. Nếu bug làm sai tiền hay dữ liệu cá nhân, tôi khuyên không release.',
  },
  'mi-38': {
    q: 'Một bug bạn bỏ sót đã lên production. Chuyện gì xảy ra tiếp theo?',
    a: 'Tôi nhận trách nhiệm phần của mình, không đổ lỗi cho ai. Trước mắt là hỗ trợ tái hiện lỗi, kiểm tra bản hotfix và chạy regression quanh chỗ vừa sửa. Sau đó tôi tìm nguyên nhân gốc: do requirement chưa rõ, do thiết kế test còn thiếu, do môi trường test khác production, hay do một trường hợp không ai nghĩ tới? Mỗi nguyên nhân sẽ dẫn tới một cách cải thiện khác nhau — thêm test case vào regression, thêm một phiên exploratory, chuẩn bị test data tốt hơn, hay cập nhật checklist. Tôi theo dõi số bug lọt ra production theo thời gian, vì nếu cứ lọt cùng một kiểu lỗi thì cách phủ test của tôi có vấn đề và cần thay đổi. Team nào phạt nặng chuyện bug lọt thì mọi người sẽ giấu bug; team nào học từ những lần đó thì chất lượng test sẽ tốt dần lên.',
    short: 'Tôi nhận phần trách nhiệm của mình, kiểm tra hotfix và chạy regression, rồi tìm nguyên nhân gốc: requirement chưa rõ, thiết kế test thiếu, môi trường khác nhau, hay trường hợp chưa ai nghĩ tới. Mỗi nguyên nhân dẫn tới một cải thiện cụ thể. Tôi theo dõi bug lọt theo thời gian; nếu cứ lặp lại một kiểu thì cách phủ test cần thay đổi.',
    followUps: [
      {
        question: 'Bạn phân tích nguyên nhân gốc mà không đổ lỗi như thế nào?',
        answer: 'Cả team cùng dựng lại quá trình và hỏi xem khâu nào đã để lỗi lọt qua: requirement không rõ, thiếu test case, môi trường test chưa giống thật, hay một trường hợp không ai nghĩ tới. Trọng tâm là quy trình chứ không phải cá nhân — vì một khi mọi người sợ bị đổ lỗi, họ sẽ giấu lỗi tiếp theo, mà lỗi bị giấu mới là lỗi tốn kém nhất.',
      },
      {
        question: 'Làm sao bạn biết cải thiện đó thực sự có tác dụng?',
        answer: 'Tôi theo dõi số bug lọt ra production và xem cùng một kiểu lỗi có lặp lại nữa không. Mỗi cải thiện đều được cụ thể hóa thành test case, phiên exploratory hoặc mục trong checklist, rồi tôi xem xu hướng bug lọt qua từng đợt release. Nếu con số không cải thiện, nghĩa là cách làm đó chưa hiệu quả và team sẽ thử cách khác.',
      },
    ],
  },
  'mi-39': {
    q: 'Bạn làm việc trong team Agile thế nào — vai trò của QA (Quality Assurance — đảm bảo chất lượng) trong sprint là gì?',
    a: 'Với tôi, QA phải tham gia ngay từ buổi refinement chứ không phải đợi đến cuối sprint mới bắt đầu test. Tôi chất vấn tiêu chí chấp nhận, chỉ ra các trường hợp biên, và ước lượng công sức test ngay khi story còn đang được bàn — nền tảng phân tích nghiệp vụ giúp tôi làm việc này tốt. Trong sprint, story nào xong là tôi test ngay story đó, trao đổi với developer để tính năng dễ test hơn, và duy trì bộ regression cho ổn định để chất lượng không bị đánh đổi lấy tốc độ. Definition of Done theo tôi phải gồm cả việc đã test và có bằng chứng. Shift-left với tôi không phải khẩu hiệu: đơn giản là phát hiện hiểu lầm ngay trong buổi refinement thì rẻ hơn rất nhiều so với phát hiện trên production.',
    short: 'QA (Quality Assurance — đảm bảo chất lượng) tham gia ngay từ buổi refinement: chất vấn tiêu chí chấp nhận, chỉ ra trường hợp biên, ước lượng công sức test. Trong sprint, story xong đến đâu tôi test đến đó và giữ regression ổn định. Definition of Done phải gồm đã test và có bằng chứng. Phát hiện hiểu lầm sớm luôn rẻ hơn phát hiện trên production.',
  },
  'mi-40': {
    q: 'Môi trường test hoặc bản build không ổn định và chặn việc test. Bạn làm gì?',
    a: 'Tôi báo cáo kèm bằng chứng cụ thể — log, các bước tái hiện, tần suất xảy ra — và phân biệt rõ đâu là lỗi môi trường, đâu là lỗi của sản phẩm, để đúng người xử lý đúng việc. Trong lúc bị chặn, tôi không ngồi chờ: tôi thiết kế test case, chuẩn bị dữ liệu, test ở tầng API (Application Programming Interface — giao diện lập trình ứng dụng) và những khu vực không bị ảnh hưởng vẫn làm tiếp được. Tôi cũng báo sớm việc này ảnh hưởng đến tiến độ thế nào, cụ thể là bao nhiêu giờ test đang bị chặn, để mọi người cùng nhìn thấy trong kế hoạch. Về lâu dài, tôi đề xuất có tiêu chí đầu vào rõ ràng — bản build phải qua smoke test rồi mới bàn giao cho QA (Quality Assurance — đảm bảo chất lượng) — vì môi trường chập chờn sẽ âm thầm làm giảm độ phủ test và bào mòn tinh thần cả team.',
    short: 'Tôi báo cáo kèm bằng chứng — log, cách tái hiện, tần suất — và tách rõ lỗi môi trường với lỗi sản phẩm. Trong lúc chờ, tôi vẫn thiết kế test, chuẩn bị dữ liệu, test API (Application Programming Interface — giao diện lập trình ứng dụng) và các khu vực không bị ảnh hưởng, đồng thời báo sớm số giờ bị chặn. Về lâu dài, tôi đề xuất bản build phải qua smoke test trước khi bàn giao cho QA (Quality Assurance — đảm bảo chất lượng).',
  },
  'mi-41': {
    q: 'Bạn hướng dẫn tester junior và chia sẻ kiến thức như thế nào?',
    a: 'Khi review test case hay báo cáo bug của các bạn junior, tôi góp ý cụ thể và mang tính xây dựng — không chỉ nói sửa chỗ nào, mà giải thích vì sao: rủi ro đằng sau test case đó là gì, developer cần bằng chứng gì để sửa nhanh. Tôi cũng test cặp với các bạn trong những phiên exploratory để các bạn thấy cách tôi lần theo một rủi ro, và chia sẻ kiến thức về nghiệp vụ cùng các checklist để chất lượng không phụ thuộc vào trí nhớ của riêng một người. Kinh nghiệm viết tài liệu hướng dẫn và demo cho các bên liên quan cũng giúp tôi giải thích mọi thứ rõ ràng hơn, mà đó chính là kỹ năng cần khi hướng dẫn người khác. Tester senior mà giữ kiến thức cho riêng mình thì thành điểm nghẽn của team; người biết chia sẻ để cả team mạnh lên mới thực sự có giá trị.',
    short: 'Tôi góp ý cụ thể khi review test case và báo cáo bug — không chỉ sửa chỗ nào mà giải thích rủi ro đằng sau. Tôi test cặp trong các phiên exploratory, chia sẻ kiến thức nghiệp vụ và checklist để chất lượng không phụ thuộc vào một người. Senior giữ kiến thức cho riêng mình là điểm nghẽn; biết chia sẻ để team mạnh lên mới có giá trị.',
  },
  'mi-42': {
    q: 'Bạn thấy mình ở đâu trong ba năm nữa?',
    a: 'Tôi muốn đảm nhận chiến lược chất lượng cho một mảng sản phẩm: định hướng cách tiếp cận test, hướng dẫn các tester khác, và là người các bên liên quan tin tưởng khi cần quyết định release. Về kỹ thuật, tôi muốn đào sâu automation với Playwright và Maestro, kết hợp AI (Artificial Intelligence — trí tuệ nhân tạo) vào công việc test, đồng thời giữ vững nghề test tay — vì vẫn có những lỗi mà script không tìm ra được. Chứng chỉ ISTQB (International Software Testing Qualifications Board) Test Manager của tôi cũng hướng tới con đường đó. Tôi không chạy theo chức danh cho bằng được; tôi muốn một vị trí mà trách nhiệm ở cấp senior là công việc hằng ngày, và được trưởng thành cùng một team coi trọng chất lượng.',
    short: 'Tôi muốn phụ trách chiến lược chất lượng cho một mảng sản phẩm — định hướng cách test, hướng dẫn người khác, là chỗ dựa tin cậy cho quyết định release — đồng thời đào sâu Playwright, Maestro và ứng dụng AI (Artificial Intelligence — trí tuệ nhân tạo), bên cạnh nghề test tay. Chứng chỉ ISTQB (International Software Testing Qualifications Board) Test Manager của tôi cũng hướng về con đường đó.',
  },
  'mi-43': {
    q: 'Developer nói "máy tôi chạy được" và không tái hiện được bug của bạn. Bạn làm gì?',
    a: 'Tôi xem đây là vấn đề cần làm rõ bằng dữ kiện chứ không phải chuyện tranh cãi ai đúng ai sai. Trước hết tôi kiểm tra những khác biệt thường gặp nhất: phiên bản build, môi trường, test data, vai trò tài khoản và các bước thao tác chính xác — phần lớn trường hợp không tái hiện được đều nằm ở đây. Tôi gửi kèm bằng chứng của mình: ảnh chụp hoặc video, dữ liệu request và response, trạng thái trong database trước và sau khi lỗi xảy ra. Nếu vẫn chưa tái hiện được, hai bên ngồi test cùng nhau, trên môi trường của tôi rồi của developer. Với bug lúc có lúc không thì càng cần làm kỹ như vậy, vì thời điểm, cache và trạng thái dữ liệu thường là yếu tố ẩn. Bug chỉ thỉnh thoảng mới xuất hiện vẫn là bug; việc của tôi là tìm cách làm cho nó xuất hiện được mỗi khi cần.',
    short: 'Tôi xem đây là vấn đề cần làm rõ bằng dữ kiện: kiểm tra phiên bản build, môi trường, test data, vai trò tài khoản, các bước chính xác, và gửi kèm bằng chứng như video, request, response, trạng thái database. Nếu vẫn chưa tái hiện được, hai bên ngồi test cùng nhau trên cả hai môi trường. Bug lúc có lúc không vẫn là bug.',
  },
  'mi-44': {
    q: 'Bạn vào một dự án hoàn toàn không có tài liệu test. Bạn bắt đầu từ đâu?',
    a: 'Tôi bắt đầu bằng cách dùng thử sản phẩm như một người dùng thật: đi qua các luồng chính, hỏi developer và bộ phận hỗ trợ xem hệ thống hay hỏng ở đâu, người dùng hay phàn nàn điều gì, và đọc mọi thứ còn tồn tại — ticket, ghi chú release, lịch sử bug cũ. Sau đó tôi vẽ ra bức tranh rủi ro: những luồng liên quan đến tiền, dữ liệu hay hồ sơ pháp lý thì viết test case bài bản trước, phần còn lại test bằng exploratory. Tôi không cố viết tài liệu cho mọi thứ cùng một lúc. Trong vài đợt release đầu, tôi dựng nền tảng trước: bộ smoke test, phần lõi của regression, quy trình xử lý bug, và một báo cáo chất lượng mà mọi người tin được. Tài liệu sẽ dần đầy đủ ở những chỗ có rủi ro thật.',
    short: 'Tôi dùng thử sản phẩm như người dùng thật, hỏi developer và bộ phận hỗ trợ xem hệ thống hay hỏng ở đâu, đọc ticket và lịch sử bug cũ. Rồi xác định chỗ rủi ro: luồng liên quan đến tiền, dữ liệu, pháp lý thì viết test case trước, phần còn lại test exploratory. Vài đợt release đầu, tôi dựng smoke test, lõi regression, quy trình bug và báo cáo chất lượng đáng tin.',
  },
  'mi-45': {
    q: 'Requirement thay đổi muộn trong sprint. Bạn phản ứng thế nào?',
    a: 'Trước hết tôi phân tích tác động thay vì phản ứng theo cảm xúc: cụ thể cái gì đã thay đổi, nó ảnh hưởng đến hành vi nào và test case nào đang có, và nó tạo ra rủi ro mới gì. Tôi cập nhật các test case bị ảnh hưởng, viết thêm case cho chính phần thay đổi, và xác định phạm vi regression cần chạy quanh đó. Sau đó tôi nói rõ chi phí test của thay đổi này: cần test lại chừng này, vậy hoặc lùi ngày, hoặc thu hẹp phạm vi, hoặc chấp nhận rủi ro đã được nêu rõ. Thay đổi muộn đôi khi là quyết định đúng về mặt nghiệp vụ; vai trò của tôi là nói rõ nó tốn bao nhiêu công sức và rủi ro đến đâu, chứ không phải ngăn cản hay âm thầm gánh hết.',
    short: 'Tôi phân tích tác động trước: cái gì thay đổi, ảnh hưởng đến hành vi và test case nào, rủi ro mới là gì. Rồi cập nhật test case, viết thêm case cho phần thay đổi, xác định phạm vi regression, và nói rõ chi phí: lùi ngày, thu hẹp phạm vi, hoặc chấp nhận rủi ro đã nêu. Tôi nói rõ cái giá của thay đổi thay vì âm thầm gánh hết.',
  },
  'mi-46': {
    q: 'Bạn là tester duy nhất trong team. Bạn xử lý độ phủ và khối lượng công việc thế nào?',
    a: 'Tôi từng ở đúng vị trí đó — ở dự án cổng dịch vụ chính phủ, tôi vừa là tester duy nhất vừa làm phân tích nghiệp vụ. Chìa khóa là ưu tiên thật quyết liệt theo rủi ro và làm cho độ phủ hiện rõ: các bên liên quan phải thấy phần nào đã test kỹ, phần nào mới test exploratory, phần nào chưa động tới, để không ai mặc định là mọi thứ đã xong. Tôi dựa vào developer kiểm tra ở mức unit, giữ phần lõi regression gọn nhẹ, và tự động hóa những kiểm tra lặp lại nhiều nhất. Tôi cũng giữ chặt các cổng chất lượng — tiêu chí smoke test, quy trình bug rõ ràng — vì khi chỉ có một mình, quy trình chính là cặp mắt thứ hai. Và tôi lên tiếng sớm khi khối lượng công việc vượt quá sức một người; giả vờ là vẫn ổn thì chẳng giúp được ai.',
    short: 'Tôi từng là tester duy nhất kiêm phân tích nghiệp vụ ở dự án cổng dịch vụ chính phủ. Chìa khóa là ưu tiên quyết liệt theo rủi ro và làm độ phủ hiện rõ: phần nào đã test, mới exploratory, hay chưa động tới. Lõi regression gọn, developer kiểm tra ở mức unit, cổng chất lượng chặt chẽ. Và lên tiếng sớm khi việc vượt quá sức một người.',
  },
  'mi-47': {
    q: 'Mọi bên liên quan đều nói tính năng của họ ưu tiên hàng đầu. Bạn ưu tiên test thế nào?',
    a: 'Tôi đưa cuộc trao đổi về tác động thực tế: bao nhiêu người dùng bị ảnh hưởng, bao nhiêu tiền hay dữ liệu đang gặp rủi ro, nếu có sự cố thì có khắc phục lại được không, và đợt release này thực sự phụ thuộc vào điều gì. Tôi nói thẳng năng lực test hiện có — trong một chu kỳ, team test kỹ được đến đâu — rồi để các bên tự xếp thứ tự ưu tiên với nhau khi đã thấy rõ sự đánh đổi, thay vì mỗi bên chỉ đấu với tôi. Sau đó tôi test theo thứ tự đã thống nhất và báo cáo đúng theo thứ tự đó. Nếu mọi thứ đều là ưu tiên số một thì thực ra chẳng có gì là ưu tiên cả; việc của tester senior là giúp mọi người nhìn thấy điều đó bằng số liệu, thay vì chỉ than phiền.',
    short: 'Tôi đưa cuộc trao đổi về tác động: bao nhiêu người dùng, bao nhiêu tiền hay dữ liệu gặp rủi ro, sự cố có khắc phục được không, release phụ thuộc vào gì. Tôi nói thẳng năng lực test, để các bên tự xếp ưu tiên với nhau khi đã thấy rõ đánh đổi. Nếu mọi thứ đều ưu tiên số một thì chẳng có gì là ưu tiên.',
  },
  'mi-48': {
    q: 'Bạn ước lượng công sức test thế nào khi requirement còn mơ hồ?',
    a: 'Tôi ước lượng theo khoảng và nói rõ giả định đi kèm, không bao giờ đưa một con số duy nhất nghe rất tự tin nhưng xây trên thông tin mơ hồ. Tôi chia nhỏ công việc: rà soát requirement, thiết kế test, chuẩn bị dữ liệu và môi trường, thực thi test, chạy regression, và test lại sau khi sửa bug — ba phần cuối hay bị mọi người quên mất, rồi lại thắc mắc sao test chậm. Khoảng ước lượng tôi dựa vào những tính năng tương tự đã làm trước đây và mức rủi ro: luồng liên quan đến tiền hay tích hợp hệ thống thì tốn công hơn hẳn một màn hình đơn giản. Khi requirement rõ dần, tôi thu hẹp khoảng lại và giải thích điều gì đã thay đổi. Một khoảng ước lượng trung thực rồi thu hẹp dần luôn đáng tin hơn một con số chính xác nhưng bịa ra.',
    short: 'Tôi ước lượng theo khoảng kèm giả định rõ ràng, không đưa một con số tự tin xây trên thông tin mơ hồ. Tôi chia nhỏ: rà soát requirement, thiết kế test, chuẩn bị dữ liệu và môi trường, thực thi, regression, test lại — những phần hay bị quên. Dựa vào tính năng tương tự và mức rủi ro, rồi thu hẹp dần khi requirement rõ hơn.',
    followUps: [
      {
        question: 'Nếu ước lượng của bạn bị cho là quá cao thì sao?',
        answer: 'Tôi trình bày cách chia nhỏ công việc — thiết kế, dữ liệu, thực thi, regression, test lại — và các giả định đằng sau con số. Rồi tôi đưa ra lựa chọn rõ ràng: giảm phạm vi, chấp nhận rủi ro đã nêu, hoặc bổ sung người. Điều tôi không làm là lặng lẽ rút ngắn con số xuống rồi để chất lượng âm thầm gánh phần chênh lệch.',
      },
      {
        question: 'Ước lượng của bạn thường chính xác đến đâu?',
        answer: 'Ban đầu là khoảng, rồi thu hẹp dần khi requirement rõ hơn — đó là cách trung thực nhất. Sau mỗi đợt release, tôi so sánh ước lượng với thực tế, nhất là phần thời gian tốn cho bug và test lại, để lần ước lượng sau dựa trên kinh nghiệm thật chứ không phải sự lạc quan.',
      },
    ],
  },
  'mi-49': {
    q: 'Một bên liên quan gây áp lực để bạn ký duyệt phần test mà bạn không tự tin. Bạn phản ứng thế nào?',
    a: 'Tôi tách quyết định ra khỏi áp lực. Tôi trình bày sự thật: phần nào đã test, phần nào chưa, các bug đang mở nghiêm trọng đến đâu, và release lúc này thì rủi ro cụ thể là gì — nói bằng ngôn ngữ nghiệp vụ chứ không dùng thuật ngữ test khó hiểu. Tôi đưa ra các lựa chọn kèm hệ quả của từng lựa chọn, và nói rõ khuyến nghị của mình. Nếu phía nghiệp vụ vẫn quyết định release, đó là quyền của họ — nhưng việc chấp nhận rủi ro phải được ghi lại với tên người quyết định, chứ không chôn vùi trong chữ ký duyệt của tôi. Tôi không bao giờ đánh dấu test đạt khi thực tế chưa đạt; chữ ký của tôi phải có ý nghĩa, nếu không nó chẳng còn giá trị với ai.',
    short: 'Tôi trình bày sự thật: đã test gì, chưa test gì, bug đang mở nghiêm trọng đến đâu, rủi ro release cụ thể bằng ngôn ngữ nghiệp vụ, kèm lựa chọn và khuyến nghị rõ ràng. Nếu nghiệp vụ vẫn release, việc chấp nhận rủi ro phải ghi lại với tên người quyết định. Tôi không bao giờ đánh dấu đạt khi chưa đạt.',
    followUps: [
      {
        question: 'Bạn đã bao giờ từ chối ký duyệt một đợt release chưa?',
        answer: 'Tôi từng đưa ra khuyến nghị không release một cách rõ ràng khi bằng chứng cho thấy rủi ro quá lớn — ví dụ lỗi làm sai lệch dữ liệu trong luồng tiền — và luôn kèm các lựa chọn cùng chi phí của từng lựa chọn. Ký duyệt là một cam kết nghề nghiệp; nếu tôi không bảo vệ được nó bằng bằng chứng, tôi sẽ không ký, và quyết định về rủi ro sẽ thuộc về phía nghiệp vụ, ghi lại thành văn bản.',
      },
      {
        question: 'Nếu release vẫn diễn ra và gặp sự cố thì sao?',
        answer: 'Khi đó tôi hỗ trợ xử lý sự cố hết mình — tái hiện lỗi, kiểm tra hotfix, chạy regression — và sau đó cả team cùng rà soát lại quyết định với những rủi ro đã ghi trên giấy. Ghi lại văn bản là để học hỏi, không phải để nói "tôi đã cảnh báo rồi". Team nào rà soát trung thực thì lần quyết định release sau sẽ tốt hơn.',
      },
    ],
  },
  'mi-50': {
    q: 'Người dùng cuối trong UAT (User Acceptance Testing — kiểm thử chấp nhận của người dùng) phát hiện vấn đề nghiêm trọng muộn. Bạn xử lý thế nào?',
    a: 'Trước hết tôi cùng người dùng phân loại từng phát hiện: đâu là bug thật, đâu là hiểu lầm về requirement, đâu là vấn đề đào tạo hoặc dữ liệu — mỗi loại có cách xử lý và người phụ trách khác nhau. Bug nghiêm trọng thì xử lý như mọi bug nghiêm trọng khác: bằng chứng, tác động, các lựa chọn. Sau đó tôi đặt câu hỏi khó chịu nhưng cần thiết: vì sao quá trình test của team không phát hiện được điều mà người dùng phát hiện? Thường câu trả lời là dữ liệu thực tế hoặc quy trình làm việc thật mà team chưa từng mô phỏng. Tôi đưa những kịch bản đó vào thiết kế test, để UAT không còn là nơi đầu tiên thực tế lộ diện. Kinh nghiệm hỗ trợ trực tiếp người dùng cuối ở dự án cổng dịch vụ chính phủ dạy tôi rằng phản hồi kiểu này quý giá đến mức nào.',
    short: 'Tôi cùng người dùng phân loại: bug thật, hiểu lầm requirement, hay vấn đề đào tạo và dữ liệu — mỗi loại một cách xử lý. Rồi tôi hỏi vì sao team test không phát hiện được điều người dùng phát hiện; thường là dữ liệu và quy trình thật chưa từng được mô phỏng. Những kịch bản đó được đưa vào thiết kế test để UAT (User Acceptance Testing — kiểm thử chấp nhận của người dùng) không còn là nơi thực tế lộ diện đầu tiên.',
  },
  'mi-51': {
    q: 'Một module liên tục sinh lỗi trong khi các module khác ổn định. Bạn làm gì?',
    a: 'Lỗi cứ dồn vào một chỗ là dấu hiệu cần chú ý, không phải do xui. Tôi tìm điểm chung của các lỗi đó: chúng xoay quanh một quy tắc nghiệp vụ, một điểm tích hợp, phần code của một developer, hay requirement chưa rõ ràng? Sau đó tôi test sâu hơn ở khu vực đó — thêm phiên exploratory, test case biên và trường hợp ngoại lệ, kiểm tra ở tầng dữ liệu — và nêu vấn đề trong buổi triage như một rủi ro chất lượng chung, chứ không chỉ là từng ticket lẻ. Đôi khi giải pháp đúng là refactor hoặc viết lại module đó, và số liệu lỗi chính là bằng chứng để thuyết phục ban quản lý. Sửa hai mươi triệu chứng trong một module đang có vấn đề gốc rễ thì tốn kém hơn nhiều so với sửa chính module đó.',
    short: 'Lỗi dồn vào một chỗ là dấu hiệu, không phải do xui. Tôi tìm điểm chung — một quy tắc nghiệp vụ, một điểm tích hợp, requirement chưa rõ — rồi test sâu hơn ở đó và nêu trong triage như rủi ro chất lượng. Đôi khi cần refactor cả module, và số liệu lỗi là bằng chứng để thuyết phục ban quản lý.',
  },
  'mi-52': {
    q: 'Bạn thuyết phục ban quản lý đầu tư vào automation hay cải tiến QA (Quality Assurance — đảm bảo chất lượng) thế nào?',
    a: 'Bằng số liệu từ chính công việc của team, không phải bằng xu hướng chung chung. Tôi chỉ ra mỗi đợt release tốn bao nhiêu thời gian regression thủ công, phản hồi kết quả test chậm đến đâu, và bug lọt ra ngoài gây tốn kém thế nào — hotfix, gánh nặng cho bộ phận hỗ trợ, mất niềm tin của người dùng. Rồi tôi đề xuất một bước khởi đầu nhỏ mà đo lường được: tự động hóa smoke test hoặc những luồng regression tốn sức nhất, và báo cáo thời gian tiết kiệm được sau hai đợt release. Ở dự án hiện tại, regression trên di động bằng Maestro và các API (Application Programming Interface — giao diện lập trình ứng dụng) collection chính là kiểu đầu tư có trọng tâm như vậy. Ban quản lý sẵn sàng chi tiền khi thấy lợi ích rõ ràng; việc của tôi là làm cho lợi ích đó nhìn thấy được và bước đầu tiên đủ an toàn.',
    short: 'Bằng số liệu của chính team: thời gian regression thủ công mỗi đợt release, độ trễ phản hồi, chi phí khi bug lọt ra ngoài. Rồi đề xuất bước đầu nhỏ, đo được — tự động hóa smoke test hoặc luồng tốn sức nhất — và báo cáo thời gian tiết kiệm sau hai đợt release. Ban quản lý chi tiền khi thấy lợi ích rõ ràng.',
  },
  'mi-53': {
    q: 'Bạn bất đồng với trưởng nhóm hoặc quản lý về một quyết định chất lượng. Bạn làm gì?',
    a: 'Tôi trao đổi riêng trước, bằng dữ liệu: rủi ro nằm ở đâu, bằng chứng là gì, tôi khuyến nghị điều gì và vì sao. Quản lý thường nhìn thấy những ràng buộc mà tôi không thấy — ngân sách, hợp đồng, deadline — nên tôi lắng nghe phía họ trước khi giữ ý kiến của mình. Nếu quyết định cuối cùng đi hướng khác, tôi vẫn thực hiện một cách chuyên nghiệp, đồng thời đảm bảo rủi ro đã được chấp nhận và ghi lại rõ ràng để cả team học được từ kết quả, dù kết quả thế nào. Điều tôi không làm là than phiền với team hay âm thầm làm trái quyết định. Ở cấp senior, mình cần thẳng thắn góp ý với cấp trên, nhưng một khi quyết định đã chốt thì phải đồng lòng thực hiện.',
    short: 'Tôi trao đổi riêng bằng dữ liệu: rủi ro ở đâu, bằng chứng là gì, tôi khuyến nghị điều gì. Quản lý thấy những ràng buộc tôi có thể không thấy, nên tôi lắng nghe trước. Nếu quyết định đi hướng khác, tôi vẫn thực hiện chuyên nghiệp và ghi lại rủi ro đã chấp nhận. Thẳng thắn góp ý, nhưng quyết định đã chốt thì đồng lòng làm theo.',
  },
  'mi-54': {
    q: 'Bạn kiểm chứng một đợt release trên production thế nào, ví dụ đằng sau feature flag?',
    a: 'Tôi làm cẩn thận theo checklist: chạy smoke test các luồng chính bằng tài khoản test, kiểm tra feature flag bật đúng với nhóm người dùng được bật và không ảnh hưởng nhóm còn lại, và kiểm tra dữ liệu mà đợt release tạo ra — bản ghi, trạng thái, mọi biến động tiền — trực tiếp trong hệ thống nếu có thể. Trong lúc triển khai, tôi cùng team theo dõi log và tỷ lệ lỗi, và xác nhận phương án rollback dùng được trước khi thực sự cần đến nó. Kiểm tra trên production không thay thế được việc test trước release; nó chỉ là lớp bảo vệ cuối cùng. Ví dụ ở dự án marketplace, một lượt đặt lịch phải nhất quán trên app, trang nhà cung cấp và trang admin ngay cả trên production, chứ không chỉ trong môi trường test.',
    short: 'Tôi làm theo checklist: smoke test luồng chính bằng tài khoản test, kiểm tra feature flag đúng với nhóm được bật và không ảnh hưởng nhóm còn lại, kiểm tra dữ liệu tạo ra trực tiếp, theo dõi log và tỷ lệ lỗi khi triển khai, xác nhận rollback dùng được. Kiểm tra trên production là lớp bảo vệ cuối, không thay thế test trước release.',
  },
  'mi-55': {
    q: 'Điểm yếu lớn nhất của bạn là gì?',
    a: 'Trước đây tôi tập trung quá nhiều vào việc thực thi test — test thì kỹ nhưng nêu rủi ro hơi muộn. Tôi đã chủ động khắc phục: giờ tôi cảnh báo rủi ro chất lượng ngay từ buổi refinement và trong báo cáo trạng thái ngay khi phát hiện, kể cả khi đó là tin không dễ nghe. Một mặt khác tôi vẫn đang cải thiện là độ sâu về automation: tôi đang dùng Playwright và Maestro và tiến bộ dần, nhưng thế mạnh sâu nhất của tôi vẫn là test thủ công, API (Application Programming Interface — giao diện lập trình ứng dụng) và database. Tôi thà nói thật về điểm này còn hơn nói quá; và quá trình làm việc của tôi cho thấy khi đã quyết tâm, tôi lấp khoảng trống rất nhanh.',
    short: 'Trước đây tôi nêu rủi ro hơi muộn; giờ tôi cảnh báo ngay từ buổi refinement và trong báo cáo trạng thái khi phát hiện. Tôi cũng đang đào sâu automation với Playwright và Maestro, trong khi thế mạnh cốt lõi vẫn là test thủ công, API (Application Programming Interface — giao diện lập trình ứng dụng) và database. Tôi thà nói thật còn hơn nói quá.',
    followUps: [
      {
        question: 'Cụ thể bạn đang cải thiện điểm yếu đó thế nào?',
        answer: 'Hai việc. Về nêu rủi ro sớm: tôi cảnh báo ngay trong buổi refinement và báo cáo trạng thái khi phát hiện, kể cả khi khó nghe. Về automation: tôi thực hành Playwright và Maestro trên các luồng thật của dự án và dần mở rộng phần tự động hóa, trong khi test thủ công, API (Application Programming Interface — giao diện lập trình ứng dụng) và database vẫn là thế mạnh cốt lõi.',
      },
      {
        question: 'Nền tảng test thủ công có phải điểm yếu cho vị trí senior không?',
        answer: 'Không, đó là nền móng. Công việc chất lượng ở cấp senior nằm ở khả năng đánh giá rủi ro, thiết kế test và đưa ra bằng chứng; automation chỉ là một cách thực thi các kiểm tra đó. Tôi có nghề test tay vững cộng với automation đang phát triển — tổ hợp đó mạnh hơn nhiều so với viết script mà không có tư duy testing phía sau.',
      },
    ],
  },
  'mi-56': {
    q: 'Bạn giữ kỹ năng testing cập nhật thế nào?',
    a: 'Tôi có ba thói quen. Thứ nhất là học bài bản: tôi có ba chứng chỉ ISTQB (International Software Testing Qualifications Board) Advanced và một chứng chỉ CCBA (Certification of Capability in Business Analysis) về phân tích nghiệp vụ, và đã học các khóa automation trước khi dùng Playwright và Maestro trong công việc. Thứ hai là tự xây sản phẩm: tôi duy trì một nền tảng bách khoa toàn thư khoa học cá nhân, việc đó giữ tôi gần với cách phần mềm web hiện đại thực sự được xây dựng và triển khai. Thứ ba là thử áp dụng AI (Artificial Intelligence — trí tuệ nhân tạo) vào công việc test hằng ngày — phân tích requirement, thiết kế test, soạn báo cáo bug — nhưng luôn tự rà soát lại mọi thứ AI tạo ra. Ngành testing thay đổi nhanh; một tester senior ngừng học từ năm năm trước sẽ là rủi ro cho sản phẩm, và tôi không muốn trở thành rủi ro đó.',
    short: 'Ba thói quen: học bài bản — ba chứng chỉ ISTQB (International Software Testing Qualifications Board) Advanced, một CCBA (Certification of Capability in Business Analysis), các khóa automation; tự xây sản phẩm — tôi duy trì một nền tảng khoa học cá nhân nên luôn gần với cách phần mềm thật được xây dựng; và thử áp dụng AI (Artificial Intelligence — trí tuệ nhân tạo) vào test hằng ngày, luôn rà soát lại kết quả của nó.',
  },
  'mi-57': {
    q: 'Kể về một lần bạn cải tiến quy trình testing.',
    a: 'Ở dự án ERP (Enterprise Resource Planning — hoạch định nguồn lực doanh nghiệp), lỗi ở module ví tiền thường được phát hiện muộn và xử lý từng vụ một. Sau khi các câu truy vấn đối soát của tôi phát hiện số dư bị lệch âm thầm, tôi biến việc kiểm tra đó thành thói quen cố định: trước mỗi đợt release, số dư ví phải được đối soát với tổng giao dịch trước khi ký duyệt, và kiểm tra tính toàn vẹn dữ liệu trở thành một phần của regression thay vì chỉ điều tra khi có sự cố. Rộng hơn, tôi cải tiến quy trình ở những chỗ nỗi đau cứ lặp lại: đặt tiêu chí smoke test trước khi bản build bàn giao cho QA (Quality Assurance — đảm bảo chất lượng), chuẩn hóa bằng chứng trong báo cáo bug, và rà soát cắt bớt bộ regression để nó chạy nhanh và đáng tin. Với tôi, cải tiến quy trình không phải thêm giấy tờ; nó là loại bỏ một kiểu sự cố cứ tái diễn.',
    short: 'Ở dự án ERP (Enterprise Resource Planning — hoạch định nguồn lực doanh nghiệp), sau khi đối soát phát hiện số dư ví lệch âm thầm, tôi biến việc kiểm tra đó thành thói quen cố định mỗi đợt release và đưa vào regression. Rộng hơn, tôi cải tiến ở những chỗ nỗi đau lặp lại: tiêu chí smoke test trước khi bàn giao cho QA (Quality Assurance — đảm bảo chất lượng), chuẩn bằng chứng báo cáo bug, cắt bớt regression cho gọn và đáng tin.',
  },
  'mi-58': {
    q: 'Bạn cộng tác với nhà phân tích nghiệp vụ và product owner thế nào?',
    a: 'Tôi làm việc chặt chẽ với họ ngay từ đầu. Nhờ nền tảng CCBA (Certification of Capability in Business Analysis), tôi nói cùng ngôn ngữ với họ: tôi rà soát requirement để tìm chỗ mơ hồ, quy tắc nghiệp vụ còn thiếu, và những mô tả không thể kiểm chứng được, trước khi team bắt đầu phát triển; tôi cũng chỉ ra các trường hợp biên ở phía dữ liệu mà nhìn màn hình không thấy. Trong sprint, tôi cập nhật rủi ro chất lượng cho họ bằng ngôn ngữ nghiệp vụ, không dùng thuật ngữ test khó hiểu. Ở dự án cổng dịch vụ chính phủ, tôi vừa là tester vừa là BA (Business Analyst — chuyên viên phân tích nghiệp vụ), làm việc trực tiếp với người dùng cuối — trải nghiệm đó cho tôi thấy phần lớn những bug tốn kém nhất đều sinh ra từ hiểu lầm requirement. Tester senior nên là người cảnh báo sớm cho product owner, chứ không chỉ là người báo bug.',
    short: 'Tôi làm việc chặt chẽ với họ ngay từ đầu. Nhờ nền tảng CCBA (Certification of Capability in Business Analysis), tôi rà soát requirement tìm chỗ mơ hồ và mô tả không kiểm chứng được trước khi phát triển, chỉ ra trường hợp biên phía dữ liệu, và báo cáo rủi ro bằng ngôn ngữ nghiệp vụ. Từng vừa là tester vừa là BA (Business Analyst — chuyên viên phân tích nghiệp vụ), tôi biết bug tốn kém nhất thường sinh ra từ hiểu lầm requirement.',
  },
  'mi-59': {
    q: 'Bạn test một luồng thanh toán hay giao dịch tiền từ đầu đến cuối thế nào?',
    a: 'Luồng tiền là phần tôi test kỹ nhất. Tôi kiểm tra đường đi bình thường trước, rồi đến những đường nguy hiểm: gửi trùng lặp — bấm đúp, thử lại, hết thời gian chờ rồi gửi lại — tuyệt đối không được tạo thành hai giao dịch; lỗi giữa chừng không được để tình trạng tiền đã trừ mà không có bản ghi, hoặc có bản ghi mà tiền chưa trừ; các số tiền biên như bằng không, số âm, số tối đa; và mọi lần chuyển trạng thái trong vòng đời giao dịch. Sau đó tôi đối soát trong database: số dư phải khớp với tổng giao dịch, mỗi khoản trừ tiền phải có khoản cộng tương ứng, và báo cáo phải khớp với dữ liệu gốc. Kinh nghiệm ở dự án ngân hàng và ví tiền dạy tôi rằng giao diện có thể hiển thị rất đẹp mà vẫn sai — dữ liệu mới nói lên sự thật.',
    short: 'Luồng tiền tôi test kỹ nhất: gửi trùng lặp không được tạo hai giao dịch, lỗi giữa chừng không được để tiền đã trừ mà thiếu bản ghi, các số tiền biên, mọi lần chuyển trạng thái — rồi đối soát trong database: số dư khớp tổng giao dịch, khoản trừ khớp khoản cộng. Giao diện có thể đẹp mà vẫn sai; dữ liệu mới nói sự thật.',
  },
  'mi-60': {
    q: 'Bạn viết một báo cáo bug tốt thế nào?',
    a: 'Một báo cáo bug tốt giúp developer tái hiện được lỗi và đánh giá được mức ảnh hưởng mà không cần hỏi lại tôi điều gì: tiêu đề rõ ràng nói đúng sự cố, các bước thao tác chính xác, kết quả mong đợi so với kết quả thực tế, môi trường và phiên bản build, test data và vai trò tài khoản đã dùng, kèm bằng chứng — ảnh chụp, video, dữ liệu request và response, và bản ghi trong database nếu liên quan đến dữ liệu. Tôi cũng ghi mức độ nghiêm trọng và ảnh hưởng nghiệp vụ: ai bị ảnh hưởng, có cách xử lý tạm thời không. Trước khi báo, tôi thu hẹp phạm vi lỗi: chỉ một người dùng, một trạng thái dữ liệu, hay một trình duyệt? Báo cáo càng chính xác thì lỗi càng được sửa nhanh và ít tranh cãi. Chất lượng báo cáo bug cũng là một phần của nghề testing ở cấp senior.',
    short: 'Báo cáo tốt giúp developer tái hiện và đánh giá ảnh hưởng mà không cần hỏi lại: tiêu đề rõ, các bước chính xác, mong đợi so với thực tế, môi trường, dữ liệu, vai trò tài khoản, kèm bằng chứng như ảnh chụp, request, bản ghi database. Thêm mức nghiêm trọng và ảnh hưởng nghiệp vụ. Báo cáo chính xác thì sửa nhanh, ít tranh cãi.',
  },
};
