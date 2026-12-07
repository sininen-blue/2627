---
title: 01 Introduction — CITEC-FSUU Theme Reference
theme: ../../theme
exportFilename: exports/comp103/01_introduction
lineNumbers: true
themeConfig:
  courseCode: COMP 103
  faculty: Neil Arthur Alaan
  facultyRole: CITEC FACULTY
---

# Introduction

---
layout: section
---

# Comp 103
Fundamentals of Programming and Problem Solving 2

---

# Objectives

- Verify program correctness through systematic debugging, automated testing, and graceful exception handling.
- Select appropriate collection types and recursive strategies while accounting for mutability and aliasing.
- Process persistent data across common file formats using standard library tools and official documentation.
- Construct event-driven graphical applications that cleanly separate user-interface callbacks from program logic.
- Design basic classes and object collections to model and organize program state.
- Develop a documented, style-compliant, multi-part desktop application for live demonstration.

---
layout: two-cols-header
---

# Topic Preview

::left::
## Prelims
- Functions
- Tuples, Dictionaries, Sets, and Aliasing
- Testing

## Midterms
- Imports, Libraries, Comprehensions
- File Input/Output
- Exceptions and Assertions

::right::
## Semi Finals
- Recursion
- Tkinter
- Capstone Project

## Finals
- Classes
- Objects
- Project Demo



---
layout: section
---

# Policies

Grading, deadlines, lateness, absences etc

---

# Grading

## Periods
| Component | Weight |
| --- | --- |
| Midterm | `60%` |
| Finals | `40%` |

## For each period
| Component | Weight |
| --- | --- |
| classworks | `60%` |
| exams | `40%` |

---

# Classroom policies

## General
- Use the school email unless stated otherwise
- Being caught in academic dishonesty will lead to penalties
- Be respectful

## Attendance
- You are required to attend
- You are allowed 7 unexcused absences total before being dropped
- You are allowed 3 consecutive unexcused absences before being dropped

---
layout: section
---

# Diagnostic
Expressions, conditionals, and loops

---

# Program 1

```python
x = 5
print(x)
x = 12
print(x)
x = x + 3
print(x)
```

| Line | x | output |
|---|---|---|
| 1 | - | - |
| 2 | - | - |
| 3 | - | - |
| 4 | - | - |
| 5 | - | - |
| 6 | - | - |

---

# Program 2

```python
count = 10
count += 5
count -= 2
count *= 3
print(count)
```

| Line | count | output |
|---|---|---|
| 1 | - | - |
| 2 | - | - |
| 3 | - | - |
| 4 | - | - |
| 5 | - | - |

---

# Program 3

```python
a, b = 3, 8
a, b = b, a
print(a, b)
```

| Line | a | b | output |
|---|---|---|---|
| 1 | - | - | - |
| 2 | - | - | - |
| 3 | - | - | - |

---

# Program 4

```python
nums = [1, 2, 3]
alias = nums
nums[0] = 99
print(alias)
nums = [7, 8]
print(alias, nums)
```

| Line | nums | alias | output |
|---|---|---|---|
| 1 | - | - | - |
| 2 | - | - | - |
| 3 | - | - | - |
| 4 | - | - | - |
| 5 | - | - | - |
| 6 | - | - | - |

---

# Program 5

```python
letters = ["a", "b", "c", "d"]
letters[1:3] = ["B", "C"]
print(letters)
```

| Line | letters | output |
|---|---|---|
| 1 | - | - |
| 2 | - | - |
| 3 | - | - |

---

# Program 6

```python
original = [1, 2, 3]
copy = original[:]
copy.append(4)
print(original)
print(copy)
```

| Line | original | copy | output |
|---|---|---|---|
| 1 | - | - | - |
| 2 | - | - | - |
| 3 | - | - | - |
| 4 | - | - | - |
| 5 | - | - | - |

---

# Program 7

```python
score = score + 10
print(score)
```

| Line | score | output |
|---|---|---|
| 1 | - | - |
| 2 | - | - |

---

# Program 8

```python
total = 0
for n in [2, 4, 6]:
    total = n
print(total)
```

| Line | n | total | output |
|---|---|---|---|
| 1 | - | - | - |
| 2 | - | - | - |
| 3 | - | - | - |
| 2 | - | - | - |
| 3 | - | - | - |
| 2 | - | - | - |
| 3 | - | - | - |
| 4 | - | - | - |

---

# Program 9

```python
name = "ana"
name[0] = "A"
print(name)
```

| Line | name | output |
|---|---|---|
| 1 | - | - |
| 2 | - | - |
| 3 | - | - |

---

# Program 10

```python
a = [1, 2]
b = a
b.append(3)
print(a)
```

| Line | a | b | output |
|---|---|---|---|
| 1 | - | - | - |
| 2 | - | - | - |
| 3 | - | - | - |
| 4 | - | - | - |

---

# Program 11

```python
a = 7
b = 2
print(a // b, a % b, a / b)
print(a > b and b != 0)
```

| Line | a | b | output |
|---|---|---|---|
| 1 | - | - | - |
| 2 | - | - | - |
| 3 | - | - | - |
| 4 | - | - | - |

---

# Program 12

```python
score = 78
if score >= 90:
    grade = "A"
elif score >= 80:
    grade = "B"
elif score >= 75:
    grade = "C"
else:
    grade = "F"
print(grade)
```

| Line | score | grade | output |
|---|---|---|---|
| 1 | - | - | - |
| 2 | - | - | - |
| 4 | - | - | - |
| 6 | - | - | - |
| 7 | - | - | - |
| 10 | - | - | - |

---

# Program 13

```python
n = 5
total = 0
while n > 0:
    total += n
    n -= 1
print(total)
```

| Iter | n | total | output |
|---|---|---|---|
| 0 | - | - | - |
| 1 | - | - | - |
| 2 | - | - | - |
| 3 | - | - | - |
| 4 | - | - | - |
| 5 | - | - | - |
| end | - | - | - |

---

# Program 14

```python
word = "trace"
out = ""
for i in range(len(word)):
    out = word[i] + out
print(out)
```

| Iter | word | i | out | output |
|---|---|---|---|---|
| 0 | - | - | - | - |
| 1 | - | - | - | - |
| 2 | - | - | - | - |
| 3 | - | - | - | - |
| 4 | - | - | - | - |
| 5 | - | - | - | - |
| end | - | - | - | - |

---

# Program 15

```python
for i in range(1, 4):
    for j in range(i):
        print(i, end=" ")
    print()
```

| Step | i | j | output |
|---|---|---|---|
| 1 | - | - | - |
| 2 | - | - | - |
| 3 | - | - | - |
| 4 | - | - | - |
| 5 | - | - | - |
| 6 | - | - | - |

---

# Program 16

```python
nums = [4, 8, 15, 16, 23, 42]
total = 0
for n in nums:
    if n % 2 == 0:
        total += n
print(total)
```

| Iter | n | total | output |
|---|---|---|---|
| 0 | - | - | - |
| 1 | - | - | - |
| 2 | - | - | - |
| 3 | - | - | - |
| 4 | - | - | - |
| 5 | - | - | - |
| 6 | - | - | - |
| end | - | - | - |

---

# Program 17

```python
x = 25
if x > 15:
    label = "high"
elif x > 25:
    label = "medium"
else:
    label = "low"
print(label)
```

| Line | x | label | output |
|---|---|---|---|
| 1 | - | - | - |
| 2 | - | - | - |
| 3 | - | - | - |
| 8 | - | - | - |

---

# Program 18

```python
numbers = [3, 5, 7]
total = 0
for n in numbers:
    total = n
print(total)
```

| Iter | n | total | output |
|---|---|---|---|
| 0 | - | - | - |
| 1 | - | - | - |
| 2 | - | - | - |
| 3 | - | - | - |
| end | - | - | - |

---

# Program 19

```python
n = 10
while n > 0:
    print(n)
```

| Step | n | output |
|---|---|---|
| 1 | - | - |
| 2 | - | - |
| 3 | - | - |
| ... | - | - |

---

# Program 20

```python
for i in range(1, 4):
    square = i * i
print(square)
```

| Iter | i | square | output |
|---|---|---|---|
| 1 | - | - | - |
| 2 | - | - | - |
| 3 | - | - | - |
| end | - | - | - |

---

# Program 21

```python
age = 19
print("Age: " + age)
```

| Line | age | output |
|---|---|---|
| 1 | - | - |
| 2 | - | - |

---
layout: center
---

# Review

- control flow
- evaluation flow
- and setup

---
layout: center
---

# If statements

---

# If statements

```python
if [statement]:
    [body]
elif [statement]: # optional
    [body]
else: # optional
    [body]
```

> Control flow refers to the order in which statements and instructions are executed in a program

An `if statement` is a *branching* control flow system

<div class="mx-auto">

```mermaid {scale: 0.7}
flowchart LR
    Start([Start]) --> Cond1{if condition?}
    Cond1 -- True --> Body1[if body]
    Cond1 -- False --> Cond2{elif condition?}
    Cond2 -- True --> Body2[elif body]
    Cond2 -- False --> Body3[else body]
    Body1 --> Next([Next statement])
    Body2 --> Next
    Body3 --> Next
```

</div>

---

# If statements

```python
if True:
    print("Hello")
```

| Line | condition | output |
|---|---|---|
| 1 | - | - |
| 2 | - | - |

---

# If statements

```python
if False:
    print("Hello")
```

| Line | condition | output |
|---|---|---|
| 1 | - | - |

---

# If-else statements

```python
if False:
    print("Yes")
else:
    print("No")
```

| Line | condition | output |
|---|---|---|
| 1 | - | - |
| 3 | - | - |
| 4 | - | - |

---

# If statements

```python
x = 2
if x < 4:
    print("Small")
```

| Line | x | condition | output |
|---|---|---|---|
| 1 | - | - | - |
| 2 | - | - | - |
| 3 | - | - | - |

---

# If-else statements

```python
x = 6
if x < 4:
    print("Small")
else:
    print("Large")
```

| Line | x | condition | output |
|---|---|---|---|
| 1 | - | - | - |
| 2 | - | - | - |
| 4 | - | - | - |
| 5 | - | - | - |

---

# If-elif statements

```python
x = 4
if x < 4:
    print("Small")
elif x == 4:
    print("Exact")
```

| Line | x | condition | output |
|---|---|---|---|
| 1 | - | - | - |
| 2 | - | - | - |
| 4 | - | - | - |
| 5 | - | - | - |

---

# If-elif-else statements

```python
x = 7
if x < 4:
    print("Small")
elif x == 4:
    print("Exact")
else:
    print("Large")
```

| Line | x | condition | output |
|---|---|---|---|
| 1 | - | - | - |
| 2 | - | - | - |
| 4 | - | - | - |
| 6 | - | - | - |
| 7 | - | - | - |

---

# If statements

```python
x = 2
y = 10
if x < 4 and y > 5:
    print("Both true")
```

| Line | x | y | condition | output |
|---|---|---|---|---|
| 1 | - | - | - | - |
| 2 | - | - | - | - |
| 3 | - | - | - | - |
| 4 | - | - | - | - |

---

# If-elif-else statements

```python
x = 2
y = 3
z = 10
if x < 4 and y > 5:
    print("Both")
elif x < 4 or y > 5 and z == 10:
    print("Passed")
else:
    print("Failed")
```

| Line | x | y | z | condition | output |
|---|---|---|---|---|---|
| 1 | - | - | - | - | - |
| 2 | - | - | - | - | - |
| 3 | - | - | - | - | - |
| 4 | - | - | - | - | - |
| 6 | - | - | - | - | - |
| 7 | - | - | - | - | - |

---
layout: center
---

# While loops

---

# While loops

```python
while [condition]:
    [body]
```

> A `while` loop repeats a block of code as long as its condition evaluates to `True`.

A `while loop` is a *condition-controlled* iterative control flow system

<div class="mx-auto">

```mermaid {scale: 0.7}
flowchart LR
    Start([Start]) --> Cond{while condition?}
    Cond -- True --> Body[Loop body]
    Body --> Cond
    Cond -- False --> Next([Next statement])
```

</div>

---

# While loops

```python
while False:
    print("Hello")
```

| Step | condition | output |
|---|---|---|
| 1 | - | - |

---

# While loops

```python
while True:
    print("Hello")
```

| Step | condition | output |
|---|---|---|
| 1 | - | - |
| 2 | - | - |
| 3 | - | - |
| ... | - | - |

---

# While loops (Counting up)

```python
x = 1
while x <= 3:
    print(x)
    x += 1
```

| Iter | x | condition | output |
|---|---|---|---|
| 0 | - | - | - |
| 1 | - | - | - |
| 2 | - | - | - |
| 3 | - | - | - |
| end | - | - | - |

---

# While loops (Counting down)

```python
n = 3
while n > 0:
    print(n)
    n -= 1
```

| Iter | n | condition | output |
|---|---|---|---|
| 0 | - | - | - |
| 1 | - | - | - |
| 2 | - | - | - |
| 3 | - | - | - |
| end | - | - | - |

---

# While loops (Accumulator)

```python
n = 1
total = 0
while n <= 3:
    total += n
    n += 1
print(total)
```

| Iter | n | total | condition | output |
|---|---|---|---|---|
| 0 | - | - | - | - |
| 1 | - | - | - | - |
| 2 | - | - | - | - |
| 3 | - | - | - | - |
| end | - | - | - | - |

---

# While loops with `break`

```python
x = 1
while True:
    if x == 3:
        break
    print(x)
    x += 1
```

| Iter | x | condition | output |
|---|---|---|---|
| 1 | - | - | - |
| 2 | - | - | - |
| 3 | - | - | - |

---

# While loops (Compound condition)

```python
x = 1
y = 10
while x < 4 and y > 7:
    print(x, y)
    x += 1
    y -= 2
```

| Iter | x | y | condition | output |
|---|---|---|---|---|
| 0 | - | - | - | - |
| 1 | - | - | - | - |
| 2 | - | - | - | - |
| end | - | - | - | - |

---
layout: center
---

# For loops

---

# For loops

```python
for [variable] in [iterable]:
    [body]
```

> A loop repeats a block of code for each item in a sequence (such as a `list`, `str`, or `range`).

A `for loop` is an *iterative* (repeating) control flow system

<div class="mx-auto">

```mermaid {scale: 0.7}
flowchart LR
    Start([Start]) --> Check{Next item in iterable?}
    Check -- Yes --> Assign[Assign item to variable]
    Assign --> Body[Loop body]
    Body --> Check
    Check -- No --> Next([Next statement])
```

</div>

---

# For loops

```python
for x in [1, 2, 3]:
    print(x)
```

| Iter | x | output |
|---|---|---|
| 1 | - | - |
| 2 | - | - |
| 3 | - | - |

---

# For loops

```python
for ch in "hi":
    print(ch)
```

| Iter | ch | output |
|---|---|---|
| 1 | - | - |
| 2 | - | - |

---

# For loops with `range`

```python
for i in range(3):
    print(i)
```

| Iter | i | output |
|---|---|---|
| 1 | - | - |
| 2 | - | - |
| 3 | - | - |

---

# For loops with `range(start, stop)`

```python
for i in range(2, 5):
    print(i)
```

| Iter | i | output |
|---|---|---|
| 1 | - | - |
| 2 | - | - |
| 3 | - | - |

---

# For loops with `range(start, stop, step)`

```python
for i in range(1, 6, 2):
    print(i)
```

| Iter | i | output |
|---|---|---|
| 1 | - | - |
| 2 | - | - |
| 3 | - | - |

---

# For loops (Accumulator)

```python
total = 0
for n in [2, 4, 6]:
    total += n
print(total)
```

| Iter | n | total | output |
|---|---|---|---|
| 0 | - | - | - |
| 1 | - | - | - |
| 2 | - | - | - |
| 3 | - | - | - |
| end | - | - | - |

---

# For loops with `if`

```python
for n in [1, 2, 3, 4]:
    if n % 2 == 0:
        print(n)
```

| Iter | n | condition | output |
|---|---|---|---|
| 1 | - | - | - |
| 2 | - | - | - |
| 3 | - | - | - |
| 4 | - | - | - |

---

# Nested `for` loops

```python
for i in [1, 2]:
    for j in ["a", "b"]:
        print(i, j)
```

| Step | i | j | output |
|---|---|---|---|
| 1 | - | - | - |
| 2 | - | - | - |
| 3 | - | - | - |
| 4 | - | - | - |

---
layout: center
---

# Thonny
The IDE we'll be using

---

# Thonny

https://thonny.org/

---

# Step 1: Hover over Windows

Go to [https://thonny.org/](https://thonny.org/) and hover over **Windows** in the download box.

<img src="./thonny_home.png" alt="Hover over Windows" class="h-80 mx-auto" />

---

# Step 2: Download the Portable Variant

Download the **Portable variant with Python 3.14 for Intel or AMD computers** (`.zip`).

<img src="./thonny_hover.png" alt="Download Portable Variant" class="h-80 mx-auto" />

---

# Steps 3 & 4: Move and Unzip on the Desktop

3. **Move the ZIP file to the Desktop**: Locate the downloaded `.zip` file in your **Downloads** folder and move it to your **Desktop**.
4. **Unzip the ZIP file**: Right-click the `.zip` file on your Desktop and select **Extract All...** (or unzip it).

---

# Steps 5 & 6: Open Thonny and Run Hello World

5. **Open Thonny**: Open the extracted folder and double-click **`thonny.exe`** to launch Thonny.
6. **Run a Hello World**: Write `print("Hello, World!")` and run your first program.

<img src="./thonny_main.png" alt="Open Thonny and Run Hello World" class="h-72 mx-auto" />

