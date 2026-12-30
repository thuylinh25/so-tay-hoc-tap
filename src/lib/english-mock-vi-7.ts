// Bản tiếng Việt mock interview mi-139..mi-152 — tình huống lãi thẻ, thẻ bị khoá,
// thanh toán Stripe, đặt chỗ và loyalty (ẩn danh; lãi suất, phí và số tiền chỉ là ví dụ minh hoạ).
export const MOCK_VI_7: Record<
  string,
  { q: string; a: string; short: string; followUps?: { question: string; answer: string }[] }
> = {
  'mi-139': {
    q: "Khách chỉ trả một phần dư nợ sao kê. Hãy tính lãi bằng số cụ thể.",
    a: "Lấy một chính sách ví dụ: lãi suất hai mươi bốn phần trăm một năm, cơ sở 365 ngày, tính trên dư nợ cuối ngày. Khách mua 10.000.000 ngày 5/6, chốt sao kê ngày 20/6, đến hạn ngày 5/7. Ngày 5/7 khách trả 6.000.000. Vì không trả đủ sao kê nên mất ân hạn, lãi tính ngược về ngày mua. Từ 5/6 đến 4/7 dư nợ là 10.000.000 trong 30 ngày; từ 5/7 đến 19/7 dư nợ là 4.000.000 trong 15 ngày. Lãi ở kỳ sao kê sau là (10.000.000 × 30 + 4.000.000 × 15) × 24% ÷ 365, khoảng 236.712. Lỗi kinh điển là chỉ tính lãi trên 4.000.000 còn lại cho cả giai đoạn, ra khoảng 118.356, bằng một nửa số đúng. Tôi kiểm thử trả đủ, trả thiếu đúng một đơn vị, trả đúng mức tối thiểu, và trả nhiều lần trong một kỳ. Trước đó tôi xác nhận ba quy tắc trong chính sách: cách đếm ngày, ngày trả nợ có tính lãi không, và làm tròn ở bước nào.",
    short: "Trả một phần sao kê là mất ân hạn, nên lãi tính ngược về ngày mua. Mua 10.000.000 ngày 5/6, trả 6.000.000 ngày 5/7, lãi suất 24%: tôi kỳ vọng 30 ngày trên 10.000.000 cộng 15 ngày trên 4.000.000, khoảng 236.712 ở kỳ sao kê sau. Lỗi kinh điển là chỉ tính trên 4.000.000 còn lại. Tôi xác nhận cách đếm ngày, ngày trả nợ và làm tròn trong chính sách trước.",
    followUps: [
      {
        question: "Nếu khách trả đủ, chỉ thiếu đúng một đồng thì sao?",
        answer:
          "Hiểu chặt thì sao kê chưa được trả đủ, nên mất ân hạn và lãi tính trên dư nợ gốc. Nhiều ngân hàng cấu hình một ngưỡng dung sai nhỏ cho trường hợp này. Tôi kiểm thử ngay dưới, đúng bằng và ngay trên ngưỡng; nếu chính sách không nói tới, tôi nêu thành câu hỏi chứ không tự giả định.",
      },
    ],
  },
  'mi-140': {
    q: "Lãi khi rút tiền mặt bằng thẻ tín dụng khác gì, và bạn kiểm thử những trường hợp nào?",
    a: "Rút tiền mặt thường không có ân hạn, nên lãi bắt đầu từ ngày giao dịch, kể cả khi sau đó khách trả đủ sao kê đúng hạn. Giao dịch này còn chịu phí ứng tiền mặt, thường là tỉ lệ phần trăm kèm mức sàn. Ví dụ rút 5.000.000 ngày 10/6 và trả hết ngày 25/6 với lãi suất hai mươi bốn phần trăm một năm là 15 ngày lãi, khoảng 49.315, cộng phí. Các trường hợp của tôi: trả hết trước khi chốt sao kê, lãi vẫn phải xuất hiện; mua hàng và rút tiền trong cùng kỳ rồi trả đủ, chỉ khoản rút chịu lãi; trả một phần, xem khoản nào được trừ trước; phí ngay dưới và ngay trên mức sàn; và hạn mức rút tiền mặt, thường nhỏ hơn hạn mức tín dụng. Tôi cũng kiểm thử giao dịch rút tại ATM (Automated Teller Machine — máy rút tiền tự động) bị đảo vì máy không nhả tiền: gốc, phí và lãi đều phải biến mất.",
    short: "Rút tiền mặt không có ân hạn: lãi tính từ ngày đầu, cộng phí có mức sàn. Ví dụ 5.000.000 trong 15 ngày với 24% là khoảng 49.315 cộng phí. Tôi kiểm thử trả sớm, mua hàng và rút tiền chung một kỳ, thứ tự phân bổ khi trả một phần, mức sàn phí, hạn mức rút riêng, và giao dịch ATM (Automated Teller Machine — máy rút tiền tự động) lỗi, khi đảo phải xoá cả gốc, phí và lãi.",
  },
  'mi-141': {
    q: "Khách trả dưới mức tối thiểu hoặc trả chậm. Bạn kiểm thử phí phạt và lãi quá hạn thế nào?",
    a: "Tôi tách ba thứ hay bị lẫn: lãi thông thường, phí phạt chậm thanh toán và lãi suất quá hạn. Ví dụ: dư nợ sao kê 10.000.000, tối thiểu năm phần trăm là 500.000, khách trả 200.000. Phần tối thiểu còn thiếu là 300.000. Nếu phí phạt là bốn phần trăm với mức sàn 100.000 thì bốn phần trăm chỉ ra 12.000, nên áp mức sàn và phí là 100.000. Lãi thông thường vẫn tính từ ngày giao dịch, còn lãi suất quá hạn chỉ áp lên phần dư nợ và từ ngày mà chính sách quy định. Tôi kiểm thử trả đúng ngày đến hạn, ngay trước và ngay sau giờ chốt, ngày đến hạn rơi vào cuối tuần hoặc ngày lễ, trả đủ tối thiểu bằng hai lần, và khoản trả muộn đưa tài khoản ra khỏi trạng thái quá hạn. Tôi cũng kiểm tra phí chỉ thu một lần mỗi kỳ, chạy lại job cuối ngày không thu lần hai, và thẻ bị khoá do quá hạn vẫn nhận được tiền trả nợ.",
    short: "Tôi tách lãi thông thường, phí phạt và lãi quá hạn. Tối thiểu 500.000 mà trả 200.000 thì bốn phần trăm của 300.000 còn thiếu chỉ là 12.000, nên áp mức sàn 100.000. Tôi kiểm thử ngày đến hạn và giờ chốt, cuối tuần, trả làm nhiều lần, thoát quá hạn, không thu phí hai lần khi chạy lại job cuối ngày, và trả nợ vào thẻ bị khoá do quá hạn.",
  },
  'mi-142': {
    q: "Thẻ đã bị khoá. Giao dịch nào phải bị từ chối, giao dịch nào vẫn phải đi qua?",
    a: "Chi tiêu mới phải bị từ chối; tiền đã nợ hoặc tiền trả về vẫn phải được xử lý. Vì vậy tôi khai báo kết quả kỳ vọng theo từng loại giao dịch. Mua hàng, rút tiền tại ATM (Automated Teller Machine — máy rút tiền tự động), thương mại điện tử, thẻ đã lưu và thanh toán định kỳ bị từ chối với đúng mã phản hồi, không giữ tiền, không thu phí. Giao dịch được phê duyệt trước khi khoá nhưng thanh toán bù trừ sau đó thông thường vẫn phải hạch toán, vì đơn vị bán hàng đang có phê duyệt hợp lệ. Giao dịch đảo phải giải phóng khoản giữ, hoàn tiền phải ghi có cho khách, và trả nợ phải giảm dư nợ. Lãi và phí trên dư nợ cũ tiếp tục theo chính sách. Sau đó tôi kiểm thử theo loại khoá: khoá tạm khách tự mở được, khoá do mất cắp không thể mở lại đơn giản, khoá do quá hạn, và huỷ thẻ. Trường hợp biên nằm ở thời điểm: khoá khi đang có phê duyệt dở dang, độ trễ trước khi lệnh khoá tới mọi kênh, và thẻ thay thế, khi số cũ phải bị từ chối còn lịch sử tài khoản vẫn nguyên vẹn.",
    short: "Chi tiêu mới bị từ chối đúng mã, không giữ tiền, không thu phí. Nhưng giao dịch duyệt trước khi khoá vẫn hạch toán, giao dịch đảo giải phóng khoản giữ, hoàn tiền ghi có cho khách, trả nợ giảm dư nợ. Tôi kiểm thử từng loại khoá — tạm thời, mất cắp, quá hạn, huỷ — cùng thời điểm: khoá giữa lúc đang phê duyệt, độ trễ giữa các kênh, và số thẻ cũ sau khi thay thẻ.",
    followUps: [
      {
        question: "Đơn vị bán hàng gửi bản ghi thanh toán bù trừ sau khi thẻ đã huỷ. Hạch toán giao dịch đó có phải lỗi không?",
        answer:
          "Bản thân việc đó chưa phải lỗi. Nếu có phê duyệt hợp lệ trước khi huỷ, ngân hàng phát hành thông thường phải thanh toán. Nó thành lỗi khi số tiền lệch với phê duyệt quá mức quy định cho phép, khi không có phê duyệt mà hệ thống không tạo ngoại lệ, hoặc khi khách không nhìn thấy hay không khiếu nại được.",
      },
    ],
  },
  'mi-143': {
    q: "Bạn kiểm thử luồng đặt chỗ có thanh toán thẻ qua Stripe từ đầu đến cuối thế nào?",
    a: "Tôi coi đây là ba bản ghi phải khớp nhau: booking trong hệ thống, khoản thanh toán bên Stripe, và những gì khách nhìn thấy. Tôi bắt đầu từ mô hình trạng thái: booking chờ thanh toán, đã trả tiền, đã xác nhận, đã huỷ, đã hoàn tiền; với mỗi bước chuyển tôi ghi rõ sự kiện nào gây ra nó. Ở chế độ test của Stripe, tôi chạy luồng thành công, rồi thẻ bị từ chối, xác thực thêm, bỏ dở, và hoàn tiền, bằng các thẻ test của Stripe. Trường hợp nào tôi cũng kiểm tra cùng một danh sách: trạng thái booking, trạng thái và số tiền trên Stripe dashboard, bản ghi database có mã thanh toán, chỗ còn trống, email, và điểm thưởng nếu có. Số tiền cần cẩn thận vì Stripe dùng đơn vị tiền nhỏ nhất, nên 12,50 bảng được gửi là 1250. Quy tắc quan trọng nhất: máy chủ xác nhận booking dựa trên kết quả từ Stripe, không bao giờ chỉ vì trình duyệt đã tới trang thành công.",
    short: "Ba bản ghi phải khớp: booking của mình, thanh toán bên Stripe, và thứ khách nhìn thấy. Tôi vẽ trạng thái booking, rồi chạy thành công, từ chối, xác thực, bỏ dở và hoàn tiền bằng thẻ test. Mỗi lần tôi kiểm tra trạng thái, số tiền theo đơn vị nhỏ nhất, mã thanh toán, chỗ trống, email và điểm. Máy chủ xác nhận booking từ kết quả của Stripe, không phải chỉ vì tới trang thành công.",
    followUps: [
      {
        question: "Khách đóng trình duyệt ngay sau khi trả tiền thì sao?",
        answer:
          "Booking vẫn phải được xác nhận, vì webhook tới máy chủ mà không cần trình duyệt. Tôi kiểm thử bằng cách đóng tab ngay sau khi xác nhận thanh toán, rồi kiểm tra booking, email và chỗ đều đúng, và mở lại ứng dụng thì thấy booking đã xác nhận chứ không bị đòi trả tiền lần nữa.",
      },
    ],
  },
  'mi-144': {
    q: "Bạn kiểm thử thanh toán thất bại thế nào?",
    a: "Tôi nhóm lỗi theo nguyên nhân, vì hành vi đúng của từng nhóm khác nhau. Lỗi thẻ: từ chối chung, không đủ tiền, thẻ hết hạn, sai mã bảo mật; Stripe có thẻ test cho từng loại, ví dụ 4000 0000 0000 0002 cho từ chối chung và 4000 0000 0000 9995 cho không đủ tiền. Lỗi xác thực: bước 3-D Secure (Three-Domain Secure — xác thực chủ thẻ khi thanh toán trực tuyến) thất bại, bị huỷ, hoặc không bao giờ hoàn tất. Lỗi kỹ thuật: máy chủ của mình hết thời gian chờ sau khi Stripe đã nhận thanh toán; đây là ca nguy hiểm vì tiền có thể đã bị trừ. Với tất cả, tôi kỳ vọng không có booking được xác nhận, không có điểm, thông báo rõ ràng mà không lộ chi tiết nội bộ, và thử lại được bằng thẻ khác mà không phải nhập lại booking. Chỗ đang giữ phải được nhả sau thời gian quy định. Khi thử lại thành công, phải có đúng một thanh toán thành công và một booking. Với ca hết thời gian chờ, hệ thống phải tra kết quả thật trước khi mời khách trả tiền lần nữa.",
    short: "Tôi nhóm lỗi: thẻ bị từ chối, lỗi xác thực, và lỗi kỹ thuật. Stripe có thẻ test cho từng kiểu từ chối. Tôi kỳ vọng không có booking xác nhận, không có điểm, thông báo rõ, thử lại dễ, và chỗ được nhả đúng giờ. Ca nguy hiểm là hết thời gian chờ sau khi Stripe đã nhận tiền: hệ thống phải kiểm tra kết quả thật trước khi mời khách trả lại.",
  },
  'mi-145': {
    q: "Bạn kiểm thử hoàn tiền — toàn phần, một phần và thất bại — thế nào?",
    a: "Trước hết tôi chuyển chính sách hoàn tiền thành bảng quyết định: ai huỷ, huỷ trước hoạt động bao lâu, và được hoàn bao nhiêu phần trăm. Rồi tôi kiểm thử ở các mốc thời gian, gồm múi giờ và giờ mùa hè, vì một phút có thể đổi số tiền hoàn. Về tiền, tôi kiểm tra hoàn toàn phần bằng số thực trả, không phải giá niêm yết, khi có giảm giá hoặc dùng điểm; nhiều lần hoàn một phần cộng lại không vượt khoản gốc; và làm tròn không để sót một xu nào. Về trạng thái, hoàn tiền không tức thời: nó có thể đang chờ và có thể thất bại sau đó, ví dụ tài khoản thẻ đã đóng, nên hệ thống không được báo tiền đã về khi mới chỉ gửi yêu cầu. Tôi cũng kiểm thử tác động kèm theo: chỗ được trả lại nếu chính sách quy định, hoa hồng của nhà cung cấp được điều chỉnh, điểm bị thu hồi, và email ghi đúng số tiền. Cuối cùng là hoàn tiền hai lần, như quản trị viên và khách cùng huỷ một lúc, và hoàn tiền trực tiếp trên Stripe dashboard mà hệ thống mình cũng phải ghi nhận.",
    short: "Tôi biến chính sách hoàn tiền thành bảng quyết định và kiểm thử các mốc thời gian. Số hoàn bằng số thực trả, tổng hoàn một phần không vượt khoản gốc, làm tròn không mất đồng nào. Hoàn tiền có thể đang chờ hoặc thất bại sau, nên trạng thái phải trung thực. Tôi kiểm tra chỗ, hoa hồng, điểm, email, rồi hoàn hai lần và hoàn trực tiếp trên Stripe dashboard.",
  },
  'mi-146': {
    q: "Webhook thanh toán đến trễ hoặc sai thứ tự. Điều gì có thể hỏng và bạn kiểm thử thế nào?",
    a: "Stripe không đảm bảo thứ tự sự kiện, và khi endpoint của mình lỗi thì Stripe gửi lại sau, tối đa khoảng ba ngày ở chế độ live. Vì vậy hệ thống phải chạy đúng khi khách đã ở trang thành công mà webhook chưa tới. Tôi kỳ vọng trạng thái rõ ràng là 'đang xử lý thanh toán', không phải báo lỗi và không đòi trả tiền lần nữa. Để kiểm thử, tôi làm endpoint ngừng hoạt động, thanh toán, xem khách thấy gì, rồi bật lại endpoint và gửi lại sự kiện bằng Stripe CLI (Command Line Interface — công cụ dòng lệnh) hoặc dashboard. Booking phải chuyển sang đã xác nhận đúng một lần. Tiếp theo là thứ tự: sự kiện hoàn tiền được xử lý trước sự kiện thanh toán thành công thì kết quả cuối không được là booking đã xác nhận, đã trả tiền. Ca khó nhất là sự kiện thành công tới sau khi hết thời gian giữ chỗ và người khác đã đặt chỗ đó. Có tiền nhưng không còn chỗ, nên yêu cầu phải nói rõ tự động hoàn tiền hay mời chọn chỗ khác. Nếu chưa nói, đó là vấn đề tôi nêu ra trước khi kiểm thử.",
    short: "Stripe không đảm bảo thứ tự và gửi lại khi lỗi, tối đa khoảng ba ngày. Tôi chặn endpoint, thanh toán, kỳ vọng trạng thái 'đang xử lý', rồi gửi lại sự kiện và kỳ vọng xác nhận đúng một lần. Tôi cũng gửi sự kiện sai thứ tự. Ca khó nhất là báo thành công khi chỗ đã thuộc về người khác: yêu cầu phải định rõ hoàn tiền hay đổi chỗ.",
    followUps: [
      {
        question: "Sao không xác nhận booking luôn ở trang thành công để khỏi chờ?",
        answer:
          "Không thể chỉ dựa vào trang đó, vì khách có thể mở URL ấy mà không trả tiền. Cách an toàn là khi trang tải, máy chủ hỏi Stripe trạng thái thanh toán, đồng thời vẫn giữ webhook. Khi đó cả hai đường đều có thể chạy, nên tôi kiểm thử để chắc chắn cộng lại chúng chỉ xác nhận booking một lần.",
      },
    ],
  },
  'mi-147': {
    q: "Cùng một webhook được gửi hai lần. Làm sao chứng minh không có gì bị xử lý hai lần?",
    a: "Gửi trùng là hành vi bình thường của Stripe, không phải lỗi, nên phần xử lý phải idempotent: xử lý lại cùng sự kiện không làm thay đổi gì. Tôi thanh toán một lần, ghi lại trạng thái, rồi gửi lại đúng sự kiện đó nhiều lần. Sau đó tôi đếm bản ghi, không nhìn màn hình: một lần xác nhận booking, một bản ghi thanh toán, một lần cộng điểm, một email, một dòng hoa hồng. Rồi tôi gửi hai bản cùng lúc, vì phép kiểm tra kiểu 'đã thấy mã sự kiện này chưa?' có thể lọt ở cả hai request trước khi bên nào kịp lưu; ràng buộc duy nhất trong database mới là thứ bảo vệ thật sự. Tôi cũng kiểm thử lỗi giữa chừng: booking đã cập nhật nhưng cộng điểm lỗi, nên Stripe gửi lại. Lần gửi lại phải làm nốt phần thiếu mà không lặp phần đã xong. Cuối cùng là bảo mật: request thiếu chữ ký hoặc sai chữ ký phải bị từ chối và không thay đổi gì.",
    short: "Webhook trùng là bình thường, nên phần xử lý phải idempotent. Tôi gửi lại cùng sự kiện rồi đếm bản ghi trong database: một xác nhận, một thanh toán, một lần cộng điểm, một email. Tôi gửi song song để lộ tranh chấp, cho lỗi giữa chừng rồi gửi lại, và gửi chữ ký sai, phải bị từ chối.",
  },
  'mi-148': {
    q: "Khách bấm Thanh toán hai lần. Bạn kiểm thử để chắc chắn chỉ trừ tiền một lần thế nào?",
    a: "Khoá nút là tốt cho trải nghiệm, nhưng không phải lớp bảo vệ, nên tôi kiểm thử cả máy chủ. Trên UI (User Interface — giao diện người dùng), tôi bấm đúp, vừa nhấn Enter vừa bấm chuột, dùng mạng chậm, tải lại trang khi đang thanh toán, và quay lại rồi trả lần nữa. Rồi tôi mở cùng booking ở hai tab, hoặc trên điện thoại và web, và thanh toán ở cả hai. Sau đó tôi bỏ qua màn hình, gửi hai request giống hệt nhau cùng lúc vào API (Application Programming Interface — giao diện lập trình ứng dụng). Kết quả kỳ vọng: một thanh toán thành công trên Stripe và một booking. Về kỹ thuật, Stripe hỗ trợ idempotency key: cùng một key trả về kết quả ban đầu thay vì tạo lần trừ tiền thứ hai. Nên tôi kiểm tra key gắn với lần thanh toán và giữ nguyên khi mạng lỗi phải gửi lại; nếu code tạo key mới mỗi lần bấm thì coi như không có bảo vệ. Sai sót ngược lại cũng quan trọng: khách thật sự muốn đặt thêm booking thứ hai không được bị chặn vì tưởng trùng.",
    short: "Khoá nút không phải lớp bảo vệ. Tôi bấm đúp, tải lại, quay lại, trả ở hai tab, rồi gửi request song song thẳng vào API (Application Programming Interface — giao diện lập trình ứng dụng). Tôi kỳ vọng một thanh toán trên Stripe và một booking. Idempotency key phải giữ nguyên khi gửi lại, và booking thứ hai có chủ đích không được bị chặn.",
  },
  'mi-149': {
    q: "Bạn kiểm thử cách tính và làm tròn điểm loyalty thế nào?",
    a: "Tôi bắt đầu bằng câu hỏi, vì lỗi làm tròn thường đến từ quy tắc không rõ. Làm tròn xuống, lên hay gần nhất? Theo từng món hay trên tổng? Trước hay sau giảm giá, thuế và phí? Phần trả bằng điểm có được tích điểm không? Giả sử quy tắc là một điểm mỗi bảng, làm tròn xuống, và giỏ có ba món giá 9,99. Tính theo từng món được 27 điểm; tính trên tổng 29,97 được 29 điểm. Cả hai đều có vẻ hợp lý, nên chỉ yêu cầu mới quyết định được. Tôi chọn số tiền quanh biên như 9,99, 10,00 và 10,01, số quá nhỏ không đủ một điểm, chương trình nhân hệ số như một phẩy năm lần, và một giá trị lớn. Rồi tôi kiểm tra mọi nơi hiện cùng một số: xem trước khi thanh toán, trang xác nhận, email, lịch sử và số dư. Tôi cũng kiểm chứng trong database rằng số dư bằng tổng các dòng trong sổ điểm, vì số dư lưu riêng có thể bị lệch dần.",
    short: "Lỗi làm tròn đến từ quy tắc không rõ, nên tôi hỏi: làm tròn xuống hay gần nhất, theo món hay trên tổng, trước hay sau giảm giá? Ba món 9,99, một điểm mỗi bảng làm tròn xuống: theo món được 27, trên tổng được 29. Tôi kiểm thử quanh từng biên, số nhỏ, hệ số nhân, và kiểm tra bản xem trước, lịch sử, số dư và tổng sổ điểm đều khớp.",
  },
  'mi-150': {
    q: "Booking bị huỷ hoặc được hoàn tiền. Điểm loyalty phải xử lý thế nào?",
    a: "Có hai chiều, và mọi người hay quên chiều thứ hai: điểm kiếm được từ booking bị thu hồi, và điểm đã dùng cho booking được trả lại. Huỷ toàn bộ thì cả hai đều phải đảo hết. Hoàn một phần thì tôi cần quy tắc. Ví dụ booking 100 bảng được 100 điểm và hoàn 30 bảng: tôi kỳ vọng trừ 30 điểm. Khi hoàn nhiều lần, các phần đã làm tròn cộng lại không được vượt số điểm ban đầu. Tôi kiểm tra việc thu hồi là một dòng mới trong sổ điểm gắn với booking, không phải sửa hay xoá dòng cũ, để giải thích được lịch sử cho khách. Tôi kiểm thử huỷ trước khi điểm được dùng, điểm trả lại mà hạn gốc đã qua, và điểm kiếm trong chương trình nhân hệ số, phải thu hồi theo đúng hệ số đó. Và vì hoàn tiền đi qua webhook, tôi gửi lại sự kiện hoàn tiền và xác nhận điểm chỉ bị thu hồi một lần.",
    short: "Hai chiều: điểm đã kiếm bị thu hồi, điểm đã dùng được trả lại. Hoàn 30 bảng trên booking 100 bảng được 100 điểm thì trừ 30, và nhiều lần hoàn không trừ quá số đã kiếm. Thu hồi là một dòng mới trong sổ điểm. Tôi kiểm thử điểm đang chờ, điểm hết hạn, hệ số chương trình, và webhook hoàn tiền bị lặp.",
    followUps: [
      {
        question: "Khách đã tiêu hết số điểm cần thu hồi thì bạn kỳ vọng gì?",
        answer:
          "Đó là quyết định nghiệp vụ: cho phép số dư âm, chỉ trừ phần còn lại, hoặc trừ giá trị đó vào tiền hoàn. Tôi đề nghị product owner chọn rồi mới kiểm thử, gồm cả việc số dư âm ảnh hưởng thế nào tới lần tích điểm và đổi điểm sau. Nếu chưa ai quyết định thì đây còn là rủi ro gian lận: đặt chỗ, nhận điểm, tiêu điểm, rồi huỷ.",
      },
    ],
  },
  'mi-151': {
    q: "Hai khách cùng đặt chỗ cuối cùng một lúc. Bạn kiểm thử thế nào?",
    a: "Quy tắc tôi bảo vệ rất đơn giản: số chỗ đã xác nhận không bao giờ vượt sức chứa, và không ai phải trả tiền cho chỗ mình không có. Tôi đặt sức chứa bằng một, đưa hai tài khoản tới bước thanh toán, rồi trả tiền cùng lúc, đầu tiên bằng tay, sau đó bằng request API (Application Programming Interface — giao diện lập trình ứng dụng) song song, vì bấm tay hiếm khi trúng thời điểm tranh chấp. Đúng một booking được thành công; khách còn lại nhận thông báo rõ ràng và không bị trừ tiền, hoặc được hoàn tự động nếu tiền đã trừ. Tiếp theo tôi kiểm thử giữ chỗ: bắt đầu khi nào, kéo dài bao lâu, khách thứ hai thấy gì trong lúc đó, và điều gì xảy ra khi hết giờ giữ mà khách đầu vẫn ở trang thanh toán. Tôi cũng kiểm thử đặt cho nhiều người khi số chỗ còn lại ít hơn, huỷ để nhả chỗ, và danh sách chờ nếu có. Cuối cùng tôi đếm số chỗ đã xác nhận trong database so với sức chứa, vì màn hình có thể trông đúng trong khi dữ liệu đã bán quá.",
    short: "Số chỗ xác nhận không bao giờ vượt sức chứa, và không ai trả tiền cho chỗ mình không có. Tôi đặt sức chứa bằng một và gửi thanh toán song song từ hai tài khoản: một thành công, một không bị trừ hoặc được hoàn. Tôi kiểm thử hết giờ giữ khi đang thanh toán, đặt theo nhóm, nhả chỗ, rồi so số chỗ xác nhận với sức chứa trong database.",
  },
  'mi-152': {
    q: "Bạn chỉ có một ngày để kiểm thử thanh toán, booking và loyalty trước khi phát hành. Bạn kiểm thử gì trước?",
    a: "Tôi xếp theo mức thiệt hại: sai tiền trước, sai booking thứ hai, sai điểm thứ ba, hiển thị cuối cùng. Buổi sáng tôi phủ đường tiền: một thanh toán thành công, một lần bị từ chối rồi thử lại, một lần xác thực, bấm đúp, webhook lặp, hoàn toàn phần và một phần. Ca nào tôi cũng so booking, Stripe và database. Tiếp theo là booking: chỗ cuối cùng, huỷ đúng mốc chính sách, và hết giờ giữ chỗ. Rồi tới điểm: tích, dùng, và thu hồi khi hoàn tiền, kèm một biên làm tròn. Còn thời gian thì kiểm tra email, thông báo và thiết bị khác. Giữa ngày tôi đã báo tình trạng kèm rủi ro còn mở, không đợi tới cuối ngày. Trong báo cáo cuối, tôi nêu đã kiểm thử gì, chưa kiểm thử gì, và khuyến nghị của mình. Tôi cũng đề nghị một lưới an toàn: giám sát thanh toán không có booking và booking không có thanh toán, để thứ bị sót được phát hiện trong vài phút chứ không phải do khách báo.",
    short: "Tôi xếp theo thiệt hại: tiền, booking, điểm, rồi hiển thị. Trước tiên là thành công, từ chối và thử lại, xác thực, bấm đúp, webhook lặp và hoàn tiền, so booking, Stripe và database. Rồi chỗ cuối, mốc huỷ, hết giờ giữ, sau đó tích và thu hồi điểm. Tôi báo trung thực phần chưa kiểm thử và đề nghị giám sát thanh toán không có booking.",
  },
};
