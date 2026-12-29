// Conditional Statements

// 1. What are conditional statements?
// Conditional statements allow JavaScript to make decisions based on conditions.

// The if statement
// The if statement executes code only when a condition is true.
// if(condition){
//code run if condition is true
// }
// let age = 20;
// if (age >= 18) {
//   console.log("you are an adult");
// }

// let Age = 16;
// if (Age >= 18) {
//   console.log("you are an adult");
// } else {
//   console.log("you are not an adult");
// }

// //else if
// let marks = 75;
// if (marks >= 90) {
//   console.log("Grade A");
// } else if (marks >= 80) {
//   console.log("grade b");
// } else if (marks >= 70) {
//   console.log("grade C");
// } else {
//   console.log("failed");
// }

// //. Nested if statements
// // An if statement inside another if statement is called a nested if.
// let email = "user@gmail.com";
// let password = "1234567";

// if (email === "user@gmail.com") {
//   if (password === "1234567") {
//     console.log("login successfull");
//   } else {
//     console.log("Incorrect Password");
//   }
// } else {
//   console.log("Incorrect email");
// }

// // Real-world example: Shopping discount
// let purchasedAmount = 5000;
// if (purchasedAmount >= 10000) {
//   console.log("you are 20% discount");
// } else if (purchasedAmount >= 5000) {
//   console.log("you got 10%");
// } else {
//   console.log("No discount");
// }

let age = 20;
if (age >= 18) {
  console.log("you can vote");
} else {
  console.log("you cannot vote");
}

let number = -5;
if (number > 0) {
  console.log("positive");
} else if (number < 0) {
  console.log("negative");
} else {
  console.log("Zero");
}

let marks = 85;
if (marks >= 90) {
  console.log("A");
} else if (marks >= 80) {
  console.log("B");
} else if (marks >= 70) {
  console.log("C");
} else if (marks >= 60) {
  console.log("D");
} else {
  console.log("fail");
}

let email = "user@gmail.com";
let pass = "1234";

if (email === "user@gmail.com") {
  if (pass === "1234") {
    console.log("Successfull");
  } else {
    console.log("Incorrect Pass");
  }
} else {
  console.log("email is incorrect");
}

let balance = 10000;
let withdraw = 3000;

if (withdraw > 0 && withdraw <= balance) {
  console.log("withdraw successfull");
} else {
  console.log("Insufficent balance");
}
