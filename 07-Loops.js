// 1. Why do we need loops?
// Imagine you're building a website and need to display 100 product names.
// Would you write console.log() 100 times?
// Of course not!

// for Loop
// for(initialization; Condition ; update){
//     //code
// }

for (let floorNumber = 1; floorNumber <= 3; floorNumber++) {
  console.log(`floor${floorNumber}`);
}

let productPrice = 250;
let totalCost = 0;

for (let isNumber = 1; isNumber <= 5; isNumber++) {
  totalCost = totalCost + productPrice;
}
console.log(`Total ${totalCost}`);

for (
  let registrationNumber = 1;
  registrationNumber <= 8;
  registrationNumber++
) {
  console.log(`Student Registration ${registrationNumber}`);
}

for (let productId = 1; productId <= 20; productId++) {
  if (productId % 2 === 0) {
    console.log(`Even Product ID ${productId}`);
  } else {
    console.log(`Odd Product ID ${productId}`);
  }
}

for (let employeeID = 101; employeeID <= 115; employeeID++) {
  if (employeeID % 3 === 0) {
    console.log(`Divided by 3 Empoloyee Id ${employeeID}`);
  }
}

// break and continue
for (let customerId = 201; customerId <= 210; customerId++) {
  if (customerId === 205) {
    console.log("Customer Found");
    break;
  }
  console.log(`Checking customer ${customerId}`);
}

for (let deliveryNumber = 1; deliveryNumber <= 6; deliveryNumber++) {
  if (deliveryNumber === 3) {
    continue;
  }
  console.log(`Proccessing delivery ${deliveryNumber}`);
}

for (let productId = 301; productId <= 310; productId++) {
  if (productId === 306) {
    console.log("product found!");
    break;
  }
  console.log(`Products ${productId}`);
}

for (let transactionId = 501; transactionId <= 508; transactionId++) {
  if (transactionId === 504) {
    continue;
  }
  console.log(`Transaction ${transactionId}`);
}

// while loop
// while(condition){
//     //code
// }

let loginAttempts = 1;
while (loginAttempts <= 3) {
  console.log(`login attem : ${loginAttempts}`);
  loginAttempts++;
}

let Connection = 1;
while (Connection <= 5) {
  console.log(`Connecting to Server ${Connection}`);
  Connection++;
}

//do-while
let otpAttempts = 1;
do {
  console.log(`Checking OTP attempts ${otpAttempts}`);
  otpAttempts++;
} while (otpAttempts <= 3);

do {
  console.log(`Welcome to the Game!`);
} while ("" === null); //and also can write samply false

let downloadProgress = 0;

do {
  console.log(`Download: ${downloadProgress}%`);
  downloadProgress += 50;
} while (downloadProgress < 100);

// Nested Loops
for (let categoryNumber = 1; categoryNumber <= 3; categoryNumber++) {
  console.log(`category ${categoryNumber}`);
  for (let productNumber = 1; productNumber <= 2; productNumber++) {
    console.log(`Category ${productNumber}`);
  }
}

for (let cinemaHall = 1; cinemaHall <= 3; cinemaHall++) {
  console.log(`Cinema Hall Baby ${cinemaHall}`);
  for (let seatNumber = 1; seatNumber <= 4; seatNumber++) {
    console.log(`Seat ${seatNumber}`);
  }
}
for (let tableNumber = 1; tableNumber <= 5; tableNumber++) {
  console.log(`Table of ${tableNumber}`);

  for (let multiplier = 1; multiplier <= 10; multiplier++) {
    console.log(`${tableNumber} × ${multiplier} = ${tableNumber * multiplier}`);
  }
}

for (let row = 1; row <= 5; row++) {
  console.log("*".repeat(row));
}

for (let row = 1; row <= 5; row++) {
    let starPattern= ''
  for (let star = 1; star <= row; star++) {
     console.log(starPattern += "*")
  }
}
