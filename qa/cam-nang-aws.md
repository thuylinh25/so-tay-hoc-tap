# Trang 1 — AWS Fundamentals

## AWS là gì và vì sao doanh nghiệp chọn dùng AWS?

AWS (Amazon Web Services) là nền tảng cloud cung cấp hơn 200 dịch vụ theo yêu cầu — gồm các nhóm chính như Compute, Storage, Database, Networking, Security và Monitoring — để xây dựng, triển khai và mở rộng ứng dụng qua internet. Điểm mấu chốt là AWS cung cấp hạ tầng cloud theo yêu cầu, cho phép doanh nghiệp vận hành ứng dụng mà không cần quản lý phần cứng vật lý. Doanh nghiệp chọn AWS vì mô hình trả tiền theo mức sử dụng, khả năng scale tăng/giảm chỉ trong vài giây và độ an toàn, tin cậy cùng tuân thủ cao. Ngoài ra phạm vi hạ tầng toàn cầu giúp ứng dụng sẵn sàng cao, để doanh nghiệp tập trung vào business thay vì lo hạ tầng.

# Trang 2 — Cloud Computing và các mô hình dịch vụ

## Có những loại cloud nào và IaaS, PaaS, SaaS khác nhau ra sao?
<!-- same: cam-nang-cloud-computing:iaas-paas-va-saas-khac-nhau-nhu-the-nao-ve-quyen-kiem-soat-va-phan-nguoi-dung-ph cam-nang-cloud-computing:co-nhung-mo-hinh-trien-khai-cloud-nao-va-moi-mo-hinh-phu-hop-voi-ai -->
<!-- hidden: trùng câu ở tài liệu khác (xem "same") -->

Cloud computing là việc sử dụng tài nguyên điện toán qua internet thay vì tự sở hữu và duy trì hạ tầng vật lý — giống như thuê nhà thay vì mua nhà: trả tiền theo mức dùng và nhà cung cấp lo phần bảo trì. Về loại hình triển khai, **Public Cloud** cung cấp dịch vụ qua internet cho nhiều người dùng (AWS, Azure, GCP); **Private Cloud** dành riêng cho một tổ chức nên kiểm soát và bảo mật tốt hơn; **Hybrid Cloud** kết hợp cả hai, ví dụ on-premise dùng chung với AWS. Về mô hình dịch vụ, điểm khác nhau nằm ở phần bạn phải tự quản lý: **IaaS** (ví dụ EC2) bạn quản lý OS, storage, ứng dụng và dữ liệu; **PaaS** (ví dụ Elastic Beanstalk) bạn chỉ quản lý ứng dụng và dữ liệu; **SaaS** (ví dụ Gmail) bạn chỉ quản lý dữ liệu và cấu hình người dùng, phần còn lại nhà cung cấp lo hết.

# Trang 3 — Hạ tầng toàn cầu của AWS

## Region, Availability Zone và Edge Location khác nhau thế nào, và vì sao cần nhiều AZ?

**Region** là một khu vực địa lý chứa hạ tầng AWS, ví dụ `us-east-1`. Bên trong mỗi Region có nhiều **Availability Zone (AZ)** — các vị trí hạ tầng biệt lập với nhau, ví dụ `us-east-1a`, `us-east-1b`, `us-east-1c` — và mỗi AZ hoạt động độc lập với các AZ còn lại. **Edge Location** là các điểm hạ tầng mà những dịch vụ như CloudFront (CDN) sử dụng để cache và đưa nội dung đến gần người dùng nhất, giúp nội dung tới tay người dùng nhanh hơn. Việc triển khai trên nhiều AZ giúp ứng dụng đạt High Availability (một AZ gặp sự cố thì các AZ khác vẫn giữ ứng dụng chạy), Fault Tolerance (chịu được sự cố phần cứng, mạng hoặc nguồn điện) và Reliability (hiệu năng ổn định, trải nghiệm người dùng tốt).

# Trang 4 — EC2: máy chủ ảo trên AWS

## EC2 là gì và các khái niệm AMI, Instance Type, EBS, Security Group có vai trò gì?

EC2 (Elastic Compute Cloud) là dịch vụ cho phép bạn thuê và chạy máy chủ ảo trên cloud thay vì mua máy chủ vật lý, với khả năng scale tăng/giảm theo nhu cầu. **Instance** là một máy chủ ảo cụ thể, được khởi chạy từ **AMI (Amazon Machine Image)** — template chứa hệ điều hành và phần mềm cần thiết. **Instance Type** xác định cấu hình của instance gồm CPU, memory, storage và khả năng networking. **EBS (Elastic Block Store)** là block storage bền vững gắn với instance, dữ liệu không mất khi instance dừng, thường dùng cho OS, database và ứng dụng. **Security Group** đóng vai trò firewall ảo kiểm soát traffic vào/ra của instance; ngoài ra còn có Key Pair để kết nối SSH an toàn, Elastic IP là địa chỉ IP công khai tĩnh, và User Data là script tự chạy khi instance khởi chạy lần đầu.

## EC2 có những mô hình tính giá nào và nên chọn theo tiêu chí gì?

EC2 có ba mô hình giá chính. **On-Demand** tính tiền theo giây hoặc giờ cho năng lực tính toán thực dùng, không cần cam kết dài hạn, phù hợp nhu cầu linh hoạt hoặc chưa dự đoán được. **Reserved Instances / Savings Plans** rẻ hơn đáng kể khi bạn cam kết sử dụng 1 hoặc 3 năm, phù hợp workload ổn định, chạy dài hạn. **Spot Instances** tận dụng dung lượng dư thừa của AWS với giá thấp hơn nhiều, nhưng đổi lại instance có thể bị thu hồi nên chỉ phù hợp cho workload linh hoạt, chịu được gián đoạn. Việc chọn mô hình giá vì vậy phụ thuộc vào tính ổn định và mức độ linh hoạt của workload.

# Trang 5 — S3: lưu trữ đối tượng

## S3 là gì, Bucket/Object/Key nghĩa là gì và S3 khác EBS ở đâu?

Amazon S3 (Simple Storage Service) là dịch vụ object storage cho phép lưu trữ và truy xuất bất kỳ lượng dữ liệu nào từ bất kỳ đâu trên internet, với độ bền dữ liệu 99.999999999% (11 số 9). **Bucket** là container chứa các object và phải có tên duy nhất trên toàn cầu; **Object** là file/dữ liệu thực tế được lưu; **Key** là định danh duy nhất (path/tên) của object trong bucket, và một bucket chứa được số lượng object không giới hạn. S3 có các tính năng như Versioning (giữ nhiều phiên bản của một object), Lifecycle Rules (tự động chuyển lớp lưu trữ hoặc xoá object để tối ưu chi phí) và nhiều Storage Class theo tần suất truy cập: Standard, IA (Infrequent Access) và các lớp Glacier cho lưu trữ dài hạn giá rẻ. Khác biệt cốt lõi với EBS: S3 là object storage, truy cập qua internet, dùng cho backup, file tĩnh, media, logs và archives; còn EBS là block storage gắn trực tiếp với một EC2 instance, không truy cập qua internet, dùng cho OS, database và ứng dụng cần hiệu năng cao.

# Trang 6 — IAM: quản lý truy cập AWS

## IAM gồm những khái niệm nào và nguyên tắc least privilege là gì?

IAM (Identity and Access Management) là dịch vụ giúp kiểm soát an toàn quyền truy cập vào tài nguyên AWS — tức là ai được truy cập cái gì và họ được phép làm gì — và là dịch vụ global. Bốn khái niệm cốt lõi: **User** là định danh cá nhân với quyền cụ thể; **Group** là tập hợp nhiều user, quyền được gán cho group để quản lý hàng loạt; **Role** là một identity có thể được "nhận" (assume) bởi user, service hoặc tài nguyên AWS khác; **Policy** là tài liệu JSON định nghĩa các permissions, được gắn vào user, group hoặc role để sinh ra quyền thực tế. Nguyên tắc **least privilege** yêu cầu chỉ cấp đúng những quyền thực sự cần thiết cho công việc — cấp thừa quyền sẽ kém an toàn. Trong thực tế nên dùng IAM user/group/role cho truy cập hàng ngày thay vì root user, vì root user có toàn quyền và phải dùng thật cẩn thận.

# Trang 7 — VPC: mạng riêng trên AWS

## VPC là gì, public subnet khác private subnet ra sao, và Security Group khác NACL thế nào?

VPC (Virtual Private Cloud) là mạng riêng ảo, cách ly về mặt logic của bạn bên trong AWS, nơi bạn toàn quyền kiểm soát tài nguyên, dải IP và bảo mật. Các thành phần chính gồm Subnet (một dải địa chỉ IP trong VPC), Route Table (quyết định traffic được định tuyến đi đâu), Internet Gateway và NAT Gateway. **Public subnet** có route tới Internet Gateway nên tài nguyên trong đó (web server, load balancer) truy cập được từ internet; **private subnet** không có route trực tiếp ra Internet Gateway nên tài nguyên (database, internal service) không bị truy cập từ internet, và khi cần ra internet theo chiều outbound thì đi qua NAT Gateway. Về kiểm soát traffic: **Security Group** là firewall ảo ở cấp instance, có tính stateful (nhớ traffic đã cho qua) và chỉ có allow rules; còn **Network ACL (NACL)** hoạt động ở cấp subnet, stateless (không nhớ traffic) và có cả allow lẫn deny rules. Một luồng điển hình là: User → Internet Gateway → Public Subnet (EC2 web) → Private Subnet → Database.

# Trang 8 — RDS và Lambda

## RDS là gì và khác gì so với tự cài database trên EC2?

RDS (Relational Database Service) là dịch vụ database quan hệ được quản lý, hỗ trợ nhiều engine như MySQL, PostgreSQL, MariaDB, Oracle và SQL Server. Khi dùng RDS, AWS quản lý phần lớn hạ tầng database cơ bản: backup tự động, patching, các tuỳ chọn scaling và high availability như Multi-AZ (có bản Standby/Replica ở AZ khác) hay Read Replicas để mở rộng khả năng đọc. Ứng dụng kết nối tới database qua RDS Endpoint (DNS) thay vì địa chỉ của một máy cụ thể. Ngược lại, nếu tự cài database trên EC2, bạn phải tự xử lý mọi việc — backup, patching, scaling, monitoring — nên gánh nặng vận hành lớn hơn hẳn dù kiểm soát được nhiều hơn.

## AWS Lambda là gì và "serverless" thực sự nghĩa là gì?

AWS Lambda cho phép bạn chạy code để phản hồi một sự kiện mà không cần cấp phát hay quản lý server, theo luồng: Event → Lambda → Code thực thi → Kết quả. Ví dụ điển hình: người dùng upload ảnh lên S3, sự kiện đó kích hoạt Lambda xử lý ảnh, rồi ảnh đã xử lý được lưu lại. Lợi ích chính là không cần quản lý server, tự động scaling theo nhu cầu, high availability và chỉ trả tiền theo mức dùng — tính theo request và thời gian compute — nên bạn tập trung vào code thay vì hạ tầng. "Serverless" không có nghĩa là không tồn tại server; nó nghĩa là AWS quản lý toàn bộ server thay bạn. So với EC2 — nơi bạn quản lý máy chủ ảo, trả tiền cả khi server đang bật mà không có request nào và tự lo scaling, patching — Lambda trừu tượng hoá hoàn toàn phần hạ tầng đó.

# Trang 9 — Load Balancing và Auto Scaling

## Load Balancer khác Auto Scaling ở điểm nào, và scaling up khác scaling out ra sao?

Load Balancer và Auto Scaling giải quyết hai việc khác nhau nhưng thường đi cùng nhau. **Load Balancer** phân phối traffic đến qua nhiều EC2 instance để không server nào bị quá tải; nó chỉ gửi request đến các instance khoẻ mạnh và có thể hoạt động trải qua nhiều AZ, với bốn loại là ALB (tầng HTTP/HTTPS, cho web app), NLB (tầng TCP/UDP, hiệu năng rất cao), GWLB (Gateway, cho các thiết bị mạng ảo như firewall) và CLB (Classic, thế hệ cũ). **Auto Scaling** tự động điều chỉnh số lượng EC2 instance theo nhu cầu: nó theo dõi CPU/traffic/load, phát hiện nhu cầu tăng hoặc giảm rồi tự thêm hoặc bớt instance — ví dụ từ 2 instance lúc traffic thấp lên 5 instance khi traffic tăng đột biến. Nói ngắn gọn, Load Balancer quản lý traffic còn Auto Scaling quản lý tài nguyên. Về cách scale: **scaling up** là tăng kích thước instance hiện tại (ví dụ t2.micro → t2.large), còn **scaling out** là tăng số lượng instance (ví dụ 2 → 5 instance) — Auto Scaling thực hiện scaling out.

# Trang 10 — Kiến trúc web application trên AWS

## Một kiến trúc web application đơn giản mà có khả năng mở rộng trên AWS gồm những dịch vụ nào và request đi qua chúng ra sao?

Kiến trúc web điển hình trên AWS xếp các dịch vụ theo luồng request như sau. Người dùng truy cập domain, **Route 53** (dịch vụ DNS) phân giải domain tới **CloudFront** (CDN), CloudFront cache nội dung và phục vụ người dùng từ vị trí gần nhất để giảm độ trễ. Request tiếp tục tới **Load Balancer (ELB)**, nơi phân phối traffic đều qua các EC2 instance trong **Application Servers** thuộc một Auto Scaling Group, nên số lượng server tự co giãn theo tải. Dữ liệu ứng dụng được lưu trong **RDS** (database quan hệ), còn file tĩnh, hình ảnh và backup được lưu trong **S3** (lưu trữ object). Kết hợp lại, kiến trúc này cho High Availability, hiệu năng tốt hơn, Fault Tolerance và khả năng xử lý các đợt traffic tăng đột biến.
