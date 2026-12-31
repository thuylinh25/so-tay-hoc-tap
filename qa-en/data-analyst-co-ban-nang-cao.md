# Trang 2 — Data Analytics Fundamentals

## How do Data Analyst, Data Scientist, and Data Engineer differ in their main responsibilities?

The three roles all work with data but with different focuses. A Data Analyst analyzes data to find trends and insights, reports on past data, and uses SQL, Excel, statistics, and tools such as Tableau and Power BI. A Data Scientist builds predictive models and Machine Learning, runs experiments and forecasts, and uses Python/R and libraries such as Scikit-learn. A Data Engineer builds and maintains data pipelines and data infrastructure, working with ETL, databases, Spark, and Airflow. In short: the Engineer prepares the data pipeline, the Analyst extracts insights from the data, and the Scientist builds predictive models.

# Trang 3 — Excel Fundamentals

## How do the three types of cell references in Excel differ?

A relative reference, for example A1, changes when the formula is copied to another cell — if you copy a formula containing B2 downward, the reference becomes B3, then B4. An absolute reference, for example $A$1 or $B$2, is completely fixed when copied, still pointing to the original cell. A mixed reference, for example $A1 or A$1, locks only one part: either the column or the row. Choosing the right reference type determines whether the formula works correctly when copied in bulk.

# Trang 4 — Excel for Data Analysts

## How do VLOOKUP, XLOOKUP, and INDEX + MATCH differ?

VLOOKUP looks up a value in the first column of the lookup range and returns the value in the nth column, for example `=VLOOKUP(101, A2:D100, 3, FALSE)` finds 101 in column A and returns the value in the 3rd column. XLOOKUP is a more modern lookup function that can look up to the left or right. INDEX + MATCH is a flexible lookup approach that can return a column to the left or right of the search column: MATCH finds the row position of the value being searched for, and INDEX returns the value at that position, for example `=INDEX(C2:C100, MATCH(101, A2:A100, 0))`. This is also a common Excel question in Data Analyst interviews.

# Trang 5 — SQL Fundamentals

## Why must checking for NULL values in SQL use IS NULL instead of the equals sign?

NULL represents a missing or unknown value in the database, which is different from an empty string or 0. Any comparison with NULL using the equals sign, even `NULL = NULL`, gives UNKNOWN rather than TRUE, so `WHERE Email = NULL` returns no rows. That is why SQL provides dedicated syntax: use `IS NULL` to find rows with NULL values and `IS NOT NULL` to find rows that have a value. For example, the statement `SELECT * FROM Employees WHERE Email IS NULL;` lists employees who don't have an email yet.

# Trang 6 — SQL Aggregation and Group By

## What is GROUP BY in SQL used for?

GROUP BY is used to group rows with the same value into a single summary row, so that aggregate functions can be applied to each group. Functions commonly used with it are COUNT to count rows, SUM to add up numeric values, AVG to calculate the average, MIN to get the smallest value, and MAX to get the largest value. For example, `SELECT Department, COUNT(*) AS employee_count FROM Employees GROUP BY Department;` gives the number of employees in each department. After grouping, ORDER BY can be used to sort the aggregated result.

# Trang 7 — SQL Joins

## How do you find records that don't match between two tables, for example customers with no orders?

The common approach is to use a LEFT JOIN combined with an IS NULL condition on a column of the right table. A LEFT JOIN returns all rows from the left table together with the matching rows from the right table; non-matching rows will have NULL values on the right side. So adding the condition `WHERE o.OrderId IS NULL` after LEFT JOINing Customers with Orders keeps exactly the customers who have no orders. This is a common JOIN interview question pattern.

# Trang 8 — Introduction to Advanced SQL

## How do UNION and UNION ALL differ?

Both UNION and UNION ALL are used to combine results from multiple queries; the difference lies in how duplicate rows are handled. UNION removes duplicate rows, keeping only unique rows. UNION ALL keeps all rows, including duplicates. There are also INTERSECT, which takes rows present in both queries, and EXCEPT, which takes rows present only in the first query; both of these operators also remove duplicates.

# Trang 9 — Statistics for Data Analysts

## What is a p-value and when do you reject the null hypothesis (H0)?

In hypothesis testing, the null hypothesis (H0) states that there is no effect or no difference, while the alternative hypothesis (H1) states that there is an effect. The p-value is the probability of getting a result at least as extreme as the one observed, if H0 were true. When the p-value is low, specifically p-value ≤ 0.05, we reject H0 because the result is unlikely to be due to chance. For example, in A/B testing, if version B gives a 7% conversion rate compared to A's 5% and p-value = 0.03, the result is statistically significant and B should be chosen.

# Trang 11 — Data Cleaning and EDA

## What is EDA and what steps does it include?

EDA (Exploratory Data Analysis) is the process of exploring and summarizing data to discover patterns, trends, and anomalies — in other words, the "understand the data" step before deeper analysis. The main steps include: calculating summary statistics such as mean, median, std, min, max; using .describe() and .info() to view data types and an overview; using value_counts() to see category frequencies; checking correlation, i.e., relationships between variables; and visualizing to detect patterns and outliers. EDA usually comes after the data cleaning step, because only clean data yields accurate insights.

# Trang 12 — Data Visualization and BI Tools

## When should Bar, Line, Pie, Scatter, and Histogram charts be chosen?

Each chart type suits a different presentation purpose. A Bar chart is used to compare categories, for example sales by region. A Line chart is used to show trends over time, for example revenue by month. A Pie chart is used for composition and percentages, for example market share. A Scatter chart is used to see the relationship and correlation between two variables, for example price versus demand. A Histogram is used to show the distribution of a variable, for example age distribution.

# Trang 13 — Business Metrics and KPIs

## How do metrics and KPIs differ?

A metric is a measure of any business activity or process, used to track data and general measurements — for example website visits, total sales, page views. A KPI (key performance indicator) is a metric tied to a specific business goal, used to measure the degree of success toward that goal — for example monthly revenue growth with a target of 10%+. KPIs measure the health and success of the business, so a good KPI should meet the SMART criteria: specific, measurable, realistic, relevant to the goal, and time-bound.

# Trang 14 — Case Studies and Portfolio Projects

## What parts does the STAR method for storytelling in case studies and interviews include?

STAR is a storytelling method consisting of four parts. S – Situation: set the context and the problem. T – Task: state the goal and your role in the project. A – Action: present what you did, which tools you used, and through which steps. R – Result: state the outcome, the impact, and the metrics achieved. Telling a story with STAR helps explain your thought process clearly, and it is also used in behavioral interviews, for example: sales were low in Q2 (S), revenue needed to improve by 15% (T), analyzed data and ran a campaign (A), sales increased 20% after 3 months (R).
