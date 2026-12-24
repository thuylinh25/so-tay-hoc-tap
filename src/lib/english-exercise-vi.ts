// Bản tiếng Việt 13 bài live exercise (ghép theo id với EXERCISE_ITEMS trong english-exercise.ts).
export const EXERCISE_VI: Record<string, { q: string; a: string; short: string }> = {
  'ex-01': {
    q: 'Bài tập trực tiếp: Bạn có 20 phút. Hãy test tính năng đặt lớp học, nơi phụ huynh đăng ký hoạt động cho con. Trình bày cách bạn sẽ làm.',
    a:
      'Trước hết, tôi làm rõ: Ai là người dùng, gồm những vai trò nào? Quy tắc đặt lịch ra sao — lớp nhận tối đa bao nhiêu bé, hủy trước bao lâu thì được, trả tiền lúc nào? Lớp đầy rồi, hoặc nhà cung cấp hủy lớp, thì chuyện gì xảy ra?\n' +
      'Rủi ro cao nhất: hai người cùng đặt được chỗ cuối cùng, tiền đã thu mà lượt đặt chưa được xác nhận, và trạng thái hiển thị lệch nhau giữa app phụ huynh, trang nhà cung cấp và trang quản trị.\n' +
      'Tôi test trước: luồng đặt lịch bình thường từ đầu đến cuối; rồi trường hợp hai phụ huynh cùng tranh chỗ cuối; rồi thanh toán thành công, thanh toán lỗi, thanh toán bị timeout — và ở mỗi trường hợp, kiểm tra trạng thái lượt đặt ở cả ba phía.\n' +
      'Tiếp theo: quy tắc hủy và hoàn tiền ở các mốc biên, đổi lịch học, nhà cung cấp hủy lớp đã có người đặt, thông báo gửi cho cả hai phía, và giờ học hiển thị theo múi giờ có đúng không.\n' +
      'Tôi báo cáo: đã phủ được những rủi ro nào, lỗi tìm thấy kèm bằng chứng, và trong 20 phút tôi cố ý bỏ qua những gì, vì sao.',
    short:
      'Trước khi test, tôi hỏi rõ quy tắc đặt lịch: lớp nhận bao nhiêu bé, hủy thế nào, trả tiền lúc nào. Rủi ro lớn nhất là hai người cùng đặt được chỗ cuối và thu tiền rồi mà lượt đặt chưa xác nhận. Tôi test luồng bình thường trước, rồi đến cảnh tranh chỗ cuối và các trường hợp thanh toán lỗi, kiểm tra cả ba phía phụ huynh, nhà cung cấp và quản trị có khớp nhau không.',
  },
  'ex-02': {
    q: 'Bài tập trực tiếp: Test luồng thanh toán giỏ hàng bằng thanh toán trực tuyến. Bạn có 20 phút.',
    a:
      'Trước hết, tôi làm rõ: Có những cách thanh toán nào? Giảm giá và voucher áp dụng ra sao? Trong lúc khách đang thanh toán thì tồn kho xử lý thế nào? Đơn hàng có những trạng thái nào?\n' +
      'Rủi ro cao nhất: khách bị trừ tiền mà không có đơn, bấm hai lần thành hai đơn, tổng tiền tính sai khi có giảm giá và phí ship, và bán vượt số hàng còn trong kho.\n' +
      'Tôi test trước: mua hàng bình thường và kiểm tra tổng tiền ở từng bước; bấm đúp và bấm lại nút thanh toán; thanh toán lỗi hoặc timeout thì khôi phục thế nào; và giá thay đổi trong lúc khách đang ở bước thanh toán.\n' +
      'Tiếp theo: voucher ở các mốc biên và khi dùng chồng nhiều mã, giới hạn số lượng mua, kiểm tra địa chỉ giao hàng, phiên đăng nhập hết hạn giữa chừng, và nội dung thông báo xác nhận đơn. Tôi kiểm tra cả bản ghi đơn hàng và thanh toán trong database, chứ không chỉ nhìn màn hình báo thành công.\n' +
      'Tôi báo cáo: kết quả ở luồng tiền trước, sau đó mới đến các lỗi chức năng khác và rủi ro còn sót lại.',
    short:
      'Tôi hỏi rõ trước: thanh toán bằng cách nào, voucher dùng ra sao, tồn kho xử lý thế nào. Rủi ro lớn nhất là trừ tiền mà không có đơn, tạo hai đơn trùng nhau và tính sai tổng tiền. Tôi test luồng mua bình thường kèm kiểm tra tổng tiền, bấm gửi hai lần, và trường hợp thanh toán lỗi, đồng thời kiểm tra bản ghi trong database chứ không chỉ màn hình báo thành công.',
  },
  'ex-03': {
    q: 'Bài tập trực tiếp: Test tính năng rút tiền mặt tại ATM (Automated Teller Machine — máy rút tiền tự động).',
    a:
      'Trước hết, tôi làm rõ: Hạn mức rút theo ngày và theo lần là bao nhiêu? Máy có những mệnh giá nào? Phí tính ra sao? Số dư không đủ, hoặc máy hết tiền, thì xử lý thế nào?\n' +
      'Rủi ro cao nhất: máy nhả tiền mà tài khoản không bị trừ, tài khoản bị trừ mà máy không nhả tiền, và số dư lệch với thực tế. Sai lệch tiền kiểu này rất âm thầm và nghiêm trọng.\n' +
      'Tôi test trước: rút tiền thành công và kiểm tra lại số dư cùng bản ghi giao dịch; số dư không đủ; số tiền rút vượt hạn mức hoặc không khớp với mệnh giá máy đang có; và các trường hợp thẻ bị nuốt.\n' +
      'Tiếp theo: nhập sai PIN (Personal Identification Number — mã số cá nhân) nhiều lần thì khóa thẻ thế nào, hết thời gian chờ giữa chừng, biên lai và thông báo có đúng không, và đối soát số liệu của máy ATM với sổ cái tài khoản. Dù giao dịch thành công hay thất bại, tiền và bản ghi cũng phải khớp nhau.\n' +
      'Tôi báo cáo: phần đúng đắn của tiền trước, rồi mới đến trải nghiệm sử dụng và các trường hợp biên.',
    short:
      'Tôi hỏi rõ hạn mức, mệnh giá và phí trước. Rủi ro đáng sợ nhất là máy nhả tiền mà không trừ tài khoản, hoặc trừ tài khoản mà không nhả tiền. Tôi test rút thành công kèm kiểm tra số dư, số dư không đủ, các mốc hạn mức và những trường hợp giao dịch dở dang — kể cả timeout và nuốt thẻ — để chắc chắn tiền và bản ghi luôn khớp nhau.',
  },
  'ex-04': {
    q: 'Bài tập trực tiếp: Test luồng đặt lại mật khẩu. Phần này bảo mật là quan trọng nhất.',
    a:
      'Trước hết, tôi làm rõ: Đặt lại mật khẩu qua kênh nào? Link hoặc mã đặt lại sống được bao lâu? Mật khẩu phải theo quy định gì? Đặt lại xong thì các phiên đang đăng nhập có bị đăng xuất không?\n' +
      'Rủi ro cao nhất: kẻ xấu chiếm được tài khoản — token đoán được hoặc dùng lại được, link đặt lại không bao giờ hết hạn, và hệ thống vô tình cho biết email nào có tài khoản, email nào không.\n' +
      'Tôi test trước: đặt lại bình thường; dùng lại token sau khi đã đặt lại thành công; token đã hết hạn; và xin đặt lại bằng một email không tồn tại — thông báo trả về không được để lộ là email đó có tài khoản hay không.\n' +
      'Tiếp theo: giới hạn số lần xin đặt lại, mật khẩu cũ còn dùng được sau khi đổi không, các phiên đăng nhập khác có bị thoát ra không, quy định mật khẩu có được áp dụng thật không, và link đặt lại mở trên thiết bị khác thì sao. Tôi cũng kiểm tra nhân viên hỗ trợ có xem hay tự đặt được mật khẩu của người dùng không.\n' +
      'Tôi báo cáo: các lỗ hổng bảo mật xếp theo mức dễ bị khai thác trước, rồi mới đến các vấn đề về trải nghiệm.',
    short:
      'Tôi hỏi rõ trước: token sống bao lâu, quy định mật khẩu thế nào, đổi mật khẩu xong các phiên cũ có bị đăng xuất không. Rủi ro lớn nhất là bị chiếm tài khoản. Tôi test dùng lại token, token hết hạn, xin đặt lại bằng email không tồn tại mà không để lộ thông tin, giới hạn số lần xin, và phiên cũ có chết sau khi đổi mật khẩu không. Bảo mật trước, trải nghiệm sau.',
  },
  'ex-05': {
    q: 'Bài tập trực tiếp: Đây là một API (Application Programming Interface — giao diện lập trình ứng dụng) endpoint POST /orders dùng để tạo đơn hàng. Bạn sẽ test nó thế nào?',
    a:
      'Trước hết, tôi làm rõ: Contract của API gồm những gì — trường nào bắt buộc, kiểu dữ liệu ra sao, kiểm tra hợp lệ thế nào, xác thực bằng cách nào, có hỗ trợ idempotency không, và lỗi trả về theo định dạng nào.\n' +
      'Rủi ro cao nhất: gửi lại request thành hai đơn trùng nhau, dữ liệu sai vẫn được nhận, vượt được phân quyền, và dữ liệu lệch nhau khi service phía sau gặp lỗi.\n' +
      'Tôi test trước: tạo đơn hợp lệ và kiểm tra cả response lẫn dữ liệu trong database; thiếu trường hoặc trường sai; số lượng và số tiền ở các mốc biên; và gửi cùng một request hai lần, cả khi có và không có idempotency key.\n' +
      'Tiếp theo: xác thực và phân quyền theo vai trò, payload chứa dữ liệu của người dùng khác, JSON (JavaScript Object Notation — định dạng dữ liệu dạng đối tượng JavaScript) sai định dạng, payload quá lớn, và khi service tồn kho hay thanh toán bị timeout thì sao. Tôi kiểm tra status code, nội dung lỗi và mọi tác động kèm theo, chứ không chỉ nhìn mã 201.\n' +
      'Tôi báo cáo: những chỗ vi phạm contract và rủi ro sai lệch dữ liệu trước.',
    short:
      'Tôi hỏi rõ contract trước: trường bắt buộc, kiểm tra hợp lệ, xác thực, idempotency (gửi lặp lại cùng một yêu cầu vẫn chỉ xử lý một lần). Rủi ro lớn nhất là gửi lại thành hai đơn và dữ liệu sai vẫn được nhận. Tôi test tạo đơn hợp lệ kèm kiểm tra database, các trường hợp dữ liệu sai và mốc biên, gửi trùng request và phân quyền — kiểm tra cả status code, nội dung lỗi và tác động kèm theo, không chỉ mã 201.',
  },
  'ex-06': {
    q: 'Bài tập trực tiếp: Test tính năng chuyển tiền giữa hai tài khoản trong app ngân hàng.',
    a:
      'Trước hết, tôi làm rõ: Hạn mức chuyển là bao nhiêu? Phí tính thế nào? Giờ chốt giao dịch ra sao? Chuyển cùng ngân hàng và khác ngân hàng khác nhau chỗ nào? Giao dịch sai thì hoàn lại theo quy tắc gì?\n' +
      'Rủi ro cao nhất: tài khoản gửi bị trừ mà tài khoản nhận không được cộng, gửi lại thành hai lần chuyển, tính sai phí hoặc sai số tiền, và số dư lệch khi nhiều giao dịch chạy cùng lúc.\n' +
      'Tôi test trước: chuyển thành công và đối soát số dư cùng bản ghi của cả hai tài khoản; số dư không đủ tính cả phí; số tiền ở các mốc biên; và bấm gửi hai lần kèm mất mạng giữa chừng.\n' +
      'Tiếp theo: chuyển tới tài khoản đã đóng hoặc không tồn tại, chuyển vượt hạn mức, chuyển hẹn giờ, thông báo cho cả hai phía, và sao kê có đúng không. Kịch bản nào tôi cũng kết thúc bằng đối soát: tổng tiền trước và sau phải bằng nhau, trừ đi phần phí đã công bố.\n' +
      'Tôi báo cáo: phần đúng đắn của tiền trước; cứ lệch tiền là mặc nhiên nghiêm trọng.',
    short:
      'Tôi hỏi rõ hạn mức, phí và quy tắc hoàn giao dịch trước. Rủi ro đáng sợ nhất là trừ tiền người gửi mà không cộng cho người nhận, và chuyển trùng hai lần. Tôi test chuyển thành công kèm đối soát cả hai số dư, số dư không đủ tính cả phí, các mốc biên và bấm gửi hai lần — kịch bản nào cũng đối soát lại: tiền trước và sau bằng nhau, trừ phần phí đã công bố.',
  },
  'ex-07': {
    q: 'Bài tập trực tiếp: Hai giờ nữa là release. Bản build có ba tính năng và bạn là tester duy nhất. Bạn sẽ làm gì?',
    a:
      'Trước hết, tôi làm rõ: Rốt cuộc đã thay đổi những gì? Tính năng nào dính đến tiền, dữ liệu hay pháp lý? Kế hoạch rollback là gì nếu có sự cố?\n' +
      'Rủi ro cao nhất: một luồng quan trọng chưa kịp test bị hỏng ngay trên production, và dữ liệu bị sai âm thầm mà không ai biết cho đến khi người dùng kêu.\n' +
      'Tôi test trước: smoke các luồng chính mà người dùng đi qua hằng ngày; rồi đào sâu vào tính năng rủi ro nhất; tiếp đến những vùng vừa thay đổi và regression tập trung quanh chúng. Mấy chi tiết giao diện ít rủi ro để sau, và tôi nói rõ điều đó với cả đội.\n' +
      'Tiếp theo: tôi báo cáo bằng một bảng để ra quyết định — đã test gì, chưa test gì, lỗi nào đang mở và nghiêm trọng đến đâu, kèm đề xuất của tôi với các lựa chọn: release luôn, release bớt phạm vi, hoặc hoãn lại. Nếu phía kinh doanh vẫn quyết release với những rủi ro đã nêu rõ, việc chấp nhận rủi ro đó phải được ghi lại, và đội chuẩn bị sẵn cách kiểm tra trên production sau khi lên.\n' +
      'Tester senior không phải là người test nhanh hơn, mà là người làm cho rủi ro hiện rõ kịp lúc để cả đội ra được quyết định đúng.',
    short:
      'Tôi hỏi rõ đã thay đổi gì và rủi ro tiền hay dữ liệu nằm ở đâu. Rồi tôi smoke các luồng chính, đào sâu tính năng rủi ro nhất, chạy regression quanh phần vừa sửa, và báo cáo bằng bảng quyết định: đã test gì, chưa test gì, lỗi nào đang mở, tôi đề xuất thế nào. Việc của tester senior là làm rủi ro hiện rõ kịp lúc, không chỉ là test cho nhanh.',
  },
  'ex-08': {
    q: 'Bài tập trực tiếp: Người dùng báo lượt đặt lịch thỉnh thoảng biến mất. Bạn chưa tái hiện được lỗi. Hãy trình bày cách bạn điều tra.',
    a:
      'Trước hết, tôi làm rõ: Báo cáo cụ thể thế nào — người dùng nào gặp, lúc nào, phiên bản app bao nhiêu, trước khi biến mất lượt đặt đang ở trạng thái gì, có điểm chung nào theo nhà cung cấp, thời gian hay cách thanh toán không.\n' +
      'Rủi ro cao nhất: dữ liệu mất thật hay chỉ bị ẩn đi khi hiển thị, và tiền của những lượt đặt biến mất đó đã bị thu hay chưa.\n' +
      'Tôi điều tra: kiểm tra trong database xem các lượt đặt được báo còn bản ghi không — còn nhưng trạng thái lạ, hay mất hẳn rồi? Rồi xem log quanh lúc tạo và lúc hủy, logic múi giờ và lọc theo ngày ở màn hình danh sách, và khả năng các thao tác chạy chồng nhau giữa đặt lịch, callback thanh toán và thao tác của nhà cung cấp.\n' +
      'Tiếp theo: tìm ra điểm chung rồi tái hiện lỗi theo đúng mẫu đó, xác định dữ liệu bị ảnh hưởng rộng đến đâu, và hỗ trợ kiểm tra bản sửa bằng regression quanh nguyên nhân gốc. Trong suốt quá trình, tôi cập nhật thẳng thắn: đã biết gì, đã loại trừ gì, bước tiếp theo là gì.\n' +
      'Tôi báo cáo: nguyên nhân gốc kèm bằng chứng, phạm vi bị ảnh hưởng, và cách kiểm tra để lỗi không quay lại.',
    short:
      'Tôi bắt đầu từ chính các báo cáo: ai gặp, lúc nào, trước khi biến mất lượt đặt ở trạng thái gì. Rồi tôi kiểm tra database xem bản ghi mất thật hay chỉ bị ẩn bởi trạng thái hoặc bộ lọc ngày, xem thêm log và khả năng các thao tác chạy chồng nhau giữa đặt lịch với callback thanh toán. Tìm được mẫu chung thì tái hiện lỗi, đo phạm vi ảnh hưởng, và cập nhật rõ mình đã biết gì, đã loại trừ gì.',
  },
  'ex-09': {
    q: "Bài tập trực tiếp: Test chức năng tìm kiếm sản phẩm có bộ lọc và sắp xếp trên trang thương mại điện tử. Bạn có 20 phút.",
    a:
      "Trước hết, tôi làm rõ: Tìm trên những trường nào? Khớp chính xác, khớp một phần hay khớp gần đúng? Các bộ lọc kết hợp với nhau thế nào — trong cùng một nhóm là AND hay OR? Sắp xếp mặc định là gì, kết quả phân trang ra sao?\n" +
      "Rủi ro cao nhất: sản phẩm phù hợp mà không hiện trong kết quả, bộ lọc trả về sản phẩm không khớp điều kiện, số đếm sai, và kết quả bị đổi hoặc lặp lại giữa các trang.\n" +
      "Tôi test trước: một từ khóa đã biết, đối chiếu kết quả với dữ liệu; từng bộ lọc riêng lẻ và kết hợp; số đếm trên bộ lọc khớp với kết quả; sắp xếp theo giá và theo ngày, kể cả các sản phẩm có giá trị bằng nhau nằm vắt qua ranh giới trang.\n" +
      "Tiếp theo: tìm rỗng và tìm không có kết quả, ký tự đặc biệt, dấu tiếng Việt, chuỗi rất dài, khoảng trắng đầu và cuối, chữ hoa chữ thường, bộ lọc có được giữ khi bấm quay lại hoặc tải lại trang không, URL có phản ánh trạng thái không, và thời gian phản hồi khi tìm từ khóa rộng. Tôi cũng thử dữ liệu có thể làm hỏng câu truy vấn, như dấu nháy và ký tự đại diện.\n" +
      "Tôi báo cáo: lỗi về độ chính xác trước — kết quả thiếu hoặc sai — rồi tới nhận xét về trải nghiệm và hiệu năng.",
    short:
      "Tôi hỏi rõ tìm trên trường nào, khớp kiểu gì, bộ lọc kết hợp ra sao. Rủi ro lớn nhất là kết quả thiếu hoặc sai và số đếm không khớp. Tôi đối chiếu một từ khóa đã biết với dữ liệu, test từng bộ lọc và kết hợp, sắp xếp khi có giá trị bằng nhau qua các trang, rồi tới ký tự đặc biệt, dấu tiếng Việt, ô trống, và trạng thái có giữ khi tải lại trang không.",
  },
  'ex-10': {
    q: "Bài tập trực tiếp: Test chức năng tải lên giấy tờ, nơi khách hàng tải lên giấy tờ tùy thân để xác minh danh tính.",
    a:
      "Trước hết, tôi làm rõ: Cho phép những loại file nào, dung lượng tối đa bao nhiêu, tải được mấy file? Ảnh có bị nén hay kiểm tra chất lượng không? File lưu ở đâu, ai được xem, lưu trong bao lâu?\n" +
      "Rủi ro cao nhất: giấy tờ nhạy cảm bị lộ cho người không có quyền, file độc hại được chấp nhận, và file trông như tải lên thành công nhưng thực ra bị mất hoặc gắn nhầm sang khách hàng khác.\n" +
      "Tôi test trước: tải lên một file hợp lệ rồi kiểm tra file có trong kho lưu trữ và gắn đúng hồ sơ khách hàng; các mốc biên loại file và dung lượng — ngay dưới, bằng và ngay trên giới hạn; một file bị đổi tên thành đuôi giả; và phân quyền truy cập: khách hàng khác hoặc người chưa đăng nhập thử mở trực tiếp đường dẫn file.\n" +
      "Tiếp theo: tải lên bị gián đoạn rồi thử lại, mạng chậm, tải trùng, ảnh rất nhỏ hoặc bị mờ, file rỗng và file hỏng, tên file có ký tự đặc biệt, thay thế giấy tờ đã tải, và file được xử lý thế nào khi khách hàng xóa tài khoản. Trên mobile, tôi kiểm tra quyền truy cập camera và thư viện ảnh.\n" +
      "Tôi báo cáo: lỗi lộ dữ liệu và toàn vẹn dữ liệu trước, rồi tới phát hiện về kiểm tra đầu vào và trải nghiệm.",
    short:
      "Tôi hỏi rõ loại file, giới hạn dung lượng, nơi lưu và ai được xem. Rủi ro lớn nhất là giấy tờ lộ cho người không có quyền, file độc hại lọt qua, và file bị mất hoặc gắn nhầm khách hàng. Tôi kiểm tra file lưu và gắn đúng hồ sơ, mốc biên loại file và dung lượng, đuôi file giả, và mở thẳng đường dẫn file khi không có quyền.",
  },
  'ex-11': {
    q: "Bài tập trực tiếp: Một app mobile cho nhân viên bán hàng thị trường cho phép tạo đơn khi không có mạng rồi đồng bộ sau. Bạn test thế nào?",
    a:
      "Trước hết, tôi làm rõ: Khi không có mạng thì làm được những gì? Dữ liệu được phép chưa đồng bộ trong bao lâu? Đồng bộ tự động hay bấm tay? Quy tắc xử lý xung đột khi cùng một bản ghi bị sửa ở cả máy chủ lẫn thiết bị là gì?\n" +
      "Rủi ro cao nhất: đơn bị mất hoặc bị nhân đôi khi đồng bộ, xung đột âm thầm ghi đè dữ liệu mới hơn, và nhân viên tưởng đơn đã gửi đi trong khi thực ra chưa.\n" +
      "Tôi test trước: tạo đơn khi mất mạng, có mạng lại rồi kiểm tra mỗi đơn tới máy chủ đúng một lần với dữ liệu đúng; mất mạng đúng lúc đang đồng bộ; thử lại sau khi đồng bộ lỗi; và app phải hiện rõ mục nào đang chờ, đã đồng bộ hay bị lỗi.\n" +
      "Tiếp theo: xung đột như giá hoặc tồn kho đổi trên máy chủ trong lúc thiết bị mất mạng, tắt hẳn app hoặc khởi động lại máy khi còn dữ liệu chờ, đăng xuất khi còn đơn chưa đồng bộ, bộ nhớ máy gần đầy, đổi tài khoản trên máy dùng chung, và hàng đợi offline rất lớn. Tôi kiểm tra cả phía máy chủ chứ không chỉ nhìn màn hình app.\n" +
      "Tôi báo cáo: lỗi mất và trùng dữ liệu trước, rồi tới cách xử lý xung đột và mức rõ ràng của app khi báo trạng thái đồng bộ.",
    short:
      "Tôi hỏi rõ khi mất mạng làm được gì, đồng bộ kích hoạt thế nào và quy tắc xung đột. Rủi ro lớn nhất là đơn bị mất hoặc nhân đôi và dữ liệu mới bị ghi đè âm thầm. Tôi test đơn offline tới máy chủ đúng một lần, mất mạng giữa lúc đồng bộ, thử lại, trạng thái chờ và lỗi hiện rõ, xung đột phía máy chủ, và tắt app khi còn dữ liệu chờ.",
  },
  'ex-12': {
    q: "Bài tập trực tiếp: Test báo cáo giao dịch theo tháng, người dùng xem trên màn hình và xuất ra Excel và CSV (Comma-Separated Values — file giá trị phân tách bằng dấu phẩy).",
    a:
      "Trước hết, tôi làm rõ: Dữ liệu lấy từ đâu, có những bộ lọc nào? Tháng được tính theo múi giờ nào? Số tiền làm tròn thế nào? Xuất tối đa bao nhiêu dòng, file lớn có chạy nền không?\n" +
      "Rủi ro cao nhất: tổng số không khớp với dữ liệu gốc, giao dịch bị mất hoặc bị đếm hai lần ở ranh giới tháng, và file xuất khác với những gì hiển thị trên màn hình.\n" +
      "Tôi test trước: đối chiếu tổng tiền và số giao dịch của báo cáo với một câu SQL (Structured Query Language — ngôn ngữ truy vấn dữ liệu) độc lập trên dữ liệu gốc; giao dịch ở giây đầu tiên và giây cuối cùng của tháng theo đúng múi giờ; và màn hình, file Excel, file CSV cho ra cùng các dòng và cùng tổng.\n" +
      "Tiếp theo: tháng không có giao dịch, tháng rất nhiều giao dịch, hoàn tiền và giao dịch đảo, định dạng tiền tệ và số, tiếng Việt có dấu và số 0 đứng đầu có giữ được khi mở bằng Excel không, dấu phẩy và dấu nháy trong trường CSV, thứ tự và tên cột, phân quyền để người dùng chỉ xuất được dữ liệu của mình, và xuất báo cáo đúng lúc giao dịch mới đang đổ vào.\n" +
      "Tôi báo cáo: kết quả đối chiếu trước, kèm chính xác các chênh lệch tìm được, rồi tới lỗi định dạng và trải nghiệm.",
    short:
      "Tôi hỏi rõ nguồn dữ liệu, tháng tính theo múi giờ nào, cách làm tròn và giới hạn xuất file. Rủi ro lớn nhất là tổng không khớp dữ liệu gốc, giao dịch mất hoặc đếm đôi ở ranh giới tháng, và file xuất khác màn hình. Tôi đối chiếu bằng một câu SQL độc lập, test mốc thời gian biên, và so màn hình, Excel, CSV từng dòng.",
  },
  'ex-13': {
    q: "Bài tập trực tiếp: Một lỗi trên production chặn một số khách hàng không thanh toán được. Team đã có hotfix và muốn phát hành ngay hôm nay. Bạn test thế nào?",
    a:
      "Trước hết, tôi làm rõ: Hotfix thay đổi chính xác những gì? Khách hàng nào, phương thức thanh toán nào bị ảnh hưởng? Có cách tái hiện lỗi gốc chắc chắn không? Kế hoạch rollback là gì?\n" +
      "Rủi ro cao nhất: bản sửa không bao hết các trường hợp bị ảnh hưởng, làm hỏng những luồng thanh toán vẫn đang chạy tốt, và dữ liệu sai từ sự cố vẫn chưa được xử lý.\n" +
      "Tôi test trước: tái hiện lỗi trên phiên bản hiện tại, rồi xác nhận lỗi đã hết trên build hotfix với đúng các bước và dữ liệu đó, rồi chạy regression tập trung vào các luồng thanh toán quanh chỗ sửa — phương thức thanh toán khác, các trường hợp lỗi, và hoàn tiền.\n" +
      "Tiếp theo: kiểm tra các bản ghi bị ảnh hưởng trong sự cố — giao dịch lỗi hoặc làm dở — và thống nhất với team cách xử lý chúng. Sau khi phát hành, tôi theo dõi monitoring và log, và chạy smoke test trên production nếu quy trình cho phép.\n" +
      "Tôi báo cáo: đã kiểm chứng những gì, những gì chưa test được vì thời gian, rủi ro còn lại, và điều kiện nào thì phải rollback, để quyết định phát hành được đưa ra với đầy đủ thông tin.",
    short:
      "Tôi hỏi rõ hotfix đổi chính xác gì, ai bị ảnh hưởng, cách tái hiện lỗi và kế hoạch rollback. Tôi tái hiện lỗi trên bản hiện tại, xác nhận đã hết với đúng các bước đó, và chạy regression tập trung quanh các luồng thanh toán lân cận. Rồi kiểm tra dữ liệu sai do sự cố, theo dõi monitoring sau phát hành, và báo rõ đã test gì, chưa test gì.",
  },
};
