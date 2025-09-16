//Q1. Add two Numbers

let num1=2;
let num2=5;
 
let res=num1+num2;
console.log(res);

//Q2. Find if the conditions are obeyed or not?

let A=10;
let B=20;

if (A < 10 && A > B) {
  console.log("True");
} else {
  console.log("False");
}

//Q3. Check the Condition  


let A1 = 12;
let B1 = 20;

if (A % 10 === 0 && B % 10 === 0) {
  console.log("true");   
} 
else if (A % 10 !== 0 && B % 10 !== 0) {
  console.log("false");  
} 
else {
  console.log("true");   
}


//Q4. find the first digit of a 4 digit number

let num = 4567;   

let firstDigit = Math.floor(num / 1000);

console.log(firstDigit);

let strDigit = num.toString()[0];
console.log(strDigit);

//Q5..Find the last digit of a 4 digit number

let num3 = 4567;   

let lastDigit = num3 % 10;

console.log(lastDigit);

//Q6. Find the remainder

let num4=9;
let num5=2;

let res1=num4%num5
console.log(res1);

let a = 25;
let b = 7;

let remainder = a % b;
console.log(remainder);


//Q7. Multiply two Numbers

let x=5;
let y=7;

let multiply=x * y;

console.log(multiply);

//Q8. Marks Calculater

let P = 50, Q = 20, R = 100;

let total = P + Q + R;
let average = total / 3;

console.log(total, average);

