# Trang 1 — Khái niệm và lý do có mạng

## Protocol là gì và mạng máy tính được phân loại như thế nào?

Protocol là tập hợp các quy tắc được thống nhất, quy định cách dữ liệu được định dạng, sắp xếp thứ tự, truyền đi và cách xử lý lỗi giữa các bên giao tiếp. Về phân loại, theo phạm vi mạng gồm LAN (Local Area Network), MAN (Metropolitan Area Network) và WAN (Wide Area Network); theo kiến trúc có Client-Server (server cung cấp dịch vụ, client gửi yêu cầu) và P2P (Peer-to-Peer, các peer chia sẻ tài nguyên trực tiếp, không cần server trung tâm). Mục tiêu của việc xây dựng mạng gồm kết nối, độ tin cậy, hiệu năng, bảo mật và khả năng mở rộng.

# Trang 2 — Mô hình OSI 7 tầng

## Mô hình OSI gồm những tầng nào, và đóng gói (encapsulation) là gì?

OSI là mô hình khái niệm gồm 7 tầng: tầng 7 Application (ứng dụng người dùng và API), tầng 6 Presentation (định dạng, mã hóa, nén dữ liệu), tầng 5 Session (quản lý phiên giao tiếp), tầng 4 Transport (độ tin cậy đầu-cuối, TCP/UDP), tầng 3 Network (định tuyến và địa chỉ IP), tầng 2 Data Link (frame, MAC, truyền cục bộ) và tầng 1 Physical (bit trên dây hoặc sóng radio). Đóng gói (encapsulation) là quá trình khi dữ liệu đi xuống các tầng, mỗi tầng thêm header của nó (và đôi khi cả trailer) vào dữ liệu, nên càng đi xuống dữ liệu càng mang nhiều header hơn. Lưu ý HTTP là giao thức tầng Application (tầng 7), không phải tầng 3.

# Trang 3 — Mô hình TCP/IP

## Mô hình TCP/IP ánh xạ với mô hình OSI như thế nào, và PDU ở mỗi tầng gọi là gì?

TCP/IP là mô hình Internet thực tế, thường có 4 tầng. Ba tầng trên của OSI (Application, Presentation, Session) gộp thành tầng Application của TCP/IP (HTTP, DNS, SMTP); tầng Transport giữ nguyên (TCP/UDP); tầng Network thành tầng Internet (IP, ICMP, routing); hai tầng Data Link và Physical gộp thành tầng Network Access/Link (Ethernet, Wi-Fi). Tên PDU tương ứng khi dữ liệu đi xuống là: Application — Message, Transport — Segment (hay Datagram), Internet — Packet, Network Access — Frame, Physical — Bits. OSI mang tính lý thuyết/giảng dạy, còn TCP/IP là mô hình được triển khai thực tế.

# Trang 4 — Tầng Physical và Data Link

## Hub khác Switch ở những điểm nào?

Hub hoạt động ở tầng 1 (L1), lặp lại bit tới mọi cổng, tạo thành một collision domain lớn duy nhất và chạy half-duplex; hub nay đã lỗi thời. Switch hoạt động ở tầng 2 (L2), học bảng MAC (CAM) và chuyển tiếp frame dựa trên địa chỉ MAC, mỗi cổng là một collision domain riêng và thường chạy full-duplex. Cần tránh nhầm lẫn: IP là địa chỉ logic ở L3 dùng cho định tuyến toàn cầu, còn MAC là địa chỉ phần cứng 48-bit ở L2 dùng cho truyền cục bộ; một frame Ethernet gồm Dest MAC (6 bytes), Src MAC (6 bytes), Type (2 bytes), Payload (46–1500 bytes) và FCS (4 bytes).

# Trang 5 — Tầng Network và IP

## Các dải IP private gồm những dải nào, và TTL dùng để làm gì?

Theo RFC 1918, có ba dải IP private: 10.0.0.0/8 (10.0.0.0 – 10.255.255.255), 172.16.0.0/12 (172.16.0.0 – 172.31.255.255) và 192.168.0.0/16 (192.168.0.0 – 192.168.255.255); các IP này không định tuyến trực tiếp được trên Internet công cộng mà cần NAT. Địa chỉ IPv4 dài 32 bit, gồm phần network và phần host, còn IPv6 dùng không gian địa chỉ 128 bit. TTL là giới hạn số hop của packet: TTL bị giảm 1 tại mỗi router và khi về 0 packet bị loại bỏ, giúp tránh vòng lặp vô hạn.

# Trang 6 — Subnetting

## Công thức tính số host khả dụng và số subnet khi chia mạng con là gì?

Nếu h là số bit host còn lại thì số host khả dụng xấp xỉ 2^h − 2, vì phải trừ địa chỉ network và địa chỉ broadcast (hai địa chỉ này không gán được cho host). Nếu b là số bit subnet đã mượn thì số subnet bằng 2^b. Ví dụ với IP 192.168.10.45 và mask /26 (255.255.255.192): network là 192.168.10.0, broadcast là 192.168.10.63, dải khả dụng từ 192.168.10.1 đến 192.168.10.62, tức 62 host khả dụng. Subnet mask/CIDR đánh dấu ranh giới giữa bit network và bit host, ví dụ 255.255.255.0 tương đương /24.

# Trang 8 — ARP và Switching

## ARP hoạt động như thế nào?

ARP (Address Resolution Protocol) ánh xạ địa chỉ IP sang địa chỉ MAC trên mạng cục bộ. Quá trình gồm ba bước: máy gửi phát ARP Request dạng broadcast để hỏi "ai có IP này?", máy sở hữu IP đó trả lời bằng ARP Reply dạng unicast với địa chỉ MAC của nó, và ánh xạ IP ↔ MAC được lưu vào ARP Cache để dùng cho các lần sau. Vì vậy khi ping một IP cục bộ lần đầu, hệ thống phải chạy ARP để phân giải IP → MAC trước, rồi mới gửi ICMP Echo Request/Reply. Liên quan đến bảo mật, ARP spoofing là việc kẻ tấn công giả mạo ánh xạ IP-MAC, có thể dẫn đến tấn công MITM.

# Trang 9 — TCP và UDP

## TCP khác UDP ở những điểm nào, và khi nào nên chọn UDP?

TCP là giao thức hướng kết nối (connection-oriented), đáng tin cậy, giao dữ liệu đúng thứ tự, có flow control và congestion control, nhưng overhead nặng hơn vì nhiều header hơn, có trạng thái và bắt tay; TCP thường dùng cho HTTP, SSH và email. UDP là giao thức không kết nối (connectionless), chỉ "cố gắng hết sức" chứ không đảm bảo, không có thứ tự, không có flow/congestion control, nhưng nhẹ vì header nhỏ và không trạng thái; UDP thường dùng cho DNS, video streaming, games và DHCP. Nên chọn UDP khi độ trễ (latency) quan trọng hơn độ tin cậy tuyệt đối, ví dụ video trực tiếp, game online, DNS; còn khẳng định "UDP luôn nhanh hơn và tốt hơn" là sai, vì khi cần độ tin cậy và thứ tự thì TCP mới là lựa chọn đúng. Tầng Transport giao tiếp process-to-process qua số hiệu cổng (port) từ 0 đến 65535, ví dụ các well-known port phía server gồm 80 (HTTP), 443 (HTTPS), 53 (DNS) và 22 (SSH).

# Trang 10 — Tìm hiểu sâu về TCP

## Bắt tay ba bước của TCP diễn ra thế nào, và flow control khác congestion control ra sao?

Bắt tay ba bước (three-way handshake) thiết lập kết nối TCP gồm: client gửi SYN (seq = x), server trả SYN-ACK (seq = y, ack = x+1), rồi client gửi ACK (ack = y+1); cần ba bước vì cả hai bên đều phải đồng bộ số thứ tự khởi tạo và xác nhận sẵn sàng. Độ tin cậy của TCP dựa trên số thứ tự (sequence number), gói ACK và truyền lại khi mất gói, còn việc kết thúc kết nối dùng bốn bước FIN/ACK. Flow control dùng cửa sổ nhận (receiver window) để bên gửi không làm quá tải bên nhận, trong khi congestion control (ý tưởng slow start, tăng dần cửa sổ tắc nghẽn cwnd) nhằm tránh làm ngập mạng — flow control bảo vệ bên nhận, congestion control bảo vệ mạng.

# Trang 12 — Tìm hiểu sâu về DNS

## Quá trình phân giải một tên miền DNS diễn ra thế nào, và có những loại bản ghi nào?

DNS được ví như danh bạ điện thoại của Internet, chuyển tên miền thành địa chỉ IP. Khi phân giải, stub resolver trên thiết bị gửi truy vấn tới recursive resolver (ví dụ 8.8.8.8); recursive resolver hỏi tiếp root servers, rồi TLD servers (như .com, .org, .net), rồi authoritative nameserver của tên miền; đáp án được trả về kèm cache và cuối cùng kết quả được trả về stub. DNS thường dùng UDP ở cổng 53, còn TCP dùng cho phản hồi lớn hoặc zone transfer. Các loại bản ghi phổ biến: A (IPv4), AAAA (IPv6), CNAME (bí danh trỏ tới domain khác), MX (định tuyến email), NS (nameserver quản lý zone) và TXT (thông tin dạng text như SPF, xác minh).

# Trang 13 — HTTP và HTTPS

## HTTPS cung cấp những đảm bảo gì, và HTTP/2 khác HTTP/1.1 ở điểm nào?

HTTPS là HTTP chạy qua TLS, cung cấp encryption (mã hóa), integrity (toàn vẹn dữ liệu) và server authenticity (xác thực danh tính server bằng chứng chỉ số). Trong bắt tay TLS, client gửi ClientHello (phiên bản, cipher, số ngẫu nhiên), server trả ServerHello kèm Certificate, hai bên trao đổi khóa và tạo session keys, sau đó kênh truyền được khóa lại và HTTP được mã hóa từ đó; tuy nhiên HTTPS chỉ đảm bảo kênh truyền được mã hóa và danh tính server đã xác minh, không đảm bảo nội dung website là an toàn. Về phiên bản, HTTP/1.1 xử lý mỗi lúc một request trên một kết nối (hoặc vài kết nối song song), còn HTTP/2 hỗ trợ multiplexing — nhiều request/response cùng lúc trên một kết nối TCP — giúp giảm head-of-line blocking.

# Trang 14 — NAT, Firewall và Proxy

## NAT, Firewall và Proxy khác nhau như thế nào?

NAT chuyển đổi địa chỉ/port ở biên mạng, cho phép nhiều host dùng địa chỉ private nội bộ (ví dụ LAN 192.168.x.x) dùng chung một IP public khi ra Internet; cần lưu ý NAT không phải là bảo mật, nó chỉ che giấu địa chỉ phần nào chứ không phải một firewall đầy đủ. Firewall quyết định traffic nào được phép đi qua bằng cách cho phép hoặc chặn theo quy tắc dựa trên IP nguồn/đích, port và trạng thái kết nối (packet filter hoặc stateful). Proxy là trung gian cho các request, phục vụ các mục đích như caching, lọc nội dung và ẩn danh.
