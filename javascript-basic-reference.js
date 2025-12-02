/**
 * JAVASCRIPT BASIC REFERENCE GUIDE
 * A comprehensive reference of JavaScript fundamentals **/

// ============================================================================
// SECTION 1: VARIABLES AND CONSTANTS
// ============================================================================

// Variable Declaration
// --------------------
var oldStyle = "Function-scoped (avoid in modern JS)"; // ES5 - avoid
let modernVariable = "Block-scoped, can be reassigned"; // ES6+ - recommended
const constantValue = "Block-scoped, cannot be reassigned"; // ES6+ - use for constants

// Variable Naming Conventions
// ---------------------------
let camelCaseVariable = "standard naming for variables"; // Most common
const UPPER_SNAKE_CASE = "for constants"; // Constants
let _privateVariable = "convention for private/internal"; // Private convention
let $jQueryVariable = "often used with jQuery"; // jQuery convention

// Multiple Variable Declaration
// -----------------------------
let firstName = "John",
    lastName = "Doe",
    age = 30;

// Variable Reassignment
// ---------------------
let counter = 0;
counter = 1; // Valid with 'let'
counter += 1; // Increment
counter++; // Post-increment
++counter; // Pre-increment

// const cannot be reassigned
const PI = 3.14159;
// PI = 3.14; // ERROR: Assignment to constant variable

// ============================================================================
// SECTION 2: DATA TYPES
// ============================================================================

// Primitive Data Types (7 types)
// ------------------------------

// 1. String - Text data
let stringSingle = 'Single quotes';
let stringDouble = "Double quotes";
let stringBackticks = `Template literals ${stringSingle}`; // ES6+

// 2. Number - Integer or floating point
let integer = 42;
let float = 3.14;
let scientific = 5e3; // 5000
let negative = -10;

// 3. Boolean - true or false
let isTrue = true;
let isFalse = false;

// 4. Undefined - declared but not assigned
let notAssigned; // undefined

// 5. Null - intentional absence of value
let emptyValue = null;

// 6. Symbol - unique identifier (ES6+)
let uniqueId = Symbol("id");

// 7. BigInt - large integers (ES2020+)
let bigNumber = 9007199254740991n;

// Complex/Reference Data Types
// ----------------------------

// Array - Ordered collection
let emptyArray = [];
let numberArray = [1, 2, 3, 4, 5];
let mixedArray = [1, "two", true, null, { key: "value" }];
let nestedArray = [[1, 2], [3, 4]];

// Object - Unordered key-value pairs
let emptyObject = {};
let person = {
    name: "Alice",
    age: 30,
    isStudent: false,
    hobbies: ["reading", "coding"]
};

// Function
function greet(name) {
    return `Hello, ${name}!`;
}

// Date
let currentDate = new Date();

// Regular Expression
let regex = /pattern/gi;

// ============================================================================
// SECTION 3: OPERATORS
// ============================================================================

// Arithmetic Operators
// --------------------
let sum = 10 + 5;      // 15
let difference = 10 - 5; // 5
let product = 10 * 5;  // 50
let quotient = 10 / 5; // 2
let remainder = 10 % 3; // 1
let exponent = 2 ** 3; // 8 (ES2016+)

// Assignment Operators
// --------------------
let x = 10;
x += 5;  // x = x + 5 → 15
x -= 3;  // x = x - 3 → 12
x *= 2;  // x = x * 2 → 24
x /= 4;  // x = x / 4 → 6
x %= 4;  // x = x % 4 → 2
x **= 2; // x = x ** 2 → 4

// Comparison Operators
// --------------------
// Loose equality (type coercion)
5 == "5";   // true
5 != "5";   // false

// Strict equality (no type coercion) - USE THESE!
5 === "5";  // false
5 !== "5";  // true

// Relational operators
10 > 5;     // true
10 < 5;     // false
10 >= 10;   // true
5 <= 10;    // true

// Logical Operators
// -----------------
true && false;  // AND: false (both must be true)
true || false;  // OR: true (at least one true)
!true;          // NOT: false (inverts boolean)

// Ternary Operator (Conditional Operator)
// ---------------------------------------
let canVote = age >= 18 ? "Yes" : "No"; // If true "Yes", else "No"

// Type Operators
// --------------
typeof "hello";         // "string"
typeof 42;             // "number"
typeof true;           // "boolean"
typeof undefined;      // "undefined"
typeof null;           // "object" (JavaScript quirk!)
typeof [];             // "object"
typeof {};             // "object"
typeof function(){};   // "function"
typeof Symbol();       // "symbol"

// Nullish Coalescing Operator (ES2020)
// ------------------------------------
let value = null ?? "default"; // "default" (only null/undefined)
let zero = 0 ?? "default";     // 0 (0 is not nullish)

// Optional Chaining Operator (ES2020)
// -----------------------------------
let user = { profile: { name: "John" } };
let userName = user?.profile?.name; // "John"
let userAge = user?.profile?.age;   // undefined (no error)

// ============================================================================
// SECTION 4: CONDITIONAL STATEMENTS
// ============================================================================

// if Statement
// ------------
let temperature = 25;
if (temperature > 30) {
    console.log("It's hot outside!");
}

// if-else Statement
// -----------------
if (temperature > 30) {
    console.log("It's hot!");
} else {
    console.log("It's not hot.");
}

// if-else if-else Chain
// ---------------------
let score = 85;
let grade;

if (score >= 90) {
    grade = "A";
} else if (score >= 80) {
    grade = "B";
} else if (score >= 70) {
    grade = "C";
} else if (score >= 60) {
    grade = "D";
} else {
    grade = "F";
}

// Switch Statement
// ----------------
let dayNumber = 3;
let dayName;

switch(dayNumber) {
    case 1:
        dayName = "Monday";
        break;
    case 2:
        dayName = "Tuesday";
        break;
    case 3:
        dayName = "Wednesday";
        break;
    case 4:
        dayName = "Thursday";
        break;
    case 5:
        dayName = "Friday";
        break;
    case 6:
        dayName = "Saturday";
        break;
    case 7:
        dayName = "Sunday";
        break;
    default:
        dayName = "Invalid day";
}

// Conditional (Ternary) Operator
// ------------------------------
let isAdult = age >= 18 ? "Adult" : "Minor";

// Nested Conditionals
// -------------------
let isLoggedIn = true;
let userRole = "admin";

if (isLoggedIn) {
    if (userRole === "admin") {
        console.log("Admin dashboard");
    } else if (userRole === "editor") {
        console.log("Editor panel");
    } else {
        console.log("User dashboard");
    }
} else {
    console.log("Please log in");
}

// ============================================================================
// SECTION 5: TRUTHY & FALSY VALUES
// ============================================================================

// Falsy Values (6 values that evaluate to false):
// false, 0, "" (empty string), null, undefined, NaN

// Truthy Values (everything else):
// true, 1, "hello", [], {}, function(){}, "0", "false"

// Examples:
if (0) { /* Won't execute */ }
if ("hello") { /* Will execute */ }
if ([]) { /* Will execute */ }
if ({}) { /* Will execute */ }

// Short-circuit Evaluation
let username = null;
let displayName = username || "Guest"; // "Guest"

let config = { timeout: 0 };
let timeout = config.timeout || 3000; // 3000 (0 is falsy)
let betterTimeout = config.timeout ?? 3000; // 0 (0 is not nullish)

// ============================================================================
// SECTION 6: TYPE CONVERSION & COERCION
// ============================================================================

// Explicit Type Conversion
// ------------------------
let stringToNumber = Number("123");     // 123
let stringToInt = parseInt("123.45");   // 123
let stringToFloat = parseFloat("123.45"); // 123.45

let numberToString = String(123);       // "123"
let boolToString = String(true);        // "true"

let boolToNumber = Number(true);        // 1
let boolToNumber2 = Number(false);      // 0

// Implicit Type Coercion
// ----------------------
"5" + 3;        // "53" (string concatenation)
"5" - 3;        // 2 (numeric subtraction)
"5" * "2";      // 10 (numeric multiplication)
"hello" - 1;    // NaN (Not a Number)

// Boolean Context Coercion
if ("hello") { /* true */ }
if (0) { /* false */ }
if ("") { /* false */ }

// ============================================================================
// SECTION 7: COMMON PATTERNS & BEST PRACTICES
// ============================================================================

// 1. Always use strict equality (=== and !==)
"5" == 5;   // true (avoid!)
"5" === 5;  // false (use this!)

// 2. Use const by default, let only when reassigning
const userEmail = "john@example.com"; // Good
let loginAttempts = 0; // Good (will change)

// 3. Use template literals for string concatenation
let name = "John";
let greeting = `Hello, ${name}!`; // Good
let oldGreeting = "Hello, " + name + "!"; // Avoid

// 4. Check array/object existence before accessing
let items = [];
if (items && items.length > 0) {
    // Safe to access
}

// 5. Use default parameters
function sayHello(name = "Guest") {
    return `Hello, ${name}`;
}

// 6. Guard clauses for cleaner code
function processOrder(order) {
    if (!order) return "No order provided";
    if (!order.items || order.items.length === 0) return "Empty order";
    
    // Main logic here
    return "Order processed";
}

// ============================================================================
// END OF BASIC REFERENCE
// ============================================================================
