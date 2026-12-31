# Khái niệm API

## API là gì?

Giao diện để hai phần mềm giao tiếp: bên gọi gửi request, bên kia trả response theo định dạng đã thống nhất.

## API testing là gì và vì sao quan trọng?

Gửi request tới API và kiểm tra response, không cần UI. Nhanh, ổn định, phát hiện lỗi sớm khi UI chưa xong.

## Payload khác request sample data thế nào?

Payload là dữ liệu thực sự được gửi đi, thường nằm trong body của request; request sample data là dữ liệu mẫu (thường có trong tài liệu API) để minh hoạ payload cần trông thế nào. Cấu trúc và kiểu dữ liệu của payload thì gọi là schema.

## Path variable trong API là gì?

Phần động trong đường dẫn URL để chỉ định tài nguyên cụ thể, ví dụ `/users/{userId}/posts/{postId}`.

## Ưu điểm của định dạng JSON?

Nhẹ, dễ đọc với người, được hầu hết ngôn ngữ lập trình hỗ trợ sẵn, giúp các hệ thống khác nhau trao đổi dữ liệu.

## XML namespace dùng để làm gì?

Phân biệt các phần tử cùng tên thuộc ngữ cảnh khác nhau, bằng một URI định danh và một prefix (vd `h:table`, `f:table`).


# HTTP method và status code

## Method POST trong REST API làm gì?

Tạo tài nguyên mới trên server. Không idempotent: gọi lặp lại có thể tạo nhiều bản ghi.

## Method PUT trong REST API làm gì?

Cập nhật (thay thế) tài nguyên đã có. Idempotent: gọi nhiều lần cho cùng kết quả như gọi một lần.

## Idempotent nghĩa là gì?

Gọi một lần hay nhiều lần thì trạng thái server vẫn như nhau. GET, PUT, DELETE idempotent; POST thì không.

## Status code 201 nghĩa là gì?

Created: request thành công và đã tạo tài nguyên mới, thường trả về sau POST.

## Phân biệt status code 401 và 403?

401 Unauthorized: chưa xác thực hoặc token sai/hết hạn. 403 Forbidden: đã xác thực nhưng không đủ quyền.

## Nhóm status code 4xx và 5xx khác nhau thế nào?

4xx là lỗi phía client (request sai, thiếu quyền, không có tài nguyên); 5xx là lỗi phía server (vd 500 Internal Server Error).

## Khi nào đặt dữ liệu vào header, body hay query parameter?

Header: xác thực, định dạng, metadata. Body: dữ liệu chính cần xử lý. Query: lọc, tìm kiếm, phân trang trong GET.


# Xác thực

## Vì sao cần xác thực API?

Để xác minh client là ai và có quyền truy cập không, bảo vệ dữ liệu nhạy cảm khỏi truy cập trái phép.

## Basic Authentication hoạt động thế nào?

Gửi `username:password` mã hoá Base64 trong header ở mỗi request. Đơn giản nhưng kém an toàn, bắt buộc dùng HTTPS.

## OAuth là gì?

Giao thức dựa trên token, dùng cho ủy quyền: người dùng cho ứng dụng truy cập tài nguyên mà không phải chia sẻ mật khẩu.


# SOAP, REST, GraphQL

## SOAP là gì?

Giao thức trao đổi dữ liệu có chuẩn chặt chẽ, chỉ dùng XML, mô tả service bằng WSDL, có bảo mật riêng WS-Security.

## REST là gì?

Kiểu kiến trúc (không phải giao thức) dùng HTTP method trên tài nguyên định danh bằng URI; nhẹ, nhanh, hỗ trợ JSON, XML, text.

## Điểm khác biệt chính giữa SOAP và REST?

SOAP là giao thức, chỉ XML, nặng, bảo mật WS-Security. REST là kiểu kiến trúc, nhiều định dạng, nhẹ, dùng bảo mật tầng HTTPS/token.

## Khi nào nên chọn SOAP?

Khi cần bảo mật mạnh, giao dịch phức tạp đảm bảo ACID, độ tin cậy cao, hoặc tích hợp với hệ thống cũ (ngân hàng, tài chính).

## Khi nào nên chọn GraphQL?

Khi client cần lấy đúng field cần (tránh over-fetching), nhiều frontend dùng chung API, dữ liệu nhiều quan hệ.


# Postman và Newman

## Khi test một API cần kiểm tra những gì?

Status code, response body, schema, dữ liệu trong DB và thời gian phản hồi.

## Cấu trúc một test case API gồm gì?

Endpoint, method, request param/body, status code kỳ vọng và response body kỳ vọng.

## Làm sao nối nhiều request thành luồng end-to-end trong Postman?

Ở tab Scripts > Post-response (bản cũ là tab Tests), lưu giá trị từ response vào biến, request sau dùng `{{biến}}`; chạy cả collection bằng Collection Runner.

## Pre-request script trong Postman dùng khi nào?

Khi cần sinh dữ liệu động trước khi gửi request, ví dụ số tiền ngẫu nhiên cho API chuyển khoản.

## Lưu giá trị vào collection variable trong Postman bằng lệnh nào?

`pm.collectionVariables.set('apiToken', value)`; đọc lại bằng `pm.collectionVariables.get('apiToken')`.

## Newman là gì?

Công cụ dòng lệnh chạy collection Postman (cài qua npm), dùng để đưa API test vào pipeline CI/CD.


# Hiệu năng, bảo mật, gateway

## Các chỉ số khi kiểm thử hiệu năng API?

Response time, throughput (request/giây), error rate, latency và mức dùng tài nguyên (CPU, RAM, network).

## Throughput khác latency thế nào?

Throughput là số request xử lý được mỗi giây; latency là độ trễ trước khi dữ liệu bắt đầu được truyền về.

## Các lỗ hổng bảo mật API thường gặp?

Injection (vd SQL Injection), XSS, broken authentication/authorization và lộ dữ liệu nhạy cảm (data exposure).

## Test lỗi broken authorization của API thế nào?

Đăng nhập bằng user không đủ quyền rồi gọi API dành cho quyền cao hơn, hoặc đổi ID sang tài nguyên của người khác; API phải từ chối, thường trả 403 hoặc 404. Còn gọi khi không có token hoặc token hết hạn là test xác thực (authentication), phải trả 401.

## API Gateway là gì?

Cổng vào chung trước nhiều API: định tuyến request, xác thực, giới hạn tần suất (rate limit), cache và logging.

## API Gateway ảnh hưởng thế nào đến việc test API?

Phải test thêm gateway: áp đúng chính sách bảo mật, chặn khi vượt rate limit, định tuyến đúng service, cache và logging.
