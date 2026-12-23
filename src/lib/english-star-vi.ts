// Bản tiếng Việt 6 STAR stories (ghép theo id với STAR_ITEMS trong english-star.ts).
export const STAR_VI: Record<string, { q: string; a: string; short: string }> = {
  'star-01': {
    q: 'Lỗi ví âm thầm — module ví trong hệ thống ERP (Enterprise Resource Planning — hoạch định nguồn lực doanh nghiệp)',
    a:
      'Tình huống: Dự án ERP có một module ví mới để xử lý tiền nội bộ của công ty, thay cho cách làm Excel thủ công trước đây. Màn hình nhìn đâu cũng đúng, người dùng cũng không báo lỗi gì.\n' +
      'Nhiệm vụ: Tôi thấy rủi ro lớn nhất nằm ở dữ liệu: số dư mà sai thì không ai nhìn thấy, lại liên quan đến tiền và rất khó sửa ngược. Tôi cần chứng minh được số tiền là đúng thật, chứ không phải chỉ trông có vẻ đúng.\n' +
      'Hành động: Thay vì chỉ test trên màn hình, tôi viết các câu SQL (Structured Query Language — ngôn ngữ truy vấn dữ liệu) đối soát: số dư của mỗi ví phải bằng tổng các giao dịch của ví đó, mỗi khoản trừ tiền phải có khoản cộng tiền tương ứng, và không được có bản ghi nào bị mồ côi. Nhờ vậy tôi phát hiện ra những ví có số dư không khớp với giao dịch. Tôi truy ra được lỗi nằm ở một loại giao dịch cụ thể, đưa dữ liệu trước và sau khi giao dịch để chứng minh, rồi cùng developer xếp thứ tự sửa theo mức độ ảnh hưởng đến tiền.\n' +
      'Kết quả: Một lỗi nghiêm trọng mà mắt thường không thấy đã bị bắt và sửa kịp, trước khi nó lan ra diện rộng. Từ đó, đối soát bằng SQL thành việc bắt buộc trong mỗi lần chạy regression trước release. Dự án này thay đổi hẳn cách tôi test: kiểm tra dữ liệu thật, không tin vào vẻ bề ngoài.\n' +
      'Dùng cho: lỗi khó, test theo rủi ro, tính đúng đắn của dữ liệu, thất bại và bài học rút ra, cải tiến quy trình.',
    short:
      'Module ví trong ERP (Enterprise Resource Planning — hoạch định nguồn lực doanh nghiệp) xử lý tiền của công ty, giao diện nhìn rất ổn. Nhưng tôi lo nhất là dữ liệu sai mà không ai thấy, nên tôi viết SQL (Structured Query Language — ngôn ngữ truy vấn dữ liệu) đối soát: số dư so với tổng giao dịch, khoản trừ so với khoản cộng. Cách đó lòi ra những chỗ lệch tiền mà chưa ai báo. Tôi đưa dữ liệu ra chứng minh, đội sửa theo mức ảnh hưởng đến tiền, và từ đó đối soát thành bước bắt buộc trước mỗi lần release.',
  },
  'star-02': {
    q: 'Một mình gánh chất lượng — cổng đăng ký của cơ quan nhà nước',
    a:
      'Tình huống: Đây là cổng thông tin của một cơ quan nhà nước, dùng để đăng ký những người bị tạm hoãn xuất cảnh và hạn chế nhập cảnh. Dữ liệu sai là ảnh hưởng thẳng đến quyền đi lại của một con người thật. Trong dự án này tôi là tester duy nhất, đồng thời làm luôn BA (Business Analyst — chuyên viên phân tích nghiệp vụ).\n' +
      'Nhiệm vụ: Tôi phải tự lo toàn bộ phần chất lượng, và đưa ra đánh giá đủ tin cậy để các bên liên quan dựa vào đó mà quyết định có release hay không.\n' +
      'Hành động: Tôi làm trọn vòng test — lên kế hoạch, thiết kế test case, chạy test, báo cáo — và ưu tiên những chỗ rủi ro nhất cho người dân và cho cơ quan. Phần nào chưa test được, tôi nói rõ để cả đội cùng thống nhất, chứ không để hổng âm thầm. Ở vai BA, tôi trao đổi trực tiếp với người dùng cuối để hiểu vấn đề, đề xuất cải tiến, demo cho các bên liên quan, viết tài liệu hướng dẫn và hỗ trợ người dùng sau khi release.\n' +
      'Kết quả: Các bên liên quan tin vào đánh giá của tôi để quyết định release. Với tôi, đây là bằng chứng rõ nhất cho khả năng làm việc ở mức senior: một mình chịu trách nhiệm đến cùng, và báo cáo rủi ro một cách trung thực.\n' +
      'Dùng cho: tinh thần trách nhiệm, lãnh đạo, tester duy nhất, làm việc với các bên liên quan, yêu cầu chưa rõ, thành tựu lớn nhất.',
    short:
      'Ở cổng đăng ký tạm hoãn xuất cảnh, tôi vừa là tester duy nhất vừa làm BA (Business Analyst — chuyên viên phân tích nghiệp vụ). Tôi tự lo từ kế hoạch, thiết kế, chạy test đến báo cáo, ưu tiên theo rủi ro, demo cho các bên liên quan, viết tài liệu hướng dẫn và hỗ trợ người dùng. Mọi người tin vào đánh giá của tôi để quyết định release — một mình chịu trách nhiệm, báo cáo thẳng thắn.',
  },
  'star-03': {
    q: 'Regression là tấm lưới an toàn — nâng cấp hệ thống y tế',
    a:
      'Tình huống: Một hệ thống máy xét nghiệm huyết học và nước tiểu đã dùng 20 năm được nâng cấp lên cloud. Tài liệu để lại không đầy đủ, mà chỉ cần sai một chỗ là kết quả xét nghiệm của bệnh nhân bị ảnh hưởng.\n' +
      'Nhiệm vụ: Tôi phải chắc chắn hệ thống mới chạy đúng như hệ thống cũ ở những chỗ quan trọng, đồng thời các tính năng mới cũng phải đúng.\n' +
      'Hành động: Tôi lấy chính cách hệ thống cũ đang chạy làm chuẩn. Tôi dựng bộ regression bao quanh các luồng xét nghiệm hiện có, test kỹ các tính năng mới, rồi cho cùng một đầu vào chạy trên cả hệ thống cũ và mới để so kết quả. Mọi bằng chứng test tôi đều lưu lại cẩn thận, lỗi nào cũng theo trên Jira đến khi đóng hẳn.\n' +
      'Kết quả: Bộ regression trở thành tấm lưới an toàn giúp cả đội yên tâm nâng cấp. Dự án này dạy tôi một điều: ở những lĩnh vực nhạy cảm như y tế, bằng chứng test cẩn thận cũng là một phần của sản phẩm.\n' +
      'Dùng cho: chiến lược regression, hệ thống cũ, chuyển đổi hệ thống, rủi ro và sự cẩn trọng, lập kế hoạch test.',
    short:
      'Khi nâng cấp hệ thống máy xét nghiệm đã 20 năm tuổi lên cloud, tài liệu không đầy đủ mà lỗi thì ảnh hưởng đến kết quả của bệnh nhân. Tôi lấy cách hệ thống cũ chạy làm chuẩn, dựng regression quanh các luồng hiện có, và so kết quả cũ với mới trên cùng một đầu vào. Bộ regression đó là tấm lưới an toàn cho cả đợt nâng cấp.',
  },
  'star-04': {
    q: 'Kiểm tra tiền ở tầng dữ liệu — core banking thẻ',
    a:
      'Tình huống: Tôi làm ở hệ thống core banking thẻ, nơi đội đang phát triển tính năng phát hành thẻ và xử lý giao dịch. Với hệ thống thẻ, giao diện có thể đẹp hoàn hảo mà dữ liệu bên dưới lại sai.\n' +
      'Nhiệm vụ: Tôi cần kiểm tra các quy tắc xử lý có được áp dụng đúng không, chứ không chỉ xem màn hình có phản hồi hay không.\n' +
      'Hành động: Tôi test chủ yếu ở tầng API (Application Programming Interface — giao diện lập trình ứng dụng) và database: dùng Postman và SoapUI gửi request cho các luồng phát hành thẻ và giao dịch, rồi dùng SQL (Structured Query Language — ngôn ngữ truy vấn dữ liệu) kiểm tra lại số dư, bản ghi giao dịch và trạng thái. Trước khi test tính năng nào, tôi cũng hỏi rõ quy tắc xử lý với product owner và developer, để kết quả mong đợi dựa trên quy tắc nghiệp vụ thật chứ không phải tôi tự đoán.\n' +
      'Kết quả: Tôi bắt được những lỗi nằm ở tầng dữ liệu mà nếu chỉ test giao diện thì sẽ bỏ sót. Từ dự án này, tôi luôn tin rằng luồng tiền phải được kiểm tra ngay ở nơi dữ liệu nằm.\n' +
      'Dùng cho: test API, test database, luồng thanh toán, chiều sâu kỹ thuật, sự tỉ mỉ.',
    short:
      'Ở core banking thẻ, tôi test phát hành thẻ và giao dịch ở tầng API (Application Programming Interface — giao diện lập trình ứng dụng) và database: Postman, SoapUI để gửi request, SQL (Structured Query Language — ngôn ngữ truy vấn dữ liệu) để kiểm tra số dư, bản ghi và trạng thái, và luôn hỏi rõ quy tắc xử lý với product owner trước. Giao diện hệ thống thẻ có thể nhìn rất ổn trong khi dữ liệu sai, nên kiểm tra bản ghi mới là phần quan trọng nhất.',
  },
  'star-05': {
    q: 'Ba phía phải khớp nhau, có AI (Artificial Intelligence — trí tuệ nhân tạo) hỗ trợ — sàn hoạt động cho gia đình',
    a:
      'Tình huống: Sản phẩm tôi đang làm là một sàn hai phía, kết nối phụ huynh với các đơn vị tổ chức hoạt động cho trẻ ở địa phương. Hệ thống có app cho phụ huynh, trang quản lý cho nhà cung cấp và trang quản trị. Cùng một lượt đặt lịch phải hiển thị khớp nhau ở cả ba nơi.\n' +
      'Nhiệm vụ: Tôi cần bao phủ được tính nhất quán giữa ba phía và hành vi trên điện thoại, đồng thời rút ngắn thời gian thiết kế test mà không làm giảm chất lượng.\n' +
      'Hành động: Tôi test các luồng đặt lịch chính trên máy thật, kể cả khi mạng chậm hoặc bị gián đoạn giữa chừng, và kiểm tra mọi thay đổi trạng thái trên cả app, trang nhà cung cấp lẫn trang quản trị. Regression cho các luồng chính trên mobile tôi giao cho Maestro. Tôi dùng Claude trong suốt quá trình làm việc — phân tích yêu cầu, soạn test case, viết báo cáo lỗi — nhưng giữ một nguyên tắc chặt: AI chỉ soạn nháp, tôi là người quyết định, và không có nội dung nào do AI viết được đưa vào bộ test mà chưa qua tôi rà soát.\n' +
      'Kết quả: Những rủi ro về lệch dữ liệu giữa ba phía được kiểm tra đúng chỗ người dùng cảm nhận được, còn AI giúp tôi nhanh hơn thật mà phán đoán vẫn là của tôi. Đây là minh chứng hiện tại cho cách tôi làm việc ở mức senior: tay nghề chắc, dùng công cụ mới, trách nhiệm rõ ràng.\n' +
      'Dùng cho: dự án hiện tại, AI trong testing, test mobile, đổi mới cách làm, cập nhật kỹ năng.',
    short:
      'Tôi test một sàn hai phía trên app phụ huynh, trang nhà cung cấp và trang quản trị, kiểm tra lượt đặt lịch có khớp nhau không ngay trên máy thật và cả khi bị gián đoạn, regression mobile chạy bằng Maestro. Tôi dùng Claude để phân tích và soạn nháp trong suốt quá trình, nhưng AI (Artificial Intelligence — trí tuệ nhân tạo) chỉ soạn, tôi quyết định. Nhanh hơn mà phán đoán vẫn nguyên vẹn.',
  },
  'star-06': {
    q: 'Lỗi nằm ở chỗ nối giữa các service — microservices thương mại điện tử',
    a:
      'Tình huống: Hệ thống middleware thương mại điện tử nối ứng dụng web với kho và đơn vị vận chuyển theo kiến trúc microservices. Từng service đứng riêng thì trông đều đúng, nhưng cả luồng chạy qua lại hỏng.\n' +
      'Nhiệm vụ: Tôi phải kiểm tra cả logic của từng service lẫn cách chúng trao đổi thật với nhau.\n' +
      'Hành động: Khi test riêng từng service, tôi gọi API (Application Programming Interface — giao diện lập trình ứng dụng) của nó độc lập, thường giả lập các service phụ thuộc bằng stub để kiểm tra logic cho nhanh. Khi test tích hợp, tôi đi theo một đơn hàng thật từ đầu đến cuối: đơn đặt trên web phải sinh đúng yêu cầu giữ hàng ở kho và yêu cầu giao hàng, đúng các trường dữ liệu và xử lý đúng khi bị timeout.\n' +
      'Kết quả: Những lỗi nghiêm trọng nhất đều lộ ra ở khâu tích hợp — trường dữ liệu hai bên không khớp nhau, timeout xử lý sai. Đó là lý do tôi luôn thúc đẩy việc thống nhất contract rõ ràng giữa các service. Hệ thống thường hỏng ở chỗ nối; tester senior sẽ nhìn vào đó đầu tiên.\n' +
      'Dùng cho: test tích hợp, test API, tư duy hệ thống, phụ thuộc bên thứ ba.',
    short:
      'Ở hệ microservices thương mại điện tử nối web, kho và vận chuyển, tôi test từng service riêng bằng stub, rồi test luồng đơn hàng thật từ đầu đến cuối. Lỗi nghiêm trọng nhất nằm ở chỗ nối giữa các service: trường dữ liệu không khớp và xử lý timeout sai. Hệ thống hỏng ở chỗ nối, nên tester senior nhìn vào đó trước.',
  },
};
