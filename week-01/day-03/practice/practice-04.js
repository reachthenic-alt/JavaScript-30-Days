// Block 1: Modulus use cases
console.log("====MODULUS====");
console.log(10 % 2);
console.log(7 % 2);
console.log(15 % 4);

// Block 2: Short circuit
console.log("====SHORT CIRCUIT====");
const user = null;
const displayName = user || "Guest";
console.log(displayName);

const config = null;
const timeout = config ?? 3000;
console.log(timeout);

// Block 3: Conditionals
console.log("====CONDITIONALS====");
const temperature = 35;

if (temperature > 40){
    console.log("Extremely hot");
}else if(temperature > 30){
    console.log("Hot");
}else if(temperature > 20){
    console.log("Warm");
}else{
    console.log("Cool");
}

// Block 4: Ternary
console.log("====TERNARY====");
const isLoggedin = true;
const message = isLoggedin ? "Welcome back" : "Please Log in";
console.log(message);