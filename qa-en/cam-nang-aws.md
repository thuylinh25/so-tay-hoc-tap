# Trang 1 — AWS Fundamentals

## What is AWS, and why do companies choose to use it?

AWS (Amazon Web Services) is a cloud platform that provides more than 200 on-demand services — across major categories such as Compute, Storage, Database, Networking, Security, and Monitoring — for building, deploying, and scaling applications over the internet. The key point is that AWS provides cloud infrastructure on demand, allowing companies to run applications without managing physical hardware. Companies choose AWS because of its pay-as-you-go model, the ability to scale up or down within seconds, and its high levels of security, reliability, and compliance. In addition, its global infrastructure footprint keeps applications highly available, so companies can focus on the business instead of worrying about infrastructure.

# Trang 2 — Cloud Computing and Service Models

## What types of cloud are there, and how do IaaS, PaaS, and SaaS differ?

Cloud computing is the use of computing resources over the internet instead of owning and maintaining physical infrastructure yourself — like renting a house instead of buying one: you pay for what you use, and the provider takes care of maintenance. In terms of deployment types, **Public Cloud** delivers services over the internet to many users (AWS, Azure, GCP); **Private Cloud** is dedicated to a single organization, giving better control and security; **Hybrid Cloud** combines the two, for example on-premise used together with AWS. In terms of service models, the difference lies in what you have to manage yourself: with **IaaS** (for example EC2) you manage the OS, storage, application, and data; with **PaaS** (for example Elastic Beanstalk) you only manage the application and data; with **SaaS** (for example Gmail) you only manage data and user configuration, and the provider handles everything else.

# Trang 3 — AWS Global Infrastructure

## How do Regions, Availability Zones, and Edge Locations differ, and why are multiple AZs needed?

A **Region** is a geographic area containing AWS infrastructure, for example `us-east-1`. Within each Region there are multiple **Availability Zones (AZs)** — isolated infrastructure locations, for example `us-east-1a`, `us-east-1b`, and `us-east-1c` — and each AZ operates independently of the others. **Edge Locations** are infrastructure points that services such as CloudFront (CDN) use to cache and deliver content as close to users as possible, so content reaches users faster. Deploying across multiple AZs gives an application High Availability (if one AZ has an incident, the other AZs keep the application running), Fault Tolerance (withstanding hardware, network, or power failures), and Reliability (stable performance and a good user experience).

# Trang 4 — EC2: Virtual Servers on AWS

## What is EC2, and what roles do AMI, Instance Type, EBS, and Security Group play?

EC2 (Elastic Compute Cloud) is a service that lets you rent and run virtual servers in the cloud instead of buying physical servers, with the ability to scale up or down as needed. An **Instance** is a specific virtual server, launched from an **AMI (Amazon Machine Image)** — a template containing the operating system and the necessary software. The **Instance Type** determines the instance's configuration, including CPU, memory, storage, and networking capability. **EBS (Elastic Block Store)** is persistent block storage attached to an instance; the data is not lost when the instance stops, and it is typically used for the OS, databases, and applications. A **Security Group** acts as a virtual firewall controlling inbound and outbound traffic for the instance; there are also Key Pairs for secure SSH connections, Elastic IP as a static public IP address, and User Data as a script that runs automatically when the instance first launches.

## What pricing models does EC2 offer, and what criteria should guide the choice?

EC2 has three main pricing models. **On-Demand** charges by the second or hour for the compute capacity actually used, with no long-term commitment, and suits flexible or unpredictable demand. **Reserved Instances / Savings Plans** are significantly cheaper when you commit to using them for 1 or 3 years, and suit stable, long-running workloads. **Spot Instances** take advantage of AWS's spare capacity at a much lower price, but in return the instance can be reclaimed, so they only suit flexible workloads that can tolerate interruptions. Choosing a pricing model therefore depends on how stable and how flexible the workload is.

# Trang 5 — S3: Object Storage

## What is S3, what do Bucket, Object, and Key mean, and how does S3 differ from EBS?

Amazon S3 (Simple Storage Service) is an object storage service that lets you store and retrieve any amount of data from anywhere on the internet, with data durability of 99.999999999% (11 nines). A **Bucket** is a container holding objects and must have a globally unique name; an **Object** is the actual file or data stored; a **Key** is the unique identifier (path/name) of an object within a bucket, and a bucket can hold an unlimited number of objects. S3 offers features such as Versioning (keeping multiple versions of an object), Lifecycle Rules (automatically moving objects to another storage class or deleting them to optimize cost), and multiple Storage Classes based on access frequency: Standard, IA (Infrequent Access), and the Glacier classes for cheap long-term storage. The core difference from EBS: S3 is object storage, accessed over the internet, used for backups, static files, media, logs, and archives; EBS is block storage attached directly to an EC2 instance, not accessed over the internet, used for the OS, databases, and applications that need high performance.

# Trang 6 — IAM: Managing AWS Access

## What concepts does IAM consist of, and what is the least privilege principle?

IAM (Identity and Access Management) is the service that securely controls access to AWS resources — that is, who can access what and what they are allowed to do — and it is a global service. The four core concepts: a **User** is an individual identity with specific permissions; a **Group** is a collection of users, with permissions assigned to the group for bulk management; a **Role** is an identity that can be "assumed" by a user, a service, or another AWS resource; a **Policy** is a JSON document defining permissions, attached to a user, group, or role to produce the effective permissions. The **least privilege** principle requires granting only the permissions that are genuinely needed for the job — granting excess permissions is less secure. In practice, you should use IAM users, groups, and roles for day-to-day access instead of the root user, because the root user has full permissions and must be used very carefully.

# Trang 7 — VPC: Private Networks on AWS

## What is a VPC, how do public and private subnets differ, and how does a Security Group differ from a NACL?

A VPC (Virtual Private Cloud) is your own logically isolated virtual private network inside AWS, where you have full control over resources, IP ranges, and security. Its main components include Subnets (an IP address range within the VPC), Route Tables (which decide where traffic is routed), Internet Gateways, and NAT Gateways. A **public subnet** has a route to an Internet Gateway, so resources in it (web servers, load balancers) are reachable from the internet; a **private subnet** has no direct route to an Internet Gateway, so its resources (databases, internal services) are not reachable from the internet, and when they need outbound internet access they go through a NAT Gateway. For traffic control: a **Security Group** is a virtual firewall at the instance level, is stateful (it remembers traffic it has allowed through), and has allow rules only; a **Network ACL (NACL)** operates at the subnet level, is stateless (it does not remember traffic), and has both allow and deny rules. A typical flow is: User → Internet Gateway → Public Subnet (EC2 web) → Private Subnet → Database.

# Trang 8 — RDS and Lambda

## What is RDS, and how does it differ from installing a database yourself on EC2?

RDS (Relational Database Service) is a managed relational database service that supports multiple engines such as MySQL, PostgreSQL, MariaDB, Oracle, and SQL Server. With RDS, AWS manages most of the underlying database infrastructure: automated backups, patching, and scaling and high-availability options such as Multi-AZ (with a Standby/Replica in another AZ) and Read Replicas to scale read capacity. Applications connect to the database through the RDS Endpoint (DNS) rather than the address of a specific machine. By contrast, if you install a database yourself on EC2, you have to handle everything — backups, patching, scaling, monitoring — so the operational burden is much greater, even though you get more control.

## What is AWS Lambda, and what does "serverless" really mean?

AWS Lambda lets you run code in response to an event without provisioning or managing servers, following the flow: Event → Lambda → Code executes → Result. A typical example: a user uploads an image to S3, that event triggers Lambda to process the image, and the processed image is stored back. The main benefits are no server management, automatic scaling with demand, high availability, and paying only for what you use — charged per request and compute time — so you focus on code instead of infrastructure. "Serverless" does not mean servers do not exist; it means AWS manages all the servers for you. Compared with EC2 — where you manage virtual servers, pay even when the server is on but receiving no requests, and handle scaling and patching yourself — Lambda abstracts that infrastructure away entirely.

# Trang 9 — Load Balancing and Auto Scaling

## How does a Load Balancer differ from Auto Scaling, and how does scaling up differ from scaling out?

Load Balancer and Auto Scaling solve two different problems but often go together. A **Load Balancer** distributes incoming traffic across multiple EC2 instances so no server is overloaded; it only sends requests to healthy instances and can operate across multiple AZs, with four types: ALB (HTTP/HTTPS layer, for web apps), NLB (TCP/UDP layer, very high performance), GWLB (Gateway, for virtual network appliances such as firewalls), and CLB (Classic, the older generation). **Auto Scaling** automatically adjusts the number of EC2 instances according to demand: it monitors CPU, traffic, and load, detects demand rising or falling, and automatically adds or removes instances — for example from 2 instances at low traffic to 5 instances when traffic spikes. In short, the Load Balancer manages traffic while Auto Scaling manages resources. As for how to scale: **scaling up** means increasing the size of the current instance (for example t2.micro → t2.large), while **scaling out** means increasing the number of instances (for example 2 → 5 instances) — Auto Scaling performs scaling out.

# Trang 10 — Web Application Architecture on AWS

## What services make up a simple yet scalable web application architecture on AWS, and how does a request flow through them?

A typical web architecture on AWS arranges the services along the request flow as follows. The user accesses the domain, **Route 53** (the DNS service) resolves the domain to **CloudFront** (CDN), and CloudFront caches content and serves users from the nearest location to reduce latency. The request continues to the **Load Balancer (ELB)**, which distributes traffic evenly across the EC2 instances in the **Application Servers** belonging to an Auto Scaling Group, so the number of servers expands and contracts automatically with load. Application data is stored in **RDS** (relational database), while static files, images, and backups are stored in **S3** (object storage). Combined, this architecture provides High Availability, better performance, Fault Tolerance, and the ability to handle sudden traffic spikes.
