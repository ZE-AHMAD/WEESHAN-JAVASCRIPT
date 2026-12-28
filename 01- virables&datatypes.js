
/*
==================================================
       JAVASCRIPT VARIABLES & DATA TYPES
==================================================
*/


// ==================================================
// 1. VARIABLES: var, let, const
// ==================================================

// var: can be reassigned and redeclared
var firstName = "Ali";
console.log(firstName);

var firstName = "Ahmed";
console.log(firstName);


// let: can be reassigned but cannot be redeclared
let userAge = 20;
console.log(userAge);

let studentScore = 100;
studentScore = 50;
console.log(studentScore);


// const: cannot be reassigned or redeclared
const userCountry = "Pakistan";
console.log(userCountry);


// ==================================================
// 2. CONST WITH OBJECTS
// ==================================================

const userProfile = {
    name: "Ali",
    age: 20
};

userProfile.age = 30;

console.log(userProfile);

// userProfile = {}; // Error: cannot reassign a const variable


// ==================================================
// 3. PRIMITIVE DATA TYPES
// ==================================================

// 1. Number
let productNumber = 10;
let productPrice = 99.99;
let roomTemperature = -5;

console.log(typeof productNumber);


// 2. String
let studentName = "Ali";
let studentCountry = "Pakistan";
let greetingMessage = "Hello World";

console.log(typeof studentName);


// 3. Boolean
let accountLoggedIn = true;
let accountAdmin = false;

console.log(typeof accountLoggedIn);


// 4. Undefined
let currentUsername;

console.log(currentUsername);
console.log(typeof currentUsername);


// 5. Null
let selectedProfile = null;

console.log(selectedProfile);
console.log(typeof selectedProfile);


// 6. Symbol
let uniqueIdentifier = Symbol("id");

console.log(typeof uniqueIdentifier);


// 7. BigInt
let largeNumber = 100n;

console.log(typeof largeNumber);


// ==================================================
// 4. NON-PRIMITIVE DATA TYPES
// ==================================================

// Object
const studentProfile = {
    name: "Zeeshan",
    age: 20,
    country: "Pakistan"
};

console.log(typeof studentProfile);


// Array
const programmingSkills = ["HTML", "CSS", "JavaScript"];

console.log(typeof programmingSkills);


// Function
function sayHello() {
    console.log("Hello");
}

console.log(typeof sayHello);


// ==================================================
// 5. TYPEOF OPERATOR
// ==================================================

console.log(typeof 100);          // number
console.log(typeof "Hello");      // string
console.log(typeof true);         // boolean
console.log(typeof undefined);    // undefined
console.log(typeof null);         // object (historical quirk)
console.log(typeof 100n);         // bigint


// ==================================================
// 6. DYNAMIC TYPING
// ==================================================

// JavaScript variables can hold different data types.

let dynamicValue = 100;
console.log(typeof dynamicValue);

dynamicValue = "Hello";
console.log(typeof dynamicValue);

dynamicValue = true;
console.log(typeof dynamicValue);


// ==================================================
// 7. TYPE CONVERSION
// ==================================================

let ageText = "20";

let convertedAge = Number(ageText);

console.log(convertedAge);
console.log(typeof convertedAge);


// NaN means Not a Number
console.log(Number("Hello"));
console.log(typeof NaN); // number


// ==================================================
// 8. NULL VS UNDEFINED
// ==================================================

let undefinedValue;

let emptyValue = null;

console.log(undefinedValue);
console.log(emptyValue);

// undefined: a value has not been assigned.
// null: intentional absence of a value.


// ==================================================
// 9. NUMBER VS STRING
// ==================================================

let numericValue = 10;
let stringValue = "10";

console.log(numericValue + stringValue); // "1010"
console.log(numericValue + 5);           // 15
console.log(stringValue + 5);            // "105"


// ==================================================
// 10. PRACTICE QUESTIONS
// ==================================================


// Q1. Difference between var, let and const?

let exampleLet = 20;
const exampleConst = 20;
var exampleVar = 20;

console.log(exampleLet, exampleConst, exampleVar);


// Q2. Reassigning a let variable

let practiceScore = 10;
practiceScore = 20;

console.log(practiceScore); // 20


// Q3. Reassigning a const variable

const practiceUsername = "Ali";

// practiceUsername = "Ahmad"; // Error

console.log(practiceUsername);


// Q4. Identify the data types

let typeString = "100";       // string
let typeNumber = 100;         // number
let typeBoolean = true;       // boolean
let typeUndefined = undefined;
let typeNull = null;
let typeBigInt = 100n;
let typeSymbol = Symbol("id");
let typeArray = [1, 2, 3];
let typeObject = { name: "Ali" };


// Q5. Type conversion with operators

let calculationNumber = 10;
let calculationString = "10";

console.log(calculationNumber + calculationString); // "1010"
console.log(calculationNumber - calculationString); // 0
console.log(calculationNumber * calculationString); // 100

console.log(typeof (calculationNumber + calculationString)); // string


// Q6. Null and undefined comparison

let comparisonNull = null;
let comparisonUndefined;

console.log(typeof comparisonUndefined); // undefined
console.log(typeof comparisonNull);      // object

console.log(comparisonNull == comparisonUndefined);  // true
console.log(comparisonNull === comparisonUndefined); // false


// Q7. Block scope

let outsideNumber = 10;

{
    let insideNumber = 20;
    console.log(insideNumber); // 20
}

console.log(outsideNumber); // 10


// Q8. var redeclaration

var firstVarValue = 10;
var firstVarValue = 20;

console.log(firstVarValue); // 20


// Q9. Changing object properties

const practiceUser = {
    name: "Ali",
    age: 20
};

practiceUser.age = 25;

console.log(practiceUser.age); // 25


// Q10. String conversion

let shoppingPrice = "100";

console.log(shoppingPrice + 50);          // "10050"
console.log(Number(shoppingPrice) + 50);  // 150
console.log(typeof shoppingPrice);       // string


// Q11. Find and fix the mistakes

const developerName = "Zeeshan";

developerName = "Ahmad"; // Error: const cannot be reassigned

let developerAge = "20";

console.log(Number(developerAge) + 5); // 25

let developerStatus = true;

console.log(typeof developerStatus); // boolean


// Q12. Null and undefined

let finalNullValue = null;
let finalUndefinedValue;

console.log(finalNullValue == finalUndefinedValue);  // true
console.log(finalNullValue === finalUndefinedValue); // false


/*
==================================================
             END OF PRACTICE
==================================================
*/
