# Trang 1 — Python Basics + cú pháp

## Python là gì?

Python là một ngôn ngữ lập trình bậc cao (high-level), thông dịch (interpreted) và đa năng (general-purpose). Nó được thiết kế để dễ đọc và dễ sử dụng.

## Thụt lề (indentation) trong Python là gì?

Thụt lề dùng để xác định một khối lệnh (code block) trong Python. Đây là yêu cầu bắt buộc, và Python không dùng dấu ngoặc nhọn {} như các ngôn ngữ khác.

```python
if True:
    print("This is inside the block")
    print("Indentation matters")
print("This is outside the block")
```

# Trang 2 — Variables + kiểu dữ liệu

## Sự khác nhau giữa = và == là gì?

`=` dùng để gán giá trị (assignment). `==` dùng để so sánh giá trị (comparison).

```python
x = 10      # gán giá trị
y = 10
print(x == y)   # so sánh -> True
```

## Các kiểu dữ liệu cơ bản trong Python là gì?

Các kiểu dữ liệu cơ bản trong Python gồm: int, float, str, bool, list, tuple, set, dict.

| Kiểu | Mô tả | Ví dụ |
|---|---|---|
| int | Số nguyên | 10, -5, 1000 |
| float | Số thực (thập phân) | 3.14, -0.001, 2.5e3 |
| str | Văn bản / Chuỗi (String) | "Hello", 'Python' |
| bool | Boolean (True / False) | True, False |
| list | Tập hợp có thứ tự, mutable | [1, 2, 3] |
| tuple | Tập hợp có thứ tự, immutable | (1, 2, 3) |
| set | Tập hợp không thứ tự, duy nhất | {1, 2, 3} |
| dict | Cặp Key-Value (mapping) | {'a': 1, 'b': 2} |

# Trang 3 — Strings + phương thức chuỗi

## Làm thế nào để cắt chuỗi (slice)?

Chúng ta dùng cú pháp slicing: `s[start:end:step]`

```python
s = "Python Programming"
print(s[0:6])    # Python
print(s[7:])     # Programming
print(s[:6])     # Python
print(s[::2])    # Pto rgamn
print(s[::-1])   # gnimmargorP nohtyP
```

## Làm thế nào để định dạng chuỗi (format string) trong Python?

Chúng ta có thể dùng f-strings, phương thức format() hoặc toán tử %.

```python
name = "Alice"
age = 25
print(f"My name is {name} and age is {age}")
print("My name is {} and age is {}".format(name, age))
print("My name is %s and age is %d" % (name, age))
```

# Trang 4 — List + Tuple + Set

## Set trong Python là gì?

Set là một tập hợp không có thứ tự (unordered), có thể thay đổi (mutable) và không cho phép giá trị trùng lặp.

```python
s = {10, 20, 30, 20, 10}   # duplicates removed
print(s)            # {10, 20, 30}
print(type(s))      # <class 'set'>
```

## Sự khác nhau giữa List, Tuple và Set?

| Đặc điểm | List | Tuple | Set |
|---|---|---|---|
| Có thứ tự | Yes | Yes | No |
| Mutable | Yes | No | Yes |
| Cho phép trùng lặp | Yes | Yes | No |
| Syntax | [] | () | {} |
| Indexing | Yes | Yes | No |
| Trường hợp dùng | Dùng chung | Dữ liệu cố định | Phần tử duy nhất |

# Trang 5 — Dictionaries + Comprehensions

## Dictionary trong Python là gì?

Dictionary là một tập hợp không có thứ tự (unordered), có thể thay đổi (mutable), lưu trữ các cặp key-value. Key phải là duy nhất và immutable.

```python
d = {'name': 'Alice', 'age': 25, 'city': 'Delhi'}
print(type(d))   # <class 'dict'>
```

## List Comprehension hoạt động như thế nào?

List comprehension tạo một list mới từ một iterable có sẵn.

```python
squares = [x**2 for x in range(6)]
print(squares)   # [0, 1, 4, 9, 16, 25]

even = [x for x in range(10) if x % 2 == 0]
print(even)      # [0, 2, 4, 6, 8]
```

# Trang 6 — Conditions + Loops

## Sự khác nhau giữa vòng lặp for và while?

| for loop | while loop |
|---|---|
| Dùng khi biết trước số lần lặp | Dùng khi không biết trước số lần lặp |
| Duyệt qua một sequence | Lặp lại khi điều kiện còn đúng |
| Ví dụ: list, string, range | Phù hợp cho vòng lặp không xác định |
| Phù hợp cho vòng lặp xác định | Cần tự cập nhật biến thủ công |

## break, continue và pass trong Python là gì?

Đây là các câu lệnh điều khiển vòng lặp (loop control statement).

| Lệnh | Mô tả |
|---|---|
| break | Dừng vòng lặp hoàn toàn |
| continue | Bỏ qua lần lặp hiện tại, tiếp tục lần tiếp theo |
| pass | Không làm gì cả. Dùng làm placeholder |

# Trang 7 — Functions + Lambda + Recursion

## Lambda function khác function thông thường như thế nào?

| Đặc điểm | Function thường | Lambda |
|---|---|---|
| Syntax | Dùng def | Dùng lambda |
| Tên | Có tên | Không tên (anonymous) |
| Thân hàm | Nhiều câu lệnh | Chỉ một expression |
| Return | return là tùy chọn | Return ngầm định |
| Sử dụng | Mục đích chung | Function ngắn, đơn giản |

## Recursion (đệ quy) trong Python là gì?

Recursion là kỹ thuật mà một function tự gọi lại chính nó để giải quyết các bài toán con nhỏ hơn. Quan trọng: luôn phải có điều kiện dừng (base condition), nếu không sẽ gây ra đệ quy vô hạn.

```python
def factorial(n):
    if n == 0:
        return 1
    else:
        return n * factorial(n-1)

print(factorial(5))   # 120
```

# Trang 8 — OOP + Classes + Inheritance

## Bốn trụ cột (pillar) của OOP là gì?

Bốn nguyên lý chính của OOP gồm:

- Encapsulation (đóng gói)
- Abstraction (trừu tượng hóa)
- Inheritance (kế thừa)
- Polymorphism (đa hình)

## Inheritance (kế thừa) trong Python là gì?

Inheritance cho phép một class (con) kế thừa attribute và method từ một class khác (cha). Nó giúp tái sử dụng code. Lợi ích: tái sử dụng code, dễ mở rộng, dễ bảo trì.

```python
class Parent:
    def show(self):
        return "This is parent"

class Child(Parent):   # Child kế thừa từ Parent
    pass

c = Child()
print(c.show())   # This is parent
```

# Trang 9 — Exceptions + Files + Modules

## try, except, else, finally là gì?

- **try**: Khối code cần kiểm tra
- **except**: Chạy khi có exception
- **else**: Chạy nếu không có exception
- **finally**: Luôn chạy (dọn dẹp - cleanup)

## __name__ trong Python là gì?

Là một biến đặc biệt có giá trị "__main__" khi script được chạy trực tiếp.

```python
if __name__ == "__main__":
    print("Program is run directly")
```

# Trang 10 — Bài toán code + Cheat sheet phỏng vấn

## Two Sum: Cho một list số và một target, trả về chỉ số của hai số có tổng bằng target.

Bài toán: cho một list số và một target, trả về chỉ số của hai số có tổng bằng target. Input: nums=[2,7,11,15], target=9 → Output: [0, 1]. Cách làm trong tài liệu dùng một dictionary `seen` để lưu các số đã duyệt: với mỗi số, nếu phần bù (target - num) đã có trong `seen` thì trả về cặp chỉ số.

```python
def two_sum(nums, target):
    seen = {}
    for i, num in enumerate(nums):
        if target - num in seen:
            return [seen[target-num], i]
        seen[num] = i
```

## FizzBuzz: In các số từ 1 đến n, in "Fizz" nếu chia hết cho 3, "Buzz" nếu chia hết cho 5, "FizzBuzz" nếu chia hết cho cả hai.

Bài toán: in các số từ 1 đến n, in "Fizz" nếu số chia hết cho 3, "Buzz" nếu chia hết cho 5, "FizzBuzz" nếu chia hết cho cả hai. Input: n=15 → Output: 1 2 Fizz 4 Buzz...

```python
def fizz_buzz(n):
    for i in range(1, n+1):
        if i%3==0 and i%5==0:
            print('FizzBuzz')
        elif i%3==0:
            print('Fizz')
        elif i%5==0:
            print('Buzz')
        else:
            print(i)
```
