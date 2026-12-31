# Trang 1 — Basic SQL knowledge

## What is SQL?

SQL (Structured Query Language) is the standard language used to store, retrieve, manipulate, and manage data in relational databases.

## What are the types of SQL commands?

SQL commands are divided into 5 types:

- **DDL** (CREATE, ALTER, DROP, TRUNCATE)
- **DML** (INSERT, UPDATE, DELETE)
- **DQL** (SELECT)
- **DCL** (GRANT, REVOKE)
- **TCL** (COMMIT, ROLLBACK, SAVEPOINT)

## What is the difference between SQL and MySQL?

- SQL is the standard language used to work with relational databases.
- MySQL is a specific RDBMS that uses SQL as its language.

# Trang 2 — Keys & Constraints

## What is a Primary Key?

A Primary Key is a column (or a combination of columns) that uniquely identifies each row in a table. It must not contain NULL values and must be unique.

## What is a Foreign Key?

A Foreign Key is a column that references the Primary Key of another table. It helps maintain referential integrity between tables.

## What is the difference between a Primary Key and a Unique Key?

| Feature | Primary Key | Unique Key |
|---|---|---|
| Uniqueness | Must be unique | Must be unique |
| NULL values | Cannot contain NULL | Can contain one NULL (depending on the DBMS) |
| Number per table | Only one Primary Key | Can have many Unique Keys |
| Purpose | Uniquely identifies each row | Ensures the uniqueness of values |

A table can have many Unique Keys but only one Primary Key.

# Trang 3 — SQL commands (CRUD)

## What is SELECT?

The SELECT statement is used to retrieve data from one or more tables.

```sql
SELECT EmpID, Name, Salary
FROM Employees;
```

## What is the difference between DELETE, TRUNCATE, and DROP?

| Feature | DELETE | TRUNCATE | DROP |
|---|---|---|---|
| Function | Deletes rows from the table | Deletes all rows from the table | Completely deletes the table structure |
| WHERE clause | Can use WHERE | Cannot use WHERE | Not applicable |
| Rollback | Can be rolled back | Usually cannot be rolled back (depending on the DBMS) | Usually cannot be rolled back (depending on the DBMS) |
| Effect on structure | No | No | Yes |
| Identity / Auto Increment | Does not reset | Resets the identity | Not applicable |
| Speed | Slower | Faster | Very fast |

# Trang 4 — Filtering & sorting data

## What is the WHERE clause?

The WHERE clause is used to filter records based on a specific condition.

```sql
SELECT *
FROM Employees
WHERE Salary > 50000;
```

## What is the difference between WHERE and HAVING?

- WHERE filters rows before grouping.
- HAVING filters groups after using GROUP BY.

| | WHERE | HAVING |
|---|---|---|
| Position | Used before GROUP BY | Used after GROUP BY |
| What it filters | Filters individual rows | Filters by group |
| Aggregate functions | Cannot use aggregate functions | Can use aggregate functions |

# Trang 5 — Aggregate Functions

## What is COUNT()?

The COUNT() function is used to return the number of rows matching a condition.

```sql
SELECT COUNT(*)
FROM Employees;
```

## What is GROUP BY?

The GROUP BY clause is used to group rows that have the same values in the specified columns. Aggregate functions are often used together with GROUP BY to summarize data.

```sql
SELECT Department, COUNT(*)
FROM Employees
GROUP BY Department;
```

# Trang 6 — SQL JOIN

## What is a JOIN?

A JOIN is used to combine rows from two or more tables based on a related column between them.

```sql
SELECT *
FROM TableA A
JOIN TableB B
ON A.id = B.a_id;
```

## What is an INNER JOIN?

An INNER JOIN returns only the rows that have matching values in both tables.

```sql
SELECT *
FROM TableA A
INNER JOIN TableB B
ON A.id = B.a_id;
```

## What is a LEFT JOIN?

A LEFT JOIN returns all rows from the left table and the matching rows from the right table.

```sql
SELECT *
FROM TableA A
LEFT JOIN TableB B
ON A.id = B.a_id;
```

# Trang 7 — Subqueries & nested queries

## What is a Subquery?

A subquery is a query nested inside another query. It can be used in the SELECT, FROM, WHERE, or HAVING clause, to filter data flexibly.

```sql
SELECT name, salary
FROM Employees
WHERE department_id IN
(SELECT id FROM Departments);
```

## What is a Correlated Subquery?

A subquery that references a column of the outer query is called a correlated subquery. It executes once for each row.

```sql
SELECT name
FROM Employees e1
WHERE salary > (SELECT AVG(salary)
  FROM Employees e2
  WHERE e2.department_id = e1.department_id);
```

# Trang 8 — Set Operations

## What is UNION?

UNION combines the result sets of two queries and removes duplicate rows.

```sql
SELECT name FROM TableA
UNION
SELECT name FROM TableB;
```

## What is UNION ALL?

UNION ALL combines the result sets of two queries and keeps all duplicate rows.

```sql
SELECT name FROM TableA
UNION ALL
SELECT name FROM TableB;
```

# Trang 9 — CASE statement & conditional logic

## What is a CASE Statement?

The CASE statement is used to perform conditional logic and return different values based on conditions. It is very useful for grouping & categorization.

```sql
SELECT name, salary,
CASE
  WHEN salary >= 100000 THEN 'High'
  WHEN salary >= 50000 THEN 'Medium'
  ELSE 'Low'
END AS Salary_Level
FROM Employees;
```

## What is COALESCE?

COALESCE returns the first non-null value in a list of expressions. It is very useful when working with NULL values.

```sql
SELECT name,
COALESCE(phone, mobile, 'Not Available') AS contact_no
FROM Employees;
```
