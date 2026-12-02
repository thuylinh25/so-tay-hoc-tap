# Trang 1 — Nền tảng Cloud Computing

## Cloud Computing là gì và có năm đặc điểm chính nào?

Cloud Computing là mô hình cung cấp dịch vụ điện toán qua internet, cho phép truy cập mạng theo yêu cầu vào một nguồn tài nguyên dùng chung (shared pool) gồm server, storage, ứng dụng và dịch vụ; các tài nguyên này có thể được cấp phát nhanh chóng và giải phóng với nỗ lực quản lý tối thiểu. Mô hình này mang lại khả năng đổi mới nhanh hơn, tài nguyên linh hoạt và lợi thế kinh tế theo quy mô — ví dụ quen thuộc là YouTube, Google Drive hay Gmail, nơi người dùng không phải lo về server hay bảo trì. Năm đặc điểm chính của cloud gồm: **On-demand Self-Service** (người dùng tự cấp phát tài nguyên, không cần con người can thiệp), **Broad Network Access** (truy cập từ bất kỳ đâu qua internet), **Resource Pooling** (tài nguyên được chia sẻ giữa nhiều người dùng theo kiểu multi-tenant), **Rapid Elasticity** (tài nguyên mở rộng hoặc thu nhỏ nhanh chóng) và **Measured Service** (mức sử dụng được giám sát, kiểm soát và tính phí theo pay-as-you-go).

# Trang 2 — Các mô hình dịch vụ cloud

## IaaS, PaaS và SaaS khác nhau như thế nào về quyền kiểm soát và phần người dùng phải quản lý?

Ba mô hình dịch vụ cloud khác nhau ở mức độ quyền truy cập và quyền kiểm soát mà người dùng có đối với hạ tầng. **IaaS** (Infrastructure as a Service) cung cấp tài nguyên điện toán ảo hoá qua internet — giống như thuê hạ tầng: bạn vẫn tự quản lý OS, ứng dụng và dữ liệu nên mức kiểm soát và linh hoạt cao nhất, ví dụ AWS EC2 hay Azure Virtual Machines. **PaaS** (Platform as a Service) cung cấp sẵn nền tảng gồm OS, runtime và công cụ để bạn tập trung phát triển ứng dụng, nhà cung cấp quản lý hạ tầng bên dưới, ví dụ Google App Engine hay Azure App Service — mức kiểm soát ở mức trung bình. **SaaS** (Software as a Service) cung cấp phần mềm hoàn chỉnh qua internet, nhà cung cấp quản lý tất cả và người dùng chỉ việc truy cập sử dụng, ví dụ Google Workspace, Microsoft 365 hay Salesforce — mức kiểm soát thấp nhất nhưng cũng nhẹ gánh quản lý nhất.

# Trang 3 — Các mô hình triển khai cloud

## Có những mô hình triển khai cloud nào và mỗi mô hình phù hợp với ai?

Có bốn mô hình triển khai cloud, phân biệt theo cách hạ tầng được sở hữu và tài nguyên được chia sẻ. **Public Cloud** do nhà cung cấp bên thứ ba sở hữu và vận hành, mở cho bất kỳ ai qua internet (AWS, Azure, Google Cloud): mở rộng cao, chi phí pay-as-you-go thấp nhưng mức kiểm soát thấp, phù hợp cho startup và doanh nghiệp nhỏ. **Private Cloud** dành riêng cho một tổ chức duy nhất — có thể đặt tại chỗ hoặc thuê bên thứ ba host — cho nhiều quyền kiểm soát, bảo mật và tuỳ chỉnh hơn, phù hợp với tổ chức lớn có yêu cầu tuân thủ và bảo mật cao, dù chi phí ban đầu cao. **Hybrid Cloud** kết hợp public và private cloud thành hai thực thể riêng biệt nhưng chia sẻ được dữ liệu và ứng dụng, mang lại sự linh hoạt và chi phí tối ưu cho tổ chức cần cân bằng cả hai. **Community Cloud** được chia sẻ giữa nhiều tổ chức có mục tiêu, yêu cầu hoặc sứ mệnh chung — như chính phủ, y tế, giáo dục — và chi phí được chia sẻ giữa các bên tham gia.

# Trang 4 — Kiến trúc Cloud

## Kiến trúc cloud gồm những thành phần chính nào và một yêu cầu của người dùng được xử lý ra sao?

Kiến trúc cloud là khung mô tả cách tài nguyên được quản lý, lưu trữ và phân phối khi cung cấp dịch vụ qua internet, gồm ba thành phần chính. **Front End** (phía client) là những gì người dùng thấy và tương tác: giao diện, ứng dụng, trình duyệt hoặc mobile app. **Back End** chứa hạ tầng cloud với tài nguyên compute, tài nguyên storage và lớp quản lý (ảo hoá, tự động hoá, giám sát), chịu trách nhiệm quản lý dữ liệu, dịch vụ và logic nghiệp vụ. **Network/Internet** đóng vai trò trung gian kết nối front end với back end, cho phép truy cập dịch vụ từ bất kỳ đâu. Luồng xử lý điển hình: người dùng gửi yêu cầu từ front end, yêu cầu đi qua internet tới hạ tầng cloud, back end xử lý bằng tài nguyên compute và storage, rồi phản hồi được gửi trở lại để người dùng nhận kết quả trên thiết bị của mình — như khi mở Google Drive trên trình duyệt, bạn chỉ thấy giao diện còn toàn bộ việc lưu trữ và xử lý tệp diễn ra ở hạ tầng phía sau.

# Trang 5 — Virtualization và Containers

## Virtualization là gì và hypervisor có hai loại nào?

Virtualization (ảo hoá) là quá trình tạo ra phiên bản ảo, dựa trên phần mềm, của tài nguyên điện toán, cho phép nhiều máy ảo (Virtual Machine) chạy trên cùng một server vật lý duy nhất. Mỗi VM là một máy tính ảo có hệ điều hành và ứng dụng riêng, được cô lập với các VM khác trên cùng máy chủ. Thành phần tạo và quản lý các VM là **hypervisor** (còn gọi là Virtual Machine Monitor), gồm hai loại: **Type 1 (Bare Metal)** chạy trực tiếp trên phần cứng, ví dụ VMware ESXi; và **Type 2 (Hosted)** chạy trên nền một hệ điều hành có sẵn, ví dụ VirtualBox. Nhờ ảo hoá, tài nguyên phần cứng được tận dụng hiệu quả hơn nhiều so với việc mỗi ứng dụng chiếm một server riêng.

## Virtual Machine và Container khác nhau ở những điểm nào?

Khác biệt cốt lõi nằm ở cấp độ ảo hoá: VM ảo hoá ở cấp phần cứng — mỗi VM mang theo một Guest OS đầy đủ chạy trên hypervisor — trong khi container ảo hoá ở cấp hệ điều hành, chỉ đóng gói ứng dụng cùng các thư viện/dependencies (Bins/Libs) và chia sẻ chung kernel của host OS, điển hình là Docker. Hệ quả là VM nặng tới hàng GB, khởi động chậm tính bằng phút, tốn nhiều tài nguyên nhưng cô lập mạnh ở mức toàn bộ OS, phù hợp với ứng dụng legacy hoặc khi cần chạy nhiều hệ điều hành khác nhau. Container chỉ nhẹ hàng MB, khởi động trong vài giây, tốn ít tài nguyên nên mật độ trên một server cao hơn nhiều, đổi lại mức cô lập chỉ ở cấp tiến trình (process-level). Vì vậy container đặc biệt phù hợp cho microservices và các nhu cầu triển khai nhanh.

# Trang 6 — Cloud Storage và Databases

## Object Storage, Block Storage và File Storage khác nhau ra sao, mỗi loại dùng khi nào?

Ba loại cloud storage khác nhau ở cách tổ chức dữ liệu và cách truy cập. **Object Storage** lưu dữ liệu dưới dạng object gồm dữ liệu kèm metadata và một unique ID, truy cập qua API/HTTP, khả năng mở rộng rất cao nên phù hợp cho Big Data, backup và file media — ví dụ Amazon S3, Google Cloud Storage. **Block Storage** chia dữ liệu thành các block kích thước cố định, mỗi block có unique ID riêng, truy cập qua block ID và cho hiệu năng rất cao, lý tưởng cho database, hệ điều hành và ứng dụng giao dịch — ví dụ Amazon EBS, Azure Managed Disks. **File Storage** lưu dữ liệu thành file tổ chức trong thư mục, truy cập qua đường dẫn file (NFS/SMB), phù hợp cho file dùng chung, thư mục người dùng và quản lý nội dung — ví dụ Amazon EFS, Azure Files. Nguyên tắc chung là chọn loại storage dựa trên nhu cầu thực tế của ứng dụng thay vì dùng một loại cho mọi trường hợp.

## Cloud database gồm những loại nào?

Cloud database là dịch vụ cơ sở dữ liệu được quản lý toàn phần và host trên cloud, mang lại tính sẵn sàng cao, khả năng mở rộng, sao lưu tự động và bảo trì dễ dàng. Có ba loại chính: **Relational (SQL)** tổ chức dữ liệu dạng bảng và tuân thủ tính chất ACID, ví dụ Amazon RDS, Cloud SQL, Azure SQL Database. **NoSQL** không có schema cố định (schema-less) nên linh hoạt về cấu trúc dữ liệu và có khả năng mở rộng cao, ví dụ MongoDB Atlas, Amazon DynamoDB, Cosmos DB. **In-Memory** lưu dữ liệu ngay trong bộ nhớ (RAM) để đạt tốc độ truy cập siêu nhanh, ví dụ Amazon ElastiCache hay Redis. Việc lựa chọn giữa chúng phụ thuộc vào cấu trúc dữ liệu và yêu cầu tốc độ, tính nhất quán của ứng dụng.

# Trang 7 — Bảo mật và lợi ích của Cloud

## CIA Triad là gì và cloud dùng những biện pháp bảo mật chính nào?

CIA Triad là ba mục tiêu cốt lõi mà bảo mật cloud phải đảm bảo: **Confidentiality** — dữ liệu chỉ được truy cập bởi người dùng được uỷ quyền; **Integrity** — dữ liệu luôn chính xác, không bị chỉnh sửa trái phép; và **Availability** — dữ liệu và dịch vụ luôn sẵn sàng khi cần. Để đạt được điều đó, cloud security kết hợp các chính sách, công nghệ và kiểm soát, với các biện pháp chính gồm: Authentication và Authorization (xác minh danh tính và đảm bảo người dùng chỉ truy cập những gì được phép); mã hoá dữ liệu cả khi truyền và khi lưu trữ; firewall và bảo mật mạng để giám sát, kiểm soát traffic ra vào; IAM để quản lý danh tính và quyền theo nguyên tắc least privilege; cùng backup định kỳ và disaster recovery để bảo vệ dữ liệu khỏi mất mát và đảm bảo kinh doanh liên tục. Về thực hành, nên dùng mật khẩu mạnh kèm xác thực đa yếu tố, mã hoá dữ liệu nhạy cảm, cập nhật bản vá thường xuyên, giám sát và ghi log hoạt động, đồng thời luôn duy trì sao lưu định kỳ.

## Cloud Computing có những thách thức nào cần lưu ý?

Bên cạnh lợi ích như tiết kiệm chi phí theo pay-as-you-go, mở rộng linh hoạt, sẵn sàng cao 24/7 và truy cập toàn cầu, cloud cũng có các thách thức thường gặp. Người dùng lo ngại về quyền riêng tư dữ liệu và các mối đe dọa, tấn công bảo mật nhắm vào hệ thống. Doanh nghiệp còn phải đối mặt với vấn đề tuân thủ và pháp lý khi dữ liệu đặt tại hạ tầng của bên thứ ba. Về vận hành, hệ thống có thể gặp gián đoạn hoặc mất dịch vụ từ phía nhà cung cấp, và mọi truy cập đều phụ thuộc vào kết nối internet. Một rủi ro dài hạn là **vendor lock-in** — phụ thuộc vào một nhà cung cấp duy nhất khiến việc chuyển đổi sau này khó khăn và tốn kém. Các thách thức này không phải lý do để tránh cloud, nhưng cần được quản lý bằng kế hoạch tốt và tuân thủ các best practices bảo mật.

# Trang 8 — Ôn tập nhanh Cloud Computing

## Multi-tenancy là gì và nó liên quan thế nào đến đặc điểm Resource Pooling của cloud?

Multi-tenancy là mô hình trong đó nhiều người dùng (nhiều khách hàng/tổ chức) cùng chia sẻ chung một nguồn tài nguyên cloud, nhưng dữ liệu của mỗi bên vẫn được tách biệt và riêng tư với nhau. Đây chính là cách đặc điểm **Resource Pooling** của cloud vận hành trong thực tế: nhà cung cấp gộp tài nguyên tính toán, lưu trữ thành một pool lớn rồi cấp phát động cho nhiều người dùng theo nhu cầu. Nhờ chia sẻ hạ tầng chung, nhà cung cấp đạt hiệu quả kinh tế theo quy mô và người dùng được hưởng chi phí thấp theo mô hình pay-as-you-go. Khái niệm này cũng lý giải vì sao các đặc điểm khác của cloud — như tự phục vụ theo yêu cầu và đo đếm mức sử dụng — là cần thiết để việc dùng chung diễn ra công bằng và an toàn.
