// Block 1: Declare variables correctly
const firstName = "Lucas";
const lastName = "William";
let age = 19;
let isStudent = true;

//Block 2: String concatenation vs template literals
console.log("Hello, " + firstName + " " + lastName);
console.log('Hello, ${firstname} ${lastname}');

// Block 3: Check all types
console.log(typeof firstName);
console.log(typeof age);
console.log(typeof isStudent);
console.log(typeof null);

//Block 4: Coecion exploration
console.log("5" + 5);
console.log("5" - 5);
console.log(true + true);
console.log(false + "1");