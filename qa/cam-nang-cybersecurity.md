# Trang 1 — Nền tảng Cybersecurity

## Cybersecurity và Information Security khác nhau như thế nào?

Cybersecurity tập trung bảo vệ hệ thống, mạng và tài sản số, với phạm vi là công nghệ, mạng, ứng dụng và thiết bị; nguy cơ chính là hacker, malware, DDoS, phishing, exploits, và mục tiêu là ngăn chặn tấn công mạng và xâm phạm hệ thống. Information Security có phạm vi rộng hơn: bảo vệ mọi loại thông tin dưới mọi hình thức, bao gồm cả con người, quy trình và công nghệ; nguy cơ gồm cả lạm dụng nội bộ, rò rỉ và đe dọa vật lý. Nói cách khác, Cybersecurity là một phần của Information Security, chuyên về các mối đe dọa trên không gian mạng.

# Trang 2 — CIA Triad & các nguyên tắc Security

## CIA Triad gồm những thành phần nào?

CIA Triad là nền tảng của Information Security, đảm bảo hệ thống và dữ liệu luôn đúng ba tính chất đối với người dùng được ủy quyền. Confidentiality (bảo mật) đảm bảo dữ liệu chỉ có thể truy cập bởi người dùng được ủy quyền. Integrity (toàn vẹn) đảm bảo dữ liệu chính xác, đầy đủ và không bị thay đổi trái phép. Availability (sẵn sàng) đảm bảo hệ thống và dữ liệu luôn sẵn sàng khi người dùng được ủy quyền cần dùng. Cần nhớ: CIA Triad nói về việc bảo vệ CÁI GÌ, còn các Security Principles như Authentication, Authorization, Least Privilege nói về việc bảo vệ NHƯ THẾ NÀO.

# Trang 3 — Nền tảng Networking cho Security

## TCP và UDP khác nhau như thế nào?
<!-- same: cam-nang-mang-may-tinh:tcp-khac-udp-o-nhung-diem-nao-va-khi-nao-nen-chon-udp -->
<!-- hidden: trùng câu ở tài liệu khác (xem "same") -->

TCP là giao thức có kết nối (connection-oriented) và đáng tin cậy: nó có cơ chế ACK và truyền lại (retransmission) nên dữ liệu đến nơi đầy đủ, nhưng vì vậy chậm hơn, với header 20–60 bytes; TCP dùng cho Web, Email, File Transfer, SSH, HTTPS. UDP thì không kết nối (connectionless) và không đảm bảo độ tin cậy, nhưng nhanh hơn với header chỉ 8 bytes; UDP dùng cho DNS, VoIP, Streaming, Gaming. Cách ghi nhớ nhanh: TCP = Reliable, UDP = Fast.

# Trang 4 — Threats, Vulnerabilities & Risks

## Threat, Vulnerability, Exploit và Risk khác nhau ra sao, và Risk được tính thế nào?

Threat là bất cứ điều gì có khả năng gây hại cho hệ thống, dữ liệu hoặc người dùng, ví dụ hacker hay malware. Vulnerability là một điểm yếu hoặc lỗ hổng có thể bị threat khai thác, ví dụ phần mềm chưa được vá (unpatched software). Exploit là kỹ thuật hoặc đoạn code lợi dụng một vulnerability, ví dụ SQL Injection. Risk là khả năng một threat sẽ khai thác vulnerability và gây ra impact (thiệt hại đến confidentiality, integrity hoặc availability), được tính bằng công thức Risk = Likelihood × Impact. Security không thể loại bỏ Risk hoàn toàn, mà giảm Risk bằng cách giảm vulnerabilities, giới hạn attack surface và tăng cường controls.

# Trang 6 — Nền tảng Cryptography

## Mã hóa đối xứng (Symmetric) và mã hóa bất đối xứng (Asymmetric) khác nhau như thế nào?

Mã hóa đối xứng dùng cùng một secret key cho cả encrypt và decrypt; nó nhanh hơn nên phù hợp cho dữ liệu lớn. Mã hóa bất đối xứng dùng một cặp khóa Public Key và Private Key: public key dùng để encrypt, private key dùng để decrypt. Cách này chậm hơn, nhưng phù hợp cho trao đổi key an toàn và chữ ký số (digital signatures). Cần phân biệt thêm: Encryption phục vụ bảo mật, Encoding chỉ là chuyển đổi định dạng (như Base64) chứ không bảo mật, còn Hashing là hàm một chiều phục vụ kiểm tra tính toàn vẹn.

# Trang 7 — Authentication & Access Control

## Ba loại yếu tố xác thực là gì và MFA hoạt động ra sao?

Có ba loại yếu tố xác thực. Something you know — thứ bạn biết: password, PIN, câu hỏi bảo mật. Something you have — thứ bạn có: OTP, điện thoại, smart card, hardware token. Something you are — chính bạn: sinh trắc học như vân tay, khuôn mặt, mống mắt. MFA (Multi-Factor Authentication) kết hợp hai hoặc nhiều yếu tố thuộc các loại khác nhau để xác minh danh tính, và nhờ đó giảm đáng kể nguy cơ tài khoản bị chiếm quyền so với chỉ dùng một yếu tố.

# Trang 8 — Network Security

## IDS và IPS khác nhau như thế nào?

Cả IDS và IPS đều giám sát traffic mạng nhưng mức độ can thiệp khác nhau. IDS (Intrusion Detection System) giám sát traffic và logs để phát hiện pattern khả nghi rồi tạo alert; nó hoạt động passive, chỉ cảnh báo mà không tự chặn. IPS (Intrusion Prevention System) chủ động chặn threats: nó kiểm tra traffic ngay trên đường truyền (inline) và ngăn tấn công trong thời gian thực. Ghi nhớ: Firewall = kiểm soát truy cập, IDS = phát hiện, IPS = ngăn chặn.

# Trang 9 — Web Application Security

## SQL Injection là gì và phòng ngừa bằng cách nào?

SQL Injection là kiểu tấn công trong đó attacker chèn các lệnh SQL độc hại vào input của ứng dụng web, ví dụ chuỗi `' OR 1=1 --`, để truy cập hoặc thao túng dữ liệu trong database. Nếu ứng dụng validation yếu, request độc hại đi qua application và khiến database bị xâm phạm, dẫn đến rò rỉ dữ liệu (data breach). Cách phòng ngừa chính là dùng parameterized queries và input validation. SQL Injection thuộc nhóm Injection, đứng thứ 5 trong OWASP Top 10 bản 2025 (ở bản 2021 nhóm này đứng thứ 3).

# Trang 10 — Cloud Security

## Shared Responsibility Model trong Cloud Security là gì?

Shared Responsibility Model là mô hình chia sẻ trách nhiệm bảo mật giữa khách hàng và nhà cung cấp cloud. Với On-Premises, bạn quản lý mọi thứ nên trách nhiệm hoàn toàn thuộc về bạn. Với IaaS, trách nhiệm được chia sẻ giữa hai bên. Với SaaS, provider quản lý nhiều hơn nên phần trách nhiệm của bạn ít hơn. Nguyên tắc chung: quyền kiểm soát càng nhiều thì trách nhiệm của bạn càng lớn, tiện lợi càng nhiều thì bạn càng phải tin tưởng provider. Điểm cần nhớ là cloud chuyển giao trách nhiệm chứ không loại bỏ nó — lỗi phổ biến là cho rằng cloud provider bảo mật mọi thứ rồi bỏ qua việc kiểm tra cấu hình.

# Trang 12 — Email & Social Engineering Security

## Phishing, Spear Phishing, Whaling và BEC khác nhau như thế nào?

Cả bốn đều là tấn công qua email nhưng khác nhau ở đối tượng và cách giả mạo. Phishing là email lừa đảo hàng loạt gửi đến nhiều người dùng để đánh cắp credentials hoặc phát tán malware. Spear Phishing nhắm vào một cá nhân cụ thể, dùng thông tin cá nhân hóa để tăng độ tin cậy. Whaling nhắm vào các lãnh đạo cấp cao như CEO, CFO để lừa họ thực hiện hành động nhạy cảm. BEC (Business Email Compromise) là khi attacker giả mạo một liên hệ đáng tin cậy để đánh cắp tiền hoặc dữ liệu. Điểm chung: attacker không phá hệ thống mà lừa con người, khai thác cảm xúc như sợ hãi, cấp bách, tò mò và lòng tin.

# Trang 15 — Incident Response

## Vòng đời Incident Response gồm những giai đoạn nào?

Incident Response là phương pháp có cấu trúc để phát hiện, phản ứng và khôi phục sau sự cố bảo mật, với các giai đoạn chính theo thứ tự. Preparation: chuẩn bị trước về quy trình, playbook và công cụ. Identification: phát hiện sự cố tiềm ẩn, phân tích alerts và logs, xác nhận và phân loại sự cố. Containment: ngăn chặn lan rộng — ngắn hạn là cô lập hệ thống bị ảnh hưởng và chặn IP độc hại, dài hạn là bảo vệ các assets, đồng thời bảo toàn bằng chứng. Eradication: loại bỏ nguyên nhân gốc, xóa malware, đóng backdoor, vá lỗ hổng. Recovery: khôi phục hệ thống và dịch vụ, giám sát hoạt động bất thường rồi trở lại vận hành bình thường. Cuối cùng là Lessons Learned và Documentation: rút kinh nghiệm, cập nhật playbooks và controls, ghi lại timeline và bằng chứng.

# Trang 18 — Advanced Cybersecurity + Quick Revision

## Mô hình Zero Trust là gì?

Zero Trust là mô hình bảo mật với nguyên tắc cốt lõi "Never trust, Always verify" — không tin tưởng mặc định bất kỳ ai hay thiết bị nào, dù ở trong hay ngoài mạng. Mỗi request đều phải được verify explicitly dựa trên identity, device và context trước khi Policy Engine quyết định cho phép truy cập. Mô hình này còn gồm các nguyên tắc: least privilege access (chỉ cấp quyền tối thiểu), assume breach (luôn giả định hệ thống có thể đã bị xâm nhập), micro-segmentation (chia mạng thành các đoạn rất nhỏ) và continuous monitoring (giám sát liên tục).
