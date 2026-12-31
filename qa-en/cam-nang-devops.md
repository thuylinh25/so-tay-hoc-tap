# Trang 1 — Linux foundations: file permissions

## How do Linux file permissions work, and what does `chmod 755` mean?

Linux assigns permissions to three categories of subjects: user (the owner), group, and other, with three basic permission types: read (r = 4), write (w = 2), and execute (x = 1). Each numeric permission level is the sum of its component permissions, for example rwx = 7, rw- = 6, r-x = 5. The command `chmod 755 file.sh` sets the permissions rwxr-xr-x: the owner can read, write, and execute, while group and other can only read and execute. Similarly, `chmod 644 file.txt` gives rw-r--r--, meaning only the owner can write. Besides `chmod`, the command `chown user:group file.txt` is used to change a file's owner and group.

# Trang 3 — Git: the three working areas

## What are Git's three areas, and how does a change move through them?

A change in Git passes through three areas. The **Working Directory** is where the files you are editing live. The `git add` command moves changes from the Working Directory into the **Staging Area** (Index) — the area waiting for commit. Finally, `git commit` records the staged changes into the **Repository** (the `.git` directory), where they become official history. Thanks to the Staging Area in between, you can select exactly which changes go into the next commit; two supporting inspection commands are `git status` to see file states and `git diff` / `git diff --staged` to see unstaged and staged changes.

# Trang 4 — Git: remote, branch, and rebase

## How does `git fetch` differ from `git pull`?

Both retrieve data from the remote repository to your local machine, but their level of impact differs. `git fetch origin` only downloads the changes without merging them into the branch you are working on, so you can review them before deciding. `git pull origin <branch>` is essentially Fetch + Merge: it downloads the changes and merges them into the current branch right away. To push code to the remote, use `git push -u origin <branch>`; remote management operations include `git remote -v` to list remotes and `git remote add origin <url>` to add a new remote.

## What is a branch in Git, and what should you watch out for when using rebase?

A branch in Git is a lightweight, movable pointer to a commit; thanks to it, you can work on different features independently without affecting each other. The basic commands include `git branch <name>` to create a branch, `git checkout -b <name>` to create and switch to a new branch, and `git merge <branch>` to merge a branch into the current branch. Rebase replays a branch's commits on top of a new base branch (`git rebase <base-branch>`), making history cleaner and more linear. However, rebase rewrites commit history, so the documentation warns to be careful when using it on branches shared with others.

# Trang 5 — Continuous Integration and Jenkins

## What is Continuous Integration (CI), and what benefits does it bring?

Continuous Integration is a DevOps practice in which developers integrate code into a shared repository frequently. Each integration automatically triggers build and test to detect errors as early as possible, following the flow: Code Commit → Build → Automated Tests → Feedback. The main benefits of CI are early error detection, improved code quality, and reduced time and effort for manual integration. Thanks to fast feedback after every commit, the team increases productivity and can release frequently with higher reliability.

## What components make up Jenkins' controller-agent (formerly master-agent) architecture?

Jenkins is an open-source automation server, written in Java, operating on a controller-agent architecture (formerly called master-agent). The **Controller** (formerly the Master) controls all activity: it contains the Web UI, the Core, Job Scheduling, and the Plugins Manager, and manages configuration and work assignment. An **Agent (Node)** is where the jobs/builds assigned by the controller are executed, distributing build workload across many machines. A **Plugin** extends Jenkins' functionality, such as SCM integration, build tools, or notifications, while a **Job** is a set of defined tasks to achieve a specific goal. All of Jenkins' configuration, job data, and logs are stored in the `$JENKINS_HOME` directory.

# Trang 6 — Maven: build lifecycle

## What lifecycles does Maven have, and what are the main phases of the default lifecycle?

Maven has three built-in lifecycles: `clean` to clean up the project, `default` (build) to build and deploy the project, and `site` to generate project documentation. The default lifecycle is a sequence of phases running in order, whose main phases include: `validate` (checking the project is correct and all necessary information is available), `compile` (compiling the source code), `test` (running unit tests), `package` (packaging the compiled code into a jar/war), and `install` (installing the package into the local repository). The final phase is `deploy`, which copies the package to a remote repository for sharing. When you invoke a phase, Maven automatically runs all the phases before it in the lifecycle, and each phase is executed by the plugins bound to that phase.

# Trang 7 — Jenkins Pipeline and automated builds

## What is Jenkins Pipeline (Pipeline as Code), and in what ways can a build be triggered automatically?

Jenkins Pipeline is a set of plugins supporting the implementation of continuous delivery pipelines in Jenkins, with the general flow Code (Git) → Build → Test → Deploy → Report. In the Pipeline as Code approach, the entire pipeline is defined in a `Jenkinsfile` stored right in source control, so the pipeline is versioned and reviewed like code, making builds consistent and repeatable. A build can be triggered automatically in several ways: Build periodically following a cron expression (for example `H/15 * * * *` builds every 15 minutes), Poll SCM for Jenkins to check for changes itself, and GitHub Hook Trigger/Webhook to build immediately when code is pushed to Git. You can also configure a build to run after another project finishes building. After the build completes, Post Build Actions such as sending email notifications, publishing JUnit test reports, archiving artifacts, or sending Slack/Teams notifications are executed.

# Trang 10 — Kubernetes: core concepts

## How do Pod, ReplicaSet, Deployment, and Namespace in Kubernetes differ?

A **Pod** is the smallest deployable unit in Kubernetes: a pod contains one or more containers sharing network and storage. A **ReplicaSet** ensures the declared number of pod replicas is always running, for example replicas = 3. A **Deployment** sits on top of a ReplicaSet: it manages the ReplicaSet and provides declarative updates such as rolling update, rollback, and scaling when you change the application version. A **Namespace** is a mechanism for dividing cluster resources among multiple users or teams, such as separating the `dev` and `prod` namespaces within the same cluster. The whole system operates on declarative configuration (desired state): you describe the desired state and Kubernetes automatically adjusts the system to that state. For stable access to a group of pods, Kubernetes uses a Service — an endpoint (IP/hostname) that does not change even if the pods underneath are recreated — with four types: ClusterIP (the default, accessible only inside the cluster), NodePort (exposed on each Node's IP at a fixed port), LoadBalancer (exposed externally via the cloud provider's load balancer), and ExternalName (mapped to an external DNS name).

# Trang 11 — Ansible

## Why is Ansible called "agentless", and what roles do Inventory and Module play?

Ansible is an open-source automation tool for configuration management, deployment, and orchestration, using simple YAML syntax. It is called agentless because no agent needs to be installed on the managed nodes: the Control Machine connects to managed nodes over SSH (or WinRM on Windows) and executes modules directly, the only requirements being that the managed node has Python and an SSH server running. The **Inventory** is the file defining the list of hosts and groups Ansible manages, for example the `[webservers]` and `[dbservers]` groups in a `hosts.ini` file, and it can also nest child groups via `:children`. A **Module** is a building block that performs a specific task on a managed node, divided into groups such as System (ping, command, shell, setup), File (copy, file, template), Package (apt, yum), Service (service, systemd), and User (user, group). A typical ad-hoc command to check connectivity is `ansible all -m ping`.

# Trang 12 — Monitoring and Observability

## By what mechanism does Prometheus collect metrics, and what components does the ELK Stack consist of?

Prometheus is an open-source monitoring and alerting toolkit operating on a pull-based model: the Prometheus Server actively scrapes (pulls) metrics from targets/exporters (for example `node_exporter`) at regular intervals, stores them in a time-series database, and queries them with the PromQL language. When an alert rule fires, Prometheus sends the alert to Alertmanager to route notifications to Email, Slack, or PagerDuty; Grafana is often used to query and visualize the data into dashboards. The ELK Stack serves the log side, consisting of three components: **Logstash** collects logs from many sources, parses and filters them; **Elasticsearch** stores and indexes them so logs are searchable; **Kibana** visualizes logs through dashboards and charts. This is the centralized logging model used for tracking application errors, analyzing security events, and auditing systems.

# Trang 13 — DevSecOps and shift-left security

## What types of vulnerability scanning does DevSecOps include, and what does "shift-left security" mean?

DevSecOps integrates vulnerability scanning into the pipeline to detect and remediate early in the software development lifecycle. The main scan types include: **SAST** scanning source code (SonarQube, Checkmarx — detecting SQL Injection, XSS); **SCA** scanning dependencies (OWASP Dependency-Check, NPM Audit, Snyk — detecting outdated/vulnerable libraries); **DAST** scanning the running application (OWASP ZAP, Burp Suite — detecting SQLi, CSRF); **Container Scan** scanning Docker images (Trivy, Clair, Anchore — detecting CVEs and misconfigurations); and **IaC Scan** scanning infrastructure files such as Terraform, CloudFormation, and K8s manifests (Checkov, tfsec). Good practice is to run scans right in the CI pipeline following the flow Code Commit → Build → Scan → Deploy and fail the build when there are serious issues. "Shift-left security" means bringing security in as early as possible in the development lifecycle — from Plan, Code, Build — instead of waiting until the end, because fixing early is cheaper, faster, and safer, and security is everyone's responsibility, not just the security team's.
