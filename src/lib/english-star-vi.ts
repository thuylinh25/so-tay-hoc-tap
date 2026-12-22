// Bản tiếng Việt 6 STAR stories (ghép theo id với STAR_ITEMS trong english-star.ts).
export const STAR_VI: Record<string, { q: string; a: string; short: string }> = {
  'star-01': {
    q: 'Defect ví âm thầm — module ví trong hệ thống ERP',
    a:
      'Tình huống: Trong một dự án ERP, module ví mới xử lý tiền nội bộ của công ty, thay thế quy trình Excel thủ công. Màn hình trông đều đúng và người dùng không báo lỗi gì.\n' +
      'Nhiệm vụ: Tôi đánh giá tính toàn vẹn dữ liệu là rủi ro cao nhất — số dư sai là lỗi âm thầm, liên quan đến tiền và khó đảo ngược — và tôi cần bằng chứng dữ liệu tiền đúng, chứ không chỉ trông có vẻ đúng.\n' +
      'Hành động: Thay vì chỉ test màn hình, tôi thiết kế các kiểm tra đối soát bằng SQL: mọi số dư phải bằng tổng các giao dịch của nó, mọi khoản ghi nợ phải có khoản ghi có tương ứng, và không được tồn tại bản ghi mồ côi. Các kiểm tra này phát hiện những số dư không khớp với giao dịch. Tôi truy vết sai lệch đến một loại giao dịch cụ thể và chứng minh bằng dữ liệu trước–sau, rồi phối hợp với developer ưu tiên sửa theo mức ảnh hưởng tài chính.\n' +
      'Kết quả: Một defect nghiêm trọng, vô hình đã bị bắt và sửa trước khi lan rộng, và đối soát trở thành quy trình thường trực mỗi lần release trong regression. Nó thay đổi vĩnh viễn cách tôi test: kiểm chứng dữ liệu, không kiểm chứng vẻ bề ngoài.\n' +
      'Dùng cho: defect khó, risk-based testing, tính toàn vẹn dữ liệu, thất bại và bài học, cải tiến quy trình.',
    short:
      'Ở module ví ERP xử lý tiền công ty, giao diện trông ổn, nhưng tôi đánh giá tính toàn vẹn dữ liệu là rủi ro cao nhất và xây dựng các kiểm tra đối soát bằng SQL — số dư đối chiếu tổng giao dịch, ghi nợ đối chiếu ghi có. Chúng phơi bày những sai lệch âm thầm mà chưa ai báo. Tôi chứng minh bằng dữ liệu, chúng tôi sửa theo mức ảnh hưởng tài chính, và đối soát trở thành quy trình thường trực mỗi lần release.',
  },
  'star-02': {
    q: 'Một mình sở hữu chất lượng — cổng đăng ký của cơ quan nhà nước',
    a:
      'Tình huống: Một cổng thông tin của cơ quan nhà nước đăng ký những cá nhân thuộc diện tạm hoãn xuất cảnh và hạn chế nhập cảnh — lỗi dữ liệu ảnh hưởng đến quyền đi lại của một con người thật. Tôi là tester duy nhất, đồng thời là business analyst.\n' +
      'Nhiệm vụ: Sở hữu chất lượng từ đầu đến cuối và đưa ra cho các bên liên quan những đánh giá đáng tin cậy để quyết định release.\n' +
      'Hành động: Tôi chạy toàn bộ chu trình — lập kế hoạch test, thiết kế, thực thi, báo cáo — ưu tiên theo rủi ro đối với người dân và cơ quan, và làm cho độ phủ trở nên minh bạch để những khoảng trống là quyết định đã được thống nhất. Đội mũ BA, tôi phân tích vấn đề trực tiếp với người dùng cuối, đề xuất cải tiến, demo cho các bên liên quan, viết tài liệu hướng dẫn sử dụng và hỗ trợ người dùng sau release.\n' +
      'Kết quả: Các bên liên quan dựa vào đánh giá chất lượng của tôi để quyết định release. Đây vẫn là minh chứng rõ nhất của tôi về tinh thần sở hữu ở cấp senior: một người, chịu trách nhiệm trọn vẹn, báo cáo rủi ro trung thực.\n' +
      'Dùng cho: tinh thần sở hữu, lãnh đạo, tester duy nhất, quản lý các bên liên quan, yêu cầu chưa rõ ràng, thành tựu lớn nhất.',
    short:
      'Với cổng thông tin quản lý đăng ký tạm hoãn xuất cảnh, tôi là tester duy nhất đồng thời là BA. Tôi sở hữu lập kế hoạch, thiết kế, thực thi và báo cáo, ưu tiên theo rủi ro, demo cho các bên liên quan, viết tài liệu hướng dẫn và hỗ trợ người dùng cuối. Các bên liên quan tin tưởng đánh giá của tôi để quyết định release — sở hữu trọn vẹn, báo cáo trung thực.',
  },
  'star-03': {
    q: 'Regression như tấm lưới an toàn — nâng cấp hệ thống y tế',
    a:
      'Tình huống: Một hệ thống máy xét nghiệm huyết học và nước tiểu đã 20 năm tuổi được nâng cấp lên nền tảng cloud. Tài liệu không đầy đủ, và lỗi có thể ảnh hưởng đến kết quả của bệnh nhân.\n' +
      'Nhiệm vụ: Đảm bảo hệ thống mới vận hành đúng như hệ thống cũ ở những điểm quan trọng, đồng thời các tính năng mới hoạt động chính xác.\n' +
      'Hành động: Tôi coi hành vi của hệ thống cũ là đặc tả. Tôi xây dựng regression có hệ thống quanh các luồng xét nghiệm hiện có, test chức năng các tính năng mới, so sánh đầu ra cũ và mới trên cùng đầu vào, và giữ bằng chứng test kỷ luật, theo dõi mọi defect trên Jira đến khi đóng.\n' +
      'Kết quả: Regression trở thành tấm lưới an toàn khiến việc nâng cấp đáng tin cậy. Nó dạy tôi rằng trong những lĩnh vực hệ trọng, bằng chứng cẩn trọng là một phần của sản phẩm.\n' +
      'Dùng cho: chiến lược regression, hệ thống legacy, chuyển đổi dữ liệu, rủi ro và sự cẩn trọng, lập kế hoạch test.',
    short:
      'Khi nâng cấp hệ thống máy xét nghiệm y tế 20 năm tuổi lên cloud, tài liệu không đầy đủ và lỗi có thể ảnh hưởng đến kết quả bệnh nhân. Tôi coi hành vi cũ là đặc tả, xây dựng regression có hệ thống quanh các luồng hiện có, và so sánh đầu ra cũ–mới trên đầu vào giống hệt nhau. Regression trở thành tấm lưới an toàn cho toàn bộ đợt nâng cấp.',
  },
  'star-04': {
    q: 'Kiểm chứng tiền ở tầng dữ liệu — core banking thẻ',
    a:
      'Tình huống: Trên hệ thống core banking thẻ, các tính năng mới cho phát hành thẻ và xử lý giao dịch đang được phát triển. Trong hệ thống thẻ, giao diện có thể trông hoàn hảo trong khi dữ liệu bên dưới lại sai.\n' +
      'Nhiệm vụ: Kiểm chứng các quy tắc xử lý được áp dụng đúng, không chỉ màn hình có phản hồi.\n' +
      'Hành động: Tôi test chủ yếu ở tầng API và database: gửi request qua Postman và SoapUI cho các luồng phát hành và giao dịch, rồi kiểm chứng bằng SQL số dư, bản ghi giao dịch và trạng thái. Trước khi test mỗi tính năng, tôi làm rõ quy tắc xử lý với product owner và developer, để kết quả kỳ vọng đến từ quy tắc nghiệp vụ, không phải giả định.\n' +
      'Kết quả: Những defect ở tầng dữ liệu đã bị bắt mà chỉ test giao diện sẽ bỏ sót. Dự án này xây dựng niềm tin của tôi rằng luồng tiền phải được kiểm chứng ngay nơi dữ liệu cư trú.\n' +
      'Dùng cho: API testing, database testing, luồng thanh toán, chiều sâu kỹ thuật, chú ý chi tiết.',
    short:
      'Ở core banking thẻ, tôi test phát hành và giao dịch ở tầng API và database — Postman và SoapUI để gửi request, SQL để kiểm chứng số dư, bản ghi và trạng thái — đồng thời làm rõ quy tắc xử lý với product owner trước. Trong hệ thống thẻ, giao diện có thể trông ổn trong khi dữ liệu sai; kiểm chứng bản ghi là phần then chốt.',
  },
  'star-05': {
    q: 'Nhất quán trên ba client, cùng AI — sàn hoạt động gia đình',
    a:
      'Tình huống: Sản phẩm hiện tại của tôi là sàn hai phía kết nối phụ huynh với các nhà cung cấp hoạt động tại địa phương: ứng dụng di động cho người dùng, dashboard web cho nhà cung cấp, và cổng quản trị. Cùng một lượt đặt lịch phải nhất quán trên cả ba.\n' +
      'Nhiệm vụ: Bao phủ tính nhất quán xuyên client và hành vi trên di động, đồng thời tăng tốc thiết kế test mà không hạ chất lượng.\n' +
      'Hành động: Tôi test các luồng đặt lịch cốt lõi trên thiết bị thật, gồm cả mạng chậm và gián đoạn, và kiểm chứng mọi thay đổi trạng thái trên app, dashboard và trang quản trị. Maestro bao phủ regression các luồng di động chính. Tôi ứng dụng Claude xuyên suốt vòng đời — phân tích yêu cầu, soạn test case, báo cáo defect — với nguyên tắc nghiêm ngặt: AI soạn thảo, tôi quyết định, và không gì AI tạo ra được vào bộ test khi chưa qua rà soát.\n' +
      'Kết quả: Rủi ro nhất quán được bao phủ đúng nơi người dùng thực sự cảm nhận, và AI mang lại tốc độ thật trong khi phán đoán vẫn nguyên vẹn. Đây là minh chứng hiện tại của tôi về testing cấp senior: tay nghề sâu, công cụ hiện đại, trách nhiệm rõ ràng.\n' +
      'Dùng cho: dự án hiện tại, AI trong testing, mobile testing, đổi mới, cập nhật kỹ năng.',
    short:
      'Tôi test một sàn hai phía trên app phụ huynh, dashboard nhà cung cấp và cổng quản trị, kiểm chứng tính nhất quán của lượt đặt lịch trên thiết bị thật và khi bị gián đoạn, với Maestro cho regression di động. Tôi dùng Claude xuyên suốt vòng đời cho phân tích và soạn thảo — nhưng AI soạn thảo, tôi quyết định. Tốc độ đi cùng phán đoán nguyên vẹn.',
  },
  'star-06': {
    q: 'Defect nằm giữa các service — microservices thương mại điện tử',
    a:
      'Tình huống: Một middleware thương mại điện tử kết nối ứng dụng web với hệ thống kho và vận chuyển dưới dạng microservices. Mỗi service đứng riêng có thể trông đúng trong khi toàn bộ luồng lại hỏng.\n' +
      'Nhiệm vụ: Kiểm chứng cả logic của từng service lẫn những cuộc trao đổi thật giữa các service.\n' +
      'Hành động: Trong isolation testing, tôi kiểm tra API của từng service một cách độc lập, thường stub các dependency, để kiểm chứng logic nhanh. Trong integration testing, tôi theo dõi đơn hàng thật từ đầu đến cuối: một đơn trên ứng dụng web phải tạo đúng yêu cầu giữ hàng ở kho và yêu cầu vận chuyển, với trường dữ liệu đúng và xử lý timeout đúng.\n' +
      'Kết quả: Những defect nghiêm trọng nhất xuất hiện ở tầng tích hợp — định dạng trường không khớp và hành vi timeout — đó là lý do tôi luôn thúc đẩy contract rõ ràng giữa các service. Hệ thống hỏng ở các mối nối; testing cấp senior nhìn vào đó trước.\n' +
      'Dùng cho: integration testing, API testing, tư duy hệ thống, dependency bên thứ ba.',
    short:
      'Ở hệ microservices thương mại điện tử kết nối web, kho và vận chuyển, tôi test từng service độc lập với stub, rồi test luồng đơn hàng thật từ đầu đến cuối. Những defect nghiêm trọng nằm giữa các service — trường dữ liệu không khớp và xử lý timeout. Hệ thống hỏng ở các mối nối; testing cấp senior nhìn vào đó trước.',
  },
};
