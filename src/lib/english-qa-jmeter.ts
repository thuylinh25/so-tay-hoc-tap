// Hỏi–đáp về JMeter (mục "JMeter" ở Hỏi đáp kỹ thuật QA). Bản tiếng Việt: english-qa-jmeter-vi.ts, ghép theo id.
// Câu performance chung (lập kế hoạch, chỉ số, kịch bản sát thực tế, tìm điểm nghẽn) nằm ở english-qa.ts: qa-t03, qa-t19..t22.
import type { QaItem } from './english-qa';

export const JMETER_ITEMS: QaItem[] = [
  {
    id: 'qa-j01',
    category: 'jmeter',
    question: 'What is JMeter, and what can it not do?',
    shortAnswer:
      'JMeter is a free, open-source Java tool from Apache for load and performance testing. It sends requests at the protocol level, such as HTTP or JDBC, with many virtual users and measures the responses. It is not a browser: it does not run JavaScript or render pages, so it measures the server, not what the user sees on screen.',
    answer:
      'JMeter is a free, open-source Java tool from Apache for load and performance testing. It works at the protocol level: it sends HTTP requests, database queries over JDBC, JMS messages and so on, with many virtual users at the same time, and records how the server responds. The key limit is that it is not a browser. It does not execute JavaScript or render the page, so the numbers show server and network time, not how fast the screen feels to the user. For front-end speed I would use a browser tool such as Lighthouse alongside it.',
    followUps: [
      {
        question: 'Can JMeter be used for functional API testing?',
        answer: 'Yes, with assertions it can check status codes and response content. But for everyday functional API tests, Postman or a code-based framework is easier to read, debug and review, so I would keep JMeter for load.',
      },
    ],
  },
  {
    id: 'qa-j02',
    category: 'jmeter',
    question: 'What are the main elements of a JMeter test plan?',
    shortAnswer:
      'The Test Plan is the root. Inside it, a Thread Group defines the virtual users, Samplers send the requests, Config Elements hold shared settings, Timers add pauses, Pre- and Post-Processors prepare data and extract values, Assertions check the responses, and Listeners collect the results.',
    answer:
      'The Test Plan is the root that contains everything. A Thread Group defines the virtual users: how many, how fast they start and how long they run. Samplers, such as HTTP Request, send the actual requests, and Logic Controllers decide their order, loops and conditions. Config Elements hold shared settings, for example HTTP Request Defaults, the Header Manager and the CSV Data Set Config. Timers add pauses, Pre-Processors prepare data before a request, Post-Processors extract values after it, Assertions check the response, and Listeners collect the results.',
    followUps: [
      {
        question: 'In what order does JMeter run these elements?',
        answer: 'For each sampler: Config Elements, Pre-Processors, Timers, the Sampler itself, Post-Processors, Assertions, then Listeners. That is why a value extracted by a Post-Processor is available to the next request, not to the current one.',
      },
      {
        question: 'How does scope work?',
        answer: 'An element applies to the samplers at its own level and below. A timer placed directly under the Thread Group affects every request in it, while a timer placed under one sampler affects only that sampler.',
      },
    ],
  },
  {
    id: 'qa-j03',
    category: 'jmeter',
    question: 'What do threads, ramp-up period, and loop count mean in a Thread Group?',
    shortAnswer:
      'Threads are the virtual users. The ramp-up period is the time JMeter takes to start all of them, so 100 threads over 50 seconds means two new users each second. The loop count is how many times each user repeats the scenario. For load tests it is better to set a duration than a fixed loop count.',
    answer:
      'The number of threads is the number of virtual users, and each thread runs the scenario independently. The ramp-up period is how long JMeter takes to start all of them: 100 threads with a 50-second ramp-up means about two new users every second. The loop count is how many times each user repeats the scenario, so 100 threads with 10 loops gives 1,000 runs. For a load test I would loop forever and set a duration, for example 30 minutes, because the steady period must be long enough to measure. If the ramp-up is too short, the start itself becomes an unrealistic spike.',
    followUps: [
      {
        question: 'Do 100 threads mean 100 requests per second?',
        answer: 'No. Each thread waits for its response, plus any think time, before it sends the next request. If one cycle takes two seconds, 100 threads produce about 50 requests per second.',
      },
    ],
  },
  {
    id: 'qa-j04',
    category: 'jmeter',
    question: 'How do you work out how many threads you need for a target throughput?',
    shortAnswer:
      "The method I learned is Little's Law: concurrent users equal throughput multiplied by the time of one full cycle, meaning response time plus think time. For 50 transactions per second with a one-second response and three seconds of think time, that gives about 200 threads. Then I would verify the real throughput in a short trial run.",
    answer:
      "The method I learned is Little's Law: concurrent users equal throughput multiplied by the time one user needs for a full cycle, which is response time plus think time. For example, for a target of 50 transactions per second, with a one-second response and three seconds of think time, that is about 50 times 4, so 200 threads. That is only a starting point, because response time changes under load. I would run a short trial, compare the achieved throughput with the target, and adjust. To hold a fixed rate, I would add a Constant Throughput Timer or a Precise Throughput Timer and make sure there are enough threads to reach it.",
    followUps: [
      {
        question: 'Can a throughput timer increase the load?',
        answer: 'No, it can only slow threads down to match the target rate. If there are too few threads or the server is slow, the target is simply not reached.',
      },
    ],
  },
  {
    id: 'qa-j05',
    category: 'jmeter',
    question: 'How do you handle correlation in JMeter?',
    shortAnswer:
      'Correlation means taking a dynamic value, such as a token, from one response and using it in the next request. You add a JSON Extractor or a Regular Expression Extractor under the request that returns the value, save it to a variable, and use it as ${token} afterwards. I would also set a default like NOT_FOUND so failures are easy to see.',
    answer:
      'Correlation means taking a dynamic value from one response and using it in a later request, for example a login token, a CSRF token or an order ID. You add a Post-Processor under the request that returns the value: a JSON Extractor for JSON, a CSS Selector Extractor for HTML, or a Regular Expression or Boundary Extractor for anything else. It saves the value to a variable, which later requests use as ${token}. I would always set a default value such as NOT_FOUND, so a failed extraction is visible immediately. To find what needs correlation, I would record the same flow twice and compare: the values that differ are the candidates.',
    followUps: [
      {
        question: 'A script worked yesterday but returns 401 today. What do you check first?',
        answer: 'Usually a hard-coded token that has expired. I would look at the request in View Results Tree to see whether the variable was replaced with a real value, then check that the extractor still matches the login response.',
      },
    ],
  },
  {
    id: 'qa-j06',
    category: 'jmeter',
    question: 'How do you use different test data for each virtual user?',
    shortAnswer:
      'With a CSV Data Set Config. It reads one line of the file each time a user starts an iteration and puts the columns into variables such as ${username}. I would make sure there are enough rows, and decide what happens at the end of the file: start again or stop the thread.',
    answer:
      'JMeter has the CSV Data Set Config for this. It reads one line per iteration for each thread and puts the columns into variables such as ${username} and ${password}. By default all threads share the file, so each one takes the next line. Two settings matter: "Recycle on EOF" decides whether to start again when the file ends, and "Stop thread on EOF" stops the user instead. For data that can be used only once, such as a voucher code, I would turn recycling off and prepare enough rows for the whole run. Without varied data, every user hits the same cached record and the results look better than reality.',
    followUps: [
      {
        question: 'What about values that only need to be unique, not real?',
        answer: 'JMeter can generate them with functions such as __UUID, __RandomString or __time, or a counter combined with the thread number, so no file is needed.',
      },
    ],
  },
  {
    id: 'qa-j07',
    category: 'jmeter',
    question: 'What timers does JMeter have, and why use them?',
    shortAnswer:
      'Timers add think time, because real users pause between actions. The Constant Timer waits a fixed time, the Uniform and Gaussian Random Timers vary it, and the throughput timers hold a target rate. Without timers, a few threads can send far more requests than the same number of real users.',
    answer:
      'Timers add a pause before a request, to simulate the time a real user spends reading or typing. The Constant Timer waits a fixed time. The Uniform Random and Gaussian Random Timers vary the wait, which is more natural and avoids all users acting in step. The Constant Throughput Timer and the Precise Throughput Timer slow the threads down to hold a target rate. The Synchronizing Timer does the opposite: it holds users and releases them together, which is useful for a flash sale or a race condition on the last item in stock. One trap is scope: a timer under the Thread Group applies to every sampler, so several timers add up.',
  },
  {
    id: 'qa-j08',
    category: 'jmeter',
    question: 'Why do you need assertions in a load test?',
    shortAnswer:
      'By default JMeter only treats HTTP error codes as failures. A server under load can return 200 with an error message or an empty list, and JMeter would count it as a success. So I would add a light Response or JSON Assertion on the key requests to be sure the transaction really worked.',
    answer:
      'By default JMeter marks an HTTP request as failed when the status code is in the 400 or 500 range or the connection fails. But a server under load can return 200 with an error message, an empty list or the login page, and JMeter would count that as a fast success. So I would add a Response Assertion or a JSON Assertion on the key requests, for example checking that the status field is SUCCESS. A Duration Assertion can also fail any request slower than a limit. Assertions should stay few and simple, because heavy ones, such as complex XPath on large responses, use CPU on the load generator and distort the results.',
  },
  {
    id: 'qa-j09',
    category: 'jmeter',
    question: 'Why should you run load tests in non-GUI mode, and what is the command?',
    shortAnswer:
      'The GUI uses a lot of memory and CPU, so it becomes the bottleneck and distorts the results. It should be used only to build and debug the script. The real run is on the command line: jmeter -n -t test.jmx -l results.jtl -e -o report, which also creates an HTML report.',
    answer:
      'The GUI is only for building and debugging. Drawing results live uses memory and CPU on the load generator, so the tool itself becomes the bottleneck and the numbers are wrong. The real run should use the command line: jmeter -n -t test.jmx -l results.jtl -e -o report. Here -n means non-GUI, -t is the test plan, -l is the results file, and -e with -o generates the HTML dashboard into a folder, which must be empty or not exist yet. Before the run I would also disable listeners such as View Results Tree, because they keep every response in memory.',
    followUps: [
      {
        question: 'How do you change the number of users without editing the script?',
        answer: 'Use a property in the Thread Group, for example ${__P(users,10)}, and pass the value on the command line with -Jusers=200. The 10 is the default when nothing is passed.',
      },
    ],
  },
  {
    id: 'qa-j10',
    category: 'jmeter',
    question: 'What is the difference between response time, latency, and connect time in JMeter?',
    shortAnswer:
      'Connect time is how long it takes to open the connection. Latency is the time from sending the request until the first part of the response arrives. Response time, called elapsed, runs until the last byte. High latency points to server processing or the network; a big gap between latency and elapsed points to a large response.',
    answer:
      'Connect time is the time to establish the connection, including the TLS handshake. Latency is the time from just before the request is sent until the first part of the response arrives, and it includes the connect time. Elapsed time, which reports call response time, runs until the last byte is received. Reading them together helps with diagnosis: high connect time suggests a network problem or a server that cannot accept more connections, high latency suggests slow processing on the server, and a large gap between latency and elapsed suggests a big response or limited bandwidth.',
  },
  {
    id: 'qa-j11',
    category: 'jmeter',
    question: 'How do you read a JMeter report?',
    shortAnswer:
      'I would start with the error rate, because fast errors make response times look good. Then I would check whether throughput reached the target, and read p90, p95 and p99 against the agreed limits instead of the average. Finally I would look at the charts over time and leave the ramp-up out of the conclusion.',
    answer:
      'I would read it in a fixed order. First the error percentage and the error types, because fast failures make response times look good. Second the throughput: did we actually reach the load we planned? If not, the response times answer a different question. Third the percentiles p90, p95 and p99 against the agreed limits, per transaction and not only the total, because the average hides slow requests. Then come the charts over time: I would exclude ramp-up and ramp-down, and check whether response time keeps climbing at a constant load. I would put the server metrics for the same period next to it before drawing any conclusion.',
    followUps: [
      {
        question: 'The average is 800 milliseconds but p99 is 9 seconds. What does it mean?',
        answer: 'Most requests are fast, but one in a hundred takes nine seconds or more. I would check which requests are in that tail: a specific endpoint, accounts with a lot of data, or moments when the server paused, such as garbage collection or lock waits.',
      },
    ],
  },
  {
    id: 'qa-j12',
    category: 'jmeter',
    question: 'When and how do you run distributed testing in JMeter?',
    shortAnswer:
      'You use several machines when one cannot generate enough load. One controller sends the script to worker machines running jmeter-server, and collects the results. Each worker runs the full number of threads, so 100 threads on three workers is 300 users. All machines need the same JMeter and Java versions.',
    answer:
      'I am still learning JMeter, but as I understand it, you need this when one machine cannot generate the load, which shows when its CPU, memory or network reaches the limit. One controller sends the test plan to worker machines running jmeter-server, starts them with the -r or -R option, and collects the results. The common mistake is the thread count: each worker runs the full number, so 100 threads on three workers means 300 users. Other points to check: the same JMeter and Java versions everywhere, open ports between the machines, and CSV data files copied to every worker, ideally split so that users are not duplicated. Before scaling out, I would first optimize the script, because a lean one often fits on a single machine.',
  },
  {
    id: 'qa-j13',
    category: 'jmeter',
    question: 'What is the difference between a variable and a property in JMeter?',
    shortAnswer:
      'A variable belongs to one thread, so each virtual user has its own value, such as its own token. A property is global and shared by all threads and Thread Groups. Properties are used for settings from the command line, and to pass a value from one Thread Group to another.',
    answer:
      'A variable is local to a thread: each virtual user has its own copy, which is exactly what a login token or a username needs. It is read as ${token}. A property is global, shared by all threads and all Thread Groups, and it is read with ${__P(name)} or ${__property(name)}. Properties are used for configuration passed from the command line with -J, such as the host or the number of users. They are also the way to pass data between Thread Groups: for example, a setUp Thread Group logs in once and saves the token as a property, and the main Thread Group reads it.',
  },
  {
    id: 'qa-j14',
    category: 'jmeter',
    question: 'JMeter runs out of memory or the load generator becomes the bottleneck. What do you do?',
    shortAnswer:
      'First I would confirm it by watching CPU, memory and network on the JMeter machine. Then I would run in non-GUI mode, disable heavy listeners, save only the needed fields, reduce regular expressions and scripts, and use Groovy instead of BeanShell. After that I would increase the Java heap, and finally split the load across machines.',
    answer:
      'I am still learning JMeter, but this is the order I would follow. First I would confirm the problem is on my side: during the run I would watch CPU, memory and network on the JMeter machine, not only on the server. Then I would make the script lighter: run in non-GUI mode, remove View Results Tree and similar listeners, save results as CSV without response bodies, and keep extractors and assertions to a minimum. For scripting, the JMeter documentation recommends a JSR223 element with Groovy and compiled-script caching instead of BeanShell, which is much slower. If it still is not enough, I would increase the Java heap size, and only after that move to distributed testing. A useful check is to run the same load from two machines: if response times improve, the generator was the limit.',
  },
  {
    id: 'qa-j15',
    category: 'jmeter',
    question: 'How do you record a script in JMeter, and what do you clean up afterwards?',
    shortAnswer:
      'JMeter has the HTTP(S) Test Script Recorder, which works as a proxy between the browser and the server; for HTTPS you install its certificate. A recording is only a draft: I would remove static files and third-party calls, move the host into defaults, correlate tokens, parameterize data, and add timers and assertions.',
    answer:
      'JMeter has the HTTP(S) Test Script Recorder. It works as a proxy: you point the browser to it, install the JMeter certificate so it can read HTTPS, and walk through the flow. The recording is only a draft. I would remove calls to third parties such as analytics, because we must not load systems we do not own, and exclude images and other static files. Then I would move the host into HTTP Request Defaults, group requests with Transaction Controllers named after the business step, replace dynamic values with correlation, replace fixed data with a CSV file, and add think time and assertions. For a pure API test I would skip recording and build the requests from the API documentation.',
  },
  {
    id: 'qa-j16',
    category: 'jmeter',
    question: 'How do you integrate JMeter into a CI/CD pipeline?',
    shortAnswer:
      'I would keep the .jmx file in Git and run it in non-GUI mode, passing the host and users as properties. A failed assertion does not fail the build by itself, so I would add a step that checks the results against limits, such as p95 and error rate. A short test would run often, and the full load test on a schedule.',
    answer:
      'I am still learning JMeter, but this is how I would set it up. I would keep the .jmx file and its data in Git, and the pipeline would run JMeter in non-GUI mode, with the host, users and duration passed as properties. One important detail: when samples fail, JMeter itself still normally finishes with a success code, so the build stays green. So the pipeline needs a step that reads the results and fails the build when a limit is broken, for example error rate above one percent or p95 above two seconds. The Jenkins Performance plugin or the JMeter Maven plugin can do this. I would run a short, light test after each deployment to catch regressions, and the full load test on a schedule in a dedicated environment, because shared CI agents give unstable numbers.',
  },
  {
    id: 'qa-j17',
    category: 'jmeter',
    question: 'How would you compare JMeter with k6 or Gatling?',
    shortAnswer:
      'JMeter has a GUI, supports many protocols and is easy to start with, but its XML files are hard to review and each user is a thread, which uses more memory. I am learning JMeter and have only read about the other two: k6 and Gatling are written as code, so they suit Git and CI better and usually use fewer resources. I would choose based on protocols and team skills.',
    answer:
      'I am learning JMeter and have not used k6 or Gatling yet, so this comparison comes from reading, not from experience. JMeter has a GUI, a large plugin ecosystem and support for many protocols beyond HTTP, such as JDBC and JMS, so testers without a strong coding background can start quickly. Its weak points are that the test plan is XML, which is hard to review in a pull request, and that each virtual user is a thread, so it needs more memory for the same load. In k6 the script is JavaScript, and in Gatling it is Java, Kotlin, Scala or JavaScript, so both fit version control and CI well and usually simulate more users per machine. I would choose JMeter for mixed protocols or a team that prefers a GUI, and k6 or Gatling when developers also own the performance tests.',
  },
  {
    id: 'qa-j18',
    category: 'jmeter',
    question: 'How would you design a JMeter test for a login and money transfer flow?',
    shortAnswer:
      'I would read accounts from a CSV file, log in, extract the token, get the balance, then send the transfer with a unique reference. Each step goes in a Transaction Controller, with think time and an assertion that the transfer status is successful. After the run I would check in the database that the totals match and there are no duplicates.',
    answer:
      'I am still learning JMeter, but this is how I would design it. I would start with the target, for example 50 transfers per second with p95 under two seconds. The Thread Group reads accounts from a CSV file, so each user has a different account with enough balance. The steps are login, get balance, create the transfer, confirm it, and check the status, each inside its own Transaction Controller. After login I would extract the token and send it through a Header Manager, and every transfer gets a unique reference. If users normally stay logged in, I would put the login in a Once Only Controller, otherwise the login load is unrealistically high. I would assert that the business status is successful, not only that the code is 200. After the run I would reconcile in the database: total debits equal total credits, and no transfer is duplicated or stuck. In a test environment the OTP needs a fixed code or a stub agreed with the team.',
    followUps: [
      {
        question: 'Would you run this test on production?',
        answer: 'Not by default. It creates real transactions and can affect customers. I would use a production-like environment, and only consider production with written approval, a low-traffic window, dedicated test accounts and a clear stop condition.',
      },
    ],
  },
];
