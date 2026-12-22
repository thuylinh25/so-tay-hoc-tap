# Trang 1 — Cybersecurity Foundations

## How do Cybersecurity and Information Security differ?

Cybersecurity focuses on protecting systems, networks, and digital assets, with a scope covering technology, networks, applications, and devices; its main threats are hackers, malware, DDoS, phishing, and exploits, and its goal is to prevent cyberattacks and system compromise. Information Security has a broader scope: protecting all kinds of information in every form, including people, processes, and technology; its threats also include insider misuse, leaks, and physical threats. In other words, Cybersecurity is a subset of Information Security, specializing in threats in cyberspace.

# Trang 2 — The CIA Triad & Security Principles

## What are the components of the CIA Triad?

The CIA Triad is the foundation of Information Security, ensuring that systems and data always have three properties for authorized users. Confidentiality ensures data can only be accessed by authorized users. Integrity ensures data is accurate, complete, and not modified without authorization. Availability ensures systems and data are always available when authorized users need them. Remember: the CIA Triad is about WHAT to protect, while Security Principles such as Authentication, Authorization, and Least Privilege are about HOW to protect it.

# Trang 3 — Networking Foundations for Security

## How do TCP and UDP differ?

TCP is a connection-oriented and reliable protocol: it has ACK and retransmission mechanisms, so data arrives complete, but it is therefore slower, with a header of 20–60 bytes; TCP is used for Web, Email, File Transfer, SSH, and HTTPS. UDP is connectionless and offers no reliability guarantee, but it is faster, with a header of only 8 bytes; UDP is used for DNS, VoIP, Streaming, and Gaming. A quick way to remember: TCP = Reliable, UDP = Fast.

# Trang 4 — Threats, Vulnerabilities & Risks

## How do Threat, Vulnerability, Exploit, and Risk differ, and how is Risk calculated?

A Threat is anything that has the potential to harm a system, data, or users — for example, a hacker or malware. A Vulnerability is a weakness or flaw that a threat can exploit — for example, unpatched software. An Exploit is a technique or piece of code that takes advantage of a vulnerability — for example, SQL Injection. Risk is the likelihood that a threat will exploit a vulnerability and cause impact (harm to confidentiality, integrity, or availability), calculated with the formula Risk = Likelihood × Impact. Security cannot eliminate Risk completely; instead, it reduces Risk by reducing vulnerabilities, limiting the attack surface, and strengthening controls.

# Trang 6 — Cryptography Foundations

## How do Symmetric and Asymmetric encryption differ?

Symmetric encryption uses the same secret key for both encrypting and decrypting; it is faster, so it suits large data. Asymmetric encryption uses a key pair, a Public Key and a Private Key: the public key is used to encrypt, the private key to decrypt. This approach is slower, but it suits secure key exchange and digital signatures. Also distinguish: Encryption serves confidentiality, Encoding is only a format conversion (like Base64) and is not security, and Hashing is a one-way function serving integrity checks.

# Trang 7 — Authentication & Access Control

## What are the three types of authentication factors, and how does MFA work?

There are three types of authentication factors. Something you know: password, PIN, security questions. Something you have: OTP, phone, smart card, hardware token. Something you are: biometrics such as fingerprint, face, and iris. MFA (Multi-Factor Authentication) combines two or more factors from different types to verify identity, and thereby significantly reduces the risk of account takeover compared with using a single factor.

# Trang 8 — Network Security

## How do IDS and IPS differ?

Both IDS and IPS monitor network traffic, but their level of intervention differs. IDS (Intrusion Detection System) monitors traffic and logs to detect suspicious patterns and then generates an alert; it operates passively, only warning without blocking on its own. IPS (Intrusion Prevention System) actively blocks threats: it inspects traffic inline and stops attacks in real time. Remember: Firewall = access control, IDS = detection, IPS = prevention.

# Trang 9 — Web Application Security

## What is SQL Injection, and how do you prevent it?

SQL Injection is an attack in which the attacker inserts malicious SQL commands into a web application's input, for example the string `' OR 1=1 --`, to access or manipulate data in the database. If the application's validation is weak, the malicious request passes through the application and compromises the database, leading to a data breach. The main prevention is to use parameterized queries and input validation. SQL Injection belongs to the Injection category, ranked 3rd in the OWASP Top 10 (2021), after Broken Access Control and Cryptographic Failures.

# Trang 10 — Cloud Security

## What is the Shared Responsibility Model in Cloud Security?

The Shared Responsibility Model is the model for sharing security responsibility between the customer and the cloud provider. With On-Premises, you manage everything, so responsibility is entirely yours. With IaaS, responsibility is shared between the two sides. With SaaS, the provider manages more, so your share of responsibility is smaller. The general principle: the more control you have, the greater your responsibility; the more convenience, the more you must trust the provider. The key point is that the cloud transfers responsibility rather than eliminating it — a common mistake is assuming the cloud provider secures everything and then neglecting configuration checks.

# Trang 12 — Email & Social Engineering Security

## How do Phishing, Spear Phishing, Whaling, and BEC differ?

All four are email-based attacks, but they differ in target and impersonation approach. Phishing is mass fraudulent email sent to many users to steal credentials or spread malware. Spear Phishing targets a specific individual, using personalized information to increase credibility. Whaling targets senior executives such as CEOs and CFOs to trick them into performing sensitive actions. BEC (Business Email Compromise) is when the attacker impersonates a trusted contact to steal money or data. What they have in common: the attacker does not break the system but deceives people, exploiting emotions such as fear, urgency, curiosity, and trust.

# Trang 15 — Incident Response

## What are the phases of the Incident Response lifecycle?

Incident Response is a structured approach to detecting, responding to, and recovering from security incidents, with its main phases in order. Preparation: preparing in advance with processes, playbooks, and tools. Identification: detecting potential incidents, analyzing alerts and logs, confirming and classifying the incident. Containment: preventing spread — short-term is isolating affected systems and blocking malicious IPs, long-term is protecting assets, while preserving evidence. Eradication: removing the root cause, deleting malware, closing backdoors, patching vulnerabilities. Recovery: restoring systems and services, monitoring for abnormal activity, then returning to normal operations. Finally, Lessons Learned and Documentation: drawing lessons, updating playbooks and controls, recording the timeline and evidence.

# Trang 18 — Advanced Cybersecurity + Quick Revision

## What is the Zero Trust model?

Zero Trust is a security model with the core principle "Never trust, Always verify" — never trusting any person or device by default, whether inside or outside the network. Every request must be verified explicitly based on identity, device, and context before the Policy Engine decides to grant access. The model also includes these principles: least privilege access (granting only minimal permissions), assume breach (always assuming the system may already be compromised), micro-segmentation (dividing the network into very small segments), and continuous monitoring.
