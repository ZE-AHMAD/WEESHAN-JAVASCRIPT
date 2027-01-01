// function createCounter() {
//   let counterValue = 0;
//   function increaseCounter() {
//     counterValue++;
//     console.log(counterValue);
//   }
//   return increaseCounter;
// }
// const counterFunction = createCounter();
// counterFunction();
// counterFunction();
// counterFunction();

// function createCounter() {
//   let counterValue = 0;
//   function increaseCounter() {
//     counterValue++;
//     console.log(counterValue);
//   }
//   return increaseCounter;
// }
// const counterfunc=createCounter();
// console.log(counterfunc)

// function createWallet(initialBalance) {
//   let walletBalance = initialBalance;
//   return {
//     desposit(amount) {
//       walletBalance += amount;
//       console.log(`New balance ${walletBalance}`);
//     },
//     getBalance() {
//       return walletBalance;
//     },
//   };
// }
// const customerWallet = createWallet(5000);
// customerWallet.desposit(1500);
// console.log(customerWallet.getBalance());

// function createCalc(disPer) {
//   return function calcdis(orginalPrice) {
//     return orginalPrice - (orginalPrice * disPer) / 100;
//   };
// }
// const studentDis=createCalc(20)
// console.log(studentDis(1000))
// console.log(studentDis(2000))

// function subscriptionManager(name) {
//   let customerName = name;
//   let planName = "basic";
//   let montlyPrice = 400;
//   let isActive = true;
//   let monthsSuscribed = 3;

//   return {
//     getDetail() {
//       return `${customerName} is on the ${planName} plan.`;
//     },
//     changePlan(newPlan, newPrice) {
//       planName = newPlan;
//       montlyPrice = newPrice;
//       return planName;
//     },
//     reneMonth() {
//       monthsSuscribed =monthsSuscribed +1
//       return monthsSuscribed
//     },
//     cancelSubscribtion(){
//         isActive =false
//         return 'subscribtion Canceled'
//     }
//   };
// }

// const aliSub = subscriptionManager("ali");
// console.log(aliSub.getDetail());
// console.log(aliSub.changePlan("pro", 800));
// console.log(aliSub.cancelSubscribtion())

// function createSubs(customerName) {
//   let PlanName = "Basic";
//   let montlyPrice = 400;
//   let isActive = true;
//   let monthsSubs = 3;

//   return {
//     getDetials() {
//       (customerName, PlanName, montlyPrice, isActive, monthsSubs);
//     },
//     getStatus() {
//       return isActive ? "Active" : "Canceled";
//     },
//     changePlane(newPlane, newPrice) {
//       if (!isActive) {
//         return "cannot change a canceled subscription";
//       }
//       PlanName = newPlane;
//       montlyPrice = newPrice;
//       return "plan Updated Successfully";
//     },
//     reneWorth() {
//       if (!isActive) {
//         return "cannot rennew a cancelled subscription";
//       }
//       monthsSubs++;
//       return monthsSubs;
//     },
//     cancelSubscription() {
//       if (!isActive) {
//         return "subscription is already been canceled";
//       }
//       isActive = false;
//       return 'subscription cancelled successfully '
//     },
//   };
// }

// const aliAccount = createSubs("Ali");

// console.log(aliAccount.getDetials());
// console.log(aliAccount.changePlane("Pro", 800));
// console.log(aliAccount.reneWorth());
// console.log(aliAccount.cancelSubscription());
// console.log(aliAccount.getStatus());
// console.log(aliAccount.changePlane("Premium", 1200));

// function test() {
//   let a = 10;
//   function inner() {
//     console.log(a);
//   }
//   return inner;
// }
// let f = test();
// f();

// function Counter() {
//   let count = 0;
//   return function () {
//     count++;
//     console.log(count);
//   };
// }
// let myCounter = Counter();
// myCounter();
// myCounter();
// myCounter();

// const customerAccount ={
//   customerName : 'Ahmad',
//   balance :5000,
//   showBalance(){
//     console.log(this.balance)
//   }
// }
// customerAccount.showBalance()

// const firstCustomer = {
//   name: "Ali",
//   balance: 5000,
//   displayAccount() {
//     return `${this.name} has Rs. ${this.balance}`;
//   },
// };
// const secondCustomer = {
//   name: "Ahmad",
//   balance: 12000,
//   displayAccount() {
//     return `${this.name} has Rs. ${this.balance}`;
//   },
// };
// console.log(firstCustomer.displayAccount());
// console.log(secondCustomer.displayAccount());



// const notificationCenter={
//   username:'Ahmad',
//   sendNotification(){
//     console.log(`Sending Notification to ${this.username}`)
//     const ShowMessage = ()=>{
//       console.log(`Notification deliverd to ${this.username}`)
//     }
//     ShowMessage()
//   }
// }
// notificationCenter.sendNotification()


function displayEmployee(role){
  console.log(`${this.employeeName} work as ${role}`)
}
const frontedEmployee={
  employeeName : 'Ali'
}
const backendEmployee={
  employeeName:'Ahmad'
}
displayEmployee.call(frontedEmployee,'Frontend Developer')
displayEmployee.call(backendEmployee,'Backend Developer')
