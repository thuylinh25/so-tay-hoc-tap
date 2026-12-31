# Trang 1 — Giới thiệu & Kinh nghiệm dự án

## Giới thiệu bản thân và kinh nghiệm testing của bạn

Tôi có X năm kinh nghiệm trong kiểm thử phần mềm, chủ yếu test Web và API. Công việc của tôi gồm phân tích requirement, viết test case, thực hiện test, report bug và phối hợp với dev để fix bug.

## Trình bày dự án gần nhất bạn tham gia

Dự án gần nhất tôi tham gia là hệ thống web banking/fintech. Tôi phụ trách viết test case, thực hiện functional test, integration test và regression test.

## Luồng nghiệp vụ chính của dự án gần nhất bạn tham gia là gì?
<!-- id: luong-nghiep-vu-chinh-cua-du-an-do-la-gi -->

Ví dụ luồng chuyển tiền: đăng nhập → nhập thông tin người nhận → xác thực OTP → hệ thống xử lý giao dịch → hiển thị kết quả.

## Vai trò cụ thể của bạn trong dự án

Tôi chịu trách nhiệm phân tích requirement, viết test case, thực hiện test, report bug và verify bug sau khi dev fix.

# Trang 1 — Test case & Test design

## Khi test một chức năng, bạn thiết kế test case như thế nào?
<!-- same: manual-test-13-cau-thuong-gap:khi-test-mot-chuc-nang-function-ban-thuong-thiet-ke-nhung-test-case-nao -->
<!-- hidden: trùng câu ở tài liệu khác (xem "same") -->

Tôi phân tích requirement, xác định business rule và thiết kế test case cho happy path, validation input, boundary value, negative case và exception case.

## Làm thế nào để đảm bảo test case có độ bao phủ tốt?
<!-- same: manual-test-13-cau-thuong-gap:lam-the-nao-de-dam-bao-test-case-co-do-bao-phu-tot -->
<!-- hidden: trùng câu ở tài liệu khác (xem "same") -->

Áp dụng test design technique, kiểm tra positive và negative case, trace test case với requirement để tránh thiếu case.

## Một test case thường gồm những thông tin gì?

Test case ID, title, pre-condition, test steps, test data, expected result, actual result, status.

## Các kỹ thuật test bạn thường sử dụng
<!-- same: manual-test-13-cau-thuong-gap:ban-su-dung-nhung-ky-thuat-test-nao-khi-viet-test-case -->
<!-- hidden: trùng câu ở tài liệu khác (xem "same") -->

Equivalence Partitioning, Boundary Value Analysis, Decision Table, State Transition, Error Guessing.

## Giải thích Equivalence Partitioning

Là kỹ thuật chia dữ liệu đầu vào thành các nhóm hợp lệ và không hợp lệ để giảm số lượng test case nhưng vẫn đảm bảo coverage.

## Ví dụ về Equivalence Partitioning
<!-- same: manual-test-13-cau-thuong-gap:hay-lay-vi-du-test-case-su-dung-equivalence-partitioning -->
<!-- hidden: trùng câu ở tài liệu khác (xem "same") -->

Trường age từ 18–60: <18 invalid, 18–60 valid, >60 invalid.

## Giải thích Boundary Value Analysis

Test các giá trị ở biên của input vì đây là nơi dễ xảy ra lỗi.

## Ví dụ Boundary Value Analysis

Input 1–100 → test: 0, 1, 2, 99, 100, 101.

# Trang 2 — Functional testing

## Hãy nêu các test case cho chức năng login

Login thành công, sai password, sai username, bỏ trống field, password sai nhiều lần bị khóa.

## Khi test một form input bạn test những gì?

Validation dữ liệu, định dạng input, boundary value, error message, security cơ bản.

## Bạn kiểm tra business logic như thế nào?

Đọc requirement, xác định rule và viết test case kiểm tra từng rule.

## Happy case và Unhappy case là gì?

Happy case là luồng hoạt động đúng theo expected flow. Unhappy case là các trường hợp lỗi hoặc exception.

# Trang 3 — Integration testing

## Integration testing là gì?

Là kiểm thử sự tương tác giữa các module hoặc service trong hệ thống.

## Bạn đã từng làm integration testing chưa?
<!-- same: manual-test-13-cau-thuong-gap:ban-da-thuc-hien-integration-testing-chua-hay-mo-ta-cac-test-case-tich-hop-happy -->
<!-- hidden: trùng câu ở tài liệu khác (xem "same") -->

Tôi đã test tích hợp giữa UI – API – Database.

## Ví dụ test tích hợp
<!-- same: manual-test-13-cau-thuong-gap:ban-da-thuc-hien-integration-testing-chua-hay-mo-ta-cac-test-case-tich-hop-happy -->
<!-- hidden: trùng câu ở tài liệu khác (xem "same") -->

UI gửi request → API xử lý → DB lưu dữ liệu → API trả response → UI hiển thị kết quả.

# Trang 3 — API testing

## Bạn đã từng test API chưa?

Tôi dùng Postman để test API.

## Cấu trúc test case API
<!-- same: api-testing:cau-truc-mot-test-case-api-gom-gi -->
<!-- hidden: trùng câu ở tài liệu khác (xem "same") -->

Endpoint, method, request param/body, expected status code, expected response body.

## Khi test API bạn kiểm tra những gì?
<!-- same: api-testing:khi-test-mot-api-can-kiem-tra-nhung-gi -->
<!-- hidden: trùng câu ở tài liệu khác (xem "same") -->

Status code, response body, schema, dữ liệu DB và thời gian response.

# Trang 3 — Bug management

## Vòng đời của bug
<!-- same: manual-test-13-cau-thuong-gap:vong-doi-cua-bug-gom-nhung-trang-thai-nao -->
<!-- hidden: trùng câu ở tài liệu khác (xem "same") -->

New → Assigned → Open → Fixed → Retest → Closed.

## Một bug report tốt cần những gì?

Summary, step to reproduce, expected result, actual result, severity, priority, screenshot/log.

## Severity và Priority khác nhau thế nào?

Severity là mức độ ảnh hưởng của bug, Priority là mức độ ưu tiên fix bug.

# Trang 4 — Issue & kinh nghiệm làm việc

## Bạn gặp khó khăn gì trong dự án?
<!-- same: manual-test-13-cau-thuong-gap:trong-du-an-ban-thuong-gap-nhung-issue-gi-ban-xu-ly-nhu-the-nao -->
<!-- hidden: trùng câu ở tài liệu khác (xem "same") -->

Requirement không rõ ràng hoặc môi trường test lỗi.

## Bạn xử lý issue như thế nào?
<!-- same: manual-test-13-cau-thuong-gap:trong-du-an-ban-thuong-gap-nhung-issue-gi-ban-xu-ly-nhu-the-nao -->
<!-- hidden: trùng câu ở tài liệu khác (xem "same") -->

Trao đổi với BA/Dev để clarify requirement hoặc báo team phụ trách môi trường.

## Bạn làm gì khi dev nói bug không phải bug?

Tôi sẽ review requirement, cung cấp evidence và trao đổi lại với team.

# Trang 4 — Test report & quy trình QA

## Test report gồm những gì?
<!-- same: manual-test-13-cau-thuong-gap:test-report-thuong-bao-gom-nhung-thong-tin-gi -->
<!-- hidden: trùng câu ở tài liệu khác (xem "same") -->

Scope test, số test case pass/fail, bug list, risk và conclusion.

## Các loại test bạn đã thực hiện

Functional test, integration test, regression test, smoke test, UAT support.
