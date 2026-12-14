---
title: 02 Functions
theme: ../../theme
exportFilename: exports/comp103/02_functions
lineNumbers: true
themeConfig:
  courseCode: COMP 103
  faculty: Neil Arthur Alaan
  facultyRole: CITEC FACULTY
---

# Functions

Abstraction, Decomposition, and Reusable Code

---

# Smartphone Black Box Example

How do you use a smartphone without knowing how its microchips work?

- You don't need internal details

You don't need to know circuit design, radio frequencies, or lithium-ion chemistry to send a message.

- You use a known interface

Touch screen, volume buttons, and charging port give you a predictable way to interact with it.

- Inputs map to outputs

Tap the camera icon (input) $\rightarrow$ the camera opens and takes a photo (output).

<div class="mx-auto mt-6">

```mermaid {scale: 0.85}
flowchart LR
    In(["Input: Tap & Swipe"]) --> Box["📱 Smartphone<br/>(Black Box)"]
    Box --> Out(["Output: Calls, Apps, Photos"])
```

</div>

---
layout: center
---

# Abstraction

> Abstraction is the process of **hiding complex implementation** details and **exposing** only the essential interface.

---

# Abstraction

- No internal details required 

Users of a system only need to know *what* it does, not *how* it works inside.

- Known interface 

Clearly defined *inputs* and *expected outputs* allow anyone to use the tool reliably.

- Relationship (Contract) 

If you provide valid inputs according to the interface, the black box *guarantees* the expected result.

---
layout: center
---

# Decomposition

> Decomposition is **breaking a large, complex system** into **smaller, self-contained parts** that work together.

---

# Decomposition

- 1,000s of manufacturers 

No single factory builds *every part* of a smartphone from scratch.

- Different companies specialize 

One company makes the *display*, another designs the *processor*, another builds the *camera sensor*, and another writes the *OS*.

- Standardized interfaces 

Because each component follows *strict specifications*, all the pieces fit and work together seamlessly.

---
layout: section
---

# Applying to Programming

Bringing Abstraction and Decomposition into Code

---

# Suppress Details with Abstraction

In programming, we achieve abstraction by wrapping code into a *black box*:

- Make a black box

**Hide** the step-by-step lines of code inside a reusable function so the *caller* doesn't have to worry about the internal logic.

- Follow a specification (`docstring`)

Write a *clear documentation string* that explains **what inputs** are expected and what **output is returned**.

- Establish a contract

Between the *implementer* (who writes the function) and the *caller* (who uses it), assumptions on inputs guarantee the expected output.

---

# Create Structure with Decomposition

Large programs quickly become *messy* if written as one giant block of code. We use decomposition to *organize* them:

1. Divide into modules

> Group code into self-contained, independent units that each do one job well.

2. Make code reusable

> Write and test a piece of logic once, then call it anywhere in your program (or in future programs).

3. Break into logical pieces

> Solve a big problem by splitting it into smaller sub-problems that are easier to write, test, and debug.

---

# Functions

> A function is a named, reusable sequence of statements that performs a specific task.

- Just code **organized** in a special way

It packages variables, conditionals, and loops into a reusable unit.

- Defining *stores it in memory*

Writing `def` tells Python to remember the function's instructions. **It does not run the code yet**.

- When run, we *invoke* (or *call*) it

The code inside *only executes* when you explicitly call the function by name.

- Like a mini Python file

Just as a `.py` script takes inputs, runs instructions, and produces an output, a function acts like a mini-program inside your program.

---

# Characteristics of a Function

Every well-designed Python function has five core parts:

1. Name

> A descriptive identifier (using `snake_case`) that says what the function does (e.g., `is_even`).

```python {1}
def is_even(i):
    """
    Assumes i is a positive int
    Returns True if i is even, otherwise False
    """
    remainder = i % 2
    return remainder == 0
```

---

# Characteristics of a Function

2. Formal Parameters

> Placeholder variables in the function header that receive input values when the function is called.

```python {1}
def is_even(i):
    """
    Assumes i is a positive int
    Returns True if i is even, otherwise False
    """
    remainder = i % 2
    return remainder == 0
```

---

# Characteristics of a Function

3. Docstring

> A triple-quoted string (`""" ... """`) right under the header describing the specification/contract.

```python {2-5}
def is_even(i):
    """
    Assumes i is a positive int
    Returns True if i is even, otherwise False
    """
    remainder = i % 2
    return remainder == 0
```

---

# Characteristics of a Function

4. Body

> The indented block of statements that executes to solve the problem.

```python {6-7}
def is_even(i):
    """
    Assumes i is a positive int
    Returns True if i is even, otherwise False
    """
    remainder = i % 2
    return remainder == 0
```

---

# Characteristics of a Function

5. Return

> The `return` statement that stops the function and sends the final result back to the caller (returns `None` if omitted).

```python {7}
def is_even(i):
    """
    Assumes i is a positive int
    Returns True if i is even, otherwise False
    """
    remainder = i % 2
    return remainder == 0
```

---

# Syntax

```python
def is_even(i):
    """
    Assumes i is a positive int
    Returns True if i is even, otherwise False
    """
    remainder = i % 2
    return remainder == 0
```

| Part | Code in Example | Role |
|---|---|---|
| Keyword & Name | `def is_even` | Declares a function named `is_even` |
| Formal Parameter | `(i)` | Variable `i` holds the input passed to the function |
| Docstring | `"""Assumes i ..."""` | Specification: input assumptions and output guarantees |
| Body | `remainder = i % 2` | Computes the logic inside the function |
| Return | `return remainder == 0` | Evaluates and sends `True` or `False` back to caller |

---

# How to Make a Function

## 1. What is the problem?

Before writing the body, define the header and specification (docstring) using the `is_even` example:

- What should we name it?
- What input does it need?
- What should it return?

```python
def is_even(i):
    """
    Assumes i is a positive int
    Returns True if i is even, otherwise False
    """
    # TODO: write how to solve the problem
```

---

# How to Make a Function

## 2. How to solve the problem?

Translate the logic into step-by-step Python statements inside the function body:

- An integer `i` is even if dividing it by `2` leaves a remainder of `0`.
- Use the modulo operator (`%`) to check the remainder, then return `True` or `False`.

```python
def is_even(i):
    """
    Assumes i is a positive int
    Returns True if i is even, otherwise False
    """
    if i % 2 == 0:
        return True
    else:
        return False
```

---

# How to Make a Function

## 3. Can you make it cleaner?

Notice that the expression `i % 2 == 0` *already* evaluates to a boolean (`True` or `False`). We can return it directly!

```python
def is_even(i):
    """
    Assumes i is a positive int
    Returns True if i is even, otherwise False
    """
    return i % 2 == 0
```

> Tip: Returning a boolean expression directly is shorter, cleaner, and less error-prone than wrapping it in an `if-else` block.

---

# How to Invoke a Function

Defining a function only creates it in memory. To run it, invoke (call) it by writing its name followed by parentheses containing the actual arguments:

```python
def is_even(i):
    """
    Assumes i is a positive int
    Returns True if i is even, otherwise False
    """
    return i % 2 == 0

# Invoking the function with actual arguments:
print(is_even(4))   # Output: True
print(is_even(7))   # Output: False

result = is_even(10)
print(result)       # Output: True
```

---

# What Happens When You Invoke a Function

When Python evaluates a function call like `is_even(4)`:

- Replace formal parameters with actual arguments

The formal parameter `i` is bound to the actual argument value `4` inside a new function scope (`i = 4`).

- Execute the body

Control flow jumps into the function body and runs the statements line by line (`4 % 2 == 0` $\rightarrow$ `0 == 0` $\rightarrow$ `True`).

- Return the result to the caller

When `return` is reached, the function exits and the expression `is_even(4)` is replaced by the returned value (`True`).

<div class="mx-auto mt-4">

```mermaid {scale: 0.78}
flowchart LR
    Call["Call: is_even(4)"] --> Bind["1. Bind parameter<br/>i = 4"]
    Bind --> Exec["2. Execute body<br/>return 4 % 2 == 0"]
    Exec --> Ret["3. Return value<br/>True replaces is_even(4)"]
```

</div>

---

## Exercise

Write code that satisfies the following specs:

```python
def div_by(n, d):
    """ 
    n and d are ints > 0
    Returns True if d divides n evenly and False otherwise
    """
```

### Example Test Cases

```python
print(div_by(10, 3))    # prints False
print(div_by(195, 13))  # prints True
```

---
layout: section
---

# Zooming Out

How Functions Fit Into Program Scope

---

# Zooming Out (No Functions)

Without functions, every variable and calculation lives directly in the *program scope*:

```python
a = 3
b = 4
c = a + b
```

| Variable in Program Scope | Value |
|---|---|
| `a` | `3` |
| `b` | `4` |
| `c` | `7` |

---

# Zooming Out (With a Function)

When Python sees `def`, it creates a *function object* (our black box) in the program scope without running the body yet:

```python {1-3|5-7}
def is_even(i):
    print("inside is_even")
    return i % 2 == 0

a = is_even(3)
b = is_even(10)
c = is_even(123456)
```

- Lines 1–3

This defines the black box (`is_even` is stored in Program Scope as a function object).

- Lines 5–7

This tells the black box to do something by calling it with different inputs.

---

# Zooming Out (Tracing Function Calls)

Each function call runs the black box and replaces the call expression with its returned value:

```python
def is_even(i):
    print("inside is_even")
    return i % 2 == 0

a = is_even(3)        # 1st call -> returns False
b = is_even(10)       # 2nd call -> returns True
c = is_even(123456)   # 3rd call -> returns True
```

| Step | Expression Evaluated | Variable in Program Scope | Value |
|---|---|---|---|
| `def` | Function defined | `is_even` | `<function object>` |
| Call 1 | `is_even(3)` | `a` | `False` |
| Call 2 | `is_even(10)` | `b` | `True` |
| Call 3 | `is_even(123456)` | `c` | `True` |

---

# Inserting Functions in Code

- Remember how expressions are replaced with their evaluated value?

A function call is an expression too - the *entire function call* is replaced with its return value

```python
print("Numbers between 1 and 10: even or odd")

for i in range(1, 10):
    if is_even(i):
        print(i, "even")
    else:
        print(i, "odd")
```

> Because `is_even(i)` evaluates to `True` or `False`, we can place it directly inside an `if` condition.

---
layout: section
---

# Solving a Problem Step-by-Step

Designing, Testing, and Debugging a Function

---

# Another Example: `sum_odd`

Suppose we want to add all the odd integers between (and including) `a` and `b`.

- What is the input?

Values for `a` and `b`.

- What is the output?

The `sum_of_odds`.

```python
def sum_odd(a, b):
    # your code here
    return sum_of_odds
```

---

# Paper First

Start with a simple example on paper and systematically solve it before typing code.

- Simple test case: `a = 2` and `b = 4`

Numbers from `2` to `4`: `2, 3, 4` $\rightarrow$ `sum_of_odds` should be `3`.

- More complex test case: `a = 2` and `b = 7`

Numbers from `2` to `7`: `2, 3, 4, 5, 6, 7` $\rightarrow$ odd numbers are `3 + 5 + 7`, so `sum_of_odds` should be `15`.

```python
def sum_odd(a, b):
    # your code here
    return sum_of_odds
```

---

# Solve a Simpler Problem First

Start by looking at each number between (and including) `a` and `b`.

- What is a similar problem that is easier and that you already know how to do?

Add *all* numbers between (and including) `a` and `b` first!

- Choose the big-picture structure

We need to repeat an action over a sequence of numbers - it's a loop (`for` or `while`, your choice).

---
layout: two-cols-header
---

# Write the Loop (Adding All Numbers)

::left::

## `for` Loop

```python
def sum_odd(a, b):
    for i in range(a, b):
        # do something
    return sum_of_odds
```

::right::

## `while` Loop

```python
def sum_odd(a, b):
    i = a
    while i <= b:
        # do something
        i += 1
    return sum_of_odds
```

---
layout: two-cols-header
---

# Do the Summing & Initialize the Sum

::left::

## `for` Loop

```python {2,4}
def sum_odd(a, b):
    sum_of_odds = 0
    for i in range(a, b):
        sum_of_odds += i
    return sum_of_odds
```

::right::

## `while` Loop

```python {2,5}
def sum_odd(a, b):
    sum_of_odds = 0
    i = a
    while i <= b:
        sum_of_odds += i
        i += 1
    return sum_of_odds
```

---
layout: two-cols-header
---

# Test! Weird Results...

For `a = 2` and `b = 4`, the sum of *all* numbers (`2 + 3 + 4`) should be `9`:

::left::

## `for` Loop

```python
def sum_odd(a, b):
    sum_of_odds = 0
    for i in range(a, b):
        sum_of_odds += i
    return sum_of_odds

print(sum_odd(2, 4))  # Output: 5 (?)
```

::right::

## `while` Loop

```python
def sum_odd(a, b):
    sum_of_odds = 0
    i = a
    while i <= b:
        sum_of_odds += i
        i += 1
    return sum_of_odds

print(sum_odd(2, 4))  # Output: 9
```

---
layout: two-cols-header
---

# Debug! Add `print` Statements

Add `print(i, sum_of_odds)` inside the loop to see what `i` and `sum_of_odds` are at each step:

::left::

## `for` Loop

```python {5}
def sum_odd(a, b):
    sum_of_odds = 0
    for i in range(a, b):
        sum_of_odds += i
        print(i, sum_of_odds)
    return sum_of_odds

print(sum_odd(2, 4))
# Prints:
# 2 2
# 3 5
# 5  <-- stopped before 4!
```

::right::

## `while` Loop

```python {6}
def sum_odd(a, b):
    sum_of_odds = 0
    i = a
    while i <= b:
        sum_of_odds += i
        print(i, sum_of_odds)
        i += 1
    return sum_of_odds

print(sum_odd(2, 4))
# Prints:
# 2 2
# 3 5
# 4 9
# 9
```

---
layout: two-cols-header
---

# Fix `for` Loop End Index

`range(a, b)` stops at `b - 1`. Use `range(a, b + 1)` to include `b`:

::left::

## `for` Loop

```python {3}
def sum_odd(a, b):
    sum_of_odds = 0
    for i in range(a, b + 1):
        sum_of_odds += i
        print(i, sum_of_odds)
    return sum_of_odds

print(sum_odd(2, 4))  # Output: 9
```

::right::

## `while` Loop

```python
def sum_odd(a, b):
    sum_of_odds = 0
    i = a
    while i <= b:
        sum_of_odds += i
        print(i, sum_of_odds)
        i += 1
    return sum_of_odds

print(sum_odd(2, 4))  # Output: 9
```

---
layout: two-cols-header
---

# Add in the Odd Part!

Now that summing all numbers works, add `if i % 2 == 1:` to only add odd numbers:

::left::

## `for` Loop

```python {4-5}
def sum_odd(a, b):
    sum_of_odds = 0
    for i in range(a, b + 1):
        if i % 2 == 1:
            sum_of_odds += i
    return sum_of_odds

print(sum_odd(2, 4))  # Output: 3
print(sum_odd(2, 7))  # Output: 15
```

::right::

## `while` Loop

```python {5-6}
def sum_odd(a, b):
    sum_of_odds = 0
    i = a
    while i <= b:
        if i % 2 == 1:
            sum_of_odds += i
        i += 1
    return sum_of_odds

print(sum_odd(2, 4))  # Output: 3
print(sum_odd(2, 7))  # Output: 15
```

---
layout: center
---

# Big Ideas for Problem Solving

> **Solve a simpler problem first.** Add functionality to the code later.

> **Test code often.** Use `print` statements (or *Python Tutor* / Thonny's debugger) to debug.

---

## Exercise 2

Write code that satisfies the following specs:

```python
def is_palindrome(s):
    """
    s is a string
    Returns True if s is a palindrome and False otherwise
    """
```

### Example Test Cases

```python
print(is_palindrome("222"))   # returns True
print(is_palindrome("2222"))  # returns True
print(is_palindrome("abc"))   # returns False
```

