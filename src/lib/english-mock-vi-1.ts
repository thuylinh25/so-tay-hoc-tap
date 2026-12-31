// Bản tiếng Việt mock interview mi-01..mi-30 (ghép theo id với MOCK_ITEMS trong english-mock.ts).
export const MOCK_VI_1: Record<string, { q: string; a: string; short: string; followUps?: { question: string; answer: string }[] }> = {
  'mi-01': {
    q: "Bạn giới thiệu về bản thân nhé.",
    a: "Tôi làm kiểm thử phần mềm gần năm năm. Hiện tại, tôi đang kiểm thử một nền tảng kết nối phụ huynh với các đơn vị tổ chức hoạt động cho trẻ ở địa phương. Trước đây, tôi từng làm trong ngân hàng, tài chính và bảo hiểm ô tô, y tế, cơ quan nhà nước và thương mại điện tử, nên tôi bắt nhịp với lĩnh vực mới khá nhanh. Tôi có ba chứng chỉ ISTQB (International Software Testing Qualifications Board) Advanced gồm Test Analyst, Technical Test Analyst và Test Manager, đồng thời có chứng chỉ CCBA (Certification of Capability in Business Analysis) về phân tích nghiệp vụ. Nhờ đó, tôi phối hợp với các bên liên quan cũng thuận lợi hơn. Hai năm gần đây, tôi tập trung nhiều vào kiểm thử API (Application Programming Interface — giao diện lập trình ứng dụng) và cơ sở dữ liệu. Gần đây hơn, tôi còn ứng dụng Claude cùng Playwright và Maestro vào nhiều khâu trong quá trình kiểm thử. Tôi đang tìm một vị trí Senior Tester, nơi tôi được chịu trách nhiệm chất lượng cho cả một mảng sản phẩm, chứ không chỉ nhận test case rồi chạy.",
    short: "Tôi làm kiểm thử phần mềm gần năm năm, từng qua ngân hàng, bảo hiểm, y tế, cơ quan nhà nước và thương mại điện tử. Hiện tôi đang kiểm thử một nền tảng kết nối phụ huynh với các đơn vị tổ chức hoạt động cho trẻ. Tôi có ba chứng chỉ ISTQB (International Software Testing Qualifications Board) Advanced và CCBA (Certification of Capability in Business Analysis), nên vừa kiểm thử sâu API (Application Programming Interface — giao diện lập trình ứng dụng), cơ sở dữ liệu, vừa phân tích yêu cầu tốt. Gần đây, tôi bổ sung Playwright, Maestro và AI (Artificial Intelligence — trí tuệ nhân tạo) vào công việc. Tôi muốn đảm nhận vị trí Senior Tester để chịu trách nhiệm chất lượng cho một mảng sản phẩm.",
    followUps: [
      {
        question: "Phần kinh nghiệm nào của bạn liên quan nhất đến vị trí này?",
        answer: "Đó là khả năng kiểm thử sâu ở tầng API (Application Programming Interface — giao diện lập trình ứng dụng) và cơ sở dữ liệu, kết hợp với việc chịu trách nhiệm toàn bộ quá trình kiểm thử. Tôi kiểm tra hành vi của hệ thống ngay tại nơi dữ liệu thực sự được ghi nhận, như giao dịch, số dư và các bản ghi liên quan. Tôi cũng từng phụ trách trọn vẹn một sản phẩm, từ đặt câu hỏi làm rõ yêu cầu đến đưa ra khuyến nghị phát hành. Đây chính là những gì một vị trí senior manual tester cần.",
      },
      {
        question: "Bạn đã làm ở nhiều lĩnh vực. Đó là điểm mạnh hay là thiếu tập trung?",
        answer: "Tôi xem đó là điểm mạnh. Nguyên lý kiểm thử vẫn áp dụng được ở mọi lĩnh vực; điều thay đổi là nơi rủi ro thường ẩn náu. Trong ngân hàng là tiền, trong y tế là kết quả của bệnh nhân, còn ở cơ quan nhà nước là hồ sơ pháp lý. Nhanh chóng hiểu một lĩnh vực mới và tìm ra những vùng rủi ro của nó cũng là một kỹ năng quan trọng của senior tester. Kiến thức ISTQB (International Software Testing Qualifications Board) và phân tích nghiệp vụ giúp tôi có cách tiếp cận bài bản mỗi lần chuyển sang lĩnh vực mới.",
      },
    ],
  },
  'mi-02': {
    q: "Vì sao bạn muốn tìm cơ hội mới?",
    a: "Ở những vai trò gần đây, công việc tôi làm thực chất đã ở cấp senior. Chẳng hạn, ở vị trí trước, tôi phụ trách toàn bộ kiểm thử cho một cổng thông tin của cơ quan nhà nước, từ lập kế hoạch đến thực thi, đồng thời kiêm cả phân tích nghiệp vụ. Bây giờ, tôi muốn vai trò đó được chính thức công nhận: được tham gia định hướng chiến lược kiểm thử và có tiếng nói về chất lượng ngay từ khâu lập kế hoạch. Tôi cũng muốn tiếp tục phát triển về automation và ứng dụng AI (Artificial Intelligence — trí tuệ nhân tạo) trong kiểm thử, vì đó là những hướng tôi yêu thích nhất.",
    short: "Tôi đã làm công việc ở cấp senior, từng phụ trách toàn bộ kiểm thử cho một cổng thông tin nhà nước và kiêm cả vai trò BA (Business Analyst — chuyên viên phân tích nghiệp vụ). Giờ tôi muốn vai trò ấy được chính thức công nhận, được tham gia vào chiến lược kiểm thử và khâu lập kế hoạch, đồng thời phát triển thêm về automation và AI (Artificial Intelligence — trí tuệ nhân tạo).",
    followUps: [
      {
        question: "Vì sao bạn không thể phát triển ở nơi hiện tại?",
        answer: "Tôi đã học hỏi và trưởng thành rất nhiều ở đó, và tôi thực sự biết ơn điều này. Hạn chế nằm ở phạm vi công việc: tôi muốn chính thức chịu trách nhiệm chất lượng cho một mảng sản phẩm và có tiếng nói trong chiến lược kiểm thử, nhưng cơ cấu hiện tại không có bước phát triển tiếp theo như vậy. Tôi thà chuyển sang một vai trò có phạm vi phù hợp còn hơn chờ đợi rồi giậm chân tại chỗ.",
      },
      {
        question: "Điều gì sẽ khiến bạn gắn bó lâu dài với một vị trí?",
        answer: "Đó là được giao trách nhiệm thực sự, làm việc trong một đội ngũ coi chất lượng là trách nhiệm chung, và có không gian để tiếp tục phát triển cả về kỹ thuật lẫn tầm ảnh hưởng. Tôi lựa chọn khá kỹ vì tôi muốn gắn bó và xây dựng lâu dài, chứ không muốn nhảy việc mỗi năm.",
      },
    ],
  },
  'mi-03': {
    q: "Điểm mạnh của bạn trong vai trò tester là gì?",
    a: "Tôi có ba điểm mạnh chính. Thứ nhất là phân tích yêu cầu. Nền tảng phân tích nghiệp vụ giúp tôi nhận ra những điểm chưa rõ và các trường hợp còn thiếu trước khi đội bắt đầu phát triển. Thứ hai là kiểm thử API (Application Programming Interface — giao diện lập trình ứng dụng) và cơ sở dữ liệu. Tôi kiểm tra hệ thống ở tầng dịch vụ và tầng dữ liệu bằng Postman, SoapUI và SQL (Structured Query Language — ngôn ngữ truy vấn dữ liệu), nên có thể phát hiện những lỗi mà kiểm thử giao diện đơn thuần dễ bỏ sót. Thứ ba, tôi học công cụ mới khá nhanh: từ kiểm thử thủ công, tôi học automation, rồi đến Playwright, Maestro và hiện nay là ứng dụng AI (Artificial Intelligence — trí tuệ nhân tạo) với Claude trong công việc hằng ngày.",
    short: "Tôi có ba điểm mạnh: phân tích yêu cầu để phát hiện điểm chưa rõ từ sớm; kiểm thử API (Application Programming Interface — giao diện lập trình ứng dụng) và cơ sở dữ liệu bằng Postman, SoapUI, SQL (Structured Query Language — ngôn ngữ truy vấn dữ liệu) để bắt những lỗi giao diện dễ bỏ sót; và học công cụ mới nhanh, từ automation đến Playwright, Maestro và AI (Artificial Intelligence — trí tuệ nhân tạo).",
  },
  'mi-04': {
    q: "Các chứng chỉ ISTQB (International Software Testing Qualifications Board) Advanced đã thay đổi cách bạn làm việc như thế nào?",
    a: "Tôi có ba chứng chỉ Advanced: Test Analyst, Technical Test Analyst và Test Manager. Phần Test Analyst giúp tôi thiết kế test case bài bản hơn, chẳng hạn dùng phân vùng tương đương, giá trị biên và bảng quyết định, nhờ đó độ bao phủ có hệ thống chứ không dựa vào cảm tính. Phần Technical củng cố kỹ năng kiểm thử API (Application Programming Interface — giao diện lập trình ứng dụng), cơ sở dữ liệu và kiểm thử phi chức năng. Còn Test Manager thay đổi cách tôi lập kế hoạch: ưu tiên theo rủi ro, xác định tiêu chí bắt đầu và kết thúc kiểm thử, đồng thời báo cáo tình trạng một cách trung thực. Chỉ có chứng chỉ thì chưa đủ để trở thành senior, nhưng chúng cho tôi một phương pháp rõ ràng và phù hợp với cách tôi vẫn làm việc.",
    short: "Ba chứng chỉ ISTQB (International Software Testing Qualifications Board) Advanced giúp tôi làm việc bài bản hơn: Test Analyst hỗ trợ thiết kế test case, Technical củng cố kiểm thử API (Application Programming Interface — giao diện lập trình ứng dụng), cơ sở dữ liệu và phi chức năng, còn Test Manager giúp tôi lập kế hoạch theo rủi ro, đặt tiêu chí rõ ràng và báo cáo trung thực.",
  },
  'mi-05': {
    q: "Bạn kể về dự án ngân hàng nhé. Bạn đã kiểm thử việc phát hành thẻ và giao dịch như thế nào?",
    a: "Tôi từng làm trên hệ thống core banking thẻ, tham gia phát triển các tính năng mới cho nghiệp vụ xử lý thẻ. Phần lớn công việc kiểm thử của tôi nằm ở tầng API (Application Programming Interface — giao diện lập trình ứng dụng) và cơ sở dữ liệu. Tôi gửi request bằng Postman và SoapUI để kiểm tra luồng phát hành thẻ, xử lý giao dịch, sau đó dùng SQL (Structured Query Language — ngôn ngữ truy vấn dữ liệu) kiểm tra trực tiếp số dư, bản ghi giao dịch và trạng thái trong cơ sở dữ liệu. Với hệ thống thẻ, giao diện có thể hiển thị bình thường nhưng dữ liệu bên dưới lại sai, vì vậy đối chiếu bản ghi giao dịch là bước rất quan trọng. Tôi cũng thường xuyên trao đổi với product owner và developer để làm rõ quy tắc xử lý trước khi kiểm thử từng tính năng.",
    short: "Trong hệ thống core banking thẻ, tôi chủ yếu kiểm thử phát hành thẻ và giao dịch ở tầng API (Application Programming Interface — giao diện lập trình ứng dụng), cơ sở dữ liệu: dùng Postman, SoapUI gửi request và SQL (Structured Query Language — ngôn ngữ truy vấn dữ liệu) để đối chiếu số dư, bản ghi, trạng thái. Giao diện có thể trông bình thường trong khi dữ liệu sai, nên bước đối chiếu này đặc biệt quan trọng.",
  },
  'mi-06': {
    q: "Bạn có nhắc đến kiểm thử hiệu năng. Cụ thể bạn đã làm gì?",
    a: "Trong một dự án tài chính và bảo hiểm ô tô, các đại lý và sản phẩm mới thường xuyên được tích hợp vào hệ thống, và mỗi lần tích hợp đều tiềm ẩn rủi ro. Việc chính của tôi là kiểm thử API (Application Programming Interface — giao diện lập trình ứng dụng) của các điểm tích hợp. Trong lúc đó tôi kiểm tra hiệu năng ở mức cơ bản: theo dõi thời gian phản hồi và độ ổn định của các endpoint quan trọng khi thêm đại lý, sản phẩm mới, rồi báo lại những chỗ chậm cho đội phát triển. Nói rõ về phạm vi thì đó chưa phải một bài load test đầy đủ với nhiều người dùng ảo. Tôi đang học JMeter để bù phần này, để đo được throughput và p95 ở một mức tải định trước. Dự án này dạy tôi nhìn chất lượng rộng hơn tính đúng của chức năng: một tính năng chạy tốt với một đại lý nhưng chậm dần khi có năm mươi đại lý thì chưa thể coi là đạt.",
    short: "Trên nền tảng tài chính và bảo hiểm ô tô, tôi kiểm thử các API (Application Programming Interface — giao diện lập trình ứng dụng) tích hợp và kiểm tra hiệu năng ở mức cơ bản: theo dõi thời gian phản hồi khi thêm đại lý, sản phẩm mới, rồi báo lại các endpoint chậm. Đó chưa phải load test đầy đủ; tôi đang học JMeter để làm phần này bài bản hơn. Tôi học được rằng tính năng chạy tốt với một đại lý nhưng suy giảm khi có năm mươi đại lý thì chưa thực sự đạt.",
  },
  'mi-07': {
    q: "Bạn kiểm tra tính toàn vẹn dữ liệu của module ví như thế nào?",
    a: "Trong một dự án ERP (Enterprise Resource Planning — hoạch định nguồn lực doanh nghiệp), module ví quản lý dòng tiền nội bộ của công ty và thay thế quy trình Excel thủ công, nên chỉ một sai lệch dữ liệu cũng có thể gây thiệt hại tài chính. Tôi viết các câu truy vấn SQL (Structured Query Language — ngôn ngữ truy vấn dữ liệu) để đối soát số dư ví, lịch sử giao dịch và các quy tắc nghiệp vụ. Chẳng hạn, mỗi khoản ghi nợ phải có khoản ghi có tương ứng, số dư phải khớp với tổng giao dịch và không được có bản ghi mồ côi. Khi phát hiện chênh lệch, tôi cùng developer tìm nguyên nhân, xem lỗi nằm ở logic ứng dụng hay ở chính dữ liệu, rồi ưu tiên xử lý theo mức độ ảnh hưởng tài chính.",
    short: "Với module ví trong hệ thống ERP (Enterprise Resource Planning — hoạch định nguồn lực doanh nghiệp), tôi dùng SQL (Structured Query Language — ngôn ngữ truy vấn dữ liệu) để đối soát dữ liệu: số dư phải khớp tổng giao dịch, ghi nợ phải đi cùng ghi có và không có bản ghi mồ côi. Khi có chênh lệch, tôi cùng developer tìm nguyên nhân và ưu tiên xử lý theo ảnh hưởng tài chính.",
  },
  'mi-08': {
    q: "Dự án y tế có thách thức gì?",
    a: "Đó là dự án nâng cấp hệ thống máy xét nghiệm huyết học và nước tiểu đã sử dụng khoảng 20 năm lên nền tảng đám mây. Khó khăn lớn nhất khi nâng cấp hệ thống cũ là tài liệu thường không đầy đủ, nên cách hệ thống cũ đang vận hành gần như trở thành đặc tả. Vì vậy, kiểm thử hồi quy đặc biệt quan trọng. Tôi kiểm thử chức năng cho các tính năng mới, đồng thời kiểm tra kỹ để bảo đảm những quy trình xét nghiệm hiện có vẫn hoạt động đúng như trước. Mọi lỗi đều được theo dõi trên Jira cho đến khi đóng. Làm trong lĩnh vực y tế cũng khiến tôi cẩn trọng hơn với bằng chứng kiểm thử, vì sai sót có thể ảnh hưởng đến kết quả của bệnh nhân.",
    short: "Tôi kiểm thử việc nâng cấp hệ thống máy xét nghiệm huyết học, nước tiểu 20 năm tuổi lên đám mây. Vì tài liệu không đầy đủ, cách hệ thống cũ vận hành gần như là đặc tả, nên hồi quy rất quan trọng. Tôi kiểm tra tính năng mới và bảo đảm quy trình cũ vẫn đúng, với bằng chứng cẩn thận vì sai sót ảnh hưởng đến bệnh nhân.",
  },
  'mi-09': {
    q: "Qua dự án microservices, bạn giải thích kiểm thử cô lập và kiểm thử tích hợp nhé.",
    a: "Tôi từng kiểm thử một hệ thống middleware thương mại điện tử, kết nối ứng dụng web với hệ thống kho và vận chuyển, được xây dựng theo kiến trúc microservices. Khi kiểm thử cô lập, tôi kiểm tra API (Application Programming Interface — giao diện lập trình ứng dụng) của từng service riêng lẻ, thường dùng stub thay cho các service phụ thuộc, để nhanh chóng xác nhận logic của service đó. Khi kiểm thử tích hợp, tôi kiểm tra cách các service trao đổi thật với nhau: một đơn hàng được tạo trên web phải sinh đúng yêu cầu giữ hàng ở kho và yêu cầu vận chuyển. Phần lớn lỗi nghiêm trọng xuất hiện ở khâu tích hợp, chẳng hạn định dạng trường dữ liệu không khớp hoặc xử lý timeout chưa đúng. Vì vậy, tôi luôn nhấn mạnh việc thống nhất contract rõ ràng giữa các service.",
    short: "Trong hệ thống microservices thương mại điện tử, kiểm thử cô lập kiểm tra từng service riêng lẻ, thường với stub; kiểm thử tích hợp kiểm tra luồng thật giữa các service, như đơn hàng phải tạo đúng yêu cầu giữ hàng và vận chuyển. Lỗi nghiêm trọng thường nằm ở khâu tích hợp, như dữ liệu không khớp hoặc timeout.",
  },
  'mi-10': {
    q: "Bạn từng phụ trách toàn bộ kiểm thử trong dự án cơ quan nhà nước. Công việc đó gồm những gì?",
    a: "Cổng thông tin đó dùng để đăng ký những người thuộc diện tạm hoãn xuất cảnh hoặc hạn chế nhập cảnh. Tôi vừa làm tester, vừa làm chuyên viên phân tích nghiệp vụ. Tôi phụ trách toàn bộ kiểm thử: lập kế hoạch, thiết kế test case, thực thi và báo cáo. Ở vai trò BA (Business Analyst — chuyên viên phân tích nghiệp vụ), tôi trao đổi trực tiếp với người dùng cuối để hiểu vấn đề và đề xuất cải tiến cho đội phát triển. Tôi cũng tổ chức các buổi demo cho các bên liên quan, viết tài liệu hướng dẫn sử dụng và hỗ trợ người dùng sau khi hệ thống phát hành. Trải nghiệm này giúp tôi hiểu rõ kiểm thử bắt đầu từ yêu cầu, chứ không phải từ test case.",
    short: "Tôi phụ trách toàn bộ kiểm thử cho cổng thông tin đăng ký tạm hoãn xuất cảnh, hạn chế nhập cảnh, từ lập kế hoạch đến báo cáo, đồng thời làm BA (Business Analyst — chuyên viên phân tích nghiệp vụ) với người dùng cuối. Tôi còn tổ chức demo, viết hướng dẫn và hỗ trợ sau phát hành. Tôi học được rằng kiểm thử bắt đầu từ yêu cầu, không phải test case.",
    followUps: [
      {
        question: "Bạn cân bằng vai trò BA (Business Analyst — chuyên viên phân tích nghiệp vụ) và tester như thế nào? Có xung đột lợi ích không?",
        answer: "Đúng là có rủi ro, vì mình dễ bỏ qua chính những giả định do mình đặt ra. Để hạn chế, tôi dựa vào phản hồi bên ngoài như buổi demo với các bên liên quan, trao đổi nghiệm thu với người dùng cuối và dữ liệu lỗi thực tế. Bù lại, lợi thế rất rõ: yêu cầu tôi phân tích thường đã sẵn sàng để kiểm thử, và phản hồi của người dùng đến với khâu kiểm thử ngay lập tức.",
      },
      {
        question: "Khi chỉ có một mình làm tester, bạn quyết định kiểm thử gì trước?",
        answer: "Tôi ưu tiên theo mức độ rủi ro đối với người dân và cơ quan quản lý. Trước hết là tính chính xác của thông tin đăng ký và tình trạng pháp lý, sau đó đến các quy trình cốt lõi, cuối cùng mới là báo cáo và yếu tố giao diện. Tôi cũng trao đổi rõ với các bên liên quan về phạm vi đã kiểm thử, để phần chưa bao phủ là quyết định được thống nhất, chứ không trở thành bất ngờ vào phút chót.",
      },
    ],
  },
  'mi-11': {
    q: "Bạn kể về dự án hiện tại và cách bạn dùng AI (Artificial Intelligence — trí tuệ nhân tạo) trong kiểm thử nhé.",
    a: "Hiện tôi đang kiểm thử một nền tảng kết nối phụ huynh với các đơn vị tổ chức hoạt động cho trẻ tại địa phương. Hệ thống gồm ứng dụng di động cho phụ huynh, trang quản trị web cho nhà cung cấp và cổng quản trị dành cho admin, nên cùng một luồng đặt lịch phải hiển thị nhất quán trên cả ba phía. Tôi dùng AI, chủ yếu là Claude, ở nhiều khâu: phân tích yêu cầu để tìm điểm còn thiếu, soạn và hoàn thiện test case, cũng như viết báo cáo lỗi. Tuy nhiên, tôi luôn kiểm tra lại kết quả AI đưa ra trước khi sử dụng, vì test case nghe có vẻ hợp lý vẫn có thể sai. Nguyên tắc của tôi là AI hỗ trợ soạn thảo, còn tôi là người quyết định. Kiểm thử một nền tảng hai phía cũng đòi hỏi nhìn vấn đề từ cả hai hướng: phụ huynh đặt lớp và nhà cung cấp quản lý lớp đều phải thấy dữ liệu đúng, nhất quán.",
    short: "Tôi đang kiểm thử nền tảng kết nối phụ huynh với đơn vị tổ chức hoạt động cho trẻ, gồm ứng dụng cho phụ huynh, trang quản trị cho nhà cung cấp và cổng admin. Dữ liệu đặt lịch phải nhất quán trên cả ba phía. Tôi dùng Claude để phân tích yêu cầu, soạn test case và báo cáo lỗi, nhưng luôn kiểm tra lại: AI (Artificial Intelligence — trí tuệ nhân tạo) soạn thảo, tôi quyết định.",
  },
  'mi-12': {
    q: "Bạn kể về dự án cá nhân của mình nhé.",
    a: "Ngoài giờ làm, tôi xây dựng một trang bách khoa toàn thư khoa học đa ngôn ngữ bằng Next.js và Supabase, triển khai trên Vercel. Tôi phát triển trang này với sự hỗ trợ của AI (Artificial Intelligence — trí tuệ nhân tạo). Việc tự xây dựng sản phẩm giúp tôi hiểu góc nhìn của developer: phần mềm được cấu thành ra sao, luồng xử lý chạy thế nào và lỗi thường phát sinh ở đâu phía sau giao diện. Điều đó thực sự giúp tôi kiểm thử tốt hơn. Dự án cũng giúp tôi cập nhật kỹ năng kỹ thuật ngoài công việc, đồng thời học cách kiểm tra giao diện responsive và lắng nghe phản hồi thật từ người dùng.",
    short: "Tôi tự xây một trang bách khoa toàn thư khoa học đa ngôn ngữ bằng Next.js, Supabase và Vercel, với sự hỗ trợ của AI (Artificial Intelligence — trí tuệ nhân tạo). Tự phát triển phần mềm giúp tôi hiểu luồng xử lý, các kiểu lỗi phía sau giao diện và kiểm thử tốt hơn, đồng thời giữ kỹ năng kỹ thuật luôn cập nhật.",
  },
  'mi-13': {
    q: "Cách tiếp cận kiểm thử API (Application Programming Interface — giao diện lập trình ứng dụng) của bạn là gì?",
    a: "Tôi bắt đầu từ tài liệu API trên Swagger và yêu cầu nghiệp vụ, sau đó thiết kế kiểm thử theo từng lớp. Trước hết là các request hợp lệ cho từng endpoint. Tiếp theo là trường hợp không hợp lệ, như thiếu trường, sai kiểu dữ liệu hoặc giá trị không được phép. Sau đó, tôi kiểm tra các giá trị biên. Tôi đối chiếu mã trạng thái, cấu trúc response và dữ liệu nghiệp vụ, rồi dùng SQL (Structured Query Language — ngôn ngữ truy vấn dữ liệu) kiểm tra tác động thực tế trong cơ sở dữ liệu. Tôi dùng Postman để khám phá API và tổ chức collection; với dịch vụ SOAP (Simple Object Access Protocol — giao thức truy cập đối tượng đơn giản) như trong ngân hàng, tôi dùng SoapUI. Những kịch bản API quan trọng được tổ chức thành collection có thể chạy lại trong mỗi lần phát hành để phục vụ hồi quy.",
    short: "Tôi bắt đầu từ Swagger và yêu cầu, rồi kiểm thử theo lớp: request hợp lệ, trường hợp không hợp lệ và giá trị biên. Tôi đối chiếu mã trạng thái, response, dữ liệu nghiệp vụ và kiểm tra cơ sở dữ liệu bằng SQL (Structured Query Language — ngôn ngữ truy vấn dữ liệu). Tôi dùng Postman cho REST (Representational State Transfer) API (Application Programming Interface — giao diện lập trình ứng dụng), SoapUI cho SOAP (Simple Object Access Protocol — giao thức truy cập đối tượng đơn giản).",
    followUps: [
      {
        question: "Bạn kiểm thử xác thực và phân quyền API (Application Programming Interface — giao diện lập trình ứng dụng) như thế nào?",
        answer: "Tôi kiểm tra các trường hợp thiếu token, token hết hạn hoặc bị sửa đổi. Tôi cũng kiểm tra ranh giới vai trò, chẳng hạn tài khoản người dùng thường không được truy cập endpoint dành cho admin. Ngoài ra, tôi thay đổi ID trong request để xem người dùng có thể chạm tới dữ liệu của người khác hay không. Những trường hợp phân quyền không hợp lệ thường làm lộ ra các lỗi quan trọng nhất, vì luồng hợp lệ hiếm khi cho thấy chúng.",
      },
      {
        question: "Nếu tài liệu API (Application Programming Interface — giao diện lập trình ứng dụng) sai hoặc chưa đầy đủ thì bạn làm gì?",
        answer: "Tôi sẽ gọi thử API để tìm hiểu hành vi thực tế, sau đó xác nhận với developer xem hệ thống được kỳ vọng hoạt động như thế nào. Sự chênh lệch giữa tài liệu và hành vi thực tế tự nó cũng là một lỗi cần ghi nhận. Tôi lưu lại contract đã kiểm chứng trong collection kiểm thử để cả đội có một nguồn tham chiếu thống nhất trong lúc chờ tài liệu được cập nhật.",
      },
    ],
  },
  'mi-14': {
    q: "Bạn kiểm thử cơ sở dữ liệu như thế nào?",
    a: "Với tôi, kiểm thử cơ sở dữ liệu gồm ba việc chính. Thứ nhất, xác nhận thao tác trên giao diện hoặc qua API (Application Programming Interface — giao diện lập trình ứng dụng) đã ghi đúng dữ liệu. Thứ hai, kiểm tra tính toàn vẹn, như ràng buộc dữ liệu, quan hệ giữa các bảng và đối soát số liệu. Thứ ba, đối chiếu báo cáo hoặc kết quả tính toán với dữ liệu gốc. Tôi viết SQL (Structured Query Language — ngôn ngữ truy vấn dữ liệu) với các câu join và hàm tổng hợp, sử dụng những công cụ như SQL Server, Oracle SQL Developer hoặc DBeaver. Chẳng hạn, trong dự án ERP (Enterprise Resource Planning — hoạch định nguồn lực doanh nghiệp), tôi đối soát số dư ví với tổng giao dịch để chứng minh dữ liệu của module nhất quán. Tôi cũng kiểm tra các trường hợp biên, ví dụ gửi yêu cầu hai lần không được tạo hai bản ghi trùng nhau.",
    short: "Tôi kiểm tra ba nhóm chính: dữ liệu ghi từ giao diện, API (Application Programming Interface — giao diện lập trình ứng dụng) có đúng không; tính toàn vẹn và đối soát giữa các bảng; báo cáo có khớp dữ liệu gốc không. Tôi dùng SQL (Structured Query Language — ngôn ngữ truy vấn dữ liệu) với join, hàm tổng hợp và kiểm tra cả trường hợp gửi trùng không tạo bản ghi trùng.",
  },
  'mi-15': {
    q: "Bạn quyết định tự động hóa những gì?",
    a: "Tôi ưu tiên tự động hóa những kiểm tra ổn định, lặp lại thường xuyên và mang lại giá trị cao, như smoke test, các luồng hồi quy cốt lõi và kịch bản API (Application Programming Interface — giao diện lập trình ứng dụng) cần chạy mỗi lần phát hành. Tôi không tự động hóa tính năng còn thay đổi hằng ngày hoặc những kiểm tra chỉ dùng một lần. Gần đây, tôi dùng Playwright cho web và Maestro cho ứng dụng di động; trong dự án hiện tại, Maestro khá phù hợp với ứng dụng dành cho phụ huynh. Nguyên tắc của tôi là automation phải giúp giảm rõ rệt công sức hồi quy. Nếu không, nó chỉ tạo thêm code phải bảo trì.",
    short: "Tôi tự động hóa trước những kiểm tra ổn định, lặp lại và có giá trị cao như smoke test, hồi quy cốt lõi, kịch bản API (Application Programming Interface — giao diện lập trình ứng dụng) mỗi lần phát hành. Tôi dùng Playwright cho web, Maestro cho di động. Automation phải giảm được công sức hồi quy, nếu không chỉ thêm việc bảo trì.",
    followUps: [
      {
        question: "Bạn bảo trì test tự động thế nào để chúng không trở thành gánh nặng?",
        answer: "Tôi dùng selector ổn định, dữ liệu kiểm thử độc lập và viết test tập trung vào kết quả nghiệp vụ, thay vì bám vào chi tiết triển khai. Tôi cũng thường xuyên rà soát bộ test để loại bỏ những case trùng lặp hoặc ít giá trị. Test chập chờn được coi như lỗi cần sửa ngay, hoặc tạm cách ly nếu chưa xử lý được. Automation mà không ai tin tưởng thì còn tệ hơn không có automation.",
      },
      {
        question: "Bao nhiêu phần trăm công việc kiểm thử của bạn được tự động hóa?",
        answer: "Tôi không đặt mục tiêu theo phần trăm, vì con số đó chỉ đo lượng hoạt động chứ không đo mức giảm rủi ro. Nền tảng của tôi vẫn là kiểm thử thủ công, API (Application Programming Interface — giao diện lập trình ứng dụng) và cơ sở dữ liệu; automation bao phủ các luồng hồi quy ổn định bằng collection API, Playwright trên web và Maestro trên di động. Tôi quan tâm hơn đến thời gian hồi quy tiết kiệm được và số lỗi phát hiện sớm, cả hai đều đang cải thiện.",
      },
    ],
  },
  'mi-16': {
    q: "Bạn kiểm thử ứng dụng di động như thế nào?",
    a: "Trong dự án hiện tại, ứng dụng dành cho phụ huynh là ứng dụng di động, nên tôi kiểm tra các luồng đặt lịch chính trên thiết bị thật, không chỉ dùng trình giả lập. Tôi đặc biệt chú ý đến tình huống mạng chậm, mất kết nối, có cuộc gọi đến hoặc ứng dụng bị đưa xuống nền giữa lúc đặt lịch, vì lỗi di động thường xuất hiện ở những thời điểm như vậy. Quan trọng nhất là tính nhất quán giữa các phía: một lượt đặt lịch trên ứng dụng phải hiển thị đúng trong trang quản trị của nhà cung cấp và cổng admin. Với hồi quy các luồng chính, tôi dùng Maestro vì script dễ đọc và dễ bảo trì.",
    short: "Tôi kiểm tra luồng đặt lịch chính trên thiết bị thật, trong điều kiện mạng chậm, gián đoạn, có cuộc gọi hoặc ứng dụng xuống nền. Quan trọng nhất, dữ liệu đặt lịch phải nhất quán giữa ứng dụng, trang của nhà cung cấp và cổng admin. Tôi dùng Maestro cho hồi quy các luồng chính.",
  },
  'mi-17': {
    q: "Bạn dùng AI (Artificial Intelligence — trí tuệ nhân tạo) trong kiểm thử như thế nào, và rủi ro là gì?",
    a: "Tôi dùng Claude ở nhiều khâu: gợi ý ý tưởng kiểm thử từ yêu cầu, soạn test case, tạo các biến thể dữ liệu và tóm tắt xu hướng lỗi. AI giúp tôi làm việc nhanh hơn rõ rệt, nhất là khi cần khám phá các trường hợp biên. Rủi ro lớn nhất là độ chính xác và sự chủ quan: AI có thể đưa ra câu trả lời rất tự tin nhưng vẫn sai, đồng thời nó không hiểu quy tắc nghiệp vụ riêng của sản phẩm. Vì vậy, tôi kiểm tra mọi nội dung AI tạo ra trước khi đưa vào bộ test và không bao giờ để AI tự kết luận đạt hay không đạt. Bằng chứng thực thi vẫn do tôi chịu trách nhiệm. Dùng đúng cách, AI giúp senior tester nhanh hơn mà không làm giảm chất lượng.",
    short: "Tôi dùng Claude để gợi ý ý tưởng, soạn test case, tạo dữ liệu và tóm tắt xu hướng lỗi. Rủi ro là AI (Artificial Intelligence — trí tuệ nhân tạo) có thể tự tin nhưng sai, lại không hiểu quy tắc nghiệp vụ riêng. Tôi luôn kiểm tra lại và không để AI tự kết luận đạt hay không đạt.",
    followUps: [
      {
        question: "Bạn cho ví dụ về lần AI (Artificial Intelligence — trí tuệ nhân tạo) đưa ra kết quả sai nhé. Bạn phát hiện bằng cách nào?",
        answer: "AI có thể soạn một test case trông rất hoàn chỉnh nhưng kết quả kỳ vọng lại sai, chẳng hạn tự giả định một khoản phí hoặc bước chuyển trạng thái không có trong quy tắc của sản phẩm. Tôi phát hiện được vì luôn đối chiếu kết quả kỳ vọng với yêu cầu và quy tắc nghiệp vụ trước khi đưa case vào bộ test. Nguyên tắc “AI soạn thảo, tôi quyết định” đã giúp tôi tránh được những sai sót như vậy nhiều lần.",
      },
      {
        question: "Bạn có lo AI (Artificial Intelligence — trí tuệ nhân tạo) sẽ thay thế tester thủ công không?",
        answer: "Tôi không lo. AI giỏi tạo biến thể và bản thảo ban đầu, nhưng yếu hơn ở khả năng phán đoán: rủi ro nào thực sự quan trọng, quy tắc nghiệp vụ nên hiểu ra sao, và bằng chứng đã đủ để phát hành chưa. Đó là phần việc cốt lõi của senior tester. AI giúp tester giỏi làm nhanh hơn, nhưng không thay thế trách nhiệm của con người.",
      },
    ],
  },
  'mi-18': {
    q: "Bạn đã thực hiện những loại kiểm thử nào?",
    a: "Trong các dự án, tôi thường xuyên làm kiểm thử chức năng và hồi quy. Tôi cũng kiểm thử API (Application Programming Interface — giao diện lập trình ứng dụng), tích hợp trong các dự án ngân hàng, bảo hiểm và microservices; kiểm thử cơ sở dữ liệu bằng SQL (Structured Query Language — ngôn ngữ truy vấn dữ liệu) ở dự án ngân hàng, ERP (Enterprise Resource Planning — hoạch định nguồn lực doanh nghiệp); kiểm tra hiệu năng ở mức cơ bản trong quá trình tích hợp của nền tảng bảo hiểm. Ở cổng thông tin nhà nước, tôi còn hỗ trợ nghiệm thu với người dùng, tổ chức demo, viết hướng dẫn và hỗ trợ người dùng cuối. Tôi lựa chọn loại kiểm thử dựa trên rủi ro: luồng liên quan đến tiền và dữ liệu sẽ được kiểm tra sâu ở API, cơ sở dữ liệu; thay đổi hướng tới người dùng thì cần bao phủ chức năng và hồi quy rộng hơn.",
    short: "Tôi làm kiểm thử chức năng, hồi quy ở hầu hết dự án; API (Application Programming Interface — giao diện lập trình ứng dụng), tích hợp ở ngân hàng, bảo hiểm, microservices; cơ sở dữ liệu bằng SQL (Structured Query Language — ngôn ngữ truy vấn dữ liệu) ở ngân hàng, ERP (Enterprise Resource Planning — hoạch định nguồn lực doanh nghiệp); kiểm tra hiệu năng cơ bản khi tích hợp; và hỗ trợ UAT (User Acceptance Testing — kiểm thử chấp nhận của người dùng) ở cổng thông tin nhà nước. Tôi chọn cách kiểm thử theo rủi ro, ưu tiên sâu nhất cho luồng tiền và dữ liệu.",
  },
  'mi-19': {
    q: "Bạn quản lý lỗi từ đầu đến cuối như thế nào?",
    a: "Khi ghi nhận lỗi, tôi mô tả rõ các bước tái hiện, môi trường kiểm thử, bằng chứng và đánh giá ban đầu về mức độ nghiêm trọng. Sau đó, tôi theo dõi lỗi trên Jira hoặc Redmine qua các bước phân loại, sửa lỗi, kiểm thử lại và hồi quy khu vực liên quan. Khi phân loại, tôi cùng developer ưu tiên dựa trên ảnh hưởng tới người dùng và hoạt động kinh doanh. Chẳng hạn, lỗi toàn vẹn dữ liệu trong module ví quan trọng hơn lỗi giao diện, dù lỗi giao diện dễ nhìn thấy hơn. Sau khi sửa, tôi không chỉ kiểm tra lại đúng lỗi đó mà còn rà soát các chức năng lân cận. Tôi cũng theo dõi xu hướng lỗi theo module, vì lỗi tập trung ở một khu vực thường cho thấy vấn đề trong thiết kế, chứ không chỉ là sai sót của cá nhân.",
    short: "Tôi ghi lỗi rõ ràng kèm bằng chứng, mức độ nghiêm trọng và theo dõi trên Jira hoặc Redmine qua phân loại, sửa, kiểm thử lại, hồi quy. Việc ưu tiên dựa trên ảnh hưởng tới người dùng, kinh doanh. Tôi cũng theo dõi xu hướng lỗi theo module vì lỗi tập trung thường phản ánh vấn đề thiết kế.",
  },
  'mi-20': {
    q: "Khi developer không đồng ý đó là lỗi, bạn xử lý thế nào?",
    a: "Tôi đưa cuộc trao đổi về bằng chứng cụ thể. Tôi tái hiện vấn đề trực tiếp, chỉ ra yêu cầu hoặc quy tắc nghiệp vụ đang bị vi phạm và cho thấy dữ liệu thực tế, chẳng hạn bản ghi trong cơ sở dữ liệu so với kết quả đúng. Trong dự án ERP (Enterprise Resource Planning — hoạch định nguồn lực doanh nghiệp), tôi phối hợp với developer hằng ngày để điều tra và ưu tiên lỗi. Hầu hết bất đồng thực ra xuất phát từ yêu cầu chưa rõ; khi đó, chúng tôi làm rõ với phía sản phẩm và ghi lại để tránh hiểu khác nhau về sau. Nếu vẫn chưa thống nhất, tôi trình bày rủi ro bằng ngôn ngữ nghiệp vụ để product owner quyết định. Tuy nhiên, lỗi vẫn được giữ lại trong hệ thống, không bị lặng lẽ đóng đi.",
    short: "Tôi dựa vào bằng chứng: tái hiện trực tiếp, chỉ ra yêu cầu hoặc quy tắc nghiệp vụ và dữ liệu thực tế. Nhiều bất đồng đến từ yêu cầu chưa rõ, nên chúng tôi làm rõ, ghi lại. Nếu vẫn chưa thống nhất, tôi nêu rủi ro bằng ngôn ngữ nghiệp vụ để product owner quyết định, còn lỗi vẫn được giữ lại.",
  },
  'mi-21': {
    q: "Bạn kể về một lỗi khó mà bạn từng phát hiện nhé.",
    a: "Trong dự án ERP (Enterprise Resource Planning — hoạch định nguồn lực doanh nghiệp), các truy vấn đối soát cho thấy một số số dư ví không khớp với tổng giao dịch. Trên giao diện, mọi thứ trông hoàn toàn bình thường và số dư hiển thị cũng có vẻ hợp lý, nên chưa người dùng nào báo lỗi. Tôi lần theo chênh lệch và xác định được loại giao dịch gây ra vấn đề, đồng thời chứng minh bằng dữ liệu SQL (Structured Query Language — ngôn ngữ truy vấn dữ liệu) trước và sau. Nhờ bằng chứng rõ ràng, lỗi không còn gì để tranh cãi. Vì liên quan đến tiền, chúng tôi ưu tiên xử lý ở mức cao nhất, và tôi đưa kiểm tra đối soát vào quy trình hồi quy. Bài học lớn nhất là những lỗi nguy hiểm nhất thường âm thầm nằm ở tầng dữ liệu.",
    short: "Truy vấn đối soát cho thấy số dư ví không khớp tổng giao dịch, trong khi giao diện vẫn bình thường nên chưa ai báo lỗi. Tôi xác định loại giao dịch gây chênh lệch và chứng minh bằng SQL (Structured Query Language — ngôn ngữ truy vấn dữ liệu) trước, sau. Bài học là lỗi nguy hiểm nhất thường âm thầm nằm ở tầng dữ liệu.",
    followUps: [
      {
        question: "Bạn thuyết phục cả đội rằng lỗi đó nghiêm trọng bằng cách nào?",
        answer: "Tôi dùng dữ liệu thay vì dùng tính từ. Tôi cho mọi người xem bản ghi trước và sau: số dư không bằng tổng giao dịch, đồng thời chỉ rõ loại giao dịch gây ra chênh lệch. Khi cả đội nhìn thấy dữ liệu tiền đang sai một cách âm thầm, việc ưu tiên xử lý trở nên rất rõ ràng. Bằng chứng cụ thể giúp kết thúc tranh luận.",
      },
      {
        question: "Sau đó bạn thay đổi điều gì để lỗi không tái diễn?",
        answer: "Tôi đưa các truy vấn đối soát vào quy trình kiểm tra thường xuyên trước mỗi lần phát hành, đồng thời bổ sung kiểm tra toàn vẹn dữ liệu vào bộ hồi quy lâu dài. Một lỗi đã phát hiện một lần nên trở thành một kiểm tra được chạy mãi về sau. Đó là cách kiểm thử tích lũy giá trị thay vì lặp lại cùng một sai sót.",
      },
    ],
  },
  'mi-22': {
    q: "Khi yêu cầu chưa rõ, bạn làm việc như thế nào?",
    a: "Trước hết, tôi liệt kê rõ những câu hỏi và giả định của mình, rồi trao đổi với BA (Business Analyst — chuyên viên phân tích nghiệp vụ) hoặc product owner trước khi viết test case. Nền tảng CCBA (Certification of Capability in Business Analysis) giúp tôi nhìn vào quy trình nghiệp vụ phía sau yêu cầu, thay vì chỉ nhìn màn hình. Nếu câu trả lời bị chậm, tôi kiểm thử những phần đã rõ, đồng thời khám phá các khu vực còn mơ hồ và tạo ticket yêu cầu làm rõ trong quá trình làm. Điều tôi tránh tuyệt đối là tự đoán kết quả kỳ vọng, vì đoán sai có thể khiến một trường hợp sai vẫn được đánh dấu đạt.",
    short: "Tôi liệt kê câu hỏi, giả định và trao đổi với BA (Business Analyst — chuyên viên phân tích nghiệp vụ) hoặc product owner trước khi viết test case. Nếu chưa có câu trả lời, tôi kiểm thử phần đã rõ, khám phá phần mơ hồ và yêu cầu làm rõ. Tôi không tự đoán kết quả kỳ vọng vì đoán sai sẽ tạo ra kết quả đạt giả.",
  },
  'mi-23': {
    q: "Bạn lập kế hoạch kiểm thử cho một chu trình phát hành như thế nào?",
    a: "Ngay từ đầu chu trình, tôi rà soát yêu cầu và đặt câu hỏi trước khi ước lượng, để công sức kiểm thử được tính vào kế hoạch thay vì phát sinh muộn. Trong lúc đội phát triển, tôi thiết kế test case, chuẩn bị dữ liệu, môi trường và thống nhất tiêu chí bắt đầu kiểm thử, chẳng hạn bản build phải vượt qua smoke test. Khi thực thi, tôi cập nhật tiến độ và rủi ro thường xuyên. Cuối chu trình, tôi đưa ra bản tóm tắt chất lượng rõ ràng kèm khuyến nghị có nên phát hành hay không. Việc từng phụ trách mọi giai đoạn trong dự án cơ quan nhà nước giúp tôi vận hành trọn vẹn quy trình này.",
    short: "Tôi rà soát yêu cầu, đặt câu hỏi trước khi ước lượng; thiết kế test case, chuẩn bị dữ liệu, môi trường trong lúc phát triển; thống nhất tiêu chí bắt đầu như smoke test đạt. Khi thực thi, tôi báo cáo tiến độ, rủi ro và kết thúc bằng tóm tắt chất lượng, khuyến nghị phát hành.",
  },
  'mi-24': {
    q: "Bạn báo cáo tiến độ kiểm thử cho các bên liên quan như thế nào?",
    a: "Báo cáo của tôi tập trung vào thông tin phục vụ quyết định, thay vì chỉ liệt kê hoạt động. Tôi nêu rõ phần nào đã kiểm thử và đạt, phần nào đang bị chặn, nguyên nhân là gì, các lỗi còn mở theo mức độ nghiêm trọng và rủi ro còn lại đối với ngày phát hành. Trước đây, tôi báo cáo trong các cuộc họp dự án. Ở cổng thông tin nhà nước, tôi còn tổ chức demo và hỗ trợ người dùng cuối, nên tôi quen giải thích vấn đề chất lượng bằng ngôn ngữ nghiệp vụ dễ hiểu. Nếu ngày phát hành có nguy cơ, tôi thông báo sớm và đề xuất phương án, chẳng hạn cắt giảm phần phạm vi nào sẽ ít rủi ro nhất.",
    short: "Tôi báo cáo những thông tin cần cho quyết định: phần đã đạt, phần bị chặn và lý do, lỗi còn mở theo mức độ nghiêm trọng, rủi ro cho ngày phát hành. Tôi dùng ngôn ngữ nghiệp vụ dễ hiểu; nếu có nguy cơ chậm, tôi báo sớm kèm phương án cắt giảm phạm vi ít rủi ro nhất.",
  },
  'mi-25': {
    q: "Vì sao chúng tôi nên tuyển bạn?",
    a: "Vì tôi có một sự kết hợp khá hiếm: kinh nghiệm kiểm thử thủ công sâu qua năm lĩnh vực, khả năng kiểm thử API (Application Programming Interface — giao diện lập trình ứng dụng) và cơ sở dữ liệu vững, ba chứng chỉ ISTQB (International Software Testing Qualifications Board) Advanced, nền tảng phân tích nghiệp vụ, cùng kinh nghiệm thực tế với automation và AI (Artificial Intelligence — trí tuệ nhân tạo). Tôi từng chịu trách nhiệm toàn bộ kiểm thử cho một sản phẩm của cơ quan nhà nước và kiểm thử giao dịch core banking, nơi độ chính xác của dữ liệu là yếu tố sống còn. Ở vị trí Senior Tester, tôi có thể phụ trách chất lượng của một mảng sản phẩm từ đầu đến cuối, từ đặt câu hỏi về yêu cầu đến khuyến nghị phát hành, ngay trong tháng đầu tiên.",
    short: "Tôi kết hợp kinh nghiệm kiểm thử thủ công qua năm lĩnh vực, kiểm thử API (Application Programming Interface — giao diện lập trình ứng dụng), cơ sở dữ liệu vững, ba chứng chỉ ISTQB (International Software Testing Qualifications Board) Advanced, phân tích nghiệp vụ, automation và AI (Artificial Intelligence — trí tuệ nhân tạo). Tôi từng phụ trách toàn bộ kiểm thử và kiểm thử giao dịch core banking, nên có thể chịu trách nhiệm chất lượng cho một mảng sản phẩm ngay từ tháng đầu.",
  },
  'mi-26': {
    q: "Bạn có câu hỏi nào dành cho chúng tôi không?",
    a: "Tôi thường hỏi đội QA (Quality Assurance — đảm bảo chất lượng) đang được tổ chức như thế nào và vị trí này sẽ chịu trách nhiệm những gì trong ba tháng đầu. Tôi cũng muốn biết hệ thống automation, CI (Continuous Integration — tích hợp liên tục) hiện tại ra sao và đội muốn phát triển theo hướng nào. Cuối cùng, thách thức lớn nhất về chất lượng mà đội đang gặp là gì? Những câu trả lời này giúp tôi xác định nơi mình có thể đóng góp nhanh nhất, đồng thời cho thấy tôi đã suy nghĩ như người sẽ chịu trách nhiệm cho sản phẩm, chứ không chỉ là một ứng viên.",
    short: "Tôi sẽ hỏi đội QA (Quality Assurance — đảm bảo chất lượng) được tổ chức thế nào, vị trí này chịu trách nhiệm gì trong ba tháng đầu, hệ thống automation, CI (Continuous Integration — tích hợp liên tục) hiện tại ra sao và thách thức chất lượng lớn nhất là gì. Điều đó cho thấy tôi đã nghĩ như người chịu trách nhiệm cho sản phẩm.",
  },
  'mi-27': {
    q: "Theo bạn, điều gì làm nên một senior tester?",
    a: "Tester ở cấp trung thực thi kiểm thử tốt; senior tester chịu trách nhiệm về kết quả chất lượng. Với tôi, có ba thay đổi quan trọng. Thứ nhất là tư duy theo rủi ro: phân bổ công sức kiểm thử dựa trên thiệt hại có thể xảy ra với người dùng và doanh nghiệp, chứ không chỉ làm theo kế hoạch có sẵn. Thứ hai là tác động sớm: chất vấn yêu cầu ngay trong buổi refinement và nêu rủi ro chất lượng trước khi code được viết. Thứ ba là giúp cả đội tốt hơn, qua việc rà soát thiết kế kiểm thử, chia sẻ hiểu biết lĩnh vực và đưa ra khuyến nghị phát hành rõ ràng, trung thực về rủi ro. Tôi đã làm việc theo cách này khi phụ trách toàn bộ kiểm thử cho cổng thông tin nhà nước, và tôi muốn một vị trí mà trách nhiệm đó là kỳ vọng chính thức.",
    short: "Tester cấp trung thực thi kiểm thử tốt; senior tester chịu trách nhiệm về kết quả chất lượng. Điều đó gồm tư duy theo rủi ro, tác động đến yêu cầu từ sớm và đưa ra khuyến nghị phát hành rõ ràng, trung thực. Tôi đã làm như vậy khi phụ trách toàn bộ kiểm thử cho cổng thông tin nhà nước.",
    followUps: [
      {
        question: "Bạn cho ví dụ về việc tác động đến chất lượng từ sớm nhé.",
        answer: "Trong buổi refinement, tôi thường chất vấn tiêu chí nghiệm thu và nêu các trường hợp biên liên quan đến dữ liệu, như gửi yêu cầu trùng lặp, chuyển trạng thái không hợp lệ hay nhu cầu đối soát, trước khi code được viết. Ở cổng thông tin nhà nước, việc kiêm vai trò BA (Business Analyst — chuyên viên phân tích nghiệp vụ) giúp yêu cầu sẵn sàng cho kiểm thử ngay từ đầu. Mỗi điểm mơ hồ được làm rõ trong cuộc họp là một lỗi không bao giờ bị đưa vào sản phẩm.",
      },
      {
        question: "Khi không có thẩm quyền chính thức, bạn tạo ảnh hưởng bằng cách nào?",
        answer: "Tôi dựa vào bằng chứng và đưa ra phương án bằng ngôn ngữ nghiệp vụ. Thay vì nói “kiểm thử cần thêm thời gian”, tôi nói rõ còn ba rủi ro nào, mỗi rủi ro có thể gây hậu quả gì và chúng ta có những lựa chọn nào. Mọi người thường lắng nghe khi hệ quả được trình bày rõ ràng, hơn là chỉ dựa vào chức danh.",
      },
    ],
  },
  'mi-28': {
    q: "Automation đang là xu hướng. Vì sao bạn vẫn coi trọng kiểm thử thủ công?",
    a: "Automation rất giỏi kiểm tra những điều chúng ta đã dự đoán trước, một cách nhanh chóng và lặp lại. Kiểm thử thủ công lại giúp phát hiện điều không ai ngờ tới: luồng thao tác gây khó hiểu, hai quy tắc nghiệp vụ mâu thuẫn nhau, hoặc trạng thái hệ thống chưa từng được thiết kế. Ở vai trò senior manual tester, tôi xây dựng chiến lược kiểm thử: phần nào nên khám phá thủ công, phần nào nên tự động hóa và phần nào cần kiểm tra ở tầng API (Application Programming Interface — giao diện lập trình ứng dụng), dữ liệu. Bản thân tôi vẫn dùng Playwright và Maestro, nên tôi không hề chống lại automation; tôi chỉ hiểu rõ giới hạn của nó. Cách làm hiệu quả nhất là kết hợp kiểm thử thủ công sâu với automation có mục tiêu, chứ không để cái này thay thế hoàn toàn cái kia.",
    short: "Automation kiểm tra tốt những điều đã dự đoán, nhanh và lặp lại. Kiểm thử thủ công phát hiện điều bất ngờ như luồng gây khó hiểu, quy tắc mâu thuẫn, trạng thái chưa được thiết kế. Senior tester cần xây dựng chiến lược kết hợp thủ công, automation, API (Application Programming Interface — giao diện lập trình ứng dụng) và dữ liệu. Tôi vẫn dùng Playwright, Maestro; đây là hộp công cụ, không phải sự thay thế.",
  },
  'mi-29': {
    q: "Thành tựu lớn nhất của bạn trong vai trò tester là gì?",
    a: "Đó là được tin tưởng chịu trách nhiệm chất lượng từ đầu đến cuối cho cổng thông tin nhà nước quản lý việc đăng ký tạm hoãn xuất cảnh và hạn chế nhập cảnh. Đây là hệ thống mà chỉ một lỗi dữ liệu cũng có thể ảnh hưởng đến quyền đi lại của một con người thật. Tôi phụ trách lập kế hoạch kiểm thử, thiết kế, thực thi và báo cáo; đồng thời làm phân tích nghiệp vụ với người dùng cuối, tổ chức demo cho các bên liên quan và viết tài liệu hướng dẫn. Thành tựu không nằm ở một lỗi cụ thể, mà ở việc các bên liên quan tin tưởng dựa vào đánh giá chất lượng của tôi để quyết định phát hành. Việc đạt ba chứng chỉ ISTQB (International Software Testing Qualifications Board) Advanced trong thời gian đó cũng thể hiện mức độ nghiêm túc tôi dành cho nghề.",
    short: "Tôi được tin tưởng chịu trách nhiệm chất lượng toàn diện cho hệ thống nhà nước về tạm hoãn xuất cảnh, hạn chế nhập cảnh, nơi lỗi dữ liệu ảnh hưởng quyền đi lại của con người. Tôi làm kiểm thử, phân tích nghiệp vụ, demo và hướng dẫn sử dụng; các bên liên quan dựa vào đánh giá của tôi để quyết định phát hành.",
  },
  'mi-30': {
    q: "Bạn dùng những kỹ thuật thiết kế test nào, và dùng khi nào?",
    a: "Tôi chọn kỹ thuật dựa trên đặc điểm của yêu cầu. Với trường nhập liệu và phép tính như số tiền, ngày tháng, hạn mức trong ngân hàng, tài chính, tôi dùng phân vùng tương đương và phân tích giá trị biên. Khi nhiều điều kiện nghiệp vụ kết hợp với nhau, chẳng hạn điều kiện đủ điều kiện hoặc cách tính phí bảo hiểm, tôi dùng bảng quyết định. Với vòng đời trạng thái, như thẻ từ lúc phát hành, kích hoạt đến khóa, hay lượt đặt lịch từ chờ xác nhận, đã xác nhận đến hủy, tôi dùng kiểm thử chuyển trạng thái vì các chuyển đổi không hợp lệ thường là nơi lỗi ẩn náu. Tôi cũng dùng kịch bản use case cho luồng đầu-cuối và bổ sung đoán lỗi dựa trên kinh nghiệm lĩnh vực. Kiến thức ISTQB (International Software Testing Qualifications Board) Test Analyst giúp tôi lựa chọn kỹ thuật một cách có hệ thống, thay vì chỉ theo thói quen.",
    short: "Tôi chọn kỹ thuật theo yêu cầu: phân vùng tương đương, giá trị biên cho nhập liệu, phép tính; bảng quyết định cho quy tắc nhiều điều kiện; chuyển trạng thái cho vòng đời thẻ, đặt lịch; use case cho luồng đầu-cuối; và đoán lỗi từ kinh nghiệm lĩnh vực.",
  },
};
