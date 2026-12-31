# Trang 2 — Q1-Q4 Nguyên lý cơ bản System Design

## Rate Limiting là gì?

Rate Limiting là kiểm soát số lượng request client được gửi trong một khoảng thời gian. Hai cách phổ biến là Token Bucket (token bị trừ khi có request và được nạp lại theo thời gian) và Fixed Window (ví dụ 100 req / cửa sổ 1 phút rồi reset). Nó cần thiết để ngăn DDoS, bảo vệ backend và kiểm soát chi phí, và được dùng ở API Gateway và Auth Service — ví dụ API Gateway rate limiting 1000 req/phút cho mỗi user.

## Cache-Aside, Write-Through và Write-Behind khác nhau như thế nào?

Cache-Aside là cách app kiểm tra cache trước, nếu miss thì truy vấn DB — đây là cách đơn giản và phổ biến nhất, như cache newsfeed của Instagram. Write-Through là app ghi vào Cache và DB cùng lúc. Write-Behind là app ghi vào Cache trước, rồi ghi bất đồng bộ vào DB sau. Cache thường dùng Redis hoặc Memcached.

## CAP Theorem là gì?
CAP Theorem gồm ba thuộc tính Consistency, Availability và Partition Tolerance, và một hệ chỉ chọn được 2 trong 3. AP là Available + Partition Tolerant, ví dụ Dynamo và Cassandra; CP là Consistent + Partition Tolerant, ví dụ HBase và MongoDB; còn CA (Consistent + Available) chỉ đúng với single node, không phải hệ phân tán. Vì trong hệ phân tán, P là điều bắt buộc nên thực tế phải chọn AP hoặc CP.

# Trang 3 — Q5-Q8 Sharding, DB cơ bản

## Consistent Hashing là gì?
Consistent Hashing là vòng hash (hash ring) với các virtual node, giúp tránh phải hash lại toàn bộ khi thêm hoặc bớt server. Nó cần thiết để mở rộng không downtime và giảm thiểu việc di chuyển key. Consistent Hashing được dùng ở DynamoDB, Cassandra, CDN và Load Balancer, ví dụ vòng AWS Dynamo và Cassandra.

## Sharding và Partitioning khác nhau như thế nào?
Sharding là chia ngang dữ liệu qua các DB khác nhau (khác máy), còn Partitioning là chia trong cùng một DB (cùng instance). Ví dụ bảng Users được chia theo user_id hash thành Shard1 (0-33%), Shard2 (34-66%) và Shard3 (67-100%). Sharding giúp tăng khả năng ghi và đọc khi dữ liệu tăng, nhưng nhược điểm là join phức tạp và resharding khó, nên dùng ở ứng dụng quy mô lớn và microservices.

## Khi nào dùng SQL, khi nào dùng NoSQL?

SQL có ACID và tính nhất quán mạnh, có cấu trúc, hỗ trợ join và scale theo chiều dọc, nên dùng cho Payments, banking và quản lý kho. NoSQL theo BASE với nhất quán cuối cùng (eventual), schema linh hoạt, mở rộng ngang và tự động sharding, nên dùng cho Feed, chat, IoT và session store — ví dụ newsfeed Instagram dùng Cassandra. Việc lựa chọn là cân bằng giữa nhất quán, khả năng mở rộng và linh hoạt.

# Trang 4 — Q9-Q12 Đào sâu về Database

## Vấn đề N+1 Query là gì và cách khắc phục?

N+1 Query là việc chạy 1 query lấy danh sách N bản ghi, rồi lặp qua từng bản ghi và chạy thêm 1 query lấy dữ liệu liên quan, thành N+1 query — ví dụ lấy 10 bài viết rồi lấy tác giả của từng bài là 11 query. Cách fix là gộp thành một truy vấn dạng `SELECT * FROM users WHERE id IN (...)`, hoặc giải quyết bằng JOIN, Batch hay Eager loading. Vấn đề này thường gặp ở ORM như Hibernate, Django và phải xử lý vì nó là "kẻ giết hiệu năng", làm tăng độ trễ API.

## ACID và BASE khác nhau như thế nào?
ACID là Atomic, Consistent, Isolated, Durable, gắn với cơ sở dữ liệu SQL, với tính nhất quán mạnh và giao dịch nguyên tử. BASE là Basically Available, Soft state, Eventual consistency, gắn với cơ sở dữ liệu NoSQL, với khả dụng cao và nhất quán cuối cùng. Đây là đánh đổi giữa nhất quán mạnh và khả dụng: Payments cần ACID, còn Cassandra theo hướng BASE (AP).

# Trang 5 — Q13-Q16 Thiết kế API

## Idempotency là gì?

Idempotency nghĩa là gửi cùng một request nhiều lần thì kết quả vẫn giống nhau. Cơ chế thường dùng: client gửi `POST /pay` kèm Idempotency-Key (ví dụ abc123), server kiểm tra Key Store (Redis) — nếu key đã tồn tại thì trả kết quả đã lưu, nếu chưa thì xử lý và lưu kết quả, nhờ đó không bị tính phí trùng. Idempotency được dùng ở Payment APIs như Stripe, UPI, Razorpay; Stripe dùng Idempotency-Key cho các khoản charge.

## Pagination kiểu Offset và Cursor khác nhau như thế nào?

Offset dùng dạng `?offset=20&limit=10`, tức bỏ qua 20 dòng; cách này đơn giản, dễ làm, nhưng chậm O(n) và dễ bị lặp hoặc sót dòng giữa các trang khi có dữ liệu được thêm hoặc xóa, nên phù hợp cho dashboard quản trị hoặc ít dữ liệu. Cursor dùng dạng `?cursor=ey...&limit=10` và trả về next_cursor; cách này nhanh vì dùng index nhảy thẳng tới vị trí cần đọc và ổn định cho cuộn vô hạn, nhưng không nhảy tới một trang bất kỳ được và khó cài đặt hơn, nên phù hợp cho Feed và dữ liệu lớn. Ví dụ điển hình là cuộn newsfeed.

# Trang 6 — Q17-Q20 Auth & Bảo mật

## JWT, Session và OAuth2 khác nhau như thế nào?
JWT là stateless, có cấu trúc header.payload.signature, trong đó client giữ token và server xác thực token đó. Session là stateful, server lưu SID còn client giữ Cookie trỏ tới dữ liệu lưu trong Memory/Redis của server. OAuth2 là luồng qua Auth Server theo dạng User → App → Auth Server → Code → Token (code grant flow). Về nơi dùng: JWT cho microservices, Session cho web app, OAuth2 cho Google Login — đây là đánh đổi giữa khả năng mở rộng và bảo mật.

## JWT hoạt động như thế nào?

JWT được encode theo dạng base64(header).base64(payload).signature, tức gồm ba phần Header, Payload và Signature. Khi login, server tạo Access token ngắn hạn (ví dụ 15 phút) và Refresh token dài hạn (ví dụ 7 ngày, xoay vòng). Ở mỗi request, client gửi kèm Access token, server kiểm tra chữ ký và thời hạn; payload bị sửa thì chữ ký không còn khớp. Payload chỉ được encode chứ không mã hóa, nên không để thông tin nhạy cảm trong đó. JWT cần thiết vì xác thực stateless giúp giảm số lần truy vấn DB, và được dùng để xác thực API và mobile app.

# Trang 7 — Q21-Q24 Mẫu thiết kế Microservices

## Monolith và Microservices khác nhau như thế nào?

Monolith là một codebase và một lần deploy; nó đơn giản, phát triển nhanh, dễ test, nhưng khó mở rộng và một lỗi có thể làm sập toàn bộ. Microservices là các service nhỏ độc lập, mỗi service có DB riêng; nó mở rộng tốt, deploy độc lập và đa dạng công nghệ, nhưng phức tạp hơn, có độ trễ mạng và giao dịch phân tán. Monolith phù hợp cho startup giai đoạn đầu, còn Microservices được Netflix, Amazon dùng ở quy mô lớn.

## API Gateway Pattern là gì?

API Gateway Pattern là điểm vào duy nhất cho mọi client. Gateway xử lý các việc chung gồm Auth, Rate Limiting, Routing, Aggregation và Logging, nhờ đó tập trung các mối quan tâm chung (cross-cutting) thay vì lặp lại ở từng service. Các ví dụ quen thuộc là Netflix Zuul, AWS API Gateway và Kong, với Amazon API Gateway xử lý hàng triệu request.

# Trang 8 — Q25-Q28 Message Queues

## Kafka hoạt động như thế nào?
Kafka là một log phân tán: Producer ghi vào Topic Partitions, Broker lưu trữ, và Consumer đọc theo offset, trong đó offset đóng vai trò như con trỏ vị trí đọc. Các consumer được tổ chức thành Consumer Group để xử lý song song. Kafka cần thiết vì throughput cao, có thứ tự theo từng partition, mở rộng tốt và lưu bền; nó được dùng cho newsfeed LinkedIn và sự kiện chuyến đi Uber, và Netflix dùng Kafka cho sự kiện xem video với lưu lượng rất lớn.

## RabbitMQ và Kafka khác nhau như thế nào?

RabbitMQ thuộc loại smart broker với delivery kiểu push, độ trễ thấp (ms), throughput trung bình, lưu trữ in-memory + disk, không replay và giữ thứ tự theo queue. Kafka thuộc loại log với delivery kiểu pull, độ trễ cao hơn, throughput rất cao (hàng triệu msg/giây), lưu trữ trên disk log, có replay nhờ lưu bền và giữ thứ tự theo partition. RabbitMQ phù hợp cho tác vụ, RPC và job cần độ trễ thấp, còn Kafka phù hợp cho streaming, phân tích và event sourcing.

# Trang 10 — Q33-Q36 Transaction & Lock

## Optimistic Locking và Pessimistic Locking khác nhau như thế nào?

Optimistic Locking không khóa mà kiểm tra version rồi retry nếu không khớp: ví dụ T1 và T2 cùng đọc A ở version 1, T1 ghi trước nên A lên version 2, T2 ghi sau với version 1 thì không khớp nên thất bại và phải thử lại. Pessimistic Locking khóa hẳn dòng bằng `SELECT FOR UPDATE`: T1 khóa dòng khiến T2 phải chờ, T1 commit và mở khóa thì T2 mới tiếp tục. Cả hai đều nhằm ngăn mất cập nhật (lost update) khi xử lý concurrency; Optimistic dùng cho giỏ hàng e-commerce, còn Pessimistic dùng cho đặt vé.

## Saga Pattern là gì?
Saga Pattern là transaction phân tán xuyên microservices, thực hiện thông qua choreography (dùng event) hoặc orchestration (dùng orchestrator), kèm compensating transaction để bù trừ khi có lỗi. Luồng ví dụ là Order → Payment → Inventory thành công, còn nếu lỗi thì chạy bước bù trừ (compensate). Saga cần thiết để tránh 2PC trong microservices và xử lý các transaction chạy lâu dài, dùng cho luồng đặt hàng e-commerce, đặt vé du lịch và chuyển tiền.

# Trang 11 — Q37-Q40 Thiết kế hệ thống thực tế

## Thiết kế Newsfeed Instagram như thế nào?

Khi user đăng bài, Fanout service ghi bài vào timeline của người theo dõi theo cách Fanout on Write, sau đó feed được xếp hạng và phục vụ qua CDN + Cache. Cách này giúp feed nhanh, xếp hạng cá nhân hóa và mở rộng cho hàng triệu người dùng. Mô hình này cũng được dùng cho timeline của Instagram, Facebook và Twitter. Với tài khoản có hàng triệu follower, ghi vào từng timeline quá tốn, nên thường kết hợp Fanout on Read: chỉ lấy bài của họ khi người theo dõi mở feed.

# Trang 14 — Q49-Q50 Quy mô lớn & Luồng trình duyệt

## Chuyện gì xảy ra khi bạn gõ google.com?

Hành trình đầy đủ gồm 10 bước: kiểm tra cache trình duyệt; tra cứu DNS ra IP; bắt tay TCP (SYN/SYN-ACK/ACK); bắt tay TLS để có HTTPS bảo mật; gửi HTTP Request GET google.com; Load Balancer định tuyến tới Data Center gần nhất; App Server kiểm tra Cache (Redis); truy vấn DB nếu cache miss; phản hồi HTML/CSS/JS; cuối cùng trình duyệt render và paint trang. Google dùng Anycast DNS, Global Load Balancer và Edge Cache trong hành trình này.
