// let number:number = 17; 
// if(number % 2 == 0){     
//     console.log("even number") 
// }else{     
//     console.log("Odd number") 
// }

// let age:number = 20;
// if(age<13){
//     console.log("Child")
// }else if(age>=13 && age<=19){
//     console.log("Teenager")
// }else if(age>=20){
//     console.log("Adult")
// }else{
//     console.log("invalid age")
// }

// let number:number = -10;
// if(number>0){
//     console.log("Positive")
// }else if(number<0){
//     console.log("Negative")
// }else{
//     console.log("Zero")
// }

// let marks:number = 78;
// if(marks>=90){
//     console.log("A Grade")
// }else if(marks>74 && marks<90){
//     console.log("B Grade")
// }else if(marks>49 && marks<75){
//     console.log("C Grade")
// }else{
//     console.log("Fail")
// }

// let username: string = "admin";
// let password: string = "12345";

// if(username=="admin" && password=="12345"){
//     console.log("Login Successful")
// }else{
//     console.log("Invalid Credential")
// }

// let number: number = 13;

// if(number%3==0 && number%5 ==0){
//     console.log("Divisible by both 3 and 5")
// }else if(number%3==0 && number%5!==0){
//     console.log("Divisible by 3 only")
// }else if(number%3!==0 && number%5==0){
//     console.log("Divisible by 5 only")
// }else{
//     console.log("Not divisible by either")
// }

// let num1: number = 25;
// let num2: number = 40;

// if(num1>num2){
//     console.log("num1 is greater")
// }else if(num1<num2){
//     console.log("num2 is greater")
// }else{
//     console.log("Both numbers are equal")
// }

// let num1: number = 45;
// let num2: number = 40;
// let num3: number = 50;

// if(num1>num2 && num1>num3){
//     console.log("num1 is largest")
// }else if(num2>num1 && num2>num3){
//     console.log("num2 is largest")
// }else {
//     console.log("num3 is largest")
// }

// let year: number = 2024

// if(year%400===0){
//     console.log("Leap Year")
// }else if(year%100===0){
//     console.log("Not a Leap Year")
// }else if(year%4===0){
//     console.log("Leap Year")
// }else{
//     console.log("Not a Leap Year")
// }

// __________________________________________________________________________________________________

// for(let i=1;i<=10;i++){
//     console.log(i)
// }

// for(let i=1;i<=20;i++){
//     if(i%2==0){
//         console.log(i)
//     }
// }

// let sumOfNum:number = 0

// for(let i=1;i<=10;i++){
//     sumOfNum += i;
// }
// console.log(sumOfNum)

// for(let i=10;i>0;i--){
//     console.log(i)
// }

// for (let i=1;i<=10;i++){
//     console.log("5 x",i ,"=", i*5)
// }

// let sumOfNum:number = 0;

// for (let i=1;i<=20;i++){
//     if(i%2===0){
//         sumOfNum += i;
//     }
// }
// console.log(sumOfNum)

// let sumOfNum:number = 1;

// for (let i=5;i>=1;i--){
//     sumOfNum *=i;
// }
// console.log(sumOfNum)

// let count:number = 0;

// for(let i=1;i<=20;i++){
//     if(i%2===0){
//         count++
//     }
// }

// console.log(count)


// for(let i=1;i<=4;i++){
//     let row = "";
//     for(let j=1;j<=i;j++){
//         row+="*"
//     }
//     console.log(row)
// }

// for(let i=5;i>=1;i--){
//     let flow = "";
//     for(let j=1;j<=i;j++){
//         flow+=j;
//     }
//     console.log(flow);
// }

// let fruits: string[] = ["Apple", "Banana", "Mango", "Orange"];

// for(let i=0;i<=3;i++){
//     console.log(fruits[i])
// }

// _____________________________________________________________________________________________________

// let numbers: number[] = [10, 45, 23, 89, 12, 67];

// let dummy = 0;
// for(let i=0;i<numbers.length;i++){
//         if(dummy<numbers[i]){
//             dummy=numbers[i]
//         }
// }
// console.log(dummy)

// let numbers: number[] = [10, 45, 23, 89, 12, 67, 5];

// let dummy = numbers[0]; //dummy = 10;
// for(let i=1;i<numbers.length;i++){
//     if(dummy>numbers[i]){
//         dummy=numbers[i]
//     }
// }
// console.log(dummy)

// let numbers: number[] = [10, 20, 10, 30, 10, 40, 50];

// let count:number = 0
// for (let i=0;i<numbers.length;i++){
//     if(numbers[i] == 10){
//         count++
//     }
// }
// console.log(count)

// let numbers: number[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// let evenNumbers: number[] = [];

// for (let i=0;i<numbers.length;i++){
//     if(numbers[i]%2==0){
//         evenNumbers.push(numbers[i])
//     }
// }

// console.log(evenNumbers)

// let numbers: number[] = [12, 7, 25, 4, 18, 31, 9];

// let count:number = 0;

// for (let i=0;i<numbers.length;i++){
//     if(numbers[i]>10){
//         count++
//     }
// }
// console.log(count)

// ____________________________________________________________________________________________________

// function add(a:number,b:number){
//     return a+b;
// }

// let result = add(10,20)
// console.log(result)

// function checkEven(num:number):string{
//     if(num%2===0){
//         return "Even"
//     }else{
//         return "odd"
//     }
// }
// let result = checkEven(17)
// console.log(result)

// function getGrade(marks:number):string{
//     if(marks>=90 && marks<=100){
//         return "A"
//     }else if(marks>=75 && marks<=89){
//         return "B"
//     }else if(marks>=50 && marks<=74){
//         return "C"
//     }else{
//         return "Fail"
//     }
// }

// let result = getGrade(82);
// console.log(result);

// function findLargest(numbers:number[]):number{
//     let dummy:number=numbers[0];
//     for(let i=0;i<numbers.length;i++){
//         if(dummy<numbers[i]){
//             dummy=numbers[i]
//         }
//     }
//     return dummy;
// }

// let numbers: number[] = [10, 45, 23, 89, 12, 67];

// console.log(findLargest(numbers));

// function findSmallest(numbers:number[]):number{
//     let dummy:number=numbers[0];
//     for(let i=0;i<numbers.length;i++){
//         if(dummy>numbers[i]){
//             dummy=numbers[i]
//         }
//     }
//     return dummy;
// }
// let numbers: number[] = [10, 45, 23, 89, 12, 67, 5];
// console.log(findSmallest(numbers));

// function countEven(numbers: number[]): number{
//     let count:number=0;
//     for(let i=0;i<numbers.length;i++){
//         if(numbers[i]%2===0){
//             count++
//         }
//     }
//     return count;
// }
// let numbers: number[] = [10, 15, 22, 31, 40, 51, 64];
// console.log(countEven(numbers));

// let newObj = {
//     name:"Naveen",
//     age:26,
//     isWorking:true
// }
// console.log(newObj.name)
// console.log(newObj.age)
// console.log(newObj.isWorking)

// function printUser(user:{
//     name:string;
//     age:number;
//     isWorking:boolean
// }){
//     return user
// }
// console.log(printUser({
//     name: "Naveen",
//     age: 26,
//     isWorking: true}))

// interface User{
//     name:string,
//     age:number,
//     isWorking:boolean,
//     email?:string
// }

// let user1 : User = {
//     name :"Naveen",
//     age:26,
//     isWorking:true,
//     email:"nrock@932.com"
// }
// let user2 : User={
//     name:"Saravan",
//     age:27,
//     isWorking:true,
//     email:"Sara@942.com"
// }
// let user3 : User={
//     name:"Sai",
//     age:24,
//     isWorking:true,
//     email:"Sai@911.com"
// }
// let user4 : User={
//     name:"Jegan",
//     age:26,
//     isWorking:false
// }

// let users:User []=[user1,user2,user3];

// // for(let i=0;i<users.length;i++){
// //     if(users[i].isWorking===true){
// //         console.log(users[i].name)
// //     }
// // }

// function printUser(user:User):void{
//     if(user4.email){
//         console.log("email is available")
//     }else{
//         console.log("email is not available")
//     }
//     // console.log(user.name)
//     // console.log(user.age)
//     // console.log(user.isWorking)
// }
// printUser(user4)

// function getEmail(user:User):string{
//     if(user.email){
//         console.log(`user has a email: ${user.email}`)
//         return user.email;
//     }else{
//         console.log(`user does not have a email`)
//         return "No Email"
//     }
// }
// getEmail(user1)
// getEmail(user4)

// type Product = {
//     name:string,
//     price:number,
//     inStock:boolean
// }

// let product1:Product = {
//     name:"realme GT",
//     price:30000,
//     inStock:false
// }
// console.log(product1)

// function showProduct(product:Product):void{
//     console.log(product.name)
//     console.log(product.price)
//     console.log(product.inStock)
// }
// showProduct(product1)

// type ID = string|number

// let userId1:ID = "USR101"
// let userId2:ID = 101

// function printID(id:ID){
//     return id;
// }
// console.log(printID(userId1));
// console.log(printID(userId2));

// function checkID(id:ID):void{
//     if(typeof id === "string"){
//         console.log("String ID")
//     }else{
//         console.log("Number ID")
//     }
// }
// checkID(userId1)
// checkID(userId2)

// function formatID(id:ID):string{
//     if(typeof id === "string"){
//         return "user ID: " + id;
//     }else if(typeof id === "number"){
//         return "Numeric ID: " + id;
//     }else{
//         return "Invalid ID"
//     }
// }
// console.log(formatID(userId1))
// console.log(formatID(userId2))

interface Employee {
    name:string,
    salary:number,
    department?:string
}
let employee1:Employee = {
    name:"Tequila",
    salary:20000,
    department:"Beagle"
}
let employee2:Employee={
    name:"Luna",
    salary:30000,
    // department:"dalmation"
}
let employee3:Employee={
    name:"Arun",
    salary:40000,
    department:"Testing"
}

function showDepartment(employee:Employee):void{
    if(employee.department){
        console.log(employee.department)
    }else{
        console.log("Department Not Assigned")
    }
}
// showDepartment(employee1)
// showDepartment(employee2)

let employees:Employee[] = [employee1,employee2]

let HSalary:Employee = employees[0];
for(let i=0;i<employees.length;i++){
    if(HSalary.salary>employees[i].salary){
        HSalary=employees[i];
    }
}
// console.log(HSalary.name)

let CSalary:number= 0;
for(let i=0;i<employees.length;i++){
    if(employees[i].salary>25000){
        CSalary++
    }
}
// console.log(CSalary)

employees.push(employee3)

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

// let result = employees.find(function(employee){
//         return employee.salary>25000;
// })

// console.log(result?.name)

// let result = employees.find(function(employee){
//         return employee.department==="Testing";
// })

// console.log(result?.name)

let result = employees.filter(function(employee){
        return employee.salary;
})

// console.log(result?.name)

console.log("learning Git and GitHub")