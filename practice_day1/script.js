"use strict";
// let number:number = 17; 
// if(number % 2 == 0){     
//     console.log("even number") 
// }else{     
//     console.log("Odd number") 
// }
let employee1 = {
    name: "Tequila",
    salary: 20000,
    department: "Beagle"
};
let employee2 = {
    name: "Luna",
    salary: 30000,
    // department:"dalmation"
};
let employee3 = {
    name: "Arun",
    salary: 40000,
    department: "Testing"
};
function showDepartment(employee) {
    if (employee.department) {
        console.log(employee.department);
    }
    else {
        console.log("Department Not Assigned");
    }
}
// showDepartment(employee1)
// showDepartment(employee2)
let employees = [employee1, employee2];
let HSalary = employees[0];
for (let i = 0; i < employees.length; i++) {
    if (HSalary.salary > employees[i].salary) {
        HSalary = employees[i];
    }
}
// console.log(HSalary.name)
let CSalary = 0;
for (let i = 0; i < employees.length; i++) {
    if (employees[i].salary > 25000) {
        CSalary++;
    }
}
// console.log(CSalary)
employees.push(employee3);
// console.log(employees.length)
// let findEmp:Employee | undefined = undefined
// for(let i=0;i<employees.length;i++){
//     if(employees[i].department){
//         if(employees[i].department==="Testing"){
//             findEmp=employees[i]
//         }
//     }
// }
// if(findEmp){
//     console.log(findEmp.name)
// }else{
//     console.log("No Testing employee found")
// }
// console.log(findEmp.name)
let result = employees.find(function (employee) {
    return employee.department === "Testing";
});
console.log(result?.name);
