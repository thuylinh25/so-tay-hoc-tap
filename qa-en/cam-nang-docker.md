# Trang 1 — What Docker is

## What is Docker, and how does a container differ from a virtual machine (VM)?

Docker is an open-source platform that helps you build, ship, and run applications inside lightweight, portable containers. Docker packages an application together with its dependencies and runtime into a single unit called a container. Unlike a VM — which adds a Hypervisor layer and a separate Guest OS for each virtual machine — a container runs directly on the Host OS through the Docker Engine, so it is lighter and starts in just a few seconds. That gives Docker consistency (running the same on Dev/QA/Prod), portability (build once, run anywhere), and isolation between applications.

# Trang 3 — Docker architecture

## What components does the Docker architecture consist of, and how is a `docker run` command processed?

Docker uses a client-server architecture: the Docker Client (CLI, REST API, or Docker Desktop) sends requests over a REST API to the Docker Daemon (dockerd) running on the Docker Host. The daemon manages images, containers, networks, and volumes, while the Docker Engine is the core runtime that actually creates and runs containers. When you run `docker run`, the client sends the request to the daemon; the daemon checks whether the image already exists locally, and if not, pulls it from a Registry (Docker Hub or a private registry), then uses the Engine to create and run the container on the Host. Finally, the output and logs are sent back to the client.

# Trang 5 — Dockerfile and its main instructions

## What roles do the main Dockerfile instructions play, and how do ADD vs COPY and CMD vs ENTRYPOINT differ?

A Dockerfile is a text file containing the instructions to build a Docker image, and Docker builds the image layer by layer. `FROM` sets the base image and is the first instruction in a Dockerfile. `RUN` executes a command during the build (for example, installing packages and tools) and creates a new layer. `COPY` copies files or directories from the local machine into the image, typically used for the application's source code; `ADD` also brings files into the image but additionally can download files from a URL and automatically extract `.tar` files, so best practice is to prefer `COPY` and only use `ADD` when you really need those extra features. `WORKDIR` sets the working directory inside the container — the directory is created automatically if it doesn't exist, and every subsequent command runs there — while `ENV` sets environment variables, available both at build time and at runtime. As for the command run when the container starts: `CMD` is the default command and can be overridden at runtime, whereas `ENTRYPOINT` sets the container's main executable and is not easily overridden; when combined, `CMD` serves as the default arguments for `ENTRYPOINT`.

# Trang 7 — Docker Image and Layers

## What is a Docker Image, and how does the image layer mechanism work?

A Docker Image is a read-only template used to create containers — you can think of the image as the application's "blueprint" and the container as a running instance of that blueprint. An image contains the source code, dependencies, runtime, and config; it is immutable (cannot be changed) and is defined by a Dockerfile. An image is made up of many layers: the `RUN`, `COPY`, and `ADD` instructions in the Dockerfile create layers (the others only add metadata), these layers are cached so subsequent builds are faster, and layers are read-only and shared between images to save disk space. The typical layer order is Base OS (Ubuntu/Alpine) → Runtime (Node/Python) → Dependencies → App Layer containing your code.

# Trang 9 — Building and optimizing Images

## How does Docker's build cache work, and how do you take advantage of it?

Docker caches built layers to reuse unchanged ones, making builds faster. To take advantage of the cache, arrange the Dockerfile instructions so the least frequently changed ones come first, and use specific `COPY` instructions instead of copying all the code. The classic approach is to `COPY package*.json` first, run `RUN npm install` — this step gets cached if the package files haven't changed — and only then copy the rest of the code in afterwards. If you copy the entire source right from the start, every code change invalidates the cache of the dependency-installation step, making builds much slower.

## What is a multi-stage build, and why does it make the production image smaller and more secure?

A multi-stage build is a technique that uses multiple stages in a single Dockerfile to reduce the final image size. Stage 1 (Build) uses a full tooling image, for example `FROM node:20 AS builder`, to install dependencies and build the application. Stage 2 (Runtime) starts from a lightweight image such as `nginx:alpine` and copies only the build output from stage 1 using `COPY --from=builder`. As a result, the final image contains no build tools at runtime, so it is smaller, more secure, and production-ready.

# Trang 11 — Docker Networking

## What network types does Docker have, and which one should you choose for microservices?

Docker has four main network types. **Bridge** is the default network: isolated on a single host, using NAT, and containers in it can communicate with each other. **Host** lets the container share the host machine's network namespace — no NAT, so performance is faster but isolation is weaker. **None** means the container has no network at all, fully isolated, suitable for high-security requirements. **Custom network** is a user-defined bridge that gives better control and has built-in DNS — containers call each other by name instead of IP address. That is why the documentation recommends custom networks for microservices and for production, while avoiding `--network host` in production due to security risks.

# Trang 12 — Docker Volumes and Storage

## Why are Docker Volumes needed, and how do Volumes differ from Bind Mounts and tmpfs?

Containers are ephemeral — data written inside is lost when the container is removed (just stopping and restarting it keeps the data) — so you need a persistent storage mechanism separate from the container lifecycle, which also makes backup, restore, and data sharing easier. **Volumes** are managed by Docker and are the best choice for persistent data, for example `docker volume create mydata` and then mounting it with `-v mydata:/app/data`. **Bind Mounts** map a specific directory on the host into the container — changes on the host are reflected immediately inside the container, making them very convenient for development and config files. **tmpfs** stores data in RAM without writing to disk, so it is fast but temporary, suitable for caches, temporary files, or sensitive data.

# Trang 13 — Docker Compose

## What is Docker Compose, and does `depends_on` guarantee that a dependency service is ready?

Docker Compose is a tool for defining and running multi-container applications with a single YAML file (`compose.yaml`), managing services, networks, volumes, and environment variables instead of a long series of `docker run` commands. Each container is declared as a service with its image or build context, ports, environment, and volumes; with commands like `docker compose up -d`, `docker compose ps`, and `docker compose down`, you can operate the whole system. Note that `depends_on` in its default form only controls startup order — it does not wait for the dependency service to actually be "ready" (for example, the database accepting connections). To wait for real readiness, you need to declare a `healthcheck` for that service and use `depends_on` with `condition: service_healthy`.

# Trang 16 — Docker security

## What are the most important security practices when running Docker containers?

The guiding principle is least privilege — only grant the container exactly what it truly needs. First, never run a container as root: create a dedicated user in the Dockerfile (for example, `adduser -S appuser`) and switch to it with the `USER appuser` instruction. Second, restrict Linux capabilities by dropping all unneeded capabilities and adding back only what's required, for example `docker run --cap-drop ALL --cap-add NET_BIND_SERVICE`. Third, mount the filesystem read-only with `--read-only` (combined with `--tmpfs` for directories that need temporary writes) to prevent malicious writes. Finally, scan images for vulnerabilities before going to production with tools like Trivy or Docker Scout, and use Docker secrets for sensitive data instead of storing passwords or API keys in the image.

# Trang 17 — Docker resource management

## In Docker, how do resource limits and reservations differ, and how do you recognize that a container was OOM killed?

Limits are the maximum resources a container is allowed to use: for CPU, `--cpus` (for example, `--cpus="1.5"` means a maximum of 1.5 cores), and for memory, `--memory` as a hard limit (for example, `--memory="512m"`). Reservations are the preferred share when the host is short of resources; with `docker run` they are not a guaranteed minimum: `--cpu-shares` only sets a relative CPU weight (it matters when containers compete for CPU) and `--memory-reservation` is a soft limit, helping scheduling between containers be fairer and avoiding the "noisy neighbor" problem. If a container exceeds its hard memory limit, the Linux kernel kills it — called an OOM Kill — and the container exits with exit code 137. You can verify this with `docker inspect <container_id> | grep -i oom`.

# Trang 19 — Logging and Troubleshooting

## Which logging drivers does Docker support, and in what order should you debug when a container has a problem?

The default logging driver is `json-file` (storing logs as files). Docker also supports `local` (better performance, less disk usage), `syslog`, `journald` (using the systemd journal on Linux), `awslogs` (sending logs to AWS CloudWatch), `fluentd`, and `gelf` (sending to Graylog); the driver is set when running the container with `--log-driver` and `--log-opt`. When a container has a problem, the debugging process is Inspect → Check → Fix → Repeat: use `docker ps -a` to check status, `docker inspect` for details, `docker logs -f` to view logs and errors, `docker exec -it <container> sh` to enter a shell inside, and `docker stats` to check resource usage. If logs take up too much disk space, switch to the `local` driver and set up log rotation with `--log-opt max-size=10m` and `--log-opt max-file=3`.
