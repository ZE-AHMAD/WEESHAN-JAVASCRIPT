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
// const ecommerceDashboard = {
//   store: "ZEHO Store",
//   owner: {
//     name: "Ahmad",
//     email: "ahmad@example.com",
//   },
//   orders: [
//     {
//       orderId: 101,
//       customer: "Ali",
//       total: 4500,
//       status: "Delivered",
//       items: ["Keyboard", "Mouse"],
//     },
//     {
//       orderId: 102,
//       customer: "Hamza",
//       total: 85000,
//       status: "Pending",
//       items: ["Laptop"],
//     },
//     {
//       orderId: 103,
//       customer: "Usman",
//       total: 2500,
//       status: "Cancelled",
//       items: ["Mouse"],
//     },
//   ],
// };
// console.log(ecommerceDashboard.store, ecommerceDashboard.owner.email);
// console.log(ecommerceDashboard.orders[1].customer);
// ecommerceDashboard.orders[1].status = "shipped";
// console.log(ecommerceDashboard);
// ecommerceDashboard.orders[0].items.push = "moniter";
// console.log(ecommerceDashboard.orders[0].items);
// ecommerceDashboard.orders.push({
//   orderId: 104,
//   customer: "Zain",
//   total: 12000,
//   status: "Pending",
//   items: ["headphone"],
// });
// console.log(ecommerceDashboard);
// const order103 = ecommerceDashboard.orders.find(
//   (order) => order.orderId === 103,
// );
// if (order103) {
//   console.log(order103.total);
// }

// const customerName = ecommerceDashboard.orders.map((order) => order.customer);
// console.log(customerName);

//detructing
// const developerProfile = {
//   username: "Ahmad",
//   role: "Frontend Developer",
//   experience: 2,
//   country: "Pakistan",
// };
// const { username, role } = developerProfile;
// console.log(username, role);
// const { username: developerName } = developerProfile;
// console.log(developerName);

// const { email = "Not provided" } = developerProfile;
// console.log(email);

// const serverResponse = ["success", 200, "Data loaded"];
// const [status, statusCOde, message] = serverResponse;
// console.log(status, statusCOde, message);

// const productDetails = ["Laptop", 85000, true];
// const [productName, , available] = productDetails;
// console.log(productName);
// console.log(available);

// //object destructing use object name  and array use position for destructing
// const employeeRecord = {
//   employeeId: 501,
//   personalInfo: {
//     fullName: "Hamza",
//     emailAddress: "hamza@example.com",
//   },
//   department: "Engineering",
//   skills: ["JavaScript", "React", "Node.js"],
// };
// const { employeeId, department } = employeeRecord;
// console.log(employeeId, department);

// const {fullName: employeeName } = employeeRecord.personalInfo;
// console.log(employeeName);
// const {emailAddress}=employeeRecord.personalInfo
// console.log(emailAddress)
// const [skill1,skill2]=employeeRecord.skills
// console.log(skill1,skill2)

//spread and Rest (...)
const oldSkills = ["Html", "Css"];
const updatedSKill = [...oldSkills, "javascript"];
console.log(updatedSKill);

const [firstSkill, ...remainingSkills] = updatedSKill;

console.log(firstSkill);
console.log(remainingSkills);

const calculateInvoice = (...prices) => {
  return prices.reduce((total, price) => total + price, 0);
};

console.log(calculateInvoice(1200, 2500, 800, 1500));

//otpional chaning?
const customer = {
  name: "Ahmad"
};
console.log(customer.address?.city)

const customerName=null
const displayName= customerName ?? "Guest"
console.log(displayName)