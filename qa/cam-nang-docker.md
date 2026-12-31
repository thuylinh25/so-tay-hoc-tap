# Trang 1 — Docker là gì

## Docker là gì và container khác gì so với máy ảo (VM)?

Docker là nền tảng mã nguồn mở giúp build, ship và run ứng dụng bên trong các container nhẹ, dễ di chuyển. Docker đóng gói ứng dụng cùng các dependency và runtime thành một đơn vị duy nhất gọi là container. Khác với VM — vốn có thêm lớp Hypervisor và một Guest OS riêng cho mỗi máy ảo — container chạy trực tiếp trên Host OS thông qua Docker Engine nên nhẹ hơn và khởi động chỉ trong vài giây. Nhờ vậy Docker mang lại tính nhất quán (chạy giống nhau trên Dev/QA/Prod), di động (build một lần, chạy ở bất kỳ đâu) và cô lập giữa các ứng dụng.

# Trang 3 — Kiến trúc Docker

## Kiến trúc Docker gồm những thành phần nào và một lệnh `docker run` được xử lý ra sao?

Docker dùng kiến trúc client-server: Docker Client (CLI, REST API hoặc Docker Desktop) gửi yêu cầu qua REST API tới Docker Daemon (dockerd) chạy trên Docker Host. Daemon quản lý images, containers, networks và volumes, còn Docker Engine là runtime cốt lõi thực thi việc tạo và chạy container. Khi chạy `docker run`, client gửi yêu cầu cho daemon; daemon kiểm tra image đã có ở local chưa, nếu chưa sẽ pull từ Registry (Docker Hub hoặc private registry) về, sau đó dùng Engine để tạo và chạy container trên Host. Cuối cùng output và logs được gửi trả về cho client.

# Trang 5 — Dockerfile và các chỉ thị chính

## Các chỉ thị chính trong Dockerfile có vai trò gì, và ADD khác COPY, CMD khác ENTRYPOINT ra sao?

Dockerfile là file văn bản chứa các chỉ thị để build một Docker image, và Docker tạo image theo từng layer. `FROM` thiết lập base image và là chỉ thị đầu tiên trong Dockerfile. `RUN` thực thi một lệnh ngay trong quá trình build (ví dụ cài package, công cụ) và tạo ra một layer mới. `COPY` sao chép file hoặc thư mục từ máy local vào trong image, thường dùng cho source code của ứng dụng; `ADD` cũng đưa file vào image nhưng có thêm tính năng tải file từ URL và tự động giải nén file `.tar`, nên thực hành tốt là ưu tiên `COPY` và chỉ dùng `ADD` khi thật cần các tính năng thêm đó. `WORKDIR` thiết lập thư mục làm việc bên trong container — thư mục sẽ tự được tạo nếu chưa có và mọi lệnh sau đó đều chạy tại đây — còn `ENV` thiết lập biến môi trường, có sẵn trong cả lúc build lẫn lúc runtime. Về lệnh chạy khi container khởi động: `CMD` là lệnh mặc định và có thể bị override lúc runtime, còn `ENTRYPOINT` thiết lập executable chính của container, không dễ bị override; khi kết hợp, `CMD` đóng vai trò tham số mặc định cho `ENTRYPOINT`.

# Trang 7 — Docker Image và Layer

## Docker Image là gì và cơ chế layer của image hoạt động thế nào?

Docker Image là bản mẫu chỉ đọc dùng để tạo container — có thể hình dung image như "bản thiết kế" của ứng dụng, còn container là một instance đang chạy của bản thiết kế đó. Image chứa source code, dependency, runtime và config; nó bất biến (không thay đổi được) và được định nghĩa bằng Dockerfile. Image được tạo thành từ nhiều layer: các chỉ thị `RUN`, `COPY` và `ADD` trong Dockerfile tạo ra layer (các chỉ thị khác chỉ thêm metadata), các layer này được cache nên lần build sau nhanh hơn, đồng thời layer chỉ đọc và được chia sẻ giữa các image để tiết kiệm dung lượng. Thứ tự layer điển hình là Base OS (Ubuntu/Alpine) → Runtime (Node/Python) → Dependencies → App Layer chứa code của bạn.

# Trang 9 — Build và tối ưu Image

## Build cache của Docker hoạt động ra sao và làm thế nào để tận dụng nó?

Docker cache các layer đã build để tái sử dụng những layer không thay đổi, giúp build nhanh hơn. Muốn tận dụng cache, cần sắp xếp các chỉ thị trong Dockerfile theo thứ tự ít thay đổi trước và dùng `COPY` cụ thể thay vì copy toàn bộ code. Cách làm kinh điển là `COPY package*.json` vào trước, chạy `RUN npm install` — bước này sẽ được cache nếu file package không đổi — rồi mới copy phần code còn lại vào sau. Nếu copy toàn bộ source ngay từ đầu, mỗi lần sửa code đều làm mất cache của bước cài dependency khiến build chậm đi nhiều.

## Multi-stage build là gì và vì sao nó giúp image production nhỏ gọn, an toàn hơn?

Multi-stage build là kỹ thuật dùng nhiều stage trong cùng một Dockerfile để giảm dung lượng image cuối cùng. Stage 1 (Build) dùng image đầy đủ công cụ, ví dụ `FROM node:20 AS builder`, để cài dependency và build ứng dụng. Stage 2 (Runtime) bắt đầu từ một image nhẹ như `nginx:alpine` và chỉ copy kết quả build từ stage 1 sang bằng `COPY --from=builder`. Nhờ đó image cuối không chứa công cụ build ở runtime nên nhỏ gọn hơn, an toàn hơn và sẵn sàng cho production.

# Trang 11 — Docker Networking

## Docker có những loại network nào và nên chọn loại nào cho microservices?

Docker có bốn loại network chính. **Bridge** là network mặc định: cô lập trên một host, dùng NAT và các container trong đó giao tiếp được với nhau. **Host** cho container dùng chung network namespace với máy host — không qua NAT nên hiệu năng nhanh hơn nhưng ít cô lập hơn. **None** nghĩa là container không có network, cô lập hoàn toàn, phù hợp yêu cầu bảo mật cao. **Custom network** là bridge do người dùng tự định nghĩa, cho khả năng kiểm soát tốt hơn và có DNS tích hợp — các container gọi nhau bằng tên thay vì địa chỉ IP. Vì vậy nên dùng custom network cho microservices và cho production, đồng thời tránh `--network host` ở production vì rủi ro bảo mật.

# Trang 12 — Docker Volumes và Storage

## Vì sao cần Docker Volume, và Volume khác Bind Mount và tmpfs như thế nào?

Container mang tính tạm thời — dữ liệu ghi bên trong sẽ mất khi container bị xóa (chỉ dừng rồi chạy lại thì vẫn còn) — nên cần cơ chế lưu trữ bền vững tách biệt khỏi vòng đời container, đồng thời giúp backup, restore và chia sẻ dữ liệu dễ dàng. **Volumes** do Docker quản lý và là lựa chọn tốt nhất cho dữ liệu bền vững, ví dụ `docker volume create mydata` rồi gắn bằng `-v mydata:/app/data`. **Bind Mounts** map một thư mục cụ thể trên host vào container — thay đổi ở host phản ánh ngay trong container nên rất tiện cho phát triển và file config. **tmpfs** lưu dữ liệu trong RAM, không ghi xuống ổ đĩa nên nhanh nhưng tạm thời, phù hợp cho cache, file tạm hoặc dữ liệu nhạy cảm.

# Trang 13 — Docker Compose

## Docker Compose là gì và `depends_on` có đảm bảo service phụ thuộc đã sẵn sàng chưa?

Docker Compose là công cụ định nghĩa và chạy ứng dụng nhiều container bằng một file YAML duy nhất (`compose.yaml`), giúp quản lý services, networks, volumes và biến môi trường thay cho hàng loạt lệnh `docker run`. Mỗi container được khai báo thành một service với image hoặc build context, ports, environment, volumes; chỉ với các lệnh như `docker compose up -d`, `docker compose ps`, `docker compose down` là vận hành được cả hệ thống. Cần lưu ý `depends_on` dạng mặc định chỉ kiểm soát thứ tự khởi động chứ không đợi service phụ thuộc thực sự "sẵn sàng" (ví dụ database đã chấp nhận kết nối). Muốn chờ đến khi sẵn sàng thật sự, phải khai báo `healthcheck` cho service đó và dùng `depends_on` kèm `condition: service_healthy`.

# Trang 16 — Bảo mật Docker

## Những thực hành bảo mật quan trọng nhất khi chạy Docker container là gì?
<!-- id: nhung-thuc-hanh-bao-mat-quan-trong-nhat-khi-chay-container-theo-cam-nang-la-gi -->

Nguyên tắc xuyên suốt là đặc quyền tối thiểu — chỉ cấp cho container đúng những gì nó thực sự cần. Thứ nhất, không bao giờ chạy container với root: hãy tạo user riêng trong Dockerfile (ví dụ `adduser -S appuser`) và chuyển bằng chỉ thị `USER appuser`. Thứ hai, giới hạn Linux capabilities bằng cách drop hết capability không cần thiết rồi chỉ add lại cái cần, ví dụ `docker run --cap-drop ALL --cap-add NET_BIND_SERVICE`. Thứ ba, mount filesystem ở chế độ chỉ đọc bằng `--read-only` (kết hợp `--tmpfs` cho thư mục cần ghi tạm) để ngăn chặn ghi độc hại. Cuối cùng, scan image tìm lỗ hổng trước khi lên production bằng công cụ như Trivy hoặc Docker Scout, và dùng Docker secrets cho dữ liệu nhạy cảm thay vì lưu mật khẩu hay API key trong image.

# Trang 17 — Quản lý tài nguyên Docker

## Trong Docker, giới hạn (limits) và đặt trước (reservations) tài nguyên khác nhau thế nào, và làm sao nhận biết container bị OOM Kill?
<!-- id: gioi-han-limits-va-dat-truoc-reservations-tai-nguyen-khac-nhau-the-nao-va-oom-ki -->

Limits là mức tài nguyên tối đa container được phép dùng: với CPU dùng `--cpus` (ví dụ `--cpus="1.5"` là tối đa 1.5 core), với bộ nhớ dùng `--memory` làm giới hạn cứng (ví dụ `--memory="512m"`). Reservations là mức ưu tiên khi máy host thiếu tài nguyên; với `docker run` thì đây không phải mức tối thiểu được đảm bảo: `--cpu-shares` chỉ đặt trọng số CPU tương đối (có tác dụng khi các container tranh nhau CPU) và `--memory-reservation` là giới hạn mềm, giúp việc lập lịch giữa các container công bằng hơn và tránh vấn đề "noisy neighbor". Nếu container vượt quá giới hạn bộ nhớ cứng, Linux kernel sẽ kill container — gọi là OOM Kill — và container thoát với exit code 137. Có thể kiểm tra lại bằng lệnh `docker inspect <container_id> | grep -i oom`.

# Trang 19 — Logging và Troubleshooting

## Docker hỗ trợ những logging driver nào và khi container gặp sự cố nên debug theo trình tự nào?

Logging driver mặc định là `json-file` (lưu log dạng file). Ngoài ra Docker còn hỗ trợ `local` (hiệu năng tốt hơn, tốn ít dung lượng hơn), `syslog`, `journald` (dùng systemd journal trên Linux), `awslogs` (gửi log lên AWS CloudWatch), `fluentd` và `gelf` (gửi đến Graylog); driver được thiết lập ngay lúc chạy container bằng `--log-driver` và `--log-opt`. Khi container gặp sự cố, quy trình debug là Inspect → Check → Fix → Repeat: dùng `docker ps -a` kiểm tra trạng thái, `docker inspect` xem chi tiết, `docker logs -f` xem log và lỗi, `docker exec -it <container> sh` vào shell bên trong, và `docker stats` kiểm tra tài nguyên sử dụng. Nếu log chiếm quá nhiều dung lượng đĩa, nên chuyển sang `local` driver và thiết lập log rotation bằng `--log-opt max-size=10m` cùng `--log-opt max-file=3`.
