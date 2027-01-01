//global Scope
// const applicationName = "Weeshan";
// function displayAppliction() {
//   console.log(applicationName);
// }
// function displayWelcome() {
//   console.log(`welcome to ${applicationName}`);
// }
// displayAppliction();
// displayWelcome();

// console.log(applicationName);

// function calculateEmployeeSalary(){
//     const montlySalary =50000
//     console.log(montlySalary)
// }
// calculateEmployeeSalary()
// console.log(montlySalary)  // we cannot access it

// {
//   var employeeDapartment = "Engineering";
//   let employeePosition = "frontend Developer";
//   const employeeLevel = "Junior";
// }
// console.log(employeeDapartment);
// console.log(employeePosition);
// console.log(employeeLevel);

//lexical scoping
// const companyName = "Weeshan";
// function showCompany() {
//   const companyRole = "Frontend Developer";
//   function showDeveloperDetail() {
//     const developerExperience = "2 year";
//     console.log(companyName);
//     console.log(companyRole);
//     console.log(developerExperience);
//   }
//   showDeveloperDetail();
// }
// showCompany();



// function createEmployeeRecord() {
//   const employeeSalary = 60000;
//   function displaySalary() {
//     let employeeName = "Weeshe";
//     console.log(employeeSalary);
//   }
//   displaySalary();
// //    console.log(employeeName)   // cannot access 
// }
// createEmployeeRecord();


//variable Shadowing
const userRole ='Guest'
function displayUserRole(){
    const userRole='Admin'
    console.log(userRole)
}
displayUserRole()
console.log(userRole)