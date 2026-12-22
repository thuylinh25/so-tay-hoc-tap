// Bản tiếng Việt mock interview mi-61..mi-88 (ghép theo id với MOCK_ITEMS trong english-mock.ts).
export const MOCK_VI_3: Record<string, { q: string; a: string; short: string; followUps?: { question: string; answer: string }[] }> = {
  'mi-61': {
    q: 'Bạn kiểm thử tích hợp với bên thứ ba thế nào khi hệ thống đối tác không khả dụng?',
    a: 'Tôi tách rõ phần mình chứng minh được ngay với phần cần hệ thống đối tác thật. Bằng stub hoặc response giả lập, tôi kiểm chứng phía của mình: định dạng request, xử lý thành công, mã lỗi, timeout, response sai định dạng và cơ chế retry. Tôi kiểm thử theo contract — kiểu dữ liệu của các trường, dữ liệu bắt buộc, ý nghĩa của các trạng thái — vì defect tích hợp thường xuất phát từ việc hiểu sai contract. Khi môi trường đối tác sẵn sàng, tôi chạy một lượt end-to-end tập trung vào các kịch bản trọng yếu và đối soát dữ liệu giữa hai hệ thống. Với các tích hợp đại lý bảo hiểm và middleware microservices, cách tiếp cận theo lớp này giúp việc kiểm thử tiếp tục tiến triển thay vì bị chặn. Tôi luôn nói rõ phần nào đã được kiểm chứng trên hệ thống thật và phần nào chưa.',
    short: 'Tôi tách rõ phần chứng minh được ngay với phần cần đối tác thật. Bằng stub, tôi kiểm chứng phía của mình: định dạng request, mã lỗi, timeout, response sai định dạng, retry và chính contract. Khi đối tác sẵn sàng thì chạy end-to-end tập trung kèm đối soát. Tôi luôn nói rõ phần nào đã kiểm chứng trên hệ thống thật.',
  },
  'mi-62': {
    q: 'Bạn theo dõi những chỉ số chất lượng nào?',
    a: 'Tôi theo dõi những chỉ số phục vụ cho quyết định: defect lọt ra production và nguyên nhân gốc của chúng, defect đang mở theo mức severity và thời gian tồn tại, độ phủ yêu cầu có trọng số theo rủi ro, tỉ lệ pass và thời lượng chạy regression, và thời gian kiểm thử bị chặn. Tôi cẩn trọng với các chỉ số phù phiếm — số lượng test case thô hay tỉ lệ pass đơn thuần có thể trông xanh trong khi rủi ro thật đang tăng. Chỉ số phải trả lời được ba câu hỏi cho stakeholder: còn bao nhiêu rủi ro, rủi ro tập trung ở đâu, và chất lượng đang tốt lên hay xấu đi. Nếu một con số không làm thay đổi quyết định nào, tôi không báo cáo nó.',
    short: 'Những chỉ số phục vụ quyết định: defect lọt ra production và nguyên nhân gốc, defect đang mở theo severity và thời gian tồn tại, độ phủ có trọng số rủi ro, tỉ lệ pass và thời lượng regression, thời gian bị chặn. Tôi tránh chỉ số phù phiếm — tỉ lệ pass đơn thuần có thể trông xanh trong khi rủi ro thật đang tăng.',
  },
  'mi-63': {
    q: 'Sự cố production nghiêm trọng xảy ra. Vai trò của QA trong lúc xử lý sự cố là gì?',
    a: 'Trong lúc sự cố, QA là đối tác kiểm chứng nhanh và bình tĩnh: tái hiện lỗi để xác nhận phạm vi ảnh hưởng, hỗ trợ xác định người dùng và dữ liệu nào bị tác động, và kiểm chứng bản hotfix hoặc việc rollback trước và sau khi phát hành, bao gồm regression quanh phần sửa. Tôi lưu lại bằng chứng và dòng thời gian, vì buổi review sau sự cố sẽ cần sự thật chứ không phải trí nhớ. Sau đó, sự cố trở thành thiết kế kiểm thử: một test case regression, một charter exploratory, hoặc một kiểm tra giám sát để lần sau lỗi tương tự bị phát hiện sớm hơn. Hoảng loạn không giúp được ai; kiểm chứng chính xác dưới áp lực là kỹ năng của senior.',
    short: 'QA trở thành đối tác kiểm chứng nhanh và bình tĩnh: tái hiện để xác nhận phạm vi, xác định người dùng và dữ liệu bị ảnh hưởng, kiểm chứng hotfix hoặc rollback kèm regression quanh phần sửa, lưu bằng chứng và dòng thời gian. Sau đó sự cố trở thành thiết kế kiểm thử — một test case, một charter, một kiểm tra giám sát.',
  },
  'mi-64': {
    q: 'Một tester junior trong team của bạn liên tục bỏ sót defect. Bạn xử lý thế nào?',
    a: 'Riêng tư và cụ thể. Tôi cùng xem lại các defect bị bỏ sót và tìm ra mẫu chung: thiết kế test yếu, hiểu biết nghiệp vụ nông, làm vội, hay yêu cầu chưa rõ mà không ai escalate? Rồi chúng tôi sửa nguyên nhân — pair cùng nhau trong các phiên exploratory, review test case trước khi thực thi, checklist cho các khu vực rủi ro, và tăng dần quyền sở hữu khi chất lượng cải thiện. Tôi đặt kỳ vọng rõ ràng và theo dõi tiếp, vì sự tử tế mà không có tiêu chuẩn thì không giúp được cả con người lẫn sản phẩm. Ai cũng bỏ sót defect; công việc của senior là xây dựng thói quen và lưới an toàn để việc bỏ sót trở nên hiếm và được nhìn thấy sớm.',
    short: 'Riêng tư và cụ thể: cùng xem lại defect bị bỏ sót, tìm mẫu chung — thiết kế test, hiểu biết nghiệp vụ, làm vội, câu hỏi chưa được hỏi — rồi sửa nguyên nhân bằng pairing, review test case, checklist, tăng dần quyền sở hữu. Kỳ vọng rõ ràng kèm theo dõi. Tử tế mà không có tiêu chuẩn thì không giúp được cả con người lẫn sản phẩm.',
  },
  'mi-65': {
    q: 'Vì sao bạn muốn gia nhập công ty của chúng tôi?',
    a: 'Tôi tìm ba điều: một sản phẩm mà chất lượng thực sự quan trọng với người dùng, một team coi QA là đối tác trong khâu lập kế hoạch chứ không phải chốt kiểm tra cuối cùng, và không gian để phát triển tới mức sở hữu chiến lược chất lượng. Từ những gì tôi thấy về sản phẩm của quý công ty và cách vị trí này được mô tả, cả ba điều dường như đều hiện diện. Nền tảng của tôi trải qua ngân hàng, y tế, chính phủ và marketplace nên tôi bắt nhịp với lĩnh vực mới rất nhanh, và tôi sẽ mang sự đa dạng đó tới đây. Tôi chọn vai trò tiếp theo một cách cẩn thận, vì tôi muốn ở lại và xây dựng điều gì đó, chứ không nhảy việc.',
    short: 'Tôi tìm một sản phẩm mà chất lượng quan trọng với người dùng, một team coi QA là đối tác lập kế hoạch, và không gian phát triển tới sở hữu chiến lược chất lượng. Từ sản phẩm của quý công ty và mô tả vị trí này, cả ba điều dường như đều có. Tôi chọn lựa cẩn thận — tôi muốn ở lại và xây dựng, chứ không nhảy việc.',
  },
  'mi-66': {
    q: 'Kỳ vọng lương của bạn là bao nhiêu?',
    a: 'Tôi đã nghiên cứu khung lương thị trường cho một Senior Tester với kinh nghiệm và chứng chỉ của mình, và tôi kỳ vọng một gói đãi ngộ tương xứng với khung đó cũng như với phạm vi của vị trí này — sở hữu chất lượng cho một mảng sản phẩm chứ không chỉ thực thi kiểm thử. Tôi cân nhắc tổng gói: lương cơ bản, phúc lợi và cơ hội phát triển. Tôi linh hoạt trong giới hạn hợp lý cho một vai trò phù hợp, và tôi muốn thống nhất giá trị của vai trò trước rồi mới chốt con số công bằng cho cả hai phía. Nếu quý công ty chia sẻ khung ngân sách, tôi có thể nói thật liệu chúng ta có đang cùng hướng hay không.',
    short: 'Tôi đã nghiên cứu khung lương thị trường cho Senior Tester với kinh nghiệm và chứng chỉ của mình, và kỳ vọng gói đãi ngộ tương xứng với khung đó và phạm vi sở hữu của vị trí này. Tôi cân nhắc tổng gói và linh hoạt trong giới hạn hợp lý cho vai trò phù hợp.',
    followUps: [
      {
        question: 'Lương hiện tại của bạn là bao nhiêu?',
        answer: 'Tôi muốn neo vào giá trị và phạm vi của vị trí này cùng khung lương thị trường cho nó, vì cấu trúc gói đãi ngộ giữa các công ty khác nhau. Nếu quý công ty chia sẻ khung ngân sách, tôi sẽ nói thật liệu chúng ta có cùng hướng hay không — như vậy tiết kiệm thời gian cho cả hai phía.',
      },
      {
        question: 'Kỳ vọng của bạn có linh hoạt không?',
        answer: 'Trong giới hạn hợp lý thì có — tôi cân nhắc tổng gói, phạm vi sở hữu và cơ hội phát triển, không chỉ lương cơ bản. Với vai trò phù hợp tôi thực tế, miễn là tổng gói công bằng cho một vị trí senior.',
      },
    ],
  },
  'mi-67': {
    q: 'Bạn áp dụng kiểm thử dựa trên rủi ro (risk-based testing) trong thực tế thế nào? Hãy cho một ví dụ thật.',
    a: 'Kiểm thử dựa trên rủi ro nghĩa là tôi phân bổ độ sâu kiểm thử theo rủi ro — khả năng xảy ra lỗi nhân với mức thiệt hại nó gây ra — thay vì trải đều nỗ lực cho mọi thứ. Tôi xác định các khu vực rủi ro từ yêu cầu, lịch sử thay đổi và defect, cùng tác động nghiệp vụ; kiểm thử sâu nhất và sớm nhất ở rủi ro cao nhất; và liên tục cập nhật bức tranh khi có thêm bằng chứng. Một ví dụ thật: trong một dự án ERP, module ví tiền xử lý tiền của công ty và thay thế quy trình Excel thủ công. Tôi đánh giá tính toàn vẹn dữ liệu là rủi ro hàng đầu — số dư sai là lỗi âm thầm, liên quan đến tiền và khó đảo ngược — nên ngoài kiểm thử màn hình, tôi thiết kế các kiểm tra đối soát bằng SQL: mọi số dư phải bằng tổng các giao dịch của nó, và mọi khoản ghi nợ cần khoản ghi có tương ứng. Những kiểm tra đó phát hiện các chênh lệch mà giao diện không bao giờ hiển thị, và chúng tôi ưu tiên sửa theo tác động tài chính. Tôi áp dụng cùng tư duy ở nơi khác: bản ghi giao dịch trong core banking được kiểm chứng sâu ở tầng API và database, còn đợt nâng cấp hệ thống y tế được regression nặng vì lỗi ở đó có thể ảnh hưởng kết quả của bệnh nhân. Rủi ro quyết định giờ làm việc của tôi đi đâu.',
    short: 'Tôi phân bổ độ sâu kiểm thử theo rủi ro — khả năng xảy ra nhân với thiệt hại — thay vì trải đều. Với ví tiền ERP, tính toàn vẹn dữ liệu là rủi ro hàng đầu: âm thầm, liên quan đến tiền, khó đảo ngược. Nên tôi xây các kiểm tra đối soát SQL phát hiện chênh lệch mà giao diện không hiển thị, và việc sửa được ưu tiên theo tác động tài chính. Rủi ro quyết định giờ làm việc của tôi đi đâu.',
    followUps: [
      {
        question: 'Trong thực tế bạn đánh giá khả năng xảy ra và tác động thế nào?',
        answer: 'Khả năng xảy ra dựa trên bằng chứng: quy mô thay đổi, độ phức tạp của code, lịch sử defect của khu vực đó, và mức độ mới của tích hợp. Tác động dựa trên nghiệp vụ: người dùng bị ảnh hưởng, tiền hoặc dữ liệu liên quan, rủi ro pháp lý, và lỗi có đảo ngược được hay không. Tôi chấm đơn giản — cao, trung bình, thấp — vì độ chính xác giả tạo không giúp được ai; thứ hạng mới là thứ quyết định độ sâu kiểm thử đi đâu.',
      },
      {
        question: 'Ai cùng bạn quyết định các rủi ro?',
        answer: 'Đó là việc chung. Tôi mang bằng chứng defect, thay đổi và góc nhìn kiểm thử; product owner mang tác động nghiệp vụ; developer mang tính dễ vỡ về kỹ thuật. Chúng tôi thống nhất các rủi ro hàng đầu cùng nhau, để quyết định về độ phủ thuộc về cả team — và nếu một rủi ro cao không được kiểm thử, đó là quyết định nghiệp vụ có văn bản, chứ không phải sơ suất của QA.',
      },
    ],
  },
  'mi-68': {
    q: 'Bạn sẽ làm gì trong 30, 60 và 90 ngày đầu tiên?',
    a: 'Trong 30 ngày đầu tôi học: sản phẩm với tư cách người dùng, các quy tắc nghiệp vụ, quy trình của team, và nơi defect cùng phàn nàn của người dùng tập trung. Tôi kiểm thử công việc thật ngay từ tuần đầu, nhưng chưa thiết kế lại bất cứ điều gì. Tới 60 ngày, tôi sở hữu kiểm thử cho khu vực của mình từ đầu đến cuối — thiết kế test, lõi regression, triage defect, và một báo cáo chất lượng mà stakeholder tin tưởng — đồng thời xác định các rủi ro chất lượng hàng đầu bằng bằng chứng. Tới 90 ngày, tôi mang đến cải tiến: automation giá trị cao nhất, các khoảng trống quy trình được lấp, và một cách tiếp cận kiểm thử mà team đã thống nhất. Tác động của senior không nằm ở tốc độ đưa ý kiến; nó là ngữ cảnh tích lũy được biến thành quyền sở hữu.',
    short: '30 ngày đầu: học sản phẩm, nghiệp vụ và nơi defect tập trung, đồng thời kiểm thử công việc thật. Tới 60: sở hữu kiểm thử khu vực của mình — thiết kế, regression, triage, báo cáo chất lượng đáng tin. Tới 90: mang cải tiến — automation giá trị cao nhất, lấp khoảng trống quy trình, cách tiếp cận kiểm thử đã thống nhất.',
  },
  'mi-69': {
    q: 'Test strategy và test plan khác nhau thế nào?',
    a: 'Test strategy là cách tiếp cận dài hạn cho một sản phẩm hoặc tổ chức: chúng ta nghĩ về rủi ro thế nào, dùng những cấp độ và loại kiểm thử nào, tự động hóa cái gì, tiêu chí vào và ra (entry/exit criteria), và chất lượng được báo cáo ra sao. Test plan áp dụng strategy đó cho một release hoặc dự án cụ thể: phạm vi, lịch trình, nguồn lực, dữ liệu và môi trường kiểm thử, cùng các rủi ro của chu kỳ này. Đào tạo ISTQB Test Manager của tôi đã hệ thống hóa sự phân biệt này. Trong thực tế, team gặp khó khi viết plan mà không có strategy — mỗi release bắt đầu lại từ số không — hoặc có strategy mà không ai chuyển thành plan. Một senior tester kết nối cả hai.',
    short: 'Strategy là cách tiếp cận dài hạn: tư duy rủi ro, các cấp độ kiểm thử, định hướng automation, tiêu chí vào/ra, báo cáo chất lượng. Plan áp dụng nó cho một release: phạm vi, lịch trình, nguồn lực, dữ liệu, môi trường. Team gặp khó khi có plan mà không có strategy, hoặc strategy không bao giờ thành plan. Senior kết nối cả hai.',
  },
  'mi-70': {
    q: 'Bạn đặt tiêu chí vào và ra (entry/exit criteria) cho kiểm thử thế nào?',
    a: 'Tiêu chí vào bảo vệ thời gian kiểm thử: yêu cầu đã được review, môi trường và dữ liệu kiểm thử sẵn sàng, và bản build vượt qua smoke test trên các luồng chính — nếu không, QA trở thành người đầu tiên phát hiện build không khởi động được. Tiêu chí ra bảo vệ release: các test đã lên kế hoạch được thực thi, không còn defect critical hoặc high đang mở mà không có chấp nhận rủi ro bằng văn bản, regression đạt, và độ phủ các khu vực rủi ro cao hoàn tất. Ngưỡng cụ thể tùy thuộc rủi ro của sản phẩm — hệ thống tiền tệ nghiêm ngặt hơn một trang marketing. Tiêu chí không phải thủ tục hành chính; chúng là thỏa thuận ngăn chất lượng bị đem ra thương lượng dưới áp lực deadline.',
    short: 'Vào: yêu cầu đã review, môi trường và dữ liệu sẵn sàng, build đạt smoke trên luồng chính. Ra: test đã lên kế hoạch được thực thi, không còn defect critical/high đang mở mà không có chấp nhận rủi ro bằng văn bản, regression đạt, độ phủ rủi ro cao hoàn tất. Tiêu chí ngăn chất lượng bị thương lượng dưới áp lực deadline.',
  },
  'mi-71': {
    q: 'Bạn review yêu cầu và thiết kế thế nào — kiểm thử tĩnh (static testing)?',
    a: 'Tôi đọc yêu cầu để tìm cái còn thiếu, không chỉ cái sai: những từ mơ hồ như "nhanh" hay "phù hợp", quy tắc nghiệp vụ chưa được nói ra, xử lý lỗi còn thiếu, và tiêu chí chấp nhận mà không ai kiểm thử được. Tôi kiểm tra tính nhất quán giữa tài liệu, màn hình và contract API, và đặt câu hỏi trong buổi refinement khi câu trả lời còn rẻ. Nền tảng phân tích nghiệp vụ giúp tôi review quy trình đằng sau yêu cầu, không chỉ văn bản. Mọi điểm mơ hồ tôi bắt được khi review là một defect không bao giờ bị code ra — kiểm thử tĩnh là hoạt động kiểm thử mang lại hiệu quả cao nhất mà tôi làm, và nó không tốn chút môi trường nào.',
    short: 'Tôi đọc yêu cầu để tìm cái còn thiếu: từ mơ hồ, quy tắc chưa nói ra, xử lý lỗi còn thiếu, tiêu chí chấp nhận không kiểm thử được — và kiểm tra nhất quán giữa tài liệu, màn hình, contract API. Câu hỏi đặt trong refinement là defect không bao giờ bị code ra. Đó là kiểm thử hiệu quả cao nhất tôi làm.',
  },
  'mi-72': {
    q: 'Bạn sẽ kiểm thử một tính năng tìm kiếm thế nào?',
    a: 'Tôi bắt đầu với độ liên quan và tính đúng đắn: khớp chính xác, khớp một phần, từ đồng nghĩa, tiếng Việt có dấu và không dấu, lỗi gõ sai, và kết quả rỗng kèm thông báo hữu ích. Sau đó là tổ hợp bộ lọc và sắp xếp, phân trang, và hiệu năng với tập kết quả lớn. Tôi kiểm tra đầu vào biên — truy vấn rất dài, ký tự đặc biệt, nỗ lực injection — và tính nhất quán: mục mới tạo phải tìm thấy được, mục đã xóa phải biến mất. Trên một marketplace, tìm kiếm là cửa chính, nên tôi cũng kiểm thử như một người dùng: phụ huynh có tìm được lớp học phù hợp gần nhà trong vòng một phút không? Đúng chức năng cộng với khả dụng thật.',
    short: 'Độ liên quan trước: khớp chính xác, khớp một phần, từ đồng nghĩa, tiếng Việt có dấu và không dấu, gõ sai, kết quả rỗng hữu ích. Sau đó bộ lọc, sắp xếp, phân trang, hiệu năng, đầu vào biên và injection. Cả tính nhất quán: mục mới tìm thấy được, mục đã xóa biến mất. Và khả dụng: phụ huynh có tìm được lớp gần nhà trong một phút không?',
  },
  'mi-73': {
    q: 'Bạn kiểm thử migration dữ liệu thế nào?',
    a: 'Kiểm thử migration là đối soát ở quy mô lớn. Tôi kiểm chứng số lượng bản ghi giữa nguồn và đích, ánh xạ từng trường trên mẫu — đặc biệt là ngày tháng, trạng thái, số tiền và mã hóa văn bản — và các quan hệ còn nguyên vẹn: không bản ghi mồ côi, không tham chiếu gãy. Tôi kiểm tra dữ liệu biên một cách chủ đích: giá trị null, trùng lặp, bản ghi rất cũ, và các giá trị nằm ngoài quy tắc hiện tại, vì dữ liệu legacy luôn chứa bất ngờ. Trong đợt nâng cấp y tế từ hệ thống 20 năm tuổi lên cloud, hành vi cũ thực chất là đặc tả, nên so sánh đầu ra cũ và mới trên cùng đầu vào là trọng tâm. Migration hoàn thành khi dữ liệu chứng minh được, chứ không phải khi script chạy xong.',
    short: 'Đối soát ở quy mô lớn: số lượng bản ghi nguồn so với đích, mẫu ánh xạ trường — ngày tháng, trạng thái, số tiền, mã hóa — quan hệ nguyên vẹn, không mồ côi. Dữ liệu biên một cách chủ đích: null, trùng lặp, bản ghi cổ. Trong đợt nâng cấp y tế lên cloud, so sánh đầu ra cũ và mới trên đầu vào giống hệt là trọng tâm. Migration xong khi dữ liệu chứng minh được.',
  },
  'mi-74': {
    q: 'Bạn làm việc với pipeline CI/CD với vai trò tester thế nào?',
    a: 'Tôi coi pipeline là các cổng chất lượng, không chỉ là hệ thống ống dẫn triển khai. Kiểm tra nhanh chạy trên mỗi commit — smoke và kiểm tra contract API — và regression đầy đủ hơn chạy trước release, với kết quả hiển thị cho cả team. Với vai trò manual tester, công việc của tôi là quyết định kiểm tra nào thuộc cổng nào, giữ các bộ automation đáng tin cậy, và điều tra thất bại thay vì để mọi người phớt lờ build đỏ. Một pipeline mà ai cũng phớt lờ còn tệ hơn không có. Kết hợp với feature flag và kiểm chứng trên production, CI/CD rút ngắn khoảng cách giữa lúc defect được đưa vào và lúc bị phát hiện — đó chính là mục đích.',
    short: 'Pipeline là các cổng chất lượng: kiểm tra smoke và contract API nhanh trên mỗi commit, regression đầy đủ hơn trước release, kết quả hiển thị cho mọi người. Vai trò của tôi là quyết định kiểm tra nào thuộc cổng nào và giữ các bộ test đáng tin — pipeline mà ai cũng phớt lờ còn tệ hơn không có.',
  },
  'mi-75': {
    q: 'Automated test của bạn bị flaky — lúc pass lúc fail. Bạn làm gì?',
    a: 'Test flaky phá hủy niềm tin vào toàn bộ bộ test, nên tôi coi chúng là defect của hệ thống kiểm thử. Trước tiên tôi phân loại nguyên nhân: timing và đồng bộ hóa, dữ liệu kiểm thử không ổn định, vấn đề môi trường, hoặc một bug sản phẩm chập chờn thật — trường hợp cuối là một phát hiện, không phải phiền toái. Tôi cách ly test flaky để pipeline vẫn có ý nghĩa, sửa nguyên nhân gốc, rồi mới đưa nó trở lại. Tôi không bao giờ chỉ chạy lại đến khi xanh rồi bỏ qua; điều đó huấn luyện team phớt lờ thất bại, kể cả thất bại thật. Một bộ test nhỏ mà mọi người tin tưởng tốt hơn một bộ test lớn mà ai cũng xem thường.',
    short: 'Test flaky là defect của hệ thống kiểm thử. Phân loại nguyên nhân — timing, dữ liệu, môi trường, hoặc bug sản phẩm chập chờn thật — cách ly, sửa nguyên nhân gốc, rồi khôi phục. Không bao giờ chạy lại đến khi xanh; điều đó huấn luyện mọi người phớt lờ thất bại, kể cả thất bại thật.',
  },
  'mi-76': {
    q: 'Bạn đón nhận phê bình về việc kiểm thử của mình thế nào?',
    a: 'Tôi tách tín hiệu hữu ích khỏi giọng điệu. Nếu developer hoặc stakeholder nói kiểm thử của tôi bỏ sót điều gì đó hoặc báo cáo của tôi chưa rõ, tôi xem bằng chứng trước — thường họ đúng về một khoảng trống tôi có thể lấp. Tôi hỏi họ cần gì mà chưa nhận được, và tôi điều chỉnh: bằng chứng tốt hơn trong báo cáo, cảnh báo rủi ro sớm hơn, độ phủ sâu hơn ở một khu vực. Nơi tôi không đồng ý, tôi giải thích lý lẽ bằng dữ liệu, một cách bình tĩnh. Kiểm thử là nghề của phản hồi; một senior tester không nhận được phản hồi thì không thể đưa phản hồi một cách đáng tin. Tôi thà cải thiện một cách rõ ràng còn hơn phòng thủ hoàn hảo.',
    short: 'Tôi tách tín hiệu khỏi giọng điệu và kiểm tra bằng chứng — thường họ đúng về một khoảng trống tôi lấp được. Tôi hỏi họ cần gì và điều chỉnh: bằng chứng tốt hơn, cảnh báo sớm hơn, độ phủ sâu hơn. Nơi không đồng ý, tôi giải thích bằng dữ liệu, bình tĩnh. Tester không nhận được phản hồi thì không thể đưa phản hồi đáng tin.',
  },
  'mi-77': {
    q: 'Quản lý trước đây của bạn sẽ nói gì về bạn?',
    a: 'Rằng tôi đáng tin để giao quyền sở hữu. Tôi được giao toàn bộ trách nhiệm kiểm thử — và phân tích nghiệp vụ — cho một sản phẩm chính phủ, bao gồm demo với stakeholder và hỗ trợ người dùng cuối, vì đánh giá chất lượng của tôi trung thực và báo cáo rõ ràng. Tôi nghĩ họ cũng sẽ nhắc rằng tôi không ngừng phát triển: chứng chỉ, automation, kiểm thử có hỗ trợ AI, và một sản phẩm cá nhân tôi duy trì ngoài giờ làm. Và rằng tôi nêu rủi ro sớm thay vì báo bất ngờ muộn. Nếu quý công ty gọi cho họ, tôi tin quý công ty sẽ nghe rằng giao cho tôi một mảng sản phẩm nghĩa là chất lượng của nó thực sự được chăm lo.',
    short: 'Rằng tôi đáng tin để giao quyền sở hữu — tôi được giao toàn bộ trách nhiệm kiểm thử và BA cho một sản phẩm chính phủ, gồm demo và hỗ trợ người dùng, vì đánh giá trung thực và báo cáo rõ ràng. Tôi nêu rủi ro sớm và không ngừng phát triển: chứng chỉ, automation, kiểm thử có hỗ trợ AI.',
  },
  'mi-78': {
    q: 'Bạn đo lường hiệu quả của chính mình với vai trò tester thế nào?',
    a: 'Không phải bằng số bug tôi log — điều đó khuyến khích báo cáo ồn ào. Tôi nhìn vào kết quả: defect lọt ra production từ khu vực tôi sở hữu ít đến đâu, rủi ro được phát hiện sớm nhờ câu hỏi của tôi đến mức nào, stakeholder có tin đánh giá release của tôi không, và regression có nhanh hơn, đáng tin hơn theo thời gian không. Tôi cũng tính cả tầm ảnh hưởng: yêu cầu được cải thiện trước khi code, developer giờ tự kiểm thử các trường hợp biên của mình vì chúng tôi đã pair với nhau. Hiệu quả của senior tester thể hiện ở xu hướng chất lượng của sản phẩm và thói quen của team, không phải số bug cá nhân.',
    short: 'Không bằng số bug. Tôi đo kết quả: defect lọt ra từ khu vực tôi sở hữu, rủi ro phát hiện sớm, niềm tin của stakeholder vào đánh giá release của tôi, và regression nhanh hơn, đáng tin hơn. Hiệu quả của senior thể hiện ở xu hướng chất lượng của sản phẩm và thói quen của team.',
  },
  'mi-79': {
    q: 'Bạn đã dùng những công cụ kiểm thử nào?',
    a: 'Cho kiểm thử API: Postman để khám phá và tổ chức collection, SoapUI cho các dịch vụ SOAP trong ngân hàng, và Swagger cho tài liệu API. Cho database: SQL Server, Oracle SQL Developer và DBeaver — tôi viết SQL hằng ngày để kiểm chứng và đối soát. Cho theo dõi defect và dự án: Jira và Redmine, với Confluence cho tài liệu. Cho automation: Playwright cho web và Maestro cho luồng mobile. Và gần đây là Claude như trợ lý AI xuyên suốt vòng đời, luôn với sự rà soát của tôi. Công cụ thay đổi theo dự án; thứ chuyển giao được là tư duy kiểm thử đằng sau chúng, và tôi học công cụ mới nhanh.',
    short: 'Postman và SoapUI cho API, Swagger cho tài liệu; SQL Server, Oracle và DBeaver cho database; Jira và Redmine cho defect, Confluence cho tài liệu; Playwright cho automation web, Maestro cho mobile; Claude làm trợ lý AI với sự rà soát của tôi. Công cụ thay đổi — tư duy kiểm thử thì chuyển giao được.',
  },
  'mi-80': {
    q: 'Severity và priority khác nhau thế nào? Hãy cho một ví dụ.',
    a: 'Severity là tác động kỹ thuật của defect; priority là mức khẩn cấp về nghiệp vụ của việc sửa nó. Chúng thường đi cùng nhau, nhưng không phải luôn luôn. Một lỗi crash trong báo cáo admin dùng mỗi tháng một lần có severity cao, priority thấp hơn. Logo công ty sai trên trang chủ có severity thấp nhưng priority cao, vì mọi khách hàng đều thấy. Trong triage, tôi đánh giá severity từ bằng chứng và giúp product owner đặt priority dựa trên tác động người dùng và nghiệp vụ — trong dự án ví tiền, chênh lệch số dư âm thầm vừa là severity critical vừa là priority cao nhất vì dữ liệu tiền bị sai. Nhầm lẫn hai khái niệm này dẫn đến sửa bug ồn ào thay vì bug nguy hiểm.',
    short: 'Severity là tác động kỹ thuật; priority là mức khẩn cấp nghiệp vụ. Crash trong báo cáo admin hằng tháng là severity cao, priority thấp hơn. Logo trang chủ sai là severity thấp, priority cao — mọi khách hàng đều thấy. Trong triage tôi đánh giá severity từ bằng chứng và giúp đặt priority theo tác động người dùng và nghiệp vụ.',
  },
  'mi-81': {
    q: 'Bạn sẽ kiểm thử tính năng đăng nhập thế nào?',
    a: 'Ngoài thông tin đăng nhập hợp lệ và không hợp lệ, tôi kiểm thử hành vi bảo mật: khóa tài khoản hoặc giới hạn tốc độ sau nhiều lần thất bại, hết hạn phiên, đăng xuất vô hiệu hóa phiên ở mọi nơi, và luồng đặt lại mật khẩu — token hết hạn, dùng một lần, và không rò rỉ thông tin tài khoản trong response. Tôi kiểm tra phân quyền theo vai trò sau đăng nhập, hành vi ghi nhớ đăng nhập, phiên đồng thời, và thông báo lỗi giúp người dùng mà không giúp kẻ tấn công. Tôi cũng kiểm thử các biên: trường trống, đầu vào rất dài, nỗ lực injection, và đăng nhập trên mạng chậm. Với hệ thống xử lý tiền hoặc hồ sơ pháp lý, xác thực là cửa chính dẫn tới dữ liệu nhạy cảm, nên tôi kiểm thử nó như một cửa chính.',
    short: 'Ngoài thông tin hợp lệ và không hợp lệ: khóa sau nhiều lần thất bại, hết hạn phiên, đăng xuất vô hiệu hóa phiên, token đặt lại mật khẩu hết hạn và dùng một lần, phân quyền sau đăng nhập, ghi nhớ đăng nhập, phiên đồng thời, và thông báo lỗi giúp người dùng mà không giúp kẻ tấn công. Xác thực bảo vệ dữ liệu nhạy cảm, nên tôi kiểm thử nó như cửa chính.',
  },
  'mi-82': {
    q: 'Bạn sẽ kiểm thử tính năng tải tệp lên thế nào?',
    a: 'Tôi kiểm thử các biên trước: dung lượng tối đa, tệp 0 byte, loại tệp không được hỗ trợ và loại tệp ngụy trang — một tệp thực thi đổi tên thành ảnh phải bị từ chối — và tên tệp rất dài hoặc chứa ký tự đặc biệt. Sau đó là trải nghiệm: chỉ báo tiến trình, hủy và thử lại, hành vi khi mạng rớt giữa chừng, và tải trùng lặp. Tôi kiểm chứng kết quả, không chỉ thông báo thành công: tệp đã lưu mở đúng, metadata đúng, và quyền truy cập được thực thi để một người dùng không thể lấy tệp của người khác bằng cách đoán URL. Tính năng tải tệp là rủi ro bảo mật và toàn vẹn dữ liệu kinh điển, nên tôi đối xử với nó bằng sự nghi ngờ như với luồng tiền.',
    short: 'Các biên trước: dung lượng tối đa, 0 byte, loại tệp ngụy trang — tệp thực thi đổi tên thành ảnh phải bị từ chối — tên tệp dài. Sau đó tiến trình, hủy, thử lại, rớt mạng, trùng lặp. Cuối cùng kiểm chứng tệp đã lưu, metadata và quyền để người dùng không lấy được tệp của người khác bằng cách đoán URL.',
  },
  'mi-83': {
    q: 'Bạn sẽ kiểm thử thông báo — push, email và trong ứng dụng — thế nào?',
    a: 'Tôi kiểm chứng đúng sự kiện kích hoạt đúng thông báo tới đúng người, đúng một lần — trùng lặp và thiếu thông báo là các lỗi kinh điển. Tôi kiểm tra tính đúng đắn của nội dung: tên, số tiền, thời gian, và deep link dẫn tới đúng màn hình. Sau đó là cài đặt: từ chối nhận được tôn trọng, giờ yên tĩnh, tùy chọn theo kênh, và hành vi khi ứng dụng bị tắt hoặc thiết bị ngoại tuyến — thông báo nên đến nơi hoặc hết hạn một cách êm đẹp, không dồn ứ. Trên marketplace, xác nhận đặt lịch gửi cho phụ huynh và nhà cung cấp phải khớp trạng thái thật của lịch đặt; một thông báo mâu thuẫn với dữ liệu phá hủy niềm tin nhanh hơn là không có thông báo nào.',
    short: 'Đúng sự kiện, đúng người, đúng một lần — trùng lặp và thiếu là lỗi kinh điển. Nội dung đúng và deep link đúng, từ chối nhận và giờ yên tĩnh được tôn trọng, hành vi êm đẹp khi ngoại tuyến hoặc ứng dụng bị tắt. Trên marketplace, xác nhận cho phụ huynh và nhà cung cấp phải khớp trạng thái thật của lịch đặt.',
  },
  'mi-84': {
    q: 'Bạn kiểm thử tính năng AI hoặc chatbot thế nào, khi đầu ra không xác định?',
    a: 'Bạn không thể khẳng định câu trả lời chính xác, nên thay vào đó bạn kiểm thử thuộc tính và ranh giới: phản hồi đúng chủ đề, từ chối hoặc chuyển cấp phù hợp, không bao giờ bịa giá, chính sách hay dữ liệu cá nhân, và xử lý đầu vào mơ hồ hoặc thù địch một cách an toàn. Tôi xây một bộ prompt đại diện và đối kháng, chạy chúng lặp lại, và đánh giá tỉ lệ đạt thay vì từng lần chạy đơn lẻ. Tôi kiểm tra các đường dự phòng — độ tin cậy thấp nên chuyển cho con người hoặc mặc định an toàn — và kiểm chứng hệ thống xung quanh một cách xác định: logging, quyền, truy cập dữ liệu. Dùng AI hằng ngày trong chính việc kiểm thử của mình dạy tôi cả sức mạnh của nó lẫn việc nó có thể sai một cách tự tin ra sao; kiểm thử tính năng AI nghĩa là thiết kế cho điều đó.',
    short: 'Không khẳng định được câu trả lời chính xác, nên kiểm thử thuộc tính và ranh giới: đúng chủ đề, từ chối an toàn, không bao giờ bịa giá, chính sách hay dữ liệu cá nhân. Bộ prompt đại diện và đối kháng, đánh giá theo tỉ lệ đạt qua nhiều lần chạy. Độ tin cậy thấp phải dự phòng an toàn, và logging, quyền, truy cập dữ liệu được kiểm chứng xác định.',
  },
  'mi-85': {
    q: 'Bạn cộng tác hiệu quả trong team remote hoặc phân tán thế nào?',
    a: 'Làm việc remote nâng giá của sự mơ hồ, nên tôi viết mọi thứ ra: báo cáo defect tái hiện được mà không cần gọi điện, trạng thái chất lượng nêu rủi ro rõ ràng, và quyết định được ghi lại nơi mọi người tìm thấy. Tôi chủ động chồng giờ làm việc cho triage và refinement, nơi thảo luận trực tiếp ngăn hiểu lầm, và dùng cập nhật bất đồng bộ cho trạng thái để không ai phải chờ tôi. Tôi cũng demo và chia sẻ phát hiện một cách chủ động thay vì giả định mọi người đã thấy cập nhật ticket. Những thói quen này giống chính kiểm thử tốt: bằng chứng rõ ràng, tín hiệu sớm, không bất ngờ.',
    short: 'Remote nâng giá của sự mơ hồ, nên tôi viết mọi thứ ra: báo cáo defect tái hiện được, trạng thái rủi ro bằng ngôn ngữ rõ ràng, quyết định được ghi lại. Tôi chồng giờ cho triage và refinement, dùng cập nhật bất đồng bộ cho trạng thái, và demo phát hiện chủ động. Bằng chứng rõ ràng, tín hiệu sớm, không bất ngờ.',
  },
  'mi-86': {
    q: 'Bằng cấp của bạn là ngôn ngữ Ả Rập — bạn chuyển sang kiểm thử phần mềm thế nào?',
    a: 'Bằng đầu tiên của tôi là ngôn ngữ Ả Rập, và nó cho tôi hai điều tôi vẫn dùng hằng ngày: giao tiếp chính xác và sự thoải mái khi học các hệ quy tắc phức tạp. Tôi khám phá kiểm thử, đào tạo bài bản qua một chương trình kiểm thử và một học viện automation, rồi chứng minh cam kết bằng năm năm thực hành và ba chứng chỉ ISTQB Advanced cộng một CCBA. Kiểm thử hóa ra hợp với cách tôi tư duy: ngôn ngữ dạy tôi rằng khác biệt nhỏ thay đổi ý nghĩa — trong phần mềm, khác biệt nhỏ thay đổi hành vi, và tìm ra chúng là công việc của tôi. Đây không phải đường vòng; đây là sự nghiệp của tôi, được xây dựng có chủ đích.',
    short: 'Bằng tiếng Ả Rập cho tôi giao tiếp chính xác và sự thoải mái với hệ quy tắc phức tạp. Tôi đào tạo bài bản về kiểm thử và automation, rồi chứng minh cam kết bằng năm năm thực hành, ba chứng chỉ ISTQB Advanced và một CCBA. Ngôn ngữ dạy tôi khác biệt nhỏ thay đổi ý nghĩa; trong phần mềm, khác biệt nhỏ thay đổi hành vi — tìm ra chúng là công việc của tôi.',
  },
  'mi-87': {
    q: 'Bạn đã thay đổi công ty và lĩnh vực vài lần. Vì sao?',
    a: 'Mỗi lần chuyển đều thêm một lĩnh vực và một lớp trách nhiệm: middleware thương mại điện tử, rồi core banking, bảo hiểm, ERP và y tế tại một công ty phần mềm lớn trong hơn hai năm, rồi sở hữu kiểm thử và phân tích nghiệp vụ cho một cổng chính phủ, và giờ là marketplace cho người tiêu dùng. Tôi không chuyển vì sự mới lạ; tôi chuyển khi đường cong học tập phẳng dần và một vai trò mang lại quyền sở hữu rộng hơn. Mẫu hình cần chú ý là phạm vi tăng lên mỗi lần — từ thực thi kiểm thử, tới chiều sâu API và database, tới sở hữu chất lượng từ đầu đến cuối. Giờ tôi tìm một vai trò senior để ở lại và xây dựng.',
    short: 'Mỗi lần chuyển thêm một lĩnh vực và trách nhiệm: thương mại điện tử, rồi ngân hàng, bảo hiểm, ERP và y tế trong hơn hai năm, rồi sở hữu kiểm thử và BA cho cổng chính phủ, giờ là marketplace. Tôi chuyển khi học tập phẳng dần và phạm vi mở rộng — từ thực thi kiểm thử tới sở hữu chất lượng từ đầu đến cuối. Giờ tôi muốn một vai trò senior để ở lại và xây dựng.',
  },
  'mi-88': {
    q: 'Hãy kể về một lần bạn thất bại.',
    a: 'Hồi đầu sự nghiệp tôi tin giao diện quá nhiều: nếu màn hình trông đúng, tôi chuyển tiếp. Công việc đối soát ví tiền phơi bày thất bại đó trong cách tiếp cận của tôi — số dư trông hợp lý trong khi dữ liệu bên dưới sai, và chỉ kiểm tra SQL mới phát hiện ra. Tôi nhận bài học đó, thay đổi vĩnh viễn cách tôi kiểm thử luồng tiền và dữ liệu, và biến đối soát thành quy trình thường trực. Tôi vẫn coi đó là thất bại của phương pháp trước đây của mình, và chính vì vậy kiểm thử của tôi giờ kiểm chứng dữ liệu, không chỉ vẻ ngoài. Thất bại làm thay đổi hệ thống của bạn là học phí; thất bại bạn giấu đi là món nợ.',
    short: 'Hồi đầu tôi tin giao diện quá nhiều: màn hình trông đúng nên tôi chuyển tiếp. Đối soát ví tiền phơi bày điều đó — số dư trông hợp lý trong khi dữ liệu sai, và chỉ kiểm tra SQL mới phát hiện. Tôi thay đổi vĩnh viễn cách kiểm thử luồng tiền và dữ liệu. Thất bại làm thay đổi hệ thống của bạn là học phí; thất bại bạn giấu đi là món nợ.',
  },
};
