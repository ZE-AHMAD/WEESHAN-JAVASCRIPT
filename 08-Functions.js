function showDashboard() {
  console.log("welcome to your dashboard!");
  console.log("you are successfully logedIn");
}
showDashboard();
showDashboard();

function generateOrderSummary(customerName, productName, quantity) {
  console.log(`customer : ${customerName}`);
  console.log(`Product : ${productName}`);
  console.log(`Quantity : ${quantity}`);
}
generateOrderSummary("Ahamd", "keyboard", 2);
generateOrderSummary("Ali", "Mouse", 5);

function createProfile(username, age, country) {
  console.log(`${username} is ${age} years old and lives in ${country}.`);
}

createProfile("Ahmad", 22, "Pakistan");
createProfile("Ali", 25);

function SendNotification(username, message, notificationType = "Email") {
  console.log(`Sending ${notificationType} notification to ${username}`);
  console.log(`Message: ${message} `);
}
SendNotification(undefined, "your order is shiped!");
SendNotification("Ali", "your payment is successfull!", "SMS");

function calculateFinalPayment(productPrice, deliveryFee) {
  let total = productPrice + deliveryFee;
  return total;
}
let finalAmount = calculateFinalPayment(4500, 250);
console.log(`final price Rs. ${finalAmount}`);

//Arrow function
// let calculateTotal = (price, quantity) => {
//   return price * quantity;
// };
let calculateTotal = (price, quantity) => price * quantity;
console.log(calculateTotal(500, 3));

const products = [
  { name: "kayboard", price: 2500 },
  { name: "Mouse", price: 1200 },
  { name: "Moniter", price: 45000 },
];
const productNames = products.map((products) => products.name);
console.log(productNames);

const calculateCartTotal = (itemPrice, itemQuantity) =>
  itemPrice * itemQuantity;
console.log(`Cart Total : Rs.${calculateCartTotal(850, 4)}`);

const validateRegistration = (username, password) => {
  if (username.length >= 3 && password.length >= 8) {
    console.log("Registration successfull");
    return true;
  }
  console.log("Registration is failed");
  return false;
};
console.log(validateRegistration("alii", "144448"));


