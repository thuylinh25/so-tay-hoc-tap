# Trang 1 — Data Analytics Fundamentals

## What is Data Analytics and what is the role of a Data Analyst?

Data Analytics is the process of collecting, cleaning, exploring, and analyzing data in order to find useful patterns, draw conclusions, and support better business decisions. A Data Analyst is the person who turns raw data into meaningful insight: they collect data from many sources, clean and prepare the data, explore it to find patterns, create reports and dashboards, and then provide insights and recommendations that support data-driven decision-making.

## How do the four types of Analytics differ?

There are four types of Analytics arranged in increasing levels. Descriptive (what happened?) summarizes historical data to understand what has happened. Diagnostic (why did it happen?) finds the causes behind events that occurred. Predictive (what will happen?) uses statistical models and Machine Learning to forecast future outcomes. Prescriptive (what should we do?) recommends actions to achieve the best possible outcome.

# Trang 2 — Excel Fundamentals

## How do the COUNT and COUNTA functions in Excel differ?

Both functions are used to count cells in a data range, but what they count differs. `COUNT(range)` only counts cells containing numbers, for example `=COUNT(A2:A10)`. `COUNTA(range)`, on the other hand, counts every non-empty cell, including cells containing text, for example `=COUNTA(A2:A10)`. In addition, there is COUNTIFS, used to count based on one or more conditions.

# Trang 3 — Excel for Data Analysis

## What is a Pivot Table and what steps are involved in creating one?

A Pivot Table is a powerful Excel feature used to summarize, analyze, explore, and present data in a meaningful way, helping save time and providing better insight. The steps to create one are: select the data range, go to Insert → PivotTable, choose New Worksheet or Existing Worksheet, drag fields into Rows, Columns, Values, and Filters, choose the aggregation value such as Sum, Count, or Average, and Refresh the data when needed. From a Pivot Table you can also create a Pivot Chart to visualize the summary.

# Trang 4 — SQL Fundamentals

## What is SQL and what are the basic query components of SQL?

SQL (Structured Query Language) is the language used to communicate with relational databases, helping store, retrieve, filter, and manipulate data efficiently. The basic components include: SELECT to retrieve data from a table, WHERE to filter data based on a condition, DISTINCT to return unique values, ORDER BY to sort the results, LIMIT to limit the number of rows returned, and alias (AS) to give a temporary name to a column or table.

# Trang 5 — SQL Aggregation & Grouping

## How do the WHERE and HAVING clauses in SQL differ?

WHERE is used to filter rows before grouping, while HAVING is used to filter groups after GROUP BY. Because of that order, WHERE cannot be used with aggregate conditions, whereas HAVING can use aggregate functions, for example `HAVING SUM(sales) > 80000`. In short: WHERE filters rows before grouping, HAVING filters groups after grouping based on an aggregate condition.

# Trang 6 — SQL Joins

## What are Primary Key and Foreign Key?

A Primary Key (PK) is the unique identifier for each row in a table, for example the emp_id column in the employees table. A Foreign Key (FK) is a column in one table that references the Primary Key of another table, for example the dept_id column in employees referencing the dept_id (PK) of the departments table. The FK → PK relationship is the basis for JOINs combining data between tables.

## How do INNER JOIN and LEFT JOIN differ?

INNER JOIN only returns records that match in both tables. LEFT JOIN returns all records from the left table (A) and the matching records from the right table (B), so left-side records with no matching partner still appear. Similarly, RIGHT JOIN keeps all records from the right table, while FULL OUTER JOIN returns all records from both tables, matching where possible, otherwise NULL.

# Trang 7 — Advanced SQL Basics

## How do RANK() and DENSE_RANK() in SQL differ?

Both are window functions used for ranking, and both give the same rank to equal values. The difference lies in the next rank: with RANK(), the next rank skips numbers (gaps are left), while with DENSE_RANK() there are no gaps and the ranks continue consecutively. In addition, ROW_NUMBER() assigns a unique sequence number to rows within a partition, with no tied ranks.

# Trang 8 — Statistics for Data Analysts

## What is IQR and how does Tukey's rule use IQR to detect outliers?

IQR (Interquartile Range) is the spread of the middle 50% of the data, calculated with the formula `IQR = Q3 - Q1`, where Q1 is the 25th percentile and Q3 is the 75th percentile of the data. Under Tukey's rule, the lower bound is Q1 − 1.5×IQR and the upper bound is Q3 + 1.5×IQR. Any value outside these two bounds — that is, smaller than the lower bound or larger than the upper bound — is considered an outlier, a value lying far from the other data points.

# Trang 9 — Python for Data Analysis

## In pandas, how do loc and iloc differ?

Both loc and iloc are used to select data in a DataFrame, but the selection criteria differ. `loc` selects based on labels, for example `df.loc[0]` gets the row with label 0. `iloc`, on the other hand, selects based on integer positions, for example `df.iloc[0,1]` gets the element at row 0, column 1. This is one of the most common pandas interview questions.

# Trang 10 — Data Cleaning + EDA

## What is Data Cleaning and what ways are there to handle missing values?

Data Cleaning is the process of detecting and fixing (or removing) incorrect, incomplete, irrelevant, duplicated, or wrongly formatted data in order to improve the quality and reliability of the data. For missing values, first identify them with `df.isnull().sum()`, then handle them in one of these ways: drop rows or columns containing missing values, fill with the mean/median, use forward fill or backward fill, or fill with a fixed value.
