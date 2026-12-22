# Trang 1 — Concepts and why networks exist

## What is a protocol, and how are computer networks classified?

A protocol is an agreed set of rules that defines how data is formatted, sequenced, transmitted, and how errors are handled between communicating parties. In terms of classification, by scope networks include LAN (Local Area Network), MAN (Metropolitan Area Network), and WAN (Wide Area Network); by architecture there is Client-Server (the server provides services, the client sends requests) and P2P (Peer-to-Peer, where peers share resources directly without needing a central server). The goals of building a network include connectivity, reliability, performance, security, and scalability.

# Trang 2 — The 7-layer OSI model

## What layers does the OSI model consist of, and what is encapsulation?

OSI is a conceptual model with 7 layers: layer 7 Application (user applications and APIs), layer 6 Presentation (data formatting, encryption, compression), layer 5 Session (managing communication sessions), layer 4 Transport (end-to-end reliability, TCP/UDP), layer 3 Network (routing and IP addressing), layer 2 Data Link (frames, MAC, local delivery), and layer 1 Physical (bits on a wire or radio waves). Encapsulation is the process where, as data travels down the layers, each layer adds its own header (and sometimes a trailer) to the data, so the further down it goes, the more headers the data carries. Note that HTTP is an Application-layer protocol (layer 7), not layer 3.

# Trang 3 — The TCP/IP model

## How does the TCP/IP model map to the OSI model, and what is the PDU at each layer called?

TCP/IP is the practical Internet model, usually with 4 layers. The top three OSI layers (Application, Presentation, Session) merge into the TCP/IP Application layer (HTTP, DNS, SMTP); the Transport layer stays the same (TCP/UDP); the Network layer becomes the Internet layer (IP, ICMP, routing); and the Data Link and Physical layers merge into the Network Access/Link layer (Ethernet, Wi-Fi). The corresponding PDU names as data travels down are: Application — Message, Transport — Segment (or Datagram), Internet — Packet, Network Access — Frame, Physical — Bits. OSI is theoretical/educational in nature, while TCP/IP is the model actually deployed in practice.

# Trang 4 — The Physical and Data Link layers

## How does a Hub differ from a Switch?

A Hub operates at layer 1 (L1), repeats bits to every port, forms a single large collision domain, and runs half-duplex; hubs are now obsolete. A Switch operates at layer 2 (L2), learns a MAC table (CAM), and forwards frames based on MAC addresses, with each port being its own collision domain and typically running full-duplex. Avoid this confusion: IP is a logical L3 address used for global routing, while MAC is a 48-bit L2 hardware address used for local delivery; an Ethernet frame consists of Dest MAC (6 bytes), Src MAC (6 bytes), Type (2 bytes), Payload (46–1500 bytes), and FCS (4 bytes).

# Trang 5 — The Network layer and IP

## What are the private IP ranges, and what is TTL used for?

Under RFC 1918, there are three private IP ranges: 10.0.0.0/8 (10.0.0.0 – 10.255.255.255), 172.16.0.0/12 (172.16.0.0 – 172.31.255.255), and 192.168.0.0/16 (192.168.0.0 – 192.168.255.255); these IPs cannot be routed directly on the public Internet and need NAT. An IPv4 address is 32 bits long, consisting of a network part and a host part, while IPv6 uses a 128-bit address space. TTL is the hop limit of a packet: TTL is decremented by 1 at each router, and when it reaches 0 the packet is discarded, which prevents infinite loops.

# Trang 6 — Subnetting

## What are the formulas for the number of usable hosts and the number of subnets when subnetting a network?

If h is the number of remaining host bits, the number of usable hosts is approximately 2^h − 2, because you must subtract the network address and the broadcast address (these two addresses cannot be assigned to hosts). If b is the number of borrowed subnet bits, the number of subnets is 2^b. For example, with IP 192.168.10.45 and mask /26 (255.255.255.192): the network is 192.168.10.0, the broadcast is 192.168.10.63, and the usable range runs from 192.168.10.1 to 192.168.10.62, i.e. 62 usable hosts. The subnet mask/CIDR marks the boundary between network bits and host bits; for example, 255.255.255.0 is equivalent to /24.

# Trang 8 — ARP and Switching

## How does ARP work?

ARP (Address Resolution Protocol) maps an IP address to a MAC address on the local network. The process has three steps: the sender broadcasts an ARP Request asking "who has this IP?", the machine that owns that IP replies with a unicast ARP Reply containing its MAC address, and the IP ↔ MAC mapping is stored in the ARP Cache for later use. So when you ping a local IP for the first time, the system must run ARP to resolve IP → MAC first, and only then send the ICMP Echo Request/Reply. On the security side, ARP spoofing is when an attacker fakes IP-MAC mappings, which can lead to MITM attacks.

# Trang 9 — TCP and UDP

## How does TCP differ from UDP, and when should you choose UDP?

TCP is a connection-oriented protocol: reliable, delivers data in order, has flow control and congestion control, but carries heavier overhead because of more headers, state, and handshaking; TCP is typically used for HTTP, SSH, and email. UDP is a connectionless protocol: it only makes a "best effort" with no guarantees, no ordering, and no flow/congestion control, but it is lightweight because of its small header and lack of state; UDP is typically used for DNS, video streaming, games, and DHCP. Choose UDP when latency matters more than absolute reliability, for example live video, online games, and DNS; the claim that "UDP is always faster and better" is wrong, because when reliability and ordering are needed, TCP is the right choice. The Transport layer communicates process-to-process via port numbers from 0 to 65535; for example, well-known server-side ports include 80 (HTTP), 443 (HTTPS), 53 (DNS), and 22 (SSH).

# Trang 10 — A deep dive into TCP

## How does TCP's three-way handshake work, and how does flow control differ from congestion control?

The three-way handshake that establishes a TCP connection consists of: the client sends SYN (seq = x), the server replies SYN-ACK (seq = y, ack = x+1), then the client sends ACK (ack = y+1); three steps are needed because both sides must synchronize their initial sequence numbers and confirm readiness. TCP's reliability rests on sequence numbers, ACK packets, and retransmission when packets are lost, while connection teardown uses four FIN/ACK steps. Flow control uses the receiver window so the sender does not overwhelm the receiver, whereas congestion control (the slow start idea, gradually increasing the congestion window cwnd) aims to avoid flooding the network — flow control protects the receiver, congestion control protects the network.

# Trang 12 — A deep dive into DNS

## How does DNS resolution of a domain name work, and what record types are there?

DNS is likened to the phone book of the Internet, turning domain names into IP addresses. During resolution, the stub resolver on the device sends a query to a recursive resolver (for example 8.8.8.8); the recursive resolver then asks the root servers, then the TLD servers (such as .com, .org, .net), then the domain's authoritative nameserver; the answer comes back with caching, and finally the result is returned to the stub. DNS normally uses UDP on port 53, while TCP is used for large responses or zone transfers. Common record types: A (IPv4), AAAA (IPv6), CNAME (an alias pointing to another domain), MX (email routing), NS (the nameserver managing the zone), and TXT (text information such as SPF and verification).

# Trang 13 — HTTP and HTTPS

## What guarantees does HTTPS provide, and how does HTTP/2 differ from HTTP/1.1?

HTTPS is HTTP running over TLS, providing encryption, integrity (data wholeness), and server authenticity (verifying the server's identity with a digital certificate). In the TLS handshake, the client sends a ClientHello (version, ciphers, random number), the server replies with a ServerHello plus its Certificate, the two sides exchange keys and create session keys, after which the channel is locked down and HTTP is encrypted from then on; however, HTTPS only guarantees that the channel is encrypted and the server's identity is verified — it does not guarantee that the website's content is safe. As for versions, HTTP/1.1 handles one request at a time on a connection (or a few parallel connections), while HTTP/2 supports multiplexing — many requests/responses at once over a single TCP connection — reducing head-of-line blocking.

# Trang 14 — NAT, Firewall, and Proxy

## How do NAT, Firewall, and Proxy differ?

NAT translates addresses/ports at the network edge, allowing many hosts with internal private addresses (for example LAN 192.168.x.x) to share a single public IP when going out to the Internet; note that NAT is not security — it only partially hides addresses and is not a full firewall. A Firewall decides which traffic is allowed through by permitting or blocking according to rules based on source/destination IP, port, and connection state (packet filter or stateful). A Proxy is an intermediary for requests, serving purposes such as caching, content filtering, and anonymity.
