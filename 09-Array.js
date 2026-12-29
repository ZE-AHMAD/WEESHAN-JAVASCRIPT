// //Array
// const pendingTask = [
//   "fix login bug",
//   "update dashboard",
//   "Test registration",
//   "Deploy website",
// ];
// console.log(pendingTask);
// console.log(pendingTask[0]);
// console.log(pendingTask.length);

// const supportCustomer = ["Hamza", "Sara", "Usman", "Ayesha", "Bilal"];
// console.log(supportCustomer);
// console.log(supportCustomer[0]);
// console.log(supportCustomer[2]);
// console.log(supportCustomer[4]);
// console.log(supportCustomer.length);

// //update
// const buildStatuses = ["Queued", "Running", "Failed"];
// buildStatuses[2] = "Successful";
// console.log(buildStatuses);

// const employeeRoles = [
//   "Intern",
//   "Junior Developer",
//   "Senior Developer",
//   "Manager",
// ];

// employeeRoles[1] = "Mid-Level Developer";
// console.log(employeeRoles);
// employeeRoles.push("khan"); // add to last
// console.log(employeeRoles);
// employeeRoles.pop(); //remove last
// console.log(employeeRoles);
// employeeRoles.unshift("Urgent server issue"); //add to first
// console.log(employeeRoles);
// employeeRoles.shift(); //remove first
// console.log(employeeRoles);
// console.log(employeeRoles.includes("Intern")); //does this exit? return true or false
// console.log(employeeRoles.indexOf("Manager"));

// //slice
// const storeProducts = ["Laptop", "Mouse", "Keyboard", "Monitor", "Headphones"];
// const featured = storeProducts.slice(1, 4);
// console.log(featured);
// console.log(storeProducts);

// const inventoryItems = ["Laptop", "Mouse", "Keyboard", "Monitor"];
// inventoryItems.splice(1, 2);
// console.log(inventoryItems);

// const accountPermissions = ["Read", "Write", "Delete"];
// accountPermissions.splice(1, 0, "edit");
// console.log(accountPermissions);
// accountPermissions.splice(2, 2, "Nothing");
// console.log(accountPermissions);

// const supportTickets = [
//   "Login problem",
//   "Payment failure",
//   "Profile update",
//   "Old password issue",
//   "Delivery delay",
// ];
// supportTickets.push("Refund request");
// console.log(supportTickets);
// supportTickets.unshift("Server down");
// console.log(supportTickets);
// console.log(supportTickets.includes("Payment failure"));
// console.log(supportTickets.indexOf("Profile update"));
// supportTickets.shift();
// console.log(supportTickets);
// supportTickets.pop();
// console.log(supportTickets.slice(2, 5));
// supportTickets.splice(2, 1, "Profile update - In Progress");
// console.log(supportTickets);

// //Array Iteration & Transformation
// //foreach
// const orders = [
//   { id: 101, customer: "Ahmad", amount: 4500, status: "Delivered" },
//   { id: 102, customer: "Sara", amount: 2500, status: "Pending" },
//   { id: 103, customer: "Ali", amount: 6000, status: "Delivered" },
//   { id: 104, customer: "Hamza", amount: 1500, status: "Cancelled" },
// ];
// orders.forEach((order) => {
//   console.log(order.customer);
// });

// orders.forEach((order, index) => {
//   console.log(`${index + 1}.${order.customer}`);
// });

// //map()
// const customerName = orders.map((order) => {
//   return order.customer;
// });
// console.log(customerName);

// const orderAmount = orders.map((order) => {
//   return order.amount;
// });
// console.log(orderAmount);

// //filter
// const derliveredOrder = orders.filter((order) => {
//   return order.status === "Delivered";
// });
// console.log(derliveredOrder);

// const expensiveOrders = orders.filter((order) => order.amount < 3000);
// console.log(expensiveOrders);

// //find
// const selectedOrder = orders.find((order) => {
//   return order.id === 103;
// });
// console.log(selectedOrder);

// const storeInventory = [
//   { id: 1, name: "Laptop", price: 85000, inStock: true },
//   { id: 2, name: "Mouse", price: 2500, inStock: false },
//   { id: 3, name: "Keyboard", price: 4500, inStock: true },
//   { id: 4, name: "Monitor", price: 35000, inStock: true },
//   { id: 5, name: "Headphones", price: 6000, inStock: false },
// ];

// storeInventory.forEach((order) => {
//   console.log(`Product Name : ${order.name} and Prices : ${order.price}`);
// });

// const InventoryProduct = storeInventory.map((order) => {
//   return order.name;
// });
// console.log(InventoryProduct);

// const stockProduct = storeInventory.filter((order) => {
//   return order.inStock === true;
// });
// console.log(stockProduct);

// const productPrice = storeInventory.filter((order) => order.price > 5000);
// console.log(productPrice);

// const productId = storeInventory.find((order) => {
//   return order.id === 3;
// });
// console.log(productId);
// const productId2 = storeInventory.find((order) => {
//   return order.id === 99;
// });
// console.log(productId2);

// //reduce
// const dailySales = [1200, 2500, 800, 1500];
// const totalSales = dailySales.reduce((runningTotal, saleAmount) => {
//   return runningTotal + saleAmount;
// }, 0);
// console.log(totalSales);

// Restaurant sales report
// const restaurantOrders = [
//   { orderId: 101, customer: "Hamza", amount: 1200, paid: true },
//   { orderId: 102, customer: "Sara", amount: 2500, paid: true },
//   { orderId: 103, customer: "Usman", amount: 1800, paid: false },
//   { orderId: 104, customer: "Ayesha", amount: 3200, paid: true },
//   { orderId: 105, customer: "Bilal", amount: 900, paid: false },
// ];
// const paidOrder = restaurantOrders.filter((order) => {
//   return order.paid;
// });
// console.log(paidOrder);
// const totalSale = paidOrder.reduce((runningTotal, Revenue) => {
//   return runningTotal + Revenue.amount;
// }, 0);
// console.log(totalSale);

// //sort
// const marketplaceProducts = [
//   { id: 1, name: "Laptop", price: 85000, rating: 4.5 },
//   { id: 2, name: "Mouse", price: 2500, rating: 4.2 },
//   { id: 3, name: "Monitor", price: 35000, rating: 4.8 },
//   { id: 4, name: "Keyboard", price: 4500, rating: 4.1 },
//   { id: 5, name: "Headphones", price: 6000, rating: 4.7 },
// ];
// const lowPrice = [...marketplaceProducts].sort((a, b) => {
//   return a.price - b.price;
// });
// console.log(lowPrice);
// const fromPrice = [...marketplaceProducts].sort((a, b) => {
//   return b.price - a.price;
// });
// console.log(fromPrice);
// const lowRating = [...marketplaceProducts].sort((a, b) => {
//   return b.rating - a.rating;
// });
// console.log(lowRating);
// console.log(marketplaceProducts);

// const subscriptionAccount={
//   accountId :501,
//   customerName:'Hamza',
//   plan:"Basic",
//   montlyPrice:999,
//   isActive:true
// }
// console.log(subscriptionAccount.customerName)
// console.log(subscriptionAccount['plan'])
// subscriptionAccount.plan ='Premium'
// console.log(subscriptionAccount)
// subscriptionAccount.montlyPrice=1999
// console.log(subscriptionAccount)
// subscriptionAccount.billingCycle='Monthly'
// console.log(subscriptionAccount)
// subscriptionAccount.autoRenew=true
// console.log(subscriptionAccount)
// delete subscriptionAccount.accountId
// console.log(subscriptionAccount)

// const customerAccount = {
//   name: "Ahmad",
//   email: "ahmad@example.com",
//   address: {
//     city: "Lahore",
//     country: "Pakistan"
//   },
//   subscription: {
//     plan: "Premium",
//     price: 1999,
//     active: true
//   }
// };
// console.log(customerAccount.address.city);
// console.log(customerAccount.subscription.plan);

// const storeDashboard = {
//   storeName: "ZEHO Store",
//   owner: {
//     name: "Ahmad",
//     country: "Pakistan"
//   },
//   products: [
//     { id: 1, name: "Laptop", price: 85000, inStock: true },
//     { id: 2, name: "Mouse", price: 2500, inStock: false },
//     { id: 3, name: "Keyboard", price: 4500, inStock: true }
//   ]
// };
// console.log(storeDashboard.products[0].name)
// console.log(storeDashboard.products[1].price=3000)

