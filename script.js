// ===============================Step 2: Arithmetic Operators// ===============================

// Two number variables
let a = 20;
let b = 6;

// Addition
console.log("Addition (a + b):", a + b);

// Subtraction
console.log("Subtraction (a - b):", a - b);

// Multiplication
console.log("Multiplication (a * b):", a * b);

// Division
console.log("Division (a / b):", a / b);

// Modulus (Remainder)
console.log("Modulus (a % b):", a % b);


// =============================== Step 3: Assignment Operators // ===============================

// Start with a number
let num = 10;

// = (assign)
console.log("Initial value:", num);

// += (add and assign)
num += 5;
console.log("After += 5:", num);

// -= (subtract and assign)
num -= 3;
console.log("After -= 3:", num);

// *= (multiply and assign)
num *= 2;
console.log("After *= 2:", num);

// /= (divide and assign)
num /= 4;
console.log("After /= 4:", num);


// =============================== Step 4: Comparison Operators // ===============================

// Two variables
let x = 10;
let y = "10";

// Equal to (==)
console.log("x == y :", x == y);      // true

// Strict equal to (===)
console.log("x === y :", x === y);    // false

// Not equal (!=)
console.log("x != y :", x != y);      // false

// Greater than (>)
console.log("x > y :", x > y);        // false

// Less than (<)
console.log("x < y :", x < y);        // false

// Greater than or equal to (>=)
console.log("x >= y :", x >= y);      // true

// Less than or equal to (<=)
console.log("x <= y :", x <= y);      // true


// =============================== Step 5: Expressions // ===============================

// Example 1: Total Price Expression
let price = 500;
let quantity = 3;

let totalPrice = price * quantity;
console.log("Total Price:", totalPrice);
// 500 × 3 = 1500


// Example 2: Final Score Expression
let marks1 = 75;
let marks2 = 80;
let marks3 = 85;

let finalScore = marks1 + marks2 + marks3;
console.log("Final Score:", finalScore);
// 75 + 80 + 85 = 240


// Example 3: Average Marks Expression
let averageMarks = finalScore / 3;
console.log("Average Marks:", averageMarks);
// 240 ÷ 3 = 80


// ===============================Step 6: Practice Task - Compare number & string // ===============================

// // Variables
// let num = 10;       // number
// let str = "10";     // string

// // Compare using ==
// console.log("num == str :", num == str);  
// // true
// // Observation: == sirf value check karta hai, type ignore hoti hai
// // number 10 aur string "10" value same hain, isliye true aaya

// // Compare using ===
// console.log("num === str :", num === str); 
// // false
// // Observation: === value + type dono check karta hai
// // number 10 aur string "10" type alag hain, isliye false aaya
