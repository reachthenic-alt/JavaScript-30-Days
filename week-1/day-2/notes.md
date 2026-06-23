Date: 23/June/2026

# Today I've learnt: 

## Know every data type in JavaScript
## Understand the difference between var, let, and const
## Understand what Type Coercion is and why JS does it
## Predict what JS will do before running your code
## Write clean, typed, commented code

1. **What is the difference between `null` and `undefined`?**
   `undefined` means a variable has been declared but has not been assigned a value, while `null` is a value that you intentionally assign to represent "no value" or "empty."

2. **Why always use `===` instead of `==`?**
   You should use `===` because it compares both value and data type without performing automatic type conversion, making your code more predictable and less prone to bugs.

3. **What are the 6 falsy values?**
   The six classic falsy values in JavaScript are `false`, `0`, `""` (empty string), `null`, `undefined`, and `NaN`.

4. **What is the difference between `let` and `const`?**
   Variables declared with `let` can be reassigned, while variables declared with `const` cannot be reassigned after their initial value is set.

5. **What does `NaN` mean and what type is it?**
   `NaN` stands for "Not a Number" and represents an invalid numerical result, but surprisingly its type is `"number"`.

6. **What will `"3" + 3 + 3` print? What about `3 + 3 + "3"`? Why?**
   `"3" + 3 + 3` prints `"333"` because the first string causes all subsequent `+` operations to perform string concatenation. `3 + 3 + "3"` prints `"63"` because JavaScript first adds the two numbers to get `6`, then concatenates the string `"3"` to produce `"63"`.
