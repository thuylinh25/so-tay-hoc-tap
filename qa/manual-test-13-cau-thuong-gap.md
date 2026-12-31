# Trang 1 — Câu hỏi phỏng vấn Manual Tester

## Giới thiệu bản thân và trình bày dự án gần nhất (vai trò, công việc, luồng nghiệp vụ chính).

Tôi có X năm kinh nghiệm trong kiểm thử phần mềm, chủ yếu test Web và API. Ở dự án gần nhất tôi làm tester cho hệ thống banking/fintech. Vai trò của tôi gồm phân tích requirement, viết test case, thực hiện functional test, integration test, regression test và report bug. Ví dụ luồng nghiệp vụ chính là luồng chuyển tiền: user đăng nhập → nhập thông tin người nhận → xác nhận OTP → hệ thống xử lý và trả về kết quả giao dịch.

## Bạn đã thực hiện Integration Testing chưa? Hãy mô tả các test case tích hợp (happy / unhappy case).

Tôi đã thực hiện integration testing giữa các module như UI – API – Database hoặc giữa các service. Ví dụ luồng chuyển tiền:

- **Happy case:** nhập đúng thông tin → OTP hợp lệ → giao dịch thành công → DB lưu transaction.
- **Unhappy case:** OTP sai → hệ thống trả lỗi; tài khoản không đủ tiền → giao dịch bị từ chối; service payment timeout → hệ thống hiển thị lỗi phù hợp.

## Khi test một chức năng (function), bạn thường thiết kế những test case nào?

Tôi thường cover các nhóm test case sau: happy path, validation input, boundary value, negative case, business rule, permission/role, exception handling và UI/UX basic. Ví dụ form login: login thành công, sai password, bỏ trống field, password sai nhiều lần bị lock account.

## Làm thế nào để đảm bảo test case có độ bao phủ tốt?

Tôi thường đọc kỹ requirement, phân tích business flow, áp dụng test design technique (equivalence partitioning, boundary value, decision table), kiểm tra cả positive và negative case. Ngoài ra tôi trace test case với requirement hoặc user story để đảm bảo không bỏ sót chức năng.

# Trang 2 — Câu hỏi phỏng vấn Manual Tester

## Bạn sử dụng những kỹ thuật test nào khi viết test case?

Một số kỹ thuật tôi thường dùng gồm: Equivalence Partitioning, Boundary Value Analysis, Decision Table, State Transition, Error Guessing và Pairwise testing. Những kỹ thuật này giúp giảm số lượng test case nhưng vẫn đảm bảo độ bao phủ tốt.

## Hãy lấy ví dụ test case sử dụng Equivalence Partitioning.

Ví dụ trường “Age” cho phép nhập từ 18–60. Các partition sẽ gồm: <18 (invalid), 18–60 (valid), >60 (invalid). Test case: nhập 15 → lỗi, nhập 30 → hợp lệ, nhập 65 → lỗi.

## Hãy nêu các test case cho một luồng nghiệp vụ bạn từng test.

Ví dụ luồng đăng nhập: login thành công, sai password, sai username, bỏ trống field, password sai quá 5 lần bị khóa, session timeout sau login, login bằng account bị disable.

## Bạn đã từng test API, Web, Mobile, DB chưa?

Tôi đã test Web và API. Với API tôi dùng Postman để gửi request và verify response code, response body và dữ liệu DB. Với Web tôi test UI, functional flow, validation và compatibility.

## Cấu trúc của một test case API gồm những gì?
<!-- same: api-testing:cau-truc-mot-test-case-api-gom-gi -->
<!-- hidden: trùng câu ở tài liệu khác (xem "same") -->

Một test case API thường gồm: API endpoint, method (GET/POST...), request parameter, request body, expected status code, expected response body và validation rule.

## Vòng đời của bug gồm những trạng thái nào?

Thông thường bug lifecycle gồm: New → Assigned → Open → Fixed → Retest → Closed. Nếu bug chưa được sửa đúng có thể chuyển sang Reopen.

## Trong dự án bạn thường gặp những issue gì? Bạn xử lý như thế nào?

Một số issue phổ biến là requirement không rõ ràng, môi trường test lỗi hoặc build không ổn định. Khi gặp các vấn đề này tôi thường trao đổi với BA/Dev để clarify requirement, log bug rõ ràng và theo dõi fix. Nếu môi trường lỗi tôi sẽ báo team DevOps để xử lý.

## Test report thường bao gồm những thông tin gì?

Test report thường gồm: phạm vi test, môi trường test, số lượng test case (pass/fail/block), danh sách bug quan trọng, risk còn tồn tại và kết luận về chất lượng build.

# Trang 3 — Câu hỏi phỏng vấn Manual Tester

## Bạn có kinh nghiệm test trong domain Banking không?

Tôi đã tham gia dự án liên quan đến banking/fintech với các chức năng như login, quản lý tài khoản, chuyển tiền và lịch sử giao dịch. Domain này yêu cầu test kỹ business rule và tính bảo mật của hệ thống.
