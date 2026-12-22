// Bản tiếng Việt mock interview mi-01..mi-30 (ghép theo id với MOCK_ITEMS trong english-mock.ts).
export const MOCK_VI_1: Record<string, { q: string; a: string; short: string; followUps?: { question: string; answer: string }[] }> = {
  'mi-01': {
    q: "Hãy giới thiệu về bản thân bạn.",
    a: "Tôi là tester phần mềm với gần năm năm kinh nghiệm, hiện đang test một sàn giao dịch hoạt động gia đình hai chiều kết nối phụ huynh với các đơn vị tổ chức hoạt động tại địa phương. Kinh nghiệm của tôi trải qua ngân hàng, tài chính và bảo hiểm ô tô, y tế, cơ quan nhà nước và thương mại điện tử, nên tôi quen với việc gia nhập các lĩnh vực rất khác nhau một cách nhanh chóng. Tôi có chứng chỉ ISTQB Advanced — Test Analyst, Technical Test Analyst và Test Manager — đồng thời có chứng chỉ CCBA về phân tích nghiệp vụ, giúp tôi làm việc chặt chẽ với các bên liên quan. Hai năm gần đây tôi tập trung nhiều hơn vào test API và database, và gần đây là ứng dụng các công cụ AI như Claude cùng automation với Playwright và Maestro trong toàn bộ vòng đời kiểm thử. Hiện tôi đang tìm một vị trí Senior Tester, nơi tôi được sở hữu chất lượng của một mảng sản phẩm chứ không chỉ thực thi test case.",
    short: "Tôi là tester phần mềm với gần năm năm kinh nghiệm qua ngân hàng, bảo hiểm, y tế, cơ quan nhà nước và thương mại điện tử, hiện đang test một sàn giao dịch hoạt động gia đình. Tôi có ba chứng chỉ ISTQB Advanced và một CCBA, nên tôi kết hợp test API và database chuyên sâu với khả năng phân tích yêu cầu tốt. Gần đây tôi bổ sung Playwright, Maestro và kiểm thử có hỗ trợ AI. Tôi đang tìm vị trí Senior Tester để sở hữu chất lượng của một mảng sản phẩm.",
    followUps: [
      {
        question: "Phần kinh nghiệm nào của bạn liên quan nhất đến vị trí này?",
        answer: "Sự kết hợp giữa chiều sâu test API và database với khả năng sở hữu trọn vẹn từ đầu đến cuối. Tôi kiểm chứng hành vi ngay tại nơi dữ liệu thực sự nằm — giao dịch, số dư, bản ghi — và tôi đã từng sở hữu toàn bộ chu trình kiểm thử của một sản phẩm, từ đặt câu hỏi về yêu cầu đến khuyến nghị release. Đó chính là điều một vị trí senior manual cần.",
      },
      {
        question: "Bạn đã làm ở nhiều lĩnh vực. Đó là điểm mạnh hay thiếu tập trung?",
        answer: "Là điểm mạnh. Nguyên lý kiểm thử thì chuyển đổi được; điều thay đổi là nơi rủi ro ẩn náu — tiền trong ngân hàng, kết quả bệnh nhân trong y tế, hồ sơ pháp lý trong cơ quan nhà nước. Gia nhập một lĩnh vực mới thật nhanh và tìm ra các vùng rủi ro của nó tự thân đã là một kỹ năng senior, và đào tạo ISTQB cùng phân tích nghiệp vụ cho tôi một cách làm lặp lại được để làm điều đó.",
      },
    ],
  },
  'mi-02': {
    q: "Vì sao bạn tìm cơ hội mới?",
    a: "Ở các vai trò gần đây tôi đã làm công việc ở cấp senior — trong vai trò trước, tôi sở hữu mọi giai đoạn kiểm thử cho một cổng thông tin của cơ quan nhà nước, từ lập kế hoạch đến thực thi, và đồng thời làm cả phân tích nghiệp vụ. Điều tôi tìm kiếm bây giờ là một vị trí mà quyền sở hữu đó là chính thức: tác động đến chiến lược kiểm thử và là tiếng nói về chất lượng trong khâu lập kế hoạch. Tôi cũng muốn tiếp tục phát triển về automation và kiểm thử có hỗ trợ AI, những hướng tôi yêu thích nhất.",
    short: "Tôi đã làm công việc ở cấp senior — sở hữu mọi giai đoạn kiểm thử cho một cổng thông tin nhà nước và làm cả BA. Giờ tôi muốn quyền sở hữu đó là chính thức: tác động đến chiến lược kiểm thử và là tiếng nói về chất lượng trong lập kế hoạch, đồng thời phát triển thêm về automation và kiểm thử có hỗ trợ AI.",
    followUps: [
      {
        question: "Vì sao bạn không thể phát triển ở nơi hiện tại?",
        answer: "Tôi đã phát triển rất nhiều ở đó và tôi biết ơn điều đó. Giới hạn nằm ở phạm vi: tôi muốn quyền sở hữu chính thức về chất lượng cho một mảng sản phẩm và tiếng nói trong chiến lược kiểm thử, mà cơ cấu hiện tại không có bước tiếp theo đó. Tôi thà chuyển tới phạm vi đó còn hơn chờ đợi và giậm chân tại chỗ.",
      },
      {
        question: "Điều gì khiến bạn gắn bó lâu dài với một vị trí?",
        answer: "Quyền sở hữu thực sự, một đội ngũ coi chất lượng là trách nhiệm chung, và không gian để tiếp tục phát triển — về kỹ thuật trong automation và kiểm thử có hỗ trợ AI, và về tầm ảnh hưởng. Tôi lựa chọn cẩn thận vì tôi muốn ở lại và xây dựng, không phải nhảy việc mỗi năm.",
      },
    ],
  },
  'mi-03': {
    q: "Điểm mạnh của bạn với vai trò tester là gì?",
    a: "Ba điều. Thứ nhất, phân tích yêu cầu — nền tảng phân tích nghiệp vụ giúp tôi phát hiện điểm mơ hồ và trường hợp còn thiếu trước khi bắt đầu phát triển. Thứ hai, test API và database: tôi kiểm chứng hành vi ở tầng dịch vụ và tầng dữ liệu bằng Postman, SoapUI và SQL, nên bắt được những defect mà chỉ test UI sẽ bỏ sót. Thứ ba, tôi tiếp cận công cụ mới nhanh — tôi đi từ kiểm thử hoàn toàn thủ công sang các khóa automation, rồi Playwright và Maestro, và nay là kiểm thử có hỗ trợ AI với Claude trong công việc hằng ngày.",
    short: "Ba điểm mạnh: phân tích yêu cầu — tôi phát hiện điểm mơ hồ trước khi phát triển bắt đầu; test API và database bằng Postman, SoapUI và SQL, bắt những defect mà test UI bỏ sót; và tiếp cận công cụ mới nhanh, từ các khóa automation đến Playwright, Maestro và AI trong công việc hằng ngày.",
  },
  'mi-04': {
    q: "Các chứng chỉ ISTQB Advanced thay đổi cách bạn làm việc như thế nào?",
    a: "Tôi có các chứng chỉ Advanced Test Analyst, Technical Test Analyst và Test Manager. Phía Test Analyst mài sắc các kỹ thuật thiết kế test của tôi — phân vùng tương đương, giá trị biên, bảng quyết định — nên độ bao phủ của tôi có hệ thống thay vì ngẫu nhiên. Phía Technical củng cố test API, database và kiểm thử phi chức năng của tôi. Còn đào tạo Test Manager thay đổi cách tôi lập kế hoạch: ưu tiên theo rủi ro, tiêu chí vào và ra, và báo cáo trạng thái trung thực. Chỉ chứng chỉ thôi không làm nên một senior, nhưng chúng cho tôi một cách tiếp cận có cấu trúc, khớp với cách tôi vốn làm việc.",
    short: "Ba chứng chỉ ISTQB Advanced cấu trúc cách tôi làm việc: Test Analyst mài sắc kỹ thuật thiết kế test, Technical củng cố test API, database và phi chức năng, còn Test Manager thay đổi cách tôi lập kế hoạch — ưu tiên theo rủi ro, tiêu chí vào và ra, báo cáo trung thực.",
  },
  'mi-05': {
    q: "Hãy kể về dự án ngân hàng — bạn đã test việc phát hành thẻ và giao dịch như thế nào?",
    a: "Tôi làm việc trên một hệ thống core banking thẻ, phát triển các tính năng mới cho nghiệp vụ xử lý thẻ. Phần lớn việc kiểm thử của tôi ở tầng API và database: tôi gửi request qua Postman và SoapUI để kiểm chứng luồng phát hành thẻ và xử lý giao dịch, rồi kiểm tra kết quả trực tiếp trong database bằng SQL — số dư, bản ghi giao dịch và trạng thái. Với hệ thống thẻ, giao diện có thể trông ổn trong khi dữ liệu sai, nên kiểm chứng bản ghi giao dịch là phần then chốt. Tôi làm việc chặt chẽ với product owner và developer để làm rõ các quy tắc xử lý trước khi test từng tính năng.",
    short: "Trên một hệ thống core banking thẻ, tôi test phát hành thẻ và xử lý giao dịch chủ yếu ở tầng API và database — Postman và SoapUI cho request, SQL để kiểm chứng số dư, bản ghi và trạng thái. Trong hệ thống thẻ, giao diện có thể trông ổn trong khi dữ liệu sai, nên kiểm chứng bản ghi giao dịch là then chốt.",
  },
  'mi-06': {
    q: "Bạn nhắc đến kiểm thử hiệu năng — cụ thể bạn đã làm gì?",
    a: "Trong một dự án tài chính và bảo hiểm ô tô, các đại lý và sản phẩm mới được tích hợp liên tục, và mỗi lần tích hợp là một điểm rủi ro. Tôi thực hiện test API cho các tích hợp và kiểm thử hiệu năng để kiểm tra hệ thống vận hành tốt khi đại lý và sản phẩm mới được đưa vào. Tôi tập trung vào hành vi phản hồi và độ ổn định của các endpoint tích hợp chính, và báo cáo các điểm nghẽn cho đội phát triển. Nó dạy tôi nghĩ về chất lượng vượt ra ngoài tính đúng chức năng — một tính năng chạy được cho một đại lý nhưng suy giảm với năm mươi đại lý thì không thực sự chạy được.",
    short: "Trên một nền tảng tài chính và bảo hiểm ô tô, đại lý và sản phẩm mới tích hợp liên tục. Tôi test các API tích hợp và hành vi hiệu năng khi đại lý được đưa vào, báo cáo các điểm nghẽn. Nó dạy tôi rằng tính năng chạy được cho một đại lý nhưng suy giảm với năm mươi đại lý thì không thực sự chạy được.",
  },
  'mi-07': {
    q: "Bạn đã kiểm chứng tính toàn vẹn dữ liệu cho module ví như thế nào?",
    a: "Với một dự án ERP, module ví xử lý dòng tiền trong công ty, thay thế quy trình Excel thủ công — nên dữ liệu sai có tác động tài chính trực tiếp. Tôi thiết kế các câu truy vấn SQL để đối soát số dư ví và lịch sử giao dịch với các quy tắc nghiệp vụ: mọi khoản ghi nợ phải có khoản ghi có tương ứng, số dư phải bằng tổng các giao dịch, và không được tồn tại bản ghi mồ côi. Khi phát hiện chênh lệch, tôi làm việc với developer để điều tra nguyên nhân là logic ứng dụng hay chính dữ liệu, và chúng tôi ưu tiên sửa theo tác động tài chính.",
    short: "Với module ví ERP xử lý tiền của công ty, tôi thiết kế các kiểm tra đối soát bằng SQL: số dư phải bằng tổng giao dịch, mọi ghi nợ cần ghi có tương ứng, không có bản ghi mồ côi. Chênh lệch được điều tra cùng developer và ưu tiên theo tác động tài chính.",
  },
  'mi-08': {
    q: "Dự án y tế có gì thách thức?",
    a: "Một dự án y tế là nâng cấp một hệ thống máy xét nghiệm huyết học và nước tiểu đã 20 năm tuổi lên nền tảng đám mây. Thách thức của nâng cấp hệ thống cũ là hành vi của hệ thống cũ chính là đặc tả — tài liệu không đầy đủ, nên kiểm thử hồi quy trở nên then chốt. Tôi thực hiện kiểm thử chức năng cho các tính năng mới và kiểm thử hồi quy có hệ thống để đảm bảo các quy trình xét nghiệm hiện có vận hành đúng như trước, và theo dõi mọi defect trong Jira đến khi đóng. Làm việc trong y tế cũng dạy tôi cẩn thận hơn nữa với bằng chứng kiểm thử, vì tính đúng ở đó ảnh hưởng đến kết quả của bệnh nhân.",
    short: "Tôi test việc nâng cấp một hệ thống máy xét nghiệm huyết học và nước tiểu 20 năm tuổi lên đám mây. Với hệ thống cũ, hành vi cũ chính là đặc tả, nên hồi quy là then chốt: tính năng mới được test chức năng, quy trình hiện có được kiểm chứng vận hành đúng như trước, với bằng chứng kiểm thử cẩn thận vì tính đúng ảnh hưởng kết quả bệnh nhân.",
  },
  'mi-09': {
    q: "Hãy giải thích kiểm thử cô lập và kiểm thử tích hợp, qua dự án microservices của bạn.",
    a: "Tôi test một middleware thương mại điện tử kết nối ứng dụng web với hệ thống kho và vận chuyển, xây dựng theo microservices. Trong kiểm thử cô lập, tôi test API của từng service một cách riêng lẻ — thường với các phụ thuộc được stub — để kiểm chứng logic của nó một cách nhanh chóng. Trong kiểm thử tích hợp, tôi kiểm chứng các cuộc hội thoại thật giữa các service: một đơn hàng tạo trên ứng dụng web phải tạo ra đúng yêu cầu giữ hàng ở kho và yêu cầu vận chuyển. Hầu hết defect nghiêm trọng xuất hiện ở mức tích hợp — định dạng trường không khớp và xử lý timeout — đó là lý do tôi luôn thúc đẩy contract rõ ràng giữa các service.",
    short: "Trên microservices middleware thương mại điện tử, kiểm thử cô lập kiểm chứng API từng service riêng lẻ, thường với stub; kiểm thử tích hợp kiểm chứng các cuộc hội thoại thật — một đơn hàng phải tạo đúng yêu cầu giữ hàng và vận chuyển. Hầu hết defect nghiêm trọng xuất hiện ở mức tích hợp: trường không khớp và xử lý timeout.",
  },
  'mi-10': {
    q: "Bạn sở hữu mọi giai đoạn kiểm thử trong dự án cơ quan nhà nước — việc đó gồm những gì?",
    a: "Cổng thông tin của cơ quan nhà nước dùng để đăng ký các cá nhân thuộc diện tạm hoãn xuất cảnh hoặc hạn chế nhập cảnh, và tôi vừa là tester vừa là chuyên viên phân tích nghiệp vụ. Tôi sở hữu mọi thứ: lập kế hoạch kiểm thử, thiết kế, thực thi và báo cáo. Vì đội thêm chiếc mũ BA, tôi phân tích vấn đề trực tiếp với người dùng cuối và đề xuất cải tiến sản phẩm cho đội phát triển. Tôi cũng tổ chức các buổi demo sản phẩm cho các bên liên quan, viết tài liệu hướng dẫn sử dụng, rồi hỗ trợ người dùng cuối sau release. Sở hữu toàn bộ chu trình dạy tôi rằng kiểm thử bắt đầu từ yêu cầu, không phải từ test case.",
    short: "Tôi sở hữu toàn bộ kiểm thử cho một cổng thông tin nhà nước đăng ký các trường hợp tạm hoãn xuất cảnh và hạn chế nhập cảnh — lập kế hoạch, thiết kế, thực thi, báo cáo — đồng thời làm BA với người dùng cuối. Tôi tổ chức demo cho các bên liên quan, viết hướng dẫn sử dụng và hỗ trợ người dùng sau release. Kiểm thử bắt đầu từ yêu cầu, không phải test case.",
    followUps: [
      {
        question: "Bạn cân bằng vai trò BA và tester như thế nào? Đó không phải xung đột lợi ích sao?",
        answer: "Đó là rủi ro thật: bạn có thể trở nên mù trước giả định của chính mình. Tôi giảm thiểu bằng bằng chứng bên ngoài đầu mình — demo với các bên liên quan, trao đổi nghiệm thu với người dùng cuối, và dữ liệu defect. Lợi thế lớn hơn: yêu cầu tôi phân tích thì test được ngay từ đầu, và phản hồi người dùng đến với kiểm thử ngay lập tức.",
      },
      {
        question: "Không có tester nào khác, bạn quyết định test gì trước như thế nào?",
        answer: "Theo rủi ro đối với người dân và cơ quan: tính đúng của đăng ký và dữ liệu tình trạng pháp lý trước, rồi các quy trình cốt lõi, rồi báo cáo và yếu tố thẩm mỹ. Tôi làm cho độ bao phủ minh bạch với các bên liên quan, nên phần không được bao phủ là một quyết định đã thống nhất, không bao giờ là bất ngờ.",
      },
    ],
  },
  'mi-11': {
    q: "Hãy kể về dự án hiện tại của bạn — và cách bạn dùng AI trong kiểm thử ở đó.",
    a: "Trong vai trò hiện tại, tôi đang test một sàn giao dịch hai chiều kết nối phụ huynh với các đơn vị tổ chức hoạt động tại địa phương — có ứng dụng di động cho người dùng, dashboard web cho nhà cung cấp và cổng quản trị, nên cùng một luồng đặt lịch phải nhất quán trên cả ba client. Tôi ứng dụng AI, chủ yếu là Claude, trong toàn bộ vòng đời: phân tích yêu cầu để tìm khoảng trống, tạo và tinh chỉnh test case, và soạn thảo báo cáo defect. Nhưng tôi luôn rà soát đầu ra của AI về độ chính xác trước khi dùng — AI có thể tạo ra test case nghe hợp lý nhưng sai, nên nguyên tắc của tôi là: AI soạn thảo, tôi quyết định. Test một sàn giao dịch cũng có nghĩa là nghĩ theo hai hướng cùng lúc: phụ huynh đặt một lớp học và nhà cung cấp quản lý lớp đó đều phải thấy dữ liệu đúng và nhất quán.",
    short: "Tôi test một sàn giao dịch hai chiều — ứng dụng cho phụ huynh, dashboard cho nhà cung cấp, cổng quản trị — nơi dữ liệu đặt lịch phải nhất quán trên cả ba client. Tôi dùng Claude trong toàn bộ vòng đời cho phân tích yêu cầu, test case và soạn defect, nhưng tôi rà soát mọi thứ: AI soạn thảo, tôi quyết định.",
  },
  'mi-12': {
    q: "Hãy kể về dự án cá nhân của bạn.",
    a: "Ngoài giờ làm, tôi xây dựng một nền tảng web bách khoa toàn thư khoa học đa ngôn ngữ, xây bằng Next.js và Supabase, triển khai trên Vercel. Tôi xây nó với sự hỗ trợ phát triển của AI, điều này cho tôi góc nhìn của một developer về cách phần mềm thực sự được cấu thành — nó thực sự làm tôi thành tester tốt hơn, vì tôi hiểu các đường đi của code và các kiểu hỏng hóc phía sau giao diện. Nó cũng giữ kỹ năng kỹ thuật của tôi luôn cập nhật ngoài các dự án công việc. Vận hành một trang web đang chạy dạy tôi về kiểm thử thiết kế responsive và phản hồi người dùng thật.",
    short: "Tôi xây một bách khoa toàn thư khoa học đa ngôn ngữ bằng Next.js và Supabase, triển khai trên Vercel, với sự hỗ trợ phát triển của AI. Tự xây phần mềm làm tôi thành tester tốt hơn — tôi hiểu đường đi của code và các kiểu hỏng hóc phía sau giao diện, và nó giữ kỹ năng kỹ thuật của tôi luôn cập nhật.",
  },
  'mi-13': {
    q: "Cách tiếp cận test API của bạn là gì?",
    a: "Tôi bắt đầu từ tài liệu API trong Swagger và yêu cầu, rồi thiết kế test theo lớp: request happy-path cho từng endpoint, các trường hợp âm tính — thiếu trường, sai kiểu, giá trị không hợp lệ — và giá trị biên. Tôi kiểm tra mã trạng thái, cấu trúc response và dữ liệu nghiệp vụ, rồi kiểm chứng tác động trong database bằng SQL. Tôi dùng Postman để khám phá và tổ chức collection, và SoapUI khi dự án dùng dịch vụ SOAP, như trong ngân hàng. Với hồi quy, các kịch bản API quan trọng được tổ chức thành collection lặp lại được để chạy trong mỗi lần release.",
    short: "Tôi bắt đầu từ Swagger và yêu cầu, rồi xếp lớp test: happy path, trường hợp âm tính, giá trị biên. Tôi kiểm tra mã trạng thái, cấu trúc response và dữ liệu nghiệp vụ, rồi kiểm chứng tác động trong database bằng SQL. Postman cho khám phá và collection, SoapUI cho dịch vụ SOAP.",
    followUps: [
      {
        question: "Bạn test xác thực và phân quyền API như thế nào?",
        answer: "Tôi test token bị thiếu, hết hạn và bị sửa đổi; ranh giới vai trò — token người dùng thường không được chạm tới endpoint quản trị; và quyền truy cập ở mức đối tượng, thay đổi một ID trong request để chạm tới dữ liệu của người dùng khác. Các test phân quyền âm tính tìm ra những defect quan trọng nhất, vì happy path hiếm khi bộc lộ chúng.",
      },
      {
        question: "Bạn làm gì khi tài liệu API sai hoặc thiếu?",
        answer: "Tôi thăm dò API theo kiểu khám phá để tìm hành vi thực tế, rồi xác nhận ý đồ với developer — khoảng cách giữa tài liệu và hành vi tự nó là một defect đáng ghi lại. Tôi ghi lại contract đã kiểm chứng trong collection test của mình để đội có một nguồn sự thật duy nhất cho đến khi tài liệu được sửa.",
      },
    ],
  },
  'mi-14': {
    q: "Bạn test database như thế nào?",
    a: "Với tôi, test database gồm ba điều: kiểm chứng rằng các thao tác từ giao diện hoặc API đã ghi đúng dữ liệu, kiểm tra các quy tắc toàn vẹn dữ liệu — ràng buộc, quan hệ và đối soát giữa các bảng liên quan — và kiểm chứng báo cáo hoặc tính toán so với dữ liệu thô. Tôi viết truy vấn SQL với join và hàm tổng hợp trong các công cụ như SQL Server, Oracle SQL Developer hoặc DBeaver. Ví dụ, trong dự án ERP, tôi đối soát số dư ví với tổng giao dịch để chứng minh tính toàn vẹn của module. Tôi cũng kiểm tra các trường hợp biên: gửi trùng lặp không bao giờ được tạo bản ghi trùng lặp.",
    short: "Ba điều: kiểm chứng thao tác từ giao diện và API đã ghi đúng dữ liệu, kiểm tra quy tắc toàn vẹn và đối soát giữa các bảng, và kiểm chứng báo cáo so với dữ liệu thô. Tôi viết SQL với join và hàm tổng hợp, và test các trường hợp biên như gửi trùng lặp không bao giờ tạo bản ghi trùng.",
  },
  'mi-15': {
    q: "Bạn quyết định tự động hóa cái gì như thế nào?",
    a: "Tôi tự động hóa các kiểm tra ổn định, lặp lại, giá trị cao trước: smoke test, luồng hồi quy cốt lõi và các kịch bản API chạy trong mỗi lần release. Tôi không tự động hóa tính năng vẫn thay đổi hằng ngày, hay các kiểm tra dùng một lần. Gần đây tôi làm việc với Playwright cho automation web và Maestro cho luồng di động — trong dự án hiện tại, ứng dụng di động rất hợp với Maestro. Nguyên tắc của tôi là automation phải giảm gánh nặng hồi quy một cách đo được; nếu không, nó chỉ là thêm code phải bảo trì.",
    short: "Các kiểm tra ổn định, lặp lại, giá trị cao trước: smoke test, hồi quy cốt lõi, kịch bản API chạy mỗi release. Không phải tính năng thay đổi hằng ngày hay kiểm tra một lần. Tôi dùng Playwright cho web và Maestro cho di động. Automation phải giảm gánh nặng hồi quy một cách đo được, nếu không nó chỉ là code phải bảo trì.",
    followUps: [
      {
        question: "Bạn bảo trì test tự động như thế nào để chúng không thành gánh nặng?",
        answer: "Selector ổn định, dữ liệu test độc lập, và test khẳng định kết quả nghiệp vụ thay vì chi tiết triển khai. Tôi rà soát bộ test thường xuyên, loại bỏ trùng lặp và kiểm tra giá trị thấp, và coi test chập chờn là defect phải sửa hoặc cách ly ngay. Automation mà không ai tin còn tệ hơn không có automation.",
      },
      {
        question: "Bao nhiêu phần trăm kiểm thử của bạn là tự động?",
        answer: "Tôi không chạy theo phần trăm, vì nó đo hoạt động chứ không đo giảm rủi ro. Nền tảng của tôi là kiểm thử thủ công, API và database; automation bao phủ các luồng hồi quy ổn định — collection API, Playwright cho web, Maestro cho di động. Thước đo đúng là thời gian hồi quy tiết kiệm được và defect bắt sớm, và cả hai đều đang cải thiện.",
      },
    ],
  },
  'mi-16': {
    q: "Bạn test ứng dụng di động như thế nào?",
    a: "Trong dự án hiện tại, ứng dụng cho người dùng là di động, nên tôi test các luồng đặt lịch cốt lõi trên thiết bị thật, không chỉ trình giả lập. Tôi kiểm tra hành vi dưới mạng chậm và gián đoạn — cuộc gọi đến hoặc ứng dụng xuống nền giữa lúc đặt lịch — vì đó là nơi defect di động ẩn náu. Quan trọng nhất, tôi kiểm chứng tính nhất quán giữa các client: một lượt đặt lịch thực hiện trong ứng dụng phải xuất hiện đúng trong dashboard nhà cung cấp và cổng quản trị. Với hồi quy các luồng chính, tôi dùng Maestro, giúp script test di động dễ đọc và dễ bảo trì.",
    short: "Tôi test các luồng đặt lịch cốt lõi trên thiết bị thật, dưới mạng chậm và gián đoạn — cuộc gọi, xuống nền giữa lúc đặt lịch. Quan trọng nhất là tính nhất quán giữa các client: lượt đặt trong ứng dụng phải xuất hiện đúng ở dashboard nhà cung cấp và cổng quản trị. Maestro bao phủ hồi quy các luồng chính.",
  },
  'mi-17': {
    q: "Bạn dùng AI trong kiểm thử như thế nào — và rủi ro là gì?",
    a: "Tôi dùng Claude trong toàn bộ vòng đời: động não ý tưởng test từ yêu cầu, soạn thảo test case, tạo biến thể dữ liệu test và tóm tắt các mẫu defect. Mức tăng tốc là thật — tôi khám phá các trường hợp biên của một yêu cầu nhanh hơn nhiều. Rủi ro là độ chính xác và sự tự mãn: đầu ra AI có thể nghe tự tin mà vẫn sai, và nó không biết quy tắc nghiệp vụ của chúng ta. Vì vậy tôi rà soát mọi sản phẩm do AI tạo trước khi nó vào bộ test, và không bao giờ để AI đánh dấu bất cứ thứ gì là đạt — bằng chứng thực thi vẫn là của tôi. Dùng theo cách này, AI làm một senior tester nhanh hơn mà không làm chất lượng yếu đi.",
    short: "Tôi dùng Claude cho ý tưởng test, soạn thảo case, biến thể dữ liệu và mẫu defect — tăng tốc thật sự. Rủi ro là độ chính xác và sự tự mãn: AI nghe tự tin mà vẫn có thể sai, và nó không biết quy tắc nghiệp vụ của chúng ta. Tôi rà soát mọi sản phẩm; AI không bao giờ đánh dấu đạt.",
    followUps: [
      {
        question: "Cho ví dụ AI cho đầu ra sai. Bạn phát hiện như thế nào?",
        answer: "AI có thể soạn một test case trông hoàn hảo nhưng kỳ vọng kết quả nghiệp vụ sai — ví dụ giả định một khoản phí hay một chuyển trạng thái mà quy tắc của chúng ta không có. Tôi bắt được những case đó vì tôi kiểm chứng kết quả kỳ vọng so với yêu cầu và quy tắc lĩnh vực trước khi bất cứ thứ gì vào bộ test. AI soạn thảo, tôi quyết định; nguyên tắc đó đã bảo vệ chất lượng hơn một lần.",
      },
      {
        question: "Bạn có lo AI sẽ thay thế tester thủ công không?",
        answer: "Không. AI mạnh ở tạo biến thể và bản thảo đầu tiên; nó yếu ở phán đoán — biết rủi ro nào quan trọng, quy tắc nghiệp vụ nên là gì, và khi nào bằng chứng đủ để release. Đó là kỹ năng của senior tester. AI làm tester giỏi nhanh hơn; nó không thay thế trách nhiệm giải trình.",
      },
    ],
  },
  'mi-18': {
    q: "Bạn đã thực hiện những loại kiểm thử nào?",
    a: "Qua các dự án, tôi đã thực hiện kiểm thử chức năng và hồi quy ở mọi dự án; test API và tích hợp ở các dự án ngân hàng, bảo hiểm và microservices; test database bằng SQL ở dự án ngân hàng và ERP; kiểm thử hiệu năng trong quá trình tích hợp trên nền tảng bảo hiểm; và hỗ trợ nghiệm thu người dùng — demo, hướng dẫn sử dụng và hỗ trợ người dùng cuối — ở cổng thông tin nhà nước. Tôi chọn tổ hợp theo rủi ro: luồng tiền và dữ liệu được kiểm tra API và database sâu, trong khi thay đổi hướng tới người dùng được bao phủ chức năng và hồi quy rộng hơn.",
    short: "Chức năng và hồi quy ở mọi nơi; API và tích hợp ở ngân hàng, bảo hiểm, microservices; test database bằng SQL ở ngân hàng và ERP; hiệu năng trong tích hợp; hỗ trợ UAT ở cổng thông tin nhà nước. Tôi chọn tổ hợp theo rủi ro — luồng tiền và dữ liệu được kiểm tra sâu nhất.",
  },
  'mi-19': {
    q: "Bạn quản lý defect từ đầu đến cuối như thế nào?",
    a: "Tôi ghi defect với các bước tái hiện rõ ràng, môi trường, bằng chứng và đánh giá mức độ nghiêm trọng ban đầu, rồi theo dõi chúng trong Jira hoặc Redmine qua toàn bộ vòng đời: phân loại, sửa, test lại và hồi quy quanh bản sửa. Trong phân loại, tôi phối hợp với developer để ưu tiên theo tác động tới người dùng và nghiệp vụ — vấn đề toàn vẹn dữ liệu trong ví quan trọng hơn vấn đề thẩm mỹ, dù vấn đề thẩm mỹ dễ thấy hơn. Sau bản sửa, tôi không chỉ test lại defect; tôi kiểm tra chức năng lân cận. Và tôi theo dõi xu hướng defect theo module, vì một cụm defect thường báo hiệu vấn đề thiết kế, không phải lỗi cá nhân.",
    short: "Báo cáo rõ ràng với bằng chứng và mức độ nghiêm trọng, theo dõi trong Jira hoặc Redmine qua phân loại, sửa, test lại và hồi quy quanh bản sửa. Phân loại ưu tiên theo tác động tới người dùng và nghiệp vụ. Tôi theo dõi xu hướng defect theo module — các cụm thường báo hiệu vấn đề thiết kế, không phải lỗi cá nhân.",
  },
  'mi-20': {
    q: "Bạn xử lý developer không đồng ý với bug của bạn như thế nào?",
    a: "Tôi coi đó là cuộc thảo luận bằng bằng chứng. Tôi tái hiện vấn đề trực tiếp, chỉ ra yêu cầu hoặc quy tắc nghiệp vụ mà nó vi phạm, và cho thấy dữ liệu — ví dụ bản ghi database thực tế so với điều nó nên là. Trong dự án ERP, tôi phối hợp với developer hằng ngày để điều tra và ưu tiên defect, và hầu hết bất đồng hóa ra là yêu cầu chưa rõ, điều chúng tôi sau đó làm rõ với phía sản phẩm và ghi lại. Nếu vẫn bất đồng, tôi leo thang với rủi ro nêu bằng ngôn ngữ nghiệp vụ và để product owner quyết định — nhưng defect vẫn hiện hữu, không bao giờ bị lặng lẽ xóa bỏ.",
    short: "Tôi biến nó thành thảo luận bằng bằng chứng: tái hiện trực tiếp, chỉ ra yêu cầu hoặc quy tắc nghiệp vụ, cho thấy dữ liệu. Hầu hết bất đồng là yêu cầu chưa rõ, điều chúng tôi làm rõ và ghi lại. Nếu vẫn kéo dài, tôi leo thang với rủi ro bằng ngôn ngữ nghiệp vụ — defect vẫn hiện hữu, không bao giờ bị lặng lẽ xóa.",
  },
  'mi-21': {
    q: "Hãy kể về một defect khó bạn đã tìm thấy.",
    a: "Trong dự án ERP, các truy vấn đối soát của tôi cho thấy một số số dư ví không khớp với tổng giao dịch của chúng. Giao diện trông hoàn toàn bình thường — người dùng thấy một số dư hợp lý — nên chưa ai báo cáo. Tôi truy vết chênh lệch tới một loại giao dịch cụ thể và chứng minh bằng dữ liệu SQL trước và sau, điều khiến defect không thể tranh cãi. Vì đó là dữ liệu tiền, chúng tôi ưu tiên nó ở mức nghiêm trọng nhất, và tôi bổ sung kiểm tra đối soát vào quy trình hồi quy của mình. Nó dạy tôi rằng những defect nguy hiểm nhất là những defect lặng lẽ, ở tầng dữ liệu.",
    short: "Truy vấn đối soát cho thấy số dư ví không khớp tổng giao dịch trong khi giao diện trông bình thường — lặng lẽ, ở tầng dữ liệu, chưa ai báo cáo. Tôi truy vết tới một loại giao dịch cụ thể và chứng minh bằng SQL trước và sau. Những defect nguy hiểm nhất là những defect lặng lẽ.",
    followUps: [
      {
        question: "Bạn thuyết phục đội nó nghiêm trọng như thế nào?",
        answer: "Bằng dữ liệu, không bằng tính từ. Tôi cho thấy bản ghi trước và sau: số dư không bằng tổng giao dịch của chúng, truy vết tới một loại giao dịch cụ thể. Một khi đội thấy dữ liệu tiền sai một cách lặng lẽ, việc ưu tiên trở nên dễ dàng. Bằng chứng kết thúc tranh cãi.",
      },
      {
        question: "Sau đó bạn thay đổi gì để nó không tái diễn?",
        answer: "Các truy vấn đối soát trở thành quy trình release thường trực, và kiểm tra toàn vẹn dữ liệu gia nhập hồi quy vĩnh viễn. Một defect tìm thấy một lần nên trở thành một kiểm tra chạy mãi mãi — đó là cách kiểm thử tích lũy thay vì lặp lại chính nó.",
      },
    ],
  },
  'mi-22': {
    q: "Bạn làm việc thế nào khi yêu cầu chưa rõ?",
    a: "Tôi bắt đầu bằng cách liệt kê rõ ràng các câu hỏi và giả định của mình, rồi rà soát chúng với BA hoặc product owner trước khi viết test case. Nền tảng CCBA giúp tôi ở đây — tôi nghĩ về quy trình nghiệp vụ phía sau yêu cầu, không chỉ màn hình. Nếu câu trả lời bị chậm, tôi test những phần đã rõ và dùng kiểm thử khám phá ở các vùng mơ hồ, đồng thời tạo ticket làm rõ trong quá trình làm. Điều tôi không bao giờ làm là lặng lẽ đoán kết quả kỳ vọng, vì một phỏng đoán sai trở thành một lần đạt giả.",
    short: "Tôi liệt kê rõ ràng câu hỏi và giả định, rà soát với BA hoặc product owner trước khi viết test case. Nếu câu trả lời chậm, tôi test phần đã rõ và khám phá vùng mơ hồ, đồng thời nêu yêu cầu làm rõ trong quá trình làm. Tôi không bao giờ lặng lẽ đoán kết quả kỳ vọng — phỏng đoán sai trở thành đạt giả.",
  },
  'mi-23': {
    q: "Bạn lập kế hoạch kiểm thử cho một chu trình release như thế nào?",
    a: "Đầu chu trình, tôi rà soát yêu cầu và nêu câu hỏi trước khi ước lượng, để công sức kiểm thử hiện hữu trong kế hoạch thay vì bị phát hiện muộn. Tôi thiết kế test case trong khi phát triển đang diễn ra, chuẩn bị dữ liệu và môi trường sớm, và thống nhất tiêu chí vào — ví dụ một bản build vượt qua smoke test. Trong quá trình thực thi, tôi báo cáo tiến độ và rủi ro liên tục, và cuối cùng đưa ra bản tóm tắt chất lượng rõ ràng kèm khuyến nghị release. Sở hữu mọi giai đoạn trong dự án cơ quan nhà nước dạy tôi vận hành vòng lặp này từ đầu đến cuối.",
    short: "Tôi rà soát yêu cầu và nêu câu hỏi trước khi ước lượng, thiết kế case trong lúc phát triển tiến triển, chuẩn bị dữ liệu và môi trường sớm, và thống nhất tiêu chí vào như smoke test đạt. Trong thực thi tôi báo cáo tiến độ và rủi ro liên tục, kết thúc bằng tóm tắt chất lượng rõ ràng và khuyến nghị release.",
  },
  'mi-24': {
    q: "Bạn báo cáo tiến độ kiểm thử cho các bên liên quan như thế nào?",
    a: "Báo cáo của tôi tập trung vào quyết định, không phải hoạt động: cái gì đã test và đạt, cái gì bị chặn và vì sao, bức tranh defect đang mở theo mức độ nghiêm trọng, và các rủi ro còn lại cho ngày release. Ở các vai trò trước, tôi báo cáo tiến độ trong các cuộc họp dự án, và ở dự án cổng thông tin nhà nước tôi đi xa hơn — tổ chức demo cho các bên liên quan và hỗ trợ người dùng cuối — nên tôi học cách giải thích chất lượng bằng ngôn ngữ nghiệp vụ đơn giản. Nếu một lần release có nguy cơ, tôi nói sớm và mang theo các phương án, ví dụ phạm vi nào có thể giảm với rủi ro ít nhất.",
    short: "Báo cáo tập trung vào quyết định: cái gì đã test và đạt, cái gì bị chặn và vì sao, defect đang mở theo mức độ nghiêm trọng, rủi ro còn lại cho ngày hẹn — bằng ngôn ngữ nghiệp vụ đơn giản. Nếu release có nguy cơ, tôi nói sớm và mang theo phương án, như cắt phạm vi nào với rủi ro ít nhất.",
  },
  'mi-25': {
    q: "Vì sao chúng tôi nên tuyển bạn?",
    a: "Vì tôi mang đến một sự kết hợp hiếm: nghề kiểm thử thủ công chuyên sâu qua năm lĩnh vực, test API và database vững, ba chứng chỉ ISTQB Advanced cộng với phân tích nghiệp vụ, và kinh nghiệm thực hành hiện tại với công cụ automation và kiểm thử có hỗ trợ AI. Tôi đã sở hữu toàn bộ chu trình kiểm thử cho một sản phẩm của cơ quan nhà nước và test giao dịch core banking, nơi tính đúng của dữ liệu là tất cả. Với vị trí Senior Tester, tôi có thể sở hữu chất lượng của một mảng sản phẩm từ đầu đến cuối — từ câu hỏi về yêu cầu đến khuyến nghị release — ngay từ tháng đầu tiên.",
    short: "Một sự kết hợp hiếm: nghề thủ công chuyên sâu qua năm lĩnh vực, test API và database vững, ba chứng chỉ ISTQB Advanced cộng phân tích nghiệp vụ, và automation cùng kiểm thử có hỗ trợ AI hiện tại. Tôi đã sở hữu toàn bộ chu trình kiểm thử và test giao dịch core banking. Tôi có thể sở hữu chất lượng của một mảng sản phẩm ngay từ tháng đầu tiên.",
  },
  'mi-26': {
    q: "Bạn có câu hỏi nào cho chúng tôi?",
    a: "Tôi thường hỏi: Đội QA được cấu trúc như thế nào, và vị trí này sẽ sở hữu điều gì trong ba tháng đầu? Hệ thống automation và CI hiện tại của các bạn trông ra sao, và các bạn muốn nó đi tới đâu? Và thách thức chất lượng lớn nhất đội đang đối mặt lúc này là gì? Những câu trả lời này cho tôi biết nơi tôi có thể đóng góp nhanh nhất — và chúng cho người phỏng vấn thấy tôi đã nghĩ như một người sở hữu, không chỉ một ứng viên.",
    short: "Đội QA được cấu trúc thế nào, và vị trí này sẽ sở hữu gì trong ba tháng? Hệ thống automation và CI của các bạn trông ra sao, và nên đi tới đâu? Thách thức chất lượng lớn nhất lúc này là gì? Những câu này cho thấy tôi đã nghĩ như một người sở hữu.",
  },
  'mi-27': {
    q: "Theo bạn, điều gì làm nên một tester 'senior'?",
    a: "Tester cấp trung thực thi kiểm thử tốt; senior tester sở hữu kết quả chất lượng. Với tôi, điều đó có nghĩa là ba sự chuyển dịch. Thứ nhất, nghĩ theo rủi ro: tôi quyết định công sức kiểm thử đi đâu dựa trên điều có thể gây hại cho người dùng và doanh nghiệp, không chỉ điều có trong kế hoạch. Thứ hai, tác động sớm: tôi chất vấn yêu cầu trong buổi refinement và nêu rủi ro chất lượng trước khi code tồn tại. Thứ ba, làm đội tốt hơn: rà soát thiết kế test, chia sẻ kiến thức lĩnh vực, và đưa cho các bên liên quan khuyến nghị release rõ ràng với rủi ro nêu trung thực. Tôi đã làm việc theo cách này — sở hữu mọi giai đoạn kiểm thử cho một cổng thông tin nhà nước — và tôi muốn một vị trí mà quyền sở hữu đó là kỳ vọng.",
    short: "Tester cấp trung thực thi kiểm thử tốt; senior sở hữu kết quả chất lượng. Điều đó nghĩa là nghĩ theo rủi ro, tác động đến yêu cầu sớm, và đưa cho các bên liên quan khuyến nghị release rõ ràng với rủi ro trung thực. Tôi đã làm việc theo cách đó, sở hữu mọi giai đoạn kiểm thử cho một cổng thông tin nhà nước.",
    followUps: [
      {
        question: "Cho ví dụ về tác động đến chất lượng từ sớm.",
        answer: "Trong refinement, tôi chất vấn tiêu chí nghiệm thu và mang đến các trường hợp biên từ phía dữ liệu — gửi trùng lặp, chuyển trạng thái không hợp lệ, nhu cầu đối soát — trước khi code tồn tại. Ở cổng thông tin nhà nước, đội mũ BA nghĩa là yêu cầu test được ngay từ đầu. Mỗi điểm mơ hồ được loại bỏ trong cuộc họp là một defect không bao giờ được xây dựng.",
      },
      {
        question: "Bạn tác động như thế nào khi không có thẩm quyền chính thức?",
        answer: "Bằng bằng chứng và phương án, bằng ngôn ngữ nghiệp vụ. Tôi không nói 'kiểm thử cần thêm thời gian'; tôi nói 'ba rủi ro này còn lại, đây là cái giá mỗi rủi ro có thể gây ra, và đây là các phương án.' Mọi người nghe theo sự rõ ràng về hệ quả hơn nhiều so với chức danh.",
      },
    ],
  },
  'mi-28': {
    q: "Automation đang là xu hướng — vì sao bạn vẫn coi trọng kiểm thử thủ công?",
    a: "Automation xuất sắc ở kiểm tra điều chúng ta đã kỳ vọng, lặp lại và nhanh. Kiểm thử thủ công tìm thấy điều không ai kỳ vọng: luồng gây bối rối, quy tắc nghiệp vụ mâu thuẫn với quy tắc khác, trạng thái không ai thiết kế cho. Với vai trò senior manual tester, tôi thiết kế chiến lược kiểm thử — cái gì khám phá bằng tay, cái gì tự động hóa, và cái gì kiểm chứng ở tầng API và dữ liệu. Bản thân tôi dùng Playwright và Maestro, nên tôi không chống automation; tôi chỉ biết giới hạn của nó. Thiết lập mạnh nhất là nghề thủ công chuyên sâu cộng automation có mục tiêu, không phải cái này thay thế cái kia.",
    short: "Automation kiểm tra điều chúng ta đã kỳ vọng, nhanh và lặp lại. Kiểm thử thủ công tìm điều không ai kỳ vọng — luồng gây bối rối, quy tắc mâu thuẫn, trạng thái không được thiết kế. Với vai trò senior, tôi thiết kế chiến lược: khám phá bằng tay cái gì, tự động hóa cái gì, kiểm chứng ở tầng API và dữ liệu cái gì. Bản thân tôi dùng Playwright và Maestro; đó là một hộp công cụ, không phải sự thay thế.",
  },
  'mi-29': {
    q: "Thành tựu lớn nhất của bạn với vai trò tester là gì?",
    a: "Được tin tưởng sở hữu chất lượng từ đầu đến cuối cho một cổng thông tin nhà nước quản lý đăng ký tạm hoãn xuất cảnh và hạn chế nhập cảnh — một hệ thống mà lỗi dữ liệu ảnh hưởng đến quyền đi lại của một con người thật. Tôi xử lý lập kế hoạch kiểm thử, thiết kế, thực thi và báo cáo, làm phân tích nghiệp vụ với người dùng cuối, tổ chức demo cho các bên liên quan và viết hướng dẫn sử dụng. Thành tựu không phải một defect; đó là việc các bên liên quan dựa vào đánh giá chất lượng của tôi để quyết định release. Giành ba chứng chỉ ISTQB Advanced trong quá trình đó cũng phản ánh mức độ nghiêm túc tôi dành cho nghề này.",
    short: "Được tin tưởng sở hữu chất lượng từ đầu đến cuối cho một hệ thống nhà nước mà lỗi dữ liệu ảnh hưởng quyền đi lại của con người — kiểm thử, phân tích nghiệp vụ, demo cho các bên liên quan, hướng dẫn sử dụng. Các bên liên quan dựa vào đánh giá chất lượng của tôi cho quyết định release. Ba chứng chỉ ISTQB Advanced phản ánh mức nghiêm túc tôi dành cho nghề.",
  },
  'mi-30': {
    q: "Bạn dùng kỹ thuật thiết kế test nào, và khi nào?",
    a: "Tôi chọn kỹ thuật theo hình dạng của yêu cầu. Phân vùng tương đương và phân tích giá trị biên cho trường nhập liệu và tính toán — số tiền, ngày tháng, hạn mức trong ngân hàng và tài chính. Bảng quyết định khi quy tắc nghiệp vụ kết hợp nhiều điều kiện, như quy tắc điều kiện hoặc phí trong bảo hiểm. Kiểm thử chuyển trạng thái cho vòng đời — một thẻ từ phát hành đến kích hoạt đến khóa, hay một lượt đặt lịch từ chờ đến xác nhận đến hủy — vì chuyển đổi không hợp lệ là nơi defect ẩn náu. Kịch bản use-case cho luồng đầu-cuối, và đoán lỗi từ kinh nghiệm lĩnh vực ở trên cùng. Đào tạo ISTQB Test Analyst làm cho lựa chọn này có hệ thống thay vì thói quen.",
    short: "Tôi khớp kỹ thuật với hình dạng yêu cầu: phân vùng tương đương và giá trị biên cho nhập liệu và tính toán, bảng quyết định cho quy tắc nghiệp vụ kết hợp, chuyển trạng thái cho vòng đời như trạng thái thẻ hoặc đặt lịch, kịch bản use-case đầu-cuối, cộng đoán lỗi từ kinh nghiệm lĩnh vực.",
  },
};
