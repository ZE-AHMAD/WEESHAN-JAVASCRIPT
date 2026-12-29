// const customerProfile = {
//     username: "Ahmad",
//     email: "ahmad@example.com",
//     age: 22,
//     country: "Pakistan",
//     isActive: true
// };

// console.log(customerProfile);

// console.log(customerProfile.username);
// console.log(customerProfile.email);
// console.log(customerProfile.age);
// console.log(customerProfile["username"]);
// console.log(customerProfile["country"]);

// const selectedProperty = "email";
// console.log(customerProfile[selectedProperty]);

// customerProfile.email = "ahmad.new@example.com";
// console.log(customerProfile.email);
// customerProfile.membership = "Premium";
// console.log(customerProfile);
// delete customerProfile.country
// console.log(customerProfile)

//Ecommerce Admin Dashboard
const ecommerceDashboard = {
  store: "ZEHO Store",
  owner: {
    name: "Ahmad",
    email: "ahmad@example.com",
  },
  orders: [
    {
      orderId: 101,
      customer: "Ali",
      total: 4500,
      status: "Delivered",
      items: ["Keyboard", "Mouse"],
    },
    {
      orderId: 102,
      customer: "Hamza",
      total: 85000,
      status: "Pending",
      items: ["Laptop"],
    },
    {
      orderId: 103,
      customer: "Usman",
      total: 2500,
      status: "Cancelled",
      items: ["Mouse"],
    },
  ],
};
console.log(ecommerceDashboard.store, ecommerceDashboard.owner.email);
console.log(ecommerceDashboard.orders[1].customer);
ecommerceDashboard.orders[1].status = "shipped";
console.log(ecommerceDashboard);
ecommerceDashboard.orders[0].items.push = "moniter";
console.log(ecommerceDashboard.orders[0].items); 
ecommerceDashboard.orders.push({
  orderId: 104,
  customer: "Zain",
  total: 12000,
  status: "Pending",
  items: ["headphone"],
});
console.log(ecommerceDashboard);
const order103 = ecommerceDashboard.orders.find(
  (order) => order.orderId === 103,
);
if (order103) {
  console.log(order103.total);
}

const customerName = ecommerceDashboard.orders.map((order) => order.customer);
console.log(customerName);
