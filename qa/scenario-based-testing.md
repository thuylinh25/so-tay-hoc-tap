# Tư duy theo tình huống

## Test scenario khác test case ở điểm nào?

Scenario mô tả mục tiêu của người dùng, còn test case là một điều kiện cụ thể để kiểm chứng mục tiêu đó. Ví dụ scenario "chuyển tiền cho người nhận đã lưu" có thể sinh ra các test case: số tiền đúng bằng hạn mức, số dư không đủ, OTP hết hạn. Một scenario thường có nhiều test case, mỗi test case có dữ liệu và kết quả mong đợi riêng.

## Nhận một tính năng mới, bạn tìm test scenario bằng cách nào?

Tôi bắt đầu từ người dùng và luồng chính, rồi hỏi mỗi bước có thể hỏng ra sao. Cụ thể là bốn câu hỏi: ai dùng, luồng chính là gì, bước nào có thể sai (dữ liệu, biên, hết phiên, mất mạng), và bước đó gọi tới hệ thống nào. Chỗ requirement chưa rõ tôi ghi thành câu hỏi cho BA/PO thay vì tự đoán.

## Negative testing khác edge case testing thế nào?

Negative testing đưa vào dữ liệu không hợp lệ và mong hệ thống từ chối; edge case thử điều kiện hiếm hoặc sát giới hạn, có khi vẫn hợp lệ. Ví dụ chuyển số tiền âm là negative; mở cùng một giỏ hàng ở hai tab rồi thanh toán là edge case.

## Exploratory testing có phải là bấm ngẫu nhiên không?

Không, exploratory testing có mục tiêu và giới hạn thời gian, chỉ là các bước không viết sẵn. Tôi đặt charter (ví dụ 60 phút tìm lỗi tính tiền ở màn thanh toán), dùng kết quả vừa thấy để quyết định thử gì tiếp, và ghi lại vùng đã thử, lỗi, câu hỏi và vùng còn bỏ ngỏ.

# Thanh toán & thương mại điện tử

## Thanh toán đã thành công nhưng đơn hàng vẫn Pending, bạn sẽ làm gì?

Tôi lần theo trạng thái giao dịch để tìm nó dừng ở hệ thống nào, trước khi kết luận lỗi ở đâu.

1. Lấy mã giao dịch và mã đơn, xác nhận bên cổng thanh toán là đã thu tiền hay mới giữ tiền.
2. Kiểm tra webhook: có được gửi không, phía mình có nhận và xử lý thành công không.
3. So bản ghi thanh toán với bản ghi đơn trong database, xem mã tham chiếu có khớp không.
4. Nếu database đã đúng thì kiểm tra cache và giao diện.
5. Xem bao nhiêu đơn bị ảnh hưởng, log bug kèm mã giao dịch và log.

Sau khi sửa, tôi test thêm ca webhook đến trễ, đến hai lần và không đến.

## Làm sao kiểm tra khách không bị trừ tiền hai lần?

Tôi cố tình gửi lại cùng một yêu cầu thanh toán và kiểm tra chỉ có đúng một giao dịch được ghi nhận. Các cách tạo tình huống: bấm nút Thanh toán liên tiếp, tải lại trang khi đang xử lý, mất mạng rồi thử lại, gửi lặp request API với cùng idempotency key, và gửi lại cùng một webhook. Tôi đối chiếu ở cả cổng thanh toán, database và lịch sử giao dịch của khách.

## Tổng tiền đơn hàng sai sau khi áp mã giảm giá, bạn điều tra và báo lỗi thế nào?

Tôi tính lại bằng tay theo quy tắc của mã, rồi so với số API trả về để biết lỗi ở phần tính toán hay phần hiển thị. Cần làm rõ: mã giảm trên tiền hàng hay cả phí ship, có mức giảm tối đa không, làm tròn thế nào, thuế tính trước hay sau giảm. Trong bug report tôi ghi cả phép tính mong đợi và phép tính thực tế để dev thấy ngay chỗ lệch.

# Ngân hàng, đặt chỗ & OTP

## Hai người cùng đặt chiếc ghế cuối cùng một lúc, bạn test thế nào?

Tôi gửi hai yêu cầu gần như đồng thời và mong chỉ một người được xác nhận. Người còn lại phải nhận thông báo rõ ràng và không bị trừ tiền, hoặc được hoàn tiền. Thao tác tay khó trùng thời điểm nên tôi dùng công cụ gửi request song song, rồi kiểm tra database chỉ có một booking cho ghế đó. Tôi cũng thử ca giữ ghế hết hạn để chắc ghế được nhả ra.

## Khi test chức năng chuyển tiền, sau giao dịch thành công bạn đối chiếu những gì?

Tôi kiểm tra tiền khớp ở cả hai phía: người gửi giảm đúng số tiền cộng phí, người nhận tăng đúng số tiền. Tiếp theo là trạng thái, mã tham chiếu, thời gian trong lịch sử của cả hai bên, thông báo gửi đi và hạn mức còn lại trong ngày. Với giao dịch thất bại, tôi xác nhận số dư không đổi hoặc đã được hoàn lại đủ.

## Bạn test chức năng OTP với những tình huống nào?

Tôi tập trung vào việc mã chỉ dùng được một lần, đúng người, đúng giao dịch và trong thời hạn. Tình huống: nhập đúng, nhập sai quá số lần cho phép, mã hết hạn, dùng lại mã đã dùng, gửi lại rồi nhập mã cũ, lấy mã của giao dịch này xác nhận giao dịch khác, bấm gửi lại liên tục để xem có giới hạn không.

# Vật thể quen thuộc

## Bạn sẽ test một cây ATM như thế nào?

Tôi ưu tiên rút tiền, vì rủi ro lớn nhất là tiền nhả ra không khớp với số dư bị trừ. Tình huống: vượt số dư, vượt hạn mức ngày, số tiền không chia được theo mệnh giá có trong máy, máy hết tiền, mất kết nối giữa lúc trừ tiền và nhả tiền, khách không lấy tiền. Sau đó mới tới thẻ và PIN (sai nhiều lần, thẻ hết hạn), biên lai, hết thời gian chờ và khả năng tiếp cận.

## Bạn sẽ test một chiếc thang máy như thế nào?

Tôi hỏi trước về số tầng, tải trọng và quy định an toàn, rồi ưu tiên an toàn trước chức năng. An toàn: cửa gặp vật cản phải mở lại, quá tải thì không chạy và có cảnh báo, mất điện, nút khẩn cấp. Chức năng: đến đúng tầng, thứ tự phục vụ khi nhiều người gọi, bấm tầng đang đứng. Cuối cùng là chạy liên tục giờ cao điểm và nút chữ nổi, âm báo tầng.

# Xử lý tình huống công việc

## Requirement không rõ ràng thì bạn làm gì?

Tôi nêu câu hỏi cụ thể cho BA/PO sớm, kèm ví dụ và các cách hiểu có thể, để họ dễ chốt. Trong lúc chờ, tôi test phần đã rõ, ghi lại giả định đang dùng và phần nào bị ảnh hưởng nếu giả định sai. Khi có câu trả lời, tôi xin cập nhật vào tài liệu để cả nhóm dùng chung.

## Bạn gặp một bug nhưng không tái hiện lại được, bạn xử lý ra sao?

Tôi thu thập bằng chứng ngay, rồi thay đổi từng yếu tố một để tìm điều kiện gây lỗi. Bằng chứng gồm thời điểm, tài khoản, dữ liệu, phiên bản, thiết bị, log và ảnh. Các yếu tố thường gây lỗi chập chờn: thao tác nhanh, mạng yếu, phiên hết hạn, cache, dữ liệu riêng của tài khoản. Nếu vẫn không ra, tôi vẫn log bug, ghi rõ tần suất gặp và những gì đã thử.

## Sắp release mà không đủ thời gian test hết, bạn chọn test gì trước?

Tôi chọn theo rủi ro: phần hỏng thì thiệt hại lớn và phần vừa thay đổi được test trước. Thứ tự thường là smoke test, luồng chính liên quan tới tiền và dữ liệu, chức năng mới sửa cùng vùng bị ảnh hưởng, rồi mới tới phần ít dùng. Tôi báo rõ phần nào chưa test và rủi ro kèm theo để PM quyết định release.
