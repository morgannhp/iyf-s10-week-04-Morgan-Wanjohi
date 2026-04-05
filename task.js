// ============================================
// THIS FILE CONTAINS ALL TASKS:
// - Task 7.1: Variables
// - Task 7.2: Data Types & Operators
// - Task 7.3: Functions
// - Task 7.4: Control Flow
// - Task 8.1: Arrays
// - Task 8.2: Objects
// - Task 8.3: Array of Objects
// ============================================

console.log('%c WEEK 4: Lesson 7: JavaScript Basics, Arrays, Objects and Data Manipulation ', 'color: #4ec9b0; font-size: 18px; font-weight: bold;');
console.log('%cAll tasks are included in this single file!', 'color: #569cd6; font-size: 14px;');

// ============================================
// TASK 7.1: JavaScript Setup & Variables
// ============================================

console.log('\n%c' + '='.repeat(60), 'color: #ffa500;');
console.log('%c📦 TASK 7.1: JavaScript Setup & Variables', 'color: #ffa500; font-weight: bold;');
console.log('%c' + '='.repeat(60), 'color: #ffa500;');

// Variable declarations
let name = "Maisori Kitayama";
let age = 25;
const birthYear = 1999;

// typeof operator examples
console.log('\n--- typeof Operator Examples ---');
console.log(`typeof name (${name}):`, typeof name);
console.log(`typeof age (${age}):`, typeof age);
console.log(`typeof true:`, typeof true);
console.log(`typeof 42:`, typeof 42);
console.log(`typeof "hello":`, typeof "hello");
console.log(`typeof undefined:`, typeof undefined);
console.log(`typeof null:`, typeof null);

// let vs const demonstration
console.log('\n--- let vs const ---');
let score = 100;
console.log(`Original score: ${score}`);
score = 150;
console.log(`Score after reassignment: ${score} (✅ Works with let!)`);

const PI = 3.14159;
console.log(`PI constant: ${PI}`);
console.log(`Note: const cannot be reassigned - PI = 3 would cause error`);

// Exercise: Variable Practice
console.log('\n--- Variable Practice Exercise ---');
const myName = "Maisori Kitayama";
const myAge = 25;
const isStudent = true;
const favoriteColors = ["blue", "green", "purple", "orange"];
const todaysDate = new Date();

console.log(`📛 My name: ${myName} (${typeof myName})`);
console.log(`🎂 My age: ${myAge} (${typeof myAge})`);
console.log(`📚 Am I a student? ${isStudent} (${typeof isStudent})`);
console.log(`🎨 My favorite colors: ${favoriteColors.join(", ")} (${typeof favoriteColors})`);
console.log(`📅 Today's date: ${todaysDate.toDateString()} (${typeof todaysDate})`);

// ============================================
// TASK 7.2: Data Types & Operators
// ============================================

console.log('\n%c' + '='.repeat(60), 'color: #ffa500;');
console.log('%c🔢 TASK 7.2: Data Types & Operators', 'color: #ffa500; font-weight: bold;');
console.log('%c' + '='.repeat(60), 'color: #ffa500;');

// Exercise 1: Number Operations
console.log('\n--- Number Operations ---');
let a = 10;
let b = 3;

console.log(`${a} + ${b} = ${a + b} (Addition)`);
console.log(`${a} - ${b} = ${a - b} (Subtraction)`);
console.log(`${a} * ${b} = ${a * b} (Multiplication)`);
console.log(`${a} / ${b} = ${a / b} (Division)`);
console.log(`${a} % ${b} = ${a % b} (Modulus - Remainder)`);
console.log(`${a} ** ${b} = ${a ** b} (Exponentiation)`);

// Increment/Decrement
let count = 0;
console.log(`\nInitial count: ${count}`);
count++;
console.log(`After count++: ${count}`);
count--;
console.log(`After count--: ${count}`);

// Exercise 2: String Operations
console.log('\n--- String Operations ---');
let firstName = "John";
let lastName = "Doe";

// Concatenation
let fullName = firstName + " " + lastName;
console.log(`Concatenation: "${fullName}"`);

// Template literals
let greeting = `Hello, ${firstName}!`;
let message = `Your name has ${firstName.length} characters.`;
console.log(greeting);
console.log(message);

// String methods
console.log(`UPPERCASE: ${fullName.toUpperCase()}`);
console.log(`lowercase: ${fullName.toLowerCase()}`);
console.log(`First character: ${firstName.charAt(0)}`);
console.log(`Includes "John"? ${fullName.includes("John")}`);

// Exercise 3: Comparison & Logical Operators
console.log('\n--- Comparison & Logical Operators ---');
console.log(`5 > 3: ${5 > 3}`);
console.log(`5 < 3: ${5 < 3}`);
console.log(`5 === 5: ${5 === 5} (strict equality)`);
console.log(`5 == "5": ${5 == "5"} (loose equality - AVOID!)`);
console.log(`5 !== 3: ${5 !== 3}`);
console.log(`true && true: ${true && true} (AND)`);
console.log(`true || false: ${true || false} (OR)`);
console.log(`!true: ${!true} (NOT)`);

// Challenge: Age calculations
console.log('\n--- Age Challenge ---');
const currentYear = new Date().getFullYear();
const myBirthYear = 1999;
const myCurrentAge = currentYear - myBirthYear;

console.log(`Current age: ${myCurrentAge} years`);
console.log(`Age in days: ${myCurrentAge * 365} days`);
console.log(`Age in hours: ${myCurrentAge * 365 * 24} hours`);
console.log(`Year you'll turn 100: ${myBirthYear + 100}`);

// ============================================
// TASK 7.3: Functions 
// ============================================

console.log('\n%c' + '='.repeat(60), 'color: #ffa500;');
console.log('%c⚙️ TASK 7.3: Functions', 'color: #ffa500; font-weight: bold;');
console.log('%c' + '='.repeat(60), 'color: #ffa500;');

// Function declaration
function greet(name) {
    return `Hello, ${name}!`;
}

// Function expression
const addFunc = function(a, b) {
    return a + b;
};

// Arrow function
const multiplyFunc = (a, b) => a * b;

// Arrow function with body
const divideFunc = (a, b) => {
    if (b === 0) {
        return "Cannot divide by zero";
    }
    return a / b;
};

console.log('\n--- Function Types ---');
console.log(`Function declaration: ${greet("Alice")}`);
console.log(`Function expression: ${addFunc(5, 3)}`);
console.log(`Arrow function: ${multiplyFunc(4, 5)}`);
console.log(`Arrow with body: ${divideFunc(10, 2)}`);

// Exercise 2: Build Functions
console.log('\n--- Custom Functions ---');

function calculateArea(width, height) {
    return width * height;
}

function celsiusToFahrenheit(celsius) {
    return (celsius * 9/5) + 32;
}

function isEven(number) {
    return number % 2 === 0;
}

function getInitials(fullName) {
    return fullName.split(' ').map(word => word[0].toUpperCase()).join('');
}

function reverseString(str) {
    return str.split('').reverse().join('');
}

console.log(`Area of 5x3: ${calculateArea(5, 3)}`);
console.log(`25°C to F: ${celsiusToFahrenheit(25)}°F`);
console.log(`Is 7 even? ${isEven(7)}`);
console.log(`Initials of "John Doe": ${getInitials("John Doe")}`);
console.log(`Reverse of "hello": ${reverseString("hello")}`);

// Exercise 3: Default Parameters
console.log('\n--- Default Parameters ---');

function greetWithDefault(name = "Guest", greeting = "Hello") {
    return `${greeting}, ${name}!`;
}

console.log(greetWithDefault());
console.log(greetWithDefault("Alice"));
console.log(greetWithDefault("Bob", "Hi"));

// calculateTip function
function calculateTip(bill, tipPercent = 15) {
    return (bill * tipPercent) / 100;
}

console.log(`Tip on $50 (15%): $${calculateTip(50)}`);
console.log(`Tip on $50 (20%): $${calculateTip(50, 20)}`);

// ============================================
// TASK 7.4: Control Flow 
// ============================================

console.log('\n%c' + '='.repeat(60), 'color: #ffa500;');
console.log('%c🔄 TASK 7.4: Control Flow', 'color: #ffa500; font-weight: bold;');
console.log('%c' + '='.repeat(60), 'color: #ffa500;');

// If/Else Statements
console.log('\n--- Grade Calculator ---');
function getGrade(score) {
    if (score >= 90) return "A";
    if (score >= 80) return "B";
    if (score >= 70) return "C";
    if (score >= 60) return "D";
    return "F";
}

console.log(`Score 95: ${getGrade(95)}`);
console.log(`Score 85: ${getGrade(85)}`);
console.log(`Score 75: ${getGrade(75)}`);

// Switch Statements
console.log('\n--- Day of Week ---');
function getDayName(dayNumber) {
    switch (dayNumber) {
        case 0: return "Sunday";
        case 1: return "Monday";
        case 2: return "Tuesday";
        case 3: return "Wednesday";
        case 4: return "Thursday";
        case 5: return "Friday";
        case 6: return "Saturday";
        default: return "Invalid day";
    }
}

console.log(`Day 0: ${getDayName(0)}`);
console.log(`Day 3: ${getDayName(3)}`);

// Loops
console.log('\n--- Loop Examples ---');
console.log("For loop 0-4:");
for (let i = 0; i < 5; i++) {
    console.log(`  ${i}`);
}

console.log("While loop:");
let counter = 0;
while (counter < 5) {
    console.log(`  ${counter}`);
    counter++;
}

console.log("For...of with colors:");
const colors = ["red", "green", "blue"];
for (const color of colors) {
    console.log(`  ${color}`);
}

// Build Programs
console.log('\n--- FizzBuzz (1-20) ---');
for (let i = 1; i <= 20; i++) {
    if (i % 15 === 0) console.log(`  ${i}: FizzBuzz`);
    else if (i % 3 === 0) console.log(`  ${i}: Fizz`);
    else if (i % 5 === 0) console.log(`  ${i}: Buzz`);
    else console.log(`  ${i}: ${i}`);
}

console.log('\n--- Triangle of Stars ---');
for (let i = 1; i <= 5; i++) {
    console.log(`  ${'*'.repeat(i)}`);
}



// ============================================
// TASK 8.1: Arrays
// ============================================

console.log('\n%c' + '='.repeat(60), 'color: #ffa500;');
console.log('%c📊 TASK 8.1: Arrays', 'color: #ffa500; font-weight: bold;');
console.log('%c' + '='.repeat(60), 'color: #ffa500;');

// Array Basics
const fruits = ["apple", "banana", "orange"];
const numbersArr = [1, 2, 3, 4, 5];

console.log('\n--- Array Basics ---');
console.log(`Fruits: ${fruits}`);
console.log(`First fruit: ${fruits[0]}`);
console.log(`Array length: ${fruits.length}`);

// Modifying arrays
fruits.push("grape");
console.log(`After push: ${fruits}`);
fruits.pop();
console.log(`After pop: ${fruits}`);

// Array Methods
console.log('\n--- Array Methods ---');
const nums = [1, 2, 3, 4, 5];

const doubledNums = nums.map(n => n * 2);
console.log(`map (double): ${doubledNums}`);

const evenNums = nums.filter(n => n % 2 === 0);
console.log(`filter (even): ${evenNums}`);

const sumNums = nums.reduce((total, n) => total + n, 0);
console.log(`reduce (sum): ${sumNums}`);

const found = nums.find(n => n > 3);
console.log(`find (first > 3): ${found}`);

// Build Exercises
console.log('\n--- Array Practice ---');
const mixedNumbers = [5, -2, 10, -8, 3, 15, -1];

console.log(`Original: ${mixedNumbers}`);
console.log(`Doubled: ${mixedNumbers.map(n => n * 2)}`);
console.log(`Positive only: ${mixedNumbers.filter(n => n >= 0)}`);
console.log(`First > 10: ${mixedNumbers.find(n => n > 10)}`);
console.log(`Product: ${mixedNumbers.reduce((p, n) => p * n, 1)}`);

// ============================================
// TASK 8.2: Objects 
// ============================================

console.log('\n%c' + '='.repeat(60), 'color: #ffa500;');
console.log('%c📦 TASK 8.2: Objects', 'color: #ffa500; font-weight: bold;');
console.log('%c' + '='.repeat(60), 'color: #ffa500;');

// Object Basics
const personObj = {
    firstName: "John",
    lastName: "Doe",
    age: 30,
    hobbies: ["reading", "coding"],
    address: { city: "New York", country: "USA" }
};

console.log('\n--- Object Basics ---');
console.log(`Name: ${personObj.firstName} ${personObj.lastName}`);
console.log(`City: ${personObj.address.city}`);

// Modifying properties
personObj.age = 31;
personObj.email = "john@example.com";
console.log(`Updated age: ${personObj.age}`);
console.log(`New email: ${personObj.email}`);

// Object Methods
const calculatorObj = {
    add(a, b) { return a + b; },
    subtract(a, b) { return a - b; },
    multiply: (a, b) => a * b
};

console.log('\n--- Object Methods ---');
console.log(`Add: ${calculatorObj.add(10, 5)}`);
console.log(`Subtract: ${calculatorObj.subtract(10, 5)}`);

// Object Iteration
const scoresObj = { math: 95, english: 88, science: 92 };
console.log('\n--- Object Iteration ---');
console.log(`Keys: ${Object.keys(scoresObj)}`);
console.log(`Values: ${Object.values(scoresObj)}`);

for (const [subject, score] of Object.entries(scoresObj)) {
    console.log(`  ${subject}: ${score}`);
}

// ============================================
// TASK 8.3: Array of Objects
// ============================================

console.log('\n%c' + '='.repeat(60), 'color: #ffa500;');
console.log('%c📚 TASK 8.3: Array of Objects', 'color: #ffa500; font-weight: bold;');
console.log('%c' + '='.repeat(60), 'color: #ffa500;');

const students = [
    { name: "Alice", age: 22, grade: 85, major: "CS" },
    { name: "Bob", age: 20, grade: 72, major: "Math" },
    { name: "Charlie", age: 23, grade: 90, major: "CS" },
    { name: "Diana", age: 21, grade: 88, major: "Physics" },
    { name: "Eve", age: 22, grade: 95, major: "CS" }
];

console.log('\n--- Student Data ---');
console.table(students);

// 1. Get all student names
const names = students.map(s => s.name);
console.log(`\n1. All names: ${names.join(", ")}`);

// 2. Get students with grade > 80
const highAchievers = students.filter(s => s.grade > 80);
console.log(`2. High achievers: ${highAchievers.map(s => s.name).join(", ")}`);

// 3. Find student named "Charlie"
const charlie = students.find(s => s.name === "Charlie");
console.log(`3. Found Charlie:`, charlie);

// 4. Calculate average grade
const avgGrade = students.reduce((sum, s) => sum + s.grade, 0) / students.length;
console.log(`4. Average grade: ${avgGrade.toFixed(2)}`);

// 5. Get CS majors only
const csMajors = students.filter(s => s.major === "CS");
console.log(`5. CS majors: ${csMajors.map(s => s.name).join(", ")}`);

// 6. Sort by grade (highest first)
const sortedByGrade = [...students].sort((a, b) => b.grade - a.grade);
console.log(`6. Sorted by grade:`, sortedByGrade.map(s => `${s.name}:${s.grade}`).join(", "));

// 7. Check if any student has grade > 90
const hasTopStudent = students.some(s => s.grade > 90);
console.log(`7. Any > 90? ${hasTopStudent}`);

// 8. Check if all students are passing (grade >= 60)
const allPassing = students.every(s => s.grade >= 60);
console.log(`8. All passing? ${allPassing}`);


// ============================================
// DAILY CHALLENGES ⭐
// ============================================

console.log('\n%c' + '='.repeat(60), 'color: #4ec9b0;');
console.log('%c⭐ DAILY CHALLENGES', 'color: #4ec9b0; font-weight: bold');
console.log('%c' + '='.repeat(60), 'color: #4ec9b0;');

// Day 1: FizzBuzz
console.log('\n--- DAY 1: FizzBuzz (1-30) ---');
for (let i = 1; i <= 30; i++) {
    if (i % 15 === 0) console.log(`  ${i}: FizzBuzz`);
    else if (i % 3 === 0) console.log(`  ${i}: Fizz`);
    else if (i % 5 === 0) console.log(`  ${i}: Buzz`);
    else console.log(`  ${i}: ${i}`);
}

// Day 2: Reverse String (3 approaches)
console.log('\n--- DAY 2: Reverse String ---');
function reverseLoop(str) {
    let reversed = "";
    for (let i = str.length - 1; i >= 0; i--) reversed += str[i];
    return reversed;
}
function reverseBuiltIn(str) { return str.split('').reverse().join(''); }
function reverseRecursive(str) {
    if (str === "") return "";
    return reverseRecursive(str.substr(1)) + str.charAt(0);
}

const testStr = "JavaScript";
console.log(`Original: "${testStr}"`);
console.log(`Loop method: "${reverseLoop(testStr)}"`);
console.log(`Built-in method: "${reverseBuiltIn(testStr)}"`);
console.log(`Recursive method: "${reverseRecursive(testStr)}"`);

// Day 3: Find Largest Number
console.log('\n--- DAY 3: Find Largest Number ---');
function findLargestLoop(arr) {
    let largest = arr[0];
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > largest) largest = arr[i];
    }
    return largest;
}
function findLargestReduce(arr) {
    return arr.reduce((max, curr) => curr > max ? curr : max, arr[0]);
}

const numArray = [3, 7, 2, 9, 5, 11, 4];
console.log(`Array: [${numArray}]`);
console.log(`Largest (loop): ${findLargestLoop(numArray)}`);
console.log(`Largest (reduce): ${findLargestReduce(numArray)}`);

// Day 4: Remove Duplicates
console.log('\n--- DAY 4: Remove Duplicates ---');
function removeDuplicatesSet(arr) { return [...new Set(arr)]; }
function removeDuplicatesFilter(arr) {
    return arr.filter((item, index) => arr.indexOf(item) === index);
}

const dupArray = [1, 2, 2, 3, 4, 4, 5, 1, 6];
console.log(`Original: [${dupArray}]`);
console.log(`Using Set: [${removeDuplicatesSet(dupArray)}]`);
console.log(`Using Filter: [${removeDuplicatesFilter(dupArray)}]`);

// Day 5: Palindrome Checker
console.log('\n--- DAY 5: Palindrome Checker ---');
function isPalindrome(str) {
    const cleaned = str.toLowerCase().replace(/[^a-z0-9]/g, '');
    const reversed = cleaned.split('').reverse().join('');
    return cleaned === reversed;
}

console.log(`"racecar" → ${isPalindrome("racecar")}`);
console.log(`"hello" → ${isPalindrome("hello")}`);
console.log(`"A man, a plan, a canal, Panama" → ${isPalindrome("A man, a plan, a canal, Panama")}`);

