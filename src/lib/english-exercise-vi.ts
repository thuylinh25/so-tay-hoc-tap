// Bản tiếng Việt 8 bài live exercise (ghép theo id với EXERCISE_ITEMS trong english-exercise.ts).
export const EXERCISE_VI: Record<string, { q: string; a: string; short: string }> = {
  'ex-01': {
    q: 'Live exercise: Bạn có 20 phút. Hãy test tính năng đặt lớp học, nơi phụ huynh đặt các hoạt động cho con. Trình bày cách tiếp cận của bạn.',
    a:
      'Trước hết, tôi làm rõ: Người dùng và vai trò gồm những ai? Quy tắc đặt lịch là gì — sức chứa, khung thời gian hủy, thời điểm thanh toán? Điều gì xảy ra khi lớp đầy hoặc bị nhà cung cấp hủy?\n' +
      'Rủi ro cao nhất: đặt trùng chỗ cuối cùng, đã thu tiền mà lượt đặt chưa được xác nhận, và trạng thái không nhất quán giữa app phụ huynh, dashboard nhà cung cấp và trang quản trị.\n' +
      'Tôi test trước: happy path từ đầu đến cuối, rồi cuộc đua giành chỗ cuối — hai phụ huynh đặt cùng lúc — và thanh toán thành công, thất bại, timeout với trạng thái lượt đặt được kiểm chứng trên cả ba client.\n' +
      'Tiếp theo: quy tắc hủy và hoàn tiền ở các biên, đổi lịch, nhà cung cấp hủy lớp đã có lượt đặt, thông báo cho cả hai phía, và xử lý múi giờ cho giờ học.\n' +
      'Tôi báo cáo: độ phủ theo rủi ro, defect kèm bằng chứng, và những gì tôi chủ đích không test trong 20 phút cùng lý do.',
    short:
      'Trước khi test, tôi sẽ làm rõ quy tắc đặt lịch: sức chứa, hủy lịch, thời điểm thanh toán. Rủi ro lớn nhất là đặt trùng chỗ cuối cùng và thu tiền mà chưa xác nhận. Tôi bắt đầu với happy path, rồi cuộc đua giành chỗ cuối và các trạng thái thanh toán thất bại, kiểm chứng tính nhất quán trên góc nhìn phụ huynh, nhà cung cấp và quản trị.',
  },
  'ex-02': {
    q: 'Live exercise: Test quy trình thanh toán giỏ hàng với thanh toán trực tuyến. Bạn có 20 phút.',
    a:
      'Trước hết, tôi làm rõ: phương thức thanh toán, quy tắc giảm giá và voucher, hành vi tồn kho trong lúc thanh toán, và các trạng thái của đơn hàng.\n' +
      'Rủi ro cao nhất: đã bị trừ tiền mà không có đơn, đơn trùng do gửi hai lần, tổng tiền sai khi có giảm giá và phí vận chuyển, và bán vượt tồn kho.\n' +
      'Tôi test trước: mua hàng happy path với kiểm chứng tổng tiền ở mọi bước, nhấp đúp và thử lại trên nút thanh toán, phục hồi khi thanh toán thất bại và timeout, và thay đổi giá giữa giỏ hàng và thanh toán.\n' +
      'Tiếp theo: biên voucher và quy tắc cộng dồn, giới hạn số lượng, kiểm tra địa chỉ, hết phiên giữa lúc thanh toán, và nội dung xác nhận đơn. Tôi kiểm chứng bản ghi đơn hàng và thanh toán trong database, không chỉ màn hình thành công.\n' +
      'Tôi báo cáo: kết quả luồng tiền trước, rồi các phát hiện chức năng và rủi ro còn lại.',
    short:
      'Tôi sẽ làm rõ phương thức thanh toán, quy tắc voucher và hành vi tồn kho trước. Rủi ro lớn nhất: bị trừ tiền mà không có đơn, đơn trùng, tổng tiền sai. Tôi test happy path với kiểm chứng tổng tiền, gửi trùng và phục hồi khi thanh toán thất bại, kiểm tra bản ghi đơn hàng và thanh toán trong database, không chỉ màn hình thành công.',
  },
  'ex-03': {
    q: 'Live exercise: Test tính năng rút tiền mặt tại ATM.',
    a:
      'Trước hết, tôi làm rõ: hạn mức theo ngày và theo giao dịch, mệnh giá sẵn có, phí, và điều gì xảy ra khi số dư không đủ hoặc máy hết tiền mặt.\n' +
      'Rủi ro cao nhất: nhả tiền mà không ghi nợ, ghi nợ mà không nhả tiền, và số dư không nhất quán — sai lệch tiền là lỗi âm thầm và nghiêm trọng.\n' +
      'Tôi test trước: rút tiền thành công với kiểm chứng số dư và bản ghi, số dư không đủ, số tiền vượt hạn mức và vượt mệnh giá sẵn có, và các kịch bản nuốt thẻ.\n' +
      'Tiếp theo: khóa do nhập sai PIN, hết thời gian phiên giữa giao dịch, độ chính xác của biên lai và thông báo, và đối soát giữa bản ghi ATM với sổ cái tài khoản. Mọi đường đi phải để tiền và bản ghi nhất quán, kể cả đường thất bại.\n' +
      'Tôi báo cáo: kết quả toàn vẹn tiền trước, rồi tính dễ dùng và các trường hợp biên.',
    short:
      'Tôi sẽ làm rõ hạn mức, mệnh giá và phí trước. Rủi ro then chốt là nhả tiền mà không ghi nợ và ghi nợ mà không nhả tiền. Tôi test rút tiền thành công với kiểm chứng số dư, số dư không đủ, biên hạn mức và các đường thất bại — mọi đường đi phải để tiền và bản ghi nhất quán, kể cả timeout và nuốt thẻ.',
  },
  'ex-04': {
    q: 'Live exercise: Test luồng đặt lại mật khẩu. Bảo mật là trọng tâm ở đây.',
    a:
      'Trước hết, tôi làm rõ: kênh đặt lại, thời gian sống của token, chính sách mật khẩu, và liệu các phiên hiện có bị vô hiệu hóa sau khi đặt lại hay không.\n' +
      'Rủi ro cao nhất: chiếm đoạt tài khoản — token đoán được hoặc dùng lại được, liên kết đặt lại không bao giờ hết hạn, và rò rỉ thông tin email nào tồn tại.\n' +
      'Tôi test trước: đặt lại happy path, dùng lại token sau khi đặt lại thành công, token hết hạn, và yêu cầu đặt lại cho email không tồn tại — phản hồi không được tiết lộ tài khoản có tồn tại hay không.\n' +
      'Tiếp theo: giới hạn tần suất yêu cầu đặt lại, mật khẩu cũ bị từ chối sau khi đổi, các phiên khác bị đăng xuất, thực thi chính sách mật khẩu, và hành vi liên kết đặt lại trên các thiết bị. Tôi cũng kiểm tra nhân viên hỗ trợ không thể xem hoặc đặt mật khẩu của người dùng.\n' +
      'Tôi báo cáo: phát hiện bảo mật theo mức độ khai thác được, rồi các vấn đề dễ dùng.',
    short:
      'Tôi sẽ làm rõ thời gian sống của token, chính sách mật khẩu và việc vô hiệu hóa phiên trước. Rủi ro hàng đầu là chiếm đoạt tài khoản. Tôi test dùng lại token, token hết hạn, đặt lại cho email không tồn tại mà không rò rỉ thông tin, giới hạn tần suất, và liệu các phiên cũ có chết sau khi đặt lại hay không. Phát hiện bảo mật trước, tính dễ dùng sau.',
  },
  'ex-05': {
    q: 'Live exercise: Đây là một API endpoint, POST /orders, dùng để tạo đơn hàng. Bạn test nó thế nào?',
    a:
      'Trước hết, tôi làm rõ: contract — trường bắt buộc, kiểu dữ liệu, quy tắc kiểm tra hợp lệ, xác thực, hỗ trợ idempotency, và định dạng lỗi.\n' +
      'Rủi ro cao nhất: đơn trùng khi thử lại, dữ liệu không hợp lệ được chấp nhận, vượt qua phân quyền, và trạng thái không nhất quán khi service phía sau thất bại.\n' +
      'Tôi test trước: tạo hợp lệ với kiểm chứng phản hồi và database, trường thiếu và không hợp lệ, biên số lượng và số tiền, và cùng một request gửi hai lần — có và không có idempotency key.\n' +
      'Tiếp theo: kiểm tra xác thực và vai trò, dữ liệu của người dùng khác trong payload, JSON sai định dạng, payload quá lớn, và hành vi khi service tồn kho hoặc thanh toán timeout. Status code, nội dung lỗi và tác dụng phụ đều được kiểm chứng, không chỉ mã 201.\n' +
      'Tôi báo cáo: vi phạm contract và rủi ro toàn vẹn dữ liệu trước.',
    short:
      'Tôi sẽ làm rõ contract trước: trường bắt buộc, kiểm tra hợp lệ, xác thực, idempotency. Rủi ro lớn nhất là đơn trùng khi thử lại và dữ liệu không hợp lệ được chấp nhận. Tôi test tạo hợp lệ với kiểm chứng database, các trường hợp âm và biên, gửi trùng và phân quyền — kiểm tra status code, nội dung lỗi và tác dụng phụ, không chỉ mã 201.',
  },
  'ex-06': {
    q: 'Live exercise: Test tính năng chuyển tiền giữa hai tài khoản trong ứng dụng ngân hàng.',
    a:
      'Trước hết, tôi làm rõ: hạn mức chuyển, phí, giờ chốt giao dịch, hành vi cùng ngân hàng so với liên ngân hàng, và quy tắc đảo ngược giao dịch.\n' +
      'Rủi ro cao nhất: ghi nợ mà không ghi có, chuyển trùng khi thử lại, phí hoặc số tiền sai, và số dư không nhất quán khi chuyển đồng thời.\n' +
      'Tôi test trước: chuyển thành công với cả hai số dư và bản ghi được đối soát, số dư không đủ tính cả phí, biên số tiền, và gửi trùng kèm gián đoạn mạng.\n' +
      'Tiếp theo: chuyển đến tài khoản đã đóng hoặc không hợp lệ, vượt hạn mức, chuyển theo lịch, thông báo cho cả hai phía, và độ chính xác của sao kê. Mọi kịch bản kết thúc bằng đối soát: tổng tiền trước bằng tổng tiền sau, trừ phí đã công bố.\n' +
      'Tôi báo cáo: kết quả toàn vẹn trước; bất kỳ sai lệch tiền nào cũng mặc nhiên là nghiêm trọng.',
    short:
      'Tôi sẽ làm rõ hạn mức, phí và quy tắc đảo ngược trước. Rủi ro then chốt: ghi nợ mà không ghi có và chuyển trùng. Tôi test thành công với cả hai số dư được đối soát, số dư không đủ tính cả phí, các biên và gửi trùng — mọi kịch bản kết thúc bằng đối soát: tiền trước bằng tiền sau, trừ phí đã công bố.',
  },
  'ex-07': {
    q: 'Live exercise: Release sau 2 giờ nữa. Bản build chứa ba tính năng và bạn là tester duy nhất. Bạn làm gì?',
    a:
      'Trước hết, tôi làm rõ: chính xác điều gì đã thay đổi, tính năng nào mang rủi ro tiền, dữ liệu hoặc pháp lý, và kế hoạch rollback là gì.\n' +
      'Rủi ro cao nhất: một luồng cốt lõi chưa được test hỏng trên production, và hư hại dữ liệu âm thầm mà không ai nhận ra cho đến khi người dùng phàn nàn.\n' +
      'Tôi test trước: smoke các hành trình người dùng cốt lõi, rồi tính năng rủi ro cao nhất sâu nhất, tiếp đến các vùng đã thay đổi, và regression tập trung quanh chúng. Những chi tiết thẩm mỹ rủi ro thấp chờ sau, và tôi nói rõ điều đó.\n' +
      'Tiếp theo: tôi báo cáo bằng bảng quyết định — đã test, chưa test, defect đang mở theo mức nghiêm trọng, và khuyến nghị của tôi kèm các lựa chọn: release, release phạm vi thu hẹp, hoặc hoãn. Nếu phía kinh doanh release với các rủi ro đã nêu tên, việc chấp nhận đó được ghi lại và kế hoạch kiểm chứng trên production được chuẩn bị.\n' +
      'Nước đi của senior không phải test nhanh hơn; mà là làm cho rủi ro hiện rõ kịp thời cho một quyết định thật.',
    short:
      'Tôi sẽ làm rõ điều gì đã thay đổi và rủi ro tiền hoặc dữ liệu nằm ở đâu. Rồi smoke các hành trình cốt lõi, test tính năng rủi ro cao nhất sâu nhất, regression quanh các thay đổi, và báo cáo bảng quyết định: đã test, chưa test, defect đang mở, khuyến nghị của tôi. Nước đi của senior là làm rủi ro hiện rõ kịp thời, không chỉ test nhanh hơn.',
  },
  'ex-08': {
    q: 'Live exercise: Người dùng báo lượt đặt lịch đôi khi biến mất. Bạn chưa reproduce được. Hãy trình bày quá trình điều tra của bạn.',
    a:
      'Trước hết, tôi làm rõ: báo cáo chính xác — người dùng nào, khi nào, phiên bản app, trạng thái lượt đặt trước khi biến mất, có mẫu hình nào theo nhà cung cấp, thời gian hay phương thức thanh toán không.\n' +
      'Rủi ro cao nhất: mất dữ liệu thật so với bị lọc khi hiển thị, và liệu tiền đã bị thu cho những lượt đặt biến mất hay không.\n' +
      'Tôi điều tra: kiểm tra database đối với các lượt đặt được báo — bản ghi còn tồn tại với trạng thái bất thường, hay đã mất thật? Rồi xem log quanh thời điểm tạo và hủy, logic múi giờ và lọc theo ngày ở màn hình danh sách, và race condition giữa đặt lịch, callback thanh toán và thao tác của nhà cung cấp.\n' +
      'Tiếp theo: reproduce theo mẫu hình đã phát hiện, kiểm chứng phạm vi dữ liệu bị ảnh hưởng, và hỗ trợ bản sửa bằng regression quanh nguyên nhân gốc. Tôi truyền thông trạng thái trung thực xuyên suốt: chúng ta biết gì, đã loại trừ gì, bước tiếp theo là gì.\n' +
      'Tôi báo cáo: nguyên nhân gốc kèm bằng chứng, phạm vi bị ảnh hưởng, và kiểm tra ngăn tái diễn.',
    short:
      'Tôi bắt đầu từ các báo cáo: người dùng nào, khi nào, trạng thái trước khi biến mất là gì. Rồi kiểm tra database — bản ghi mất thật hay chỉ bị ẩn bởi trạng thái hoặc lọc theo ngày — cùng log và race condition giữa đặt lịch với callback thanh toán. Reproduce mẫu hình, đo phạm vi bị ảnh hưởng, và truyền thông những gì chúng ta biết và đã loại trừ.',
  },
};
