# Trang 1 — Nền tảng Linux: phân quyền tệp

## Hệ thống phân quyền tệp của Linux hoạt động thế nào và `chmod 755` nghĩa là gì?

Linux phân quyền cho ba nhóm đối tượng: user (chủ sở hữu), group và other, với ba loại quyền cơ bản là read (r = 4), write (w = 2) và execute (x = 1). Mỗi mức quyền dạng số là tổng của các quyền thành phần, ví dụ rwx = 7, rw- = 6, r-x = 5. Lệnh `chmod 755 file.sh` đặt quyền rwxr-xr-x: chủ sở hữu được đọc, ghi và thực thi, còn group và other chỉ được đọc và thực thi. Tương tự, `chmod 644 file.txt` cho kết quả rw-r--r--, tức chỉ chủ sở hữu mới được ghi. Ngoài `chmod`, lệnh `chown user:group file.txt` dùng để đổi chủ sở hữu và group của tệp.

# Trang 3 — Git: ba khu vực làm việc

## Ba khu vực của Git là gì và thay đổi đi qua chúng như thế nào?

Một thay đổi trong Git đi qua ba khu vực. **Working Directory** là nơi chứa các tệp bạn đang chỉnh sửa. Lệnh `git add` đưa thay đổi từ Working Directory vào **Staging Area** (Index) — vùng chờ commit. Cuối cùng `git commit` ghi các thay đổi đã staged vào **Repository** (thư mục `.git`), trở thành lịch sử chính thức. Nhờ có Staging Area ở giữa, bạn chọn lọc được chính xác những thay đổi nào sẽ vào commit tiếp theo; hai lệnh hỗ trợ kiểm tra là `git status` để xem trạng thái các tệp và `git diff` / `git diff --staged` để xem thay đổi chưa staged và đã staged.

# Trang 4 — Git: remote, branch và rebase

## `git fetch` khác `git pull` ở điểm nào?
<!-- same: cam-nang-git:git-fetch-khac-git-pull-o-diem-nao-va-origin-la-gi -->
<!-- hidden: trùng câu ở tài liệu khác (xem "same") -->

Cả hai đều lấy dữ liệu từ remote repository về máy local, nhưng mức độ tác động khác nhau. `git fetch origin` chỉ tải các thay đổi về mà không gộp vào branch đang làm việc, nên bạn có thể xem xét trước khi quyết định. `git pull origin <branch>` thực chất là Fetch + Merge: vừa tải thay đổi về vừa gộp ngay vào branch hiện tại. Để đẩy code lên remote, dùng `git push -u origin <branch>`; các thao tác quản lý remote gồm `git remote -v` để liệt kê và `git remote add origin <url>` để thêm remote mới.

## Branch trong Git là gì và khi dùng rebase cần lưu ý điều gì?

Branch trong Git là một con trỏ (pointer) nhẹ, có thể di chuyển, trỏ đến một commit; nhờ đó bạn làm việc trên các feature khác nhau một cách độc lập mà không ảnh hưởng lẫn nhau. Các lệnh cơ bản gồm `git branch <name>` để tạo branch, `git checkout -b <name>` để tạo và chuyển sang branch mới, và `git merge <branch>` để gộp branch vào branch hiện tại. Rebase thì áp lại các commit của branch lên trên base branch mới (`git rebase <base-branch>`) giúp lịch sử sạch và thẳng hơn. Tuy nhiên rebase viết lại lịch sử commit, vì vậy tài liệu cảnh báo phải cẩn thận khi dùng nó trên các branch dùng chung với người khác.

# Trang 5 — Continuous Integration và Jenkins

## Continuous Integration (CI) là gì và mang lại lợi ích gì?

Continuous Integration là thực hành DevOps trong đó developer tích hợp code vào một shared repository thường xuyên. Mỗi lần tích hợp sẽ tự động kích hoạt build và test để phát hiện lỗi càng sớm càng tốt, theo luồng: Code Commit → Build → Automated Tests → Feedback. Lợi ích chính của CI là phát hiện lỗi sớm, cải thiện chất lượng code và giảm thời gian, công sức cho việc tích hợp thủ công. Nhờ phản hồi nhanh sau mỗi lần commit, team tăng được năng suất và có thể release thường xuyên với độ tin cậy cao hơn.

## Kiến trúc controller-agent (trước đây gọi là master-agent) của Jenkins gồm những thành phần nào?
<!-- id: kien-truc-master-agent-cua-jenkins-gom-nhung-thanh-phan-nao -->

Jenkins là automation server mã nguồn mở, viết bằng Java, hoạt động theo kiến trúc controller-agent (tên cũ là master-agent). **Controller** (trước đây gọi là Master) kiểm soát toàn bộ hoạt động: nó chứa Web UI, phần Core, Job Scheduling và Plugins Manager, đồng thời quản lý cấu hình và phân việc. **Agent (Node)** là nơi thực thi các job/build được controller giao, giúp phân tải công việc build ra nhiều máy. **Plugin** mở rộng chức năng cho Jenkins như tích hợp SCM, build tools hay notification, còn **Job** là tập hợp các task được định nghĩa để đạt một mục tiêu cụ thể. Toàn bộ cấu hình, dữ liệu job và log của Jenkins được lưu trong thư mục `$JENKINS_HOME`.

# Trang 6 — Maven: build lifecycle

## Maven có những lifecycle nào và các phase chính của default lifecycle là gì?

Maven có ba lifecycle có sẵn: `clean` để dọn dẹp project, `default` (build) để build và deploy project, và `site` để tạo tài liệu project. Default lifecycle là một chuỗi phase chạy theo thứ tự, trong đó các phase chính gồm: `validate` (kiểm tra project hợp lệ và đầy đủ thông tin), `compile` (biên dịch source code), `test` (chạy unit test), `package` (đóng gói code đã biên dịch thành jar/war) và `install` (cài package vào local repository). Phase cuối là `deploy`, sao chép package lên remote repository để chia sẻ. Khi gọi một phase, Maven tự động chạy tất cả các phase đứng trước nó trong lifecycle, và mỗi phase được thực thi bởi các plugin được gắn (bound) vào phase đó.

# Trang 7 — Jenkins Pipeline và build tự động

## Jenkins Pipeline (Pipeline as Code) là gì và một build có thể được kích hoạt tự động bằng những cách nào?

Jenkins Pipeline là bộ plugin hỗ trợ triển khai continuous delivery pipeline trong Jenkins, với luồng tổng quát Code (Git) → Build → Test → Deploy → Report. Theo cách làm Pipeline as Code, toàn bộ pipeline được định nghĩa trong một file `Jenkinsfile` lưu ngay trong source control, nên pipeline được version và review như code, giúp build nhất quán và có thể lặp lại. Một build có thể được kích hoạt tự động bằng nhiều cách: Build periodically theo biểu thức cron (ví dụ `H/15 * * * *` là build mỗi 15 phút), Poll SCM để Jenkins tự kiểm tra thay đổi, GitHub Hook Trigger/Webhook để build ngay khi có code push lên Git. Ngoài ra còn có thể cấu hình build sau khi một project khác build xong. Sau khi build hoàn tất, các Post Build Action như gửi email thông báo, publish báo cáo JUnit test, archive artifacts hay gửi thông báo Slack/Teams sẽ được thực thi.

# Trang 10 — Kubernetes: các khái niệm cốt lõi

## Pod, ReplicaSet, Deployment và Namespace trong Kubernetes khác nhau thế nào?

**Pod** là đơn vị deploy nhỏ nhất trong Kubernetes: một pod chứa một hoặc nhiều container dùng chung network và storage. **ReplicaSet** đảm bảo luôn có đủ số lượng pod replica đang chạy theo khai báo, ví dụ replicas = 3. **Deployment** đứng trên ReplicaSet: nó quản lý ReplicaSet và cung cấp các cập nhật dạng khai báo như rolling update, rollback và scaling khi bạn thay đổi phiên bản ứng dụng. **Namespace** là cơ chế chia tài nguyên của cluster giữa nhiều user hoặc team, chẳng hạn tách namespace `dev` và `prod` trong cùng một cluster. Cả hệ thống vận hành theo cấu hình khai báo (desired state): bạn mô tả trạng thái mong muốn và Kubernetes tự điều chỉnh hệ thống về trạng thái đó. Để truy cập ổn định vào một nhóm pod, Kubernetes dùng Service — một endpoint (IP/hostname) không đổi dù pod bên dưới bị tạo lại — với bốn loại: ClusterIP (mặc định, chỉ truy cập trong nội bộ cluster), NodePort (expose trên IP của mỗi Node ở một port cố định), LoadBalancer (expose ra ngoài bằng load balancer của cloud provider) và ExternalName (ánh xạ tới một tên DNS bên ngoài).

# Trang 11 — Ansible

## Vì sao Ansible được gọi là "agentless" và Inventory, Module đóng vai trò gì?

Ansible là công cụ tự động hoá mã nguồn mở cho configuration management, deployment và orchestration, dùng cú pháp YAML đơn giản. Nó được gọi là agentless vì không cần cài agent trên các managed node: máy Control Machine kết nối tới managed node qua SSH (hoặc WinRM trên Windows) và thực thi module trực tiếp, điều kiện duy nhất là managed node có Python và SSH server đang chạy. **Inventory** là tệp định nghĩa danh sách host và group mà Ansible quản lý, ví dụ group `[webservers]` và `[dbservers]` trong file `hosts.ini`, và còn có thể lồng group con qua `:children`. **Module** là các khối xây dựng thực hiện từng task cụ thể trên managed node, chia theo nhóm như System (ping, command, shell, setup), File (copy, file, template), Package (apt, yum), Service (service, systemd) và User (user, group). Một lệnh ad-hoc điển hình để kiểm tra kết nối là `ansible all -m ping`.

# Trang 12 — Monitoring và Observability

## Prometheus thu thập metrics theo cơ chế nào và ELK Stack gồm những thành phần gì?

Prometheus là bộ công cụ monitoring và alerting mã nguồn mở hoạt động theo mô hình pull-based: Prometheus Server chủ động scrape (kéo) metrics từ các target/exporters (ví dụ `node_exporter`) theo chu kỳ, lưu vào time-series database và truy vấn bằng ngôn ngữ PromQL. Khi một alert rule bị vi phạm, Prometheus gửi cảnh báo tới Alertmanager để định tuyến thông báo tới Email, Slack hay PagerDuty; Grafana thường được dùng để truy vấn và trực quan hoá dữ liệu thành dashboard. ELK Stack phục vụ phía log, gồm ba thành phần: **Logstash** thu thập log từ nhiều nguồn, parse và filter; **Elasticsearch** lưu trữ, index để log có thể tìm kiếm được; **Kibana** trực quan hoá log qua dashboard và biểu đồ. Đây là mô hình centralized logging dùng cho theo dõi lỗi ứng dụng, phân tích sự kiện bảo mật và audit hệ thống.

# Trang 13 — DevSecOps và bảo mật shift-left

## DevSecOps gồm những loại quét lỗ hổng nào và "shift-left security" nghĩa là gì?

DevSecOps tích hợp việc quét lỗ hổng vào pipeline để phát hiện và khắc phục sớm ngay trong vòng đời phát triển phần mềm. Các loại quét chính gồm: **SAST** quét source code (SonarQube, Checkmarx — phát hiện SQL Injection, XSS); **SCA** quét dependencies (OWASP Dependency-Check, NPM Audit, Snyk — phát hiện thư viện lỗi thời/có lỗ hổng); **DAST** quét ứng dụng đang chạy (OWASP ZAP, Burp Suite — phát hiện SQLi, CSRF); **Container Scan** quét Docker image (Trivy, Clair, Anchore — phát hiện CVE, cấu hình sai); và **IaC Scan** quét file hạ tầng như Terraform, CloudFormation, K8s manifest (Checkov, tfsec). Thực hành tốt là chạy scan ngay trong CI pipeline theo luồng Code Commit → Build → Scan → Deploy và cho fail build khi có vấn đề nghiêm trọng. "Shift-left security" nghĩa là đưa bảo mật vào từ sớm nhất có thể trong vòng đời phát triển — từ Plan, Code, Build — thay vì đợi tới cuối, vì sửa lỗi sớm sẽ rẻ hơn, nhanh hơn và an toàn hơn, đồng thời bảo mật là trách nhiệm của tất cả mọi người chứ không chỉ của team security.
