// Bản tiếng Việt 8 bài live exercise (ghép theo id với EXERCISE_ITEMS trong english-exercise.ts).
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
};
