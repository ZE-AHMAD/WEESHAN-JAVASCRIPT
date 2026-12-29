// && - AND - Dono Sahi Chahiye
let age1 = 20;
let hasCNIC = true;
console.log(age1 >= 18 && hasCNIC);

console.log(true && false); // false
console.log(false && true); // false

// || - OR - Ek Sahi Kaafi Hai
let isStudent = false;
let isTeacher = true;
console.log(isStudent || isTeacher);
console.log(false || false); // false
console.log(true || false); // true

// ! - NOT - Ulta Kar Do
console.log(!true);
console.log(!false);
let isLoggedIn = false;
console.log(!isLoggedIn);
if (!isLoggedIn) {
  console.log("Pehle login karo bro");
}

console.log("Me" && "you");
console.log(false && "Ahmad");
console.log("" || "Guest");
console.log("Ali" || "Guest");

console.log(true && true);
console.log(true && false);
console.log(false || true);
console.log(!true);
console.log(5 > 3 && 2 < 4);
console.log(5 > 10 || 2 < 4);
console.log(!(5 == "5"));
console.log("" || "Bro");
console.log("Ali" && 0);

let age = 20;
let hasMoney = true;
if (age >= 18 && hasMoney == true) {
  console.log("Movie dekhne ja sakte ho");
}
