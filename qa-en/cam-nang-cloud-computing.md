# Trang 1 — Cloud Computing Fundamentals

## What is Cloud Computing and what are its five key characteristics?

Cloud Computing is a model for delivering computing services over the internet, providing on-demand network access to a shared pool of resources including servers, storage, applications, and services; these resources can be rapidly provisioned and released with minimal management effort. This model enables faster innovation, flexible resources, and economies of scale — familiar examples are YouTube, Google Drive, and Gmail, where users don't have to worry about servers or maintenance. The five key characteristics of cloud are: **On-demand Self-Service** (users provision resources themselves, without human intervention), **Broad Network Access** (access from anywhere over the internet), **Resource Pooling** (resources are shared among many users in a multi-tenant fashion), **Rapid Elasticity** (resources scale up or down quickly), and **Measured Service** (usage is monitored, controlled, and billed on a pay-as-you-go basis).

# Trang 2 — Cloud Service Models

## How do IaaS, PaaS, and SaaS differ in terms of control and what the user has to manage?

The three cloud service models differ in the level of access and control users have over the infrastructure. **IaaS** (Infrastructure as a Service) provides virtualized computing resources over the internet — like renting infrastructure: you still manage the OS, applications, and data yourself, so control and flexibility are highest, for example AWS EC2 or Azure Virtual Machines. **PaaS** (Platform as a Service) provides a ready-made platform including the OS, runtime, and tools so you can focus on developing applications while the provider manages the underlying infrastructure, for example Google App Engine or Azure App Service — control is at a medium level. **SaaS** (Software as a Service) provides complete software over the internet, the provider manages everything and users simply access and use it, for example Google Workspace, Microsoft 365, or Salesforce — control is lowest, but so is the management burden.

# Trang 3 — Cloud Deployment Models

## What cloud deployment models are there and who is each one suited for?

There are four cloud deployment models, distinguished by how the infrastructure is owned and how resources are shared. **Public Cloud** is owned and operated by a third-party provider and open to anyone over the internet (AWS, Azure, Google Cloud): highly scalable with low pay-as-you-go costs but a low level of control, suited to startups and small businesses. **Private Cloud** is dedicated to a single organization — it can be on-premises or hosted by a third party — giving more control, security, and customization, suited to large organizations with high compliance and security requirements, though the initial cost is high. **Hybrid Cloud** combines public and private cloud as two distinct entities that can share data and applications, providing flexibility and cost optimization for organizations that need to balance both. **Community Cloud** is shared among multiple organizations with common goals, requirements, or missions — such as government, healthcare, and education — and costs are shared among the participating parties.

# Trang 4 — Cloud Architecture

## What are the main components of cloud architecture and how is a user request processed?

Cloud architecture is the framework describing how resources are managed, stored, and distributed when delivering services over the internet, consisting of three main components. The **Front End** (client side) is what users see and interact with: the interface, applications, browser, or mobile app. The **Back End** contains the cloud infrastructure with compute resources, storage resources, and a management layer (virtualization, automation, monitoring), responsible for managing data, services, and business logic. The **Network/Internet** acts as the intermediary connecting the front end with the back end, enabling access to services from anywhere. The typical processing flow: the user sends a request from the front end, the request travels over the internet to the cloud infrastructure, the back end processes it using compute and storage resources, and then the response is sent back so the user receives the result on their device — like when opening Google Drive in a browser, you only see the interface while all the file storage and processing happens in the infrastructure behind it.

# Trang 5 — Virtualization and Containers

## What is virtualization and what are the two types of hypervisor?

Virtualization is the process of creating a virtual, software-based version of computing resources, allowing multiple virtual machines (VMs) to run on a single physical server. Each VM is a virtual computer with its own operating system and applications, isolated from the other VMs on the same host. The component that creates and manages VMs is the **hypervisor** (also called a Virtual Machine Monitor), which comes in two types: **Type 1 (Bare Metal)** runs directly on the hardware, for example VMware ESXi; and **Type 2 (Hosted)** runs on top of an existing operating system, for example VirtualBox. Thanks to virtualization, hardware resources are utilized far more efficiently than when each application occupies its own server.

## How do Virtual Machines and Containers differ?

The core difference lies in the level of virtualization: a VM virtualizes at the hardware level — each VM carries a full Guest OS running on a hypervisor — while a container virtualizes at the operating system level, packaging only the application together with its libraries/dependencies (Bins/Libs) and sharing the host OS kernel, with Docker being the typical example. As a result, VMs are heavy at several GB, start slowly in minutes, and consume many resources, but provide strong isolation at the whole-OS level, suited to legacy applications or when multiple different operating systems need to run. Containers are light at just a few MB, start in seconds, and consume few resources, so density on a single server is much higher, in exchange for isolation only at the process level. That is why containers are particularly suited to microservices and fast deployment needs.

# Trang 6 — Cloud Storage and Databases

## How do Object Storage, Block Storage, and File Storage differ, and when is each used?

The three types of cloud storage differ in how data is organized and accessed. **Object Storage** stores data as objects consisting of the data plus metadata and a unique ID, accessed via API/HTTP, with very high scalability, making it suited to Big Data, backup, and media files — for example Amazon S3, Google Cloud Storage. **Block Storage** divides data into fixed-size blocks, each block with its own unique ID, accessed via block ID and delivering very high performance, ideal for databases, operating systems, and transactional applications — for example Amazon EBS, Azure Managed Disks. **File Storage** stores data as files organized in folders, accessed via file paths (NFS/SMB), suited to shared files, user directories, and content management — for example Amazon EFS, Azure Files. The general principle is to choose the storage type based on the application's actual needs rather than using one type for every case.

## What types of cloud databases are there?

A cloud database is a fully managed database service hosted on the cloud, providing high availability, scalability, automatic backup, and easy maintenance. There are three main types: **Relational (SQL)** organizes data in tables and adheres to ACID properties, for example Amazon RDS, Cloud SQL, Azure SQL Database. **NoSQL** has no fixed schema (schema-less), so it is flexible in data structure and highly scalable, for example MongoDB Atlas, Amazon DynamoDB, Cosmos DB. **In-Memory** stores data directly in memory (RAM) to achieve ultra-fast access speeds, for example Amazon ElastiCache or Redis. The choice among them depends on the data structure and the application's speed and consistency requirements.

# Trang 7 — Cloud Security and Benefits

## What is the CIA Triad and what key security measures does cloud use?

The CIA Triad is the three core goals that cloud security must ensure: **Confidentiality** — data is accessed only by authorized users; **Integrity** — data is always accurate and not modified without authorization; and **Availability** — data and services are always available when needed. To achieve this, cloud security combines policies, technologies, and controls, with key measures including: Authentication and Authorization (verifying identity and ensuring users only access what they are permitted to); encrypting data both in transit and at rest; firewalls and network security to monitor and control inbound and outbound traffic; IAM to manage identities and permissions following the least privilege principle; plus regular backup and disaster recovery to protect data from loss and ensure business continuity. In practice, you should use strong passwords with multi-factor authentication, encrypt sensitive data, apply patches regularly, monitor and log activity, and always maintain regular backups.

## What challenges of Cloud Computing should be kept in mind?

Alongside benefits such as pay-as-you-go cost savings, flexible scaling, 24/7 high availability, and global access, cloud also has common challenges. Users worry about data privacy and the security threats and attacks targeting the system. Businesses also face compliance and legal issues when data resides on a third party's infrastructure. Operationally, the system can experience disruptions or loss of service from the provider, and all access depends on an internet connection. A long-term risk is **vendor lock-in** — dependence on a single provider makes switching later difficult and expensive. These challenges are not a reason to avoid cloud, but they need to be managed with good planning and adherence to security best practices.

# Trang 8 — Quick Cloud Computing Review

## What is multi-tenancy and how does it relate to the Resource Pooling characteristic of cloud?

Multi-tenancy is a model in which many users (many customers/organizations) share a common pool of cloud resources, while each party's data remains separate and private from the others. This is exactly how the cloud's **Resource Pooling** characteristic works in practice: the provider pools compute and storage resources into one large pool and allocates them dynamically to many users as needed. By sharing common infrastructure, the provider achieves economies of scale and users enjoy low costs under the pay-as-you-go model. This concept also explains why the cloud's other characteristics — such as on-demand self-service and usage metering — are necessary for sharing to take place fairly and securely.
