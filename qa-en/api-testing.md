# API Concepts

## What is an API?

An interface through which two pieces of software communicate: the caller sends a request, and the other side returns a response in an agreed format.

## What is API testing, and why is it important?

Sending requests to an API and verifying the responses, without needing the UI. It is fast and stable, and it catches defects early, before the UI is even finished.

## How does a payload differ from request sample data?

The payload is the actual data being sent, usually in the request body; request sample data is example data (often in the API docs) that illustrates what the payload should look like. The structure and data types of the payload are called the schema.

## What is a path variable in an API?

The dynamic part of a URL path that identifies a specific resource, for example `/users/{userId}/posts/{postId}`.

## What are the advantages of the JSON format?

It is lightweight, human-readable, supported natively by most programming languages, and lets different systems exchange data with each other.

## What is an XML namespace used for?

It distinguishes elements with the same name that belong to different contexts, using an identifying URI and a prefix (e.g. `h:table`, `f:table`).


# HTTP Methods and Status Codes

## What does the POST method do in a REST API?

It creates a new resource on the server. It is not idempotent: calling it repeatedly can create multiple records.

## What does the PUT method do in a REST API?

It updates (replaces) an existing resource. It is idempotent: calling it many times gives the same result as calling it once.

## What does idempotent mean?

Calling it once or many times leaves the server state the same. GET, PUT, and DELETE are idempotent; POST is not.

## What does status code 201 mean?

Created: the request succeeded and a new resource was created; it is usually returned after a POST.

## How do status codes 401 and 403 differ?

401 Unauthorized: not authenticated, or the token is invalid/expired. 403 Forbidden: authenticated but without sufficient permissions.

## How do the 4xx and 5xx status code groups differ?

4xx are client-side errors (bad request, missing permissions, resource not found); 5xx are server-side errors (e.g. 500 Internal Server Error).

## When should data go in the header, the body, or a query parameter?

Header: authentication, format, metadata. Body: the main data to be processed. Query: filtering, searching, and pagination in a GET.


# Authentication

## Why do APIs need authentication?

To verify who the client is and whether it has access rights, protecting sensitive data from unauthorized access.

## How does Basic Authentication work?

It sends `username:password` Base64-encoded in the header with every request. It is simple but not very secure, so HTTPS is mandatory.

## What is OAuth?

A token-based protocol used for authorization: the user lets an application access resources without having to share their password.


# SOAP, REST, GraphQL

## What is SOAP?

A data-exchange protocol with strict standards, using XML only, describing services with WSDL, with its own security layer, WS-Security.

## What is REST?

An architectural style (not a protocol) that uses HTTP methods on resources identified by URIs; it is lightweight and fast, and supports JSON, XML, and text.

## What are the main differences between SOAP and REST?

SOAP is a protocol, XML only, heavy, with WS-Security. REST is an architectural style, supports many formats, is lightweight, and relies on HTTPS/token security.

## When should you choose SOAP?

When you need strong security, complex transactions with ACID guarantees, high reliability, or integration with legacy systems (banking, finance).

## When should you choose GraphQL?

When the client needs to fetch exactly the fields it needs (avoiding over-fetching), when many frontends share the same API, and when the data has many relationships.


# Postman and Newman

## What should you verify when testing an API?

The status code, the response body, the schema, the data in the database, and the response time.

## What does an API test case consist of?

The endpoint, the method, the request params/body, the expected status code, and the expected response body.

## How do you chain multiple requests into an end-to-end flow in Postman?

In Scripts > Post-response (the Tests tab in older versions), save a value from the response into a variable, then use `{{variable}}` in the next request; run the whole collection with the Collection Runner.

## When do you use a pre-request script in Postman?

When you need to generate dynamic data before sending the request, for example a random amount for a money-transfer API.

## Which command saves a value into a collection variable in Postman?

`pm.collectionVariables.set('apiToken', value)`; read it back with `pm.collectionVariables.get('apiToken')`.

## What is Newman?

A command-line tool that runs Postman collections (installed via npm), used to bring API tests into a CI/CD pipeline.


# Performance, Security, Gateway

## What are the metrics in API performance testing?

Response time, throughput (requests/second), error rate, latency, and resource usage (CPU, RAM, network).

## How does throughput differ from latency?

Throughput is the number of requests processed per second; latency is the delay before data starts being transmitted back.

## What are the common API security vulnerabilities?

Injection (e.g. SQL Injection), XSS, broken authentication/authorization, and sensitive data exposure.

## How do you test an API for broken authorization?

Log in as a user who lacks permissions and call an API meant for a higher role, or change the ID to another user's resource; the API must refuse, usually with 403 or 404. Calling with no token or an expired token tests authentication instead, and must return 401.

## What is an API Gateway?

A single entry point in front of many APIs: it routes requests, handles authentication, enforces rate limits, and provides caching and logging.

## How does an API Gateway affect API testing?

You also have to test the gateway: that it applies security policies correctly, blocks requests that exceed the rate limit, routes to the right service, and handles caching and logging.
