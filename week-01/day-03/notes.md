Date: 23/June/2026

# Today I've learnt

## Master all JavaScript operators
## Write clean conditional logic with if, else if, else
## Use ternary operators for concise decisions
## Understand switch statements
## Think in truthy/falsy for real validation
## Handle edge cases before they become bugs

1. Arithmetic Operators

console.log(10 + 3);  // 13 — addition
console.log(10 - 3);  // 7  — subtraction
console.log(10 * 3);  // 30 — multiplication
console.log(10 / 3);  // 3.333... — division
console.log(10 % 3);  // 1  — modulus (remainder)
console.log(10 ** 3); // 1000 — exponentiation

2. Assignment Operators

let score = 10;
score += 5;   // score = score + 5 → 15
score -= 3;   // score = score - 3 → 12
score *= 2;   // score = score * 2 → 24
score /= 4;   // score = score / 4 → 6
score++;      // score = score + 1 → 7
score--;      // score = score - 1 → 6

3. Comparison Operators

console.log(5 > 3);    // true
console.log(5 < 3);    // false
console.log(5 >= 5);   // true
console.log(5 <= 4);   // false
console.log(5 === 5);  // true  ✅ always use this
console.log(5 !== 3);  // true  ✅ always use this

4. Logical Operators — Think In Conditions

// AND — both must be true
console.log(true && true);   // true
console.log(true && false);  // false

// OR — at least one must be true
console.log(true || false);  // true
console.log(false || false); // false

// NOT — flips the value
console.log(!true);   // false
console.log(!false);  // true
console.log(!0);      // true  — 0 is falsy, !falsy = true
console.log(!"");     // true  — "" is falsy
console.log(!"hi");   // false — "hi" is truthy

5. if/ else if/ else

const grade = 75;

if (grade >= 90) {
    console.log("A");
} else if (grade >= 80) {
    console.log("B");
} else if (grade >= 70) {
    console.log("C");
} else if (grade >= 60) {
    console.log("D");
} else {
    console.log("F");
}

# Q&A

1. **`||` (OR) checks if at least one value is true, while `??` (nullish coalescing) only uses the second value when the first value is `null` or `undefined`.**

2. **The `%` (modulus) operator returns the remainder after division, for example, `10 % 3` returns `1` because 10 divided by 3 leaves a remainder of 1.**

3. **A default case in a switch statement is needed to handle any value that does not match the listed cases, preventing unexpected results and providing a fallback action.**

4. **Short circuit evaluation means JavaScript stops checking conditions as soon as the final result is already known, such as using `user && user.name` to safely access a property only if the user exists.**

5. **`5 > 3 > 1` returns `false` because JavaScript evaluates it as `(5 > 3) > 1`, where `5 > 3` becomes `true`, and `true` is converted to `1`, making `1 > 1` false.**

6. **A ternary operator is a shorter way to write a simple `if/else` condition, while `if/else` is better for handling more complex logic with multiple statements.**
