# Trang 2 — Q1-Q4 System Design Fundamentals

## What is Rate Limiting?
Rate Limiting is controlling how many requests a client may send within a period of time. The two approaches the document mentions are Token Bucket (tokens are deducted when a request comes in and refilled over time) and Fixed Window (for example, 100 req / 1-minute window, then reset). It is needed to prevent DDoS, protect the backend, and control costs, and it is used at the API Gateway and Auth Service — for example, API Gateway rate limiting of 1000 req/minute per user.

## How do Cache-Aside, Write-Through, and Write-Behind differ?
Cache-Aside is when the app checks the cache first, and on a miss queries the DB — this is the simplest and most common approach, like Instagram's newsfeed cache. Write-Through is when the app writes to the Cache and the DB at the same time. Write-Behind is when the app writes to the Cache first, then writes asynchronously to the DB afterwards. The document also notes that caches typically use Redis or Memcached.

## What is the CAP Theorem?
The CAP Theorem consists of three properties — Consistency, Availability, and Partition Tolerance — and a system can only pick 2 of the 3. AP is Available + Partition Tolerant, for example Dynamo and Cassandra; CP is Consistent + Partition Tolerant, for example HBase and MongoDB; while CA (Consistent + Available) only holds for a single node, not a distributed system. Because in a distributed system P is mandatory, in practice you must choose AP or CP.

# Trang 3 — Q5-Q8 Sharding, Database Basics

## What is Consistent Hashing?
Consistent Hashing is a hash ring with virtual nodes, which avoids having to rehash everything when servers are added or removed. It is needed to scale without downtime and to minimize key movement. Consistent Hashing is used in DynamoDB, Cassandra, CDNs, and Load Balancers, for example the AWS Dynamo and Cassandra rings.

## How do Sharding and Partitioning differ?
Sharding is splitting data horizontally across different DBs (different machines), while Partitioning is splitting within the same DB (the same instance). For example, the Users table is split by user_id hash into Shard1 (0-33%), Shard2 (34-66%), and Shard3 (67-100%). Sharding increases write and read capacity as data grows, but its drawbacks are complex joins and difficult resharding, so it is used in large-scale applications and microservices.

## When do you use SQL, and when NoSQL?
SQL has ACID and strong consistency, is structured, supports joins, and scales vertically, so it is used for Payments, banking, and inventory management — for example, Stripe uses Postgres for payments. NoSQL follows BASE with eventual consistency, has a flexible schema, scales horizontally, and shards automatically, so it is used for Feeds, chat, IoT, and session stores — for example, Instagram's newsfeed uses Cassandra. The choice is a balance between consistency, scalability, and flexibility.

# Trang 4 — Q9-Q12 Database Deep Dive

## What is the N+1 Query problem, and how do you fix it?
The N+1 Query problem is querying the DB repeatedly inside a loop, producing a huge number of queries — the document illustrates an app calling 10 times, becoming 10 queries to the DB. The fix is to combine them into a single query of the form `SELECT * WHERE id IN (...)`, or to solve it with a JOIN, Batch, or Eager loading. This problem is common in ORMs such as Hibernate and Django, and it must be addressed because it is a "performance killer" that increases API latency — for example, Instagram's newsfeed once had 10 queries and was fixed with a JOIN.

## How do ACID and BASE differ?
ACID is Atomic, Consistent, Isolated, Durable, associated with SQL databases, with strong consistency and atomic transactions. BASE is Basically Available, Soft state, Eventual consistency, associated with NoSQL databases, with high availability and eventual consistency. This is a trade-off between strong consistency and availability: Payments need ACID, while Cassandra follows BASE (AP).

# Trang 5 — Q13-Q16 API Design

## What is Idempotency?
Idempotency means sending the same request multiple times gives the same result. The mechanism in the document: the client sends `POST /pay` with an Idempotency-Key (for example abc123), and the server checks the Key Store (Redis) — if the key already exists, it returns the stored result; if not, it processes the request and stores the result, so the customer is never charged twice. Idempotency is used in Payment APIs such as Stripe, UPI, and Razorpay; Stripe uses an Idempotency-Key for charges.

## How do Offset and Cursor pagination differ?
Offset uses the form `?offset=20&limit=10`, i.e. skipping 20 rows; this approach is simple and easy to implement, but slow at O(n) and prone to losing data when new inserts happen, so it suits admin dashboards or small datasets. Cursor uses the form `?cursor=ey...&limit=10` and returns a next_cursor; this approach is fast at O(1) and stable for infinite scrolling, but requires storing cursor state and is harder to implement, so it suits Feeds and large datasets. Instagram's newsfeed using cursor pagination is the example the document gives.

# Trang 6 — Q17-Q20 Auth & Security

## How do JWT, Session, and OAuth2 differ?
JWT is stateless, with the structure header.payload.signature, where the client holds the token and the server verifies that token. Session is stateful: the server stores the SID and the client holds a Cookie pointing to data stored in the server's Memory/Redis. OAuth2 is a flow through an Auth Server in the form User → App → Auth Server → Code → Token (the code grant flow). As for where each is used: JWT for microservices, Session for web apps, OAuth2 for Google Login — this is a trade-off between scalability and security.

## How does JWT work?
A JWT is encoded in the form base64(header).base64(payload).signature, i.e. it consists of three parts: Header, Payload, and Signature. At login, the server creates a short-lived Access token (15 minutes) and a long-lived Refresh token (7 days, rotating). JWT is needed because stateless authentication reduces the number of DB queries, and it is used to authenticate APIs and mobile apps.

# Trang 7 — Q21-Q24 Microservices Design Patterns

## How do Monolith and Microservices differ?
A Monolith is one codebase and one deployment; it is simple, fast to develop, and easy to test, but hard to scale, and a single failure can bring the whole thing down. Microservices are small, independent services, each with its own DB; they scale well, deploy independently, and allow technology diversity, but they are more complex, with network latency and distributed transactions. The document recommends a Monolith for early-stage startups, while Microservices are used by Netflix and Amazon at large scale.

## What is the API Gateway Pattern?
The API Gateway Pattern is a single entry point for all clients. The Gateway handles common concerns including Auth, Rate Limiting, Routing, Aggregation, and Logging, thereby centralizing cross-cutting concerns instead of repeating them in every service. The examples the document gives are Netflix Zuul, AWS API Gateway, and Kong, with Amazon API Gateway handling millions of requests.

# Trang 8 — Q25-Q28 Message Queues

## How does Kafka work?
Kafka is a distributed log: the Producer writes to Topic Partitions, the Broker stores them, and the Consumer reads by offset, where the offset acts as a read-position pointer. Consumers are organized into Consumer Groups for parallel processing. Kafka is needed because of its high throughput, ordering per partition, good scalability, and durable storage; it is used for LinkedIn's newsfeed and Uber's trip events, and Netflix uses Kafka for video-viewing events at very large volume.

## How do RabbitMQ and Kafka differ?
RabbitMQ is a smart broker with push-style delivery, low latency (ms), medium throughput, in-memory + disk storage, no replay, and ordering per queue. Kafka is a log with pull-style delivery, higher latency, very high throughput (millions of msg/second), disk log storage, replay thanks to durable storage, and ordering per partition. According to the document, RabbitMQ suits tasks, RPC, and low-latency jobs, while Kafka suits streaming, analytics, and event sourcing.

# Trang 10 — Q33-Q36 Transactions & Locking

## How do Optimistic Locking and Pessimistic Locking differ?
Optimistic Locking does not lock; instead it checks the version and retries if it does not match: for example, T1 reads A at version 1 successfully, while T2 writing version 2 fails and must retry. Pessimistic Locking locks the row outright with `SELECT FOR UPDATE`: T1 locks the row, forcing T2 to wait; T1 commits and releases the lock, and only then does T2 continue. Both aim to prevent lost updates when handling concurrency; Optimistic is used for e-commerce carts, while Pessimistic is used for ticket booking.

## What is the Saga Pattern?
The Saga Pattern is a distributed transaction across microservices, carried out through choreography (using events) or orchestration (using an orchestrator), with compensating transactions to roll back when an error occurs. The example flow is Order → Payment → Inventory succeeding, and if it fails, the compensating steps run. Saga is needed to avoid 2PC in microservices and to handle long-running transactions, and it is used for e-commerce order flows, travel ticket booking, and money transfers.

# Trang 11 — Q37-Q40 Real-World System Design

## How do you design the Instagram Newsfeed?
According to the document, when a user posts, the Fanout service writes the post into followers' timelines using Fanout on Write, after which the feed is ranked and served via CDN + Cache. This approach makes the feed fast, with personalized ranking, and scales to millions of users. This model is also used for the Instagram, Facebook, and Twitter timelines, with the example of fanout to 1 million followers combined with a CDN cache.

# Trang 14 — Q49-Q50 Large Scale & the Browser Flow

## What happens when you type google.com?
The document describes the full journey in 10 steps: checking the browser cache; DNS lookup to get the IP; the TCP handshake (SYN/SYN-ACK/ACK); the TLS handshake for secure HTTPS; sending the HTTP Request GET google.com; the Load Balancer routing to the nearest Data Center; the App Server checking the Cache (Redis); querying the DB on a cache miss; responding with HTML/CSS/JS; and finally the browser rendering and painting the page. Google uses Anycast DNS, a Global Load Balancer, and Edge Cache in this journey.
