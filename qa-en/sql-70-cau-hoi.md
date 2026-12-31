# Trang 1 — Highest salary & duplicate records

## How do you get the second-highest salary in the employees table?

Take the largest salary among those smaller than the highest salary in the whole table, using a nested MAX with a MAX subquery.

```sql
SELECT MAX(salary)
FROM employees
WHERE salary < (SELECT MAX(salary) FROM employees);
```

## How do you get all employees whose salary is higher than the average salary?

Compare each employee's salary with the average salary of the whole table, computed with an AVG subquery.

```sql
SELECT *
FROM employees
WHERE salary > (SELECT AVG(salary) FROM employees);
```

## How do you find duplicate records in a table?

Group the data by the column to check and keep only the groups that appear more than once.

```sql
SELECT column_name, COUNT(*) AS count
FROM table_name
GROUP BY column_name
HAVING COUNT(*) > 1;
```

# Trang 2 — Deleting duplicate rows & common records

## How do you delete duplicate rows?

Use a CTE with ROW_NUMBER to number the rows within each duplicate group, then delete the rows numbered greater than 1. Deleting directly from the CTE, as below, only works in SQL Server:

```sql
WITH CTE AS (
  SELECT column_name,
  ROW_NUMBER() OVER (PARTITION BY column_name ORDER BY column_name) AS row_num
  FROM table_name
)
DELETE FROM CTE WHERE row_num > 1;
```

In MySQL, self-join the table and keep the row with the smallest id:

```sql
DELETE t1
FROM table_name t1
JOIN table_name t2
  ON t1.column_name = t2.column_name
 AND t1.id > t2.id;
```

## How do you get the records common to two tables?

Use INTERSECT to get the records that appear in both tables.

```sql
SELECT *
FROM table1
INTERSECT
SELECT *
FROM table2;
```

# Trang 3 — Filtering by year & largest department

## How do you write a query to find all employees who joined in 2020?

Filter employees by the year of their joining date using the YEAR function.

```sql
SELECT *
FROM employees
WHERE YEAR(join_date) = 2020;
```

## How do you find the department with the most employees?

Count the employees in each department, sort in descending order by count, and take the first department.

```sql
SELECT department_id, COUNT(*)
FROM employees
GROUP BY department_id
ORDER BY COUNT(*) DESC
LIMIT 1;
```

# Trang 4 — Salary by department & salary increase

## Write a query to find the highest-paid employee in each department.

For each employee, compare their salary with the highest salary in their own department using a correlated subquery.

```sql
SELECT department_id, employee_id, salary
FROM employees AS e
WHERE salary = (SELECT MAX(salary)
  FROM employees
  WHERE department_id = e.department_id);
```

## How do you write a query to increase every employee's salary by 10%?

Update the salary column of all employees by multiplying the current salary by 1.1.

```sql
UPDATE employees
SET salary = salary * 1.1;
```

# Trang 5 — First/last records & average salary by department

## How do you get the first and last records in a table?

Combine the first record (sorted ascending by employee_id, take 1) with the last record (sorted descending, take 1) using UNION ALL.

```sql
(SELECT * FROM employees ORDER BY employee_id ASC LIMIT 1)
UNION ALL
(SELECT * FROM employees ORDER BY employee_id DESC LIMIT 1);
```

## How do you find the department with the lowest average salary?

Compute the average salary per department, sort ascending, and take the first department.

```sql
SELECT department_id, AVG(salary)
FROM employees
GROUP BY department_id
ORDER BY AVG(salary) ASC
LIMIT 1;
```

# Trang 6 — Tenure & deleting data while keeping structure

## How do you display all employees who have worked at the company for more than 5 years?

Filter employees whose joining date is earlier than "today minus 5 years". Avoid comparing with 1825 days, because that ignores leap years.

```sql
SELECT *
FROM employees
WHERE join_date < DATE_SUB(CURDATE(), INTERVAL 5 YEAR);
```

## How do you write a query to delete all data in a table while keeping the table structure intact?

Use TRUNCATE TABLE to delete all the data in the table while keeping the table structure intact.

```sql
TRUNCATE TABLE table_name;
```

# Trang 7 — Subordinates & second-highest salary per department

## How do you find all employees who have no subordinates?

Employees with no subordinates are those whose employee_id does not appear in anyone's manager_id list.

```sql
SELECT *
FROM employees
WHERE employee_id NOT IN (SELECT manager_id
FROM employees WHERE
manager_id IS NOT NULL);
```

## How do you find the second-highest salary in each department?

Rank salaries within each department using DENSE_RANK, then take the salary with rank equal to 2.

```sql
SELECT department_id, salary
FROM (SELECT department_id, salary,
DENSE_RANK() OVER (PARTITION BY department_id ORDER BY salary DESC) AS salary_rank
FROM employees) AS ranked_salaries
WHERE salary_rank = 2;
```

# Trang 8 — Employees in both departments

## How do you find employees who work in both departments 101 and 102?

When an employee can work in several departments, the data must sit in a junction table, for example employee_departments (each row is one employee–department pair). Filter employees belonging to departments 101 and 102, group by employee, and keep those who appear in both departments.

```sql
SELECT employee_id
FROM employee_departments
WHERE department_id IN (101, 102)
GROUP BY employee_id
HAVING COUNT(DISTINCT department_id) = 2;
```

# Trang 9 — Updating salary by department

## How do you update employee salaries by department?

Use CASE in the UPDATE statement to apply a different increase to each department: department 101 gets 10%, department 102 gets 5%, and the rest stay unchanged.

```sql
UPDATE employees
SET salary = CASE
WHEN department_id = 101 THEN salary * 1.10
WHEN department_id = 102 THEN salary * 1.05
ELSE salary
END;
```

# Trang 10 — Joining in the same month/year as the manager

## How do you find employees who joined the company in the same month and year as their manager?

Self-join the employees table to pair each employee with their manager, then compare the joining month and year of the two people.

```sql
SELECT e.employee_id, e.name
FROM employees e
JOIN employees m ON e.manager_id = m.employee_id
WHERE MONTH(e.join_date) = MONTH(m.join_date)
AND YEAR(e.join_date) = YEAR(m.join_date);
```

# Trang 11 — Salary higher than the manager's

## How do you find employees whose salary is higher than their manager's salary?

Join the employees table with itself to pair each employee with their manager, then keep employees whose salary is greater than their manager's salary.

```sql
SELECT e.employee_id, e.name
FROM employees e
JOIN employees m ON e.manager_id = m.employee_id
WHERE e.salary > m.salary;
```

# Trang 12 — Top 3 highest salaries per department

## How do you find the 3 highest-paid employees in each department?

Rank employees by salary within each department using DENSE_RANK, then take those in the top 3 ranks (salary_rank <= 3).

```sql
SELECT *
FROM (
  SELECT *,
  DENSE_RANK() OVER (PARTITION BY department_id ORDER BY salary DESC) AS salary_rank
  FROM employees
) AS ranked_employees
WHERE salary_rank <= 3;
```
