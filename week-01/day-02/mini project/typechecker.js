// Variable of eeach type
const myString = "Lucas";
const myNumber = 42;
const myBoolean = true;
const myNull = null;
const myUndefined = undefined;
const myArray = [1, 2, 3];
const myObject = {};

//Store in array for easier processing
const values = [
    myString,
    myNumber,
    myBoolean,
    myNull,
    myUndefined,
    myArray,
    myObject,
];

// Check type and truthines
values.forEach(value =>{
    const type = typeof value;
    const truthiness = value ? "truthy" : "falsy";

    console.log(`${JSON.stringify(value)} → type: ${type} → ${truthiness}`);
});

console.log("\n=== COERCION SURPRISES ===");

// 1. String concatenation
console.log(`"5" + 5 = ${"5" + 5}`);
// The + operator sees a string, so it converts 5 to a string and joins them.

// 2. Number conversion with subtraction
console.log(`"5" - 5 = ${"5" - 5}`);
// The - operator only works with numbers, so "5" is converted to 5.

// 3. Null conversion
console.log(`null + 1 = ${null + 1}`);
// null becomes 0 in numeric operations, so 0 + 1 = 1.
