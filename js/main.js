
// Question 1
// var name = window.prompt("Enter Your name");
// var age = Number(window.prompt("Enter Your Age"));
// var born = 2026;
// var birthyear = born - age;

// console.log(`"Hello ${name}! You are ${age} years old and you were born around ${birthyear}`);




// Question 2

// let egp = Number(prompt("Enter amount in EGP:"));

// let usd = (egp / 47.22);
// let eur = (egp / 54.35);
// let gbp = (egp / 61.95);

// console.log(`${egp} EGP = $${usd} USD, €${eur} EUR, £${gbp} GBP`);





// Question 3

// var num = Number(window.prompt("Enter Number"));

// if (num % 2 == 0) {
//     console.log(`${num} is an even number`);

// } else {
//     console.log(`${num} is an odd number`);
// }






// Question 4
// var hour = Number(window.prompt("Enter hour"));

// if (hour >= 0 && hour <= 11) {
//     console.log("Good morning!");

// } else if (hour >= 12 && hour <= 17) {
//     console.log("Good afternoon!");

// } else {
//     console.log("Good evening!");
// }









// Question 5
// let score1 = Number(prompt("Enter first score:"));
// let score2 = Number(prompt("Enter second score:"));
// let score3 = Number(prompt("Enter third score:"));

// let average = (score1 + score2 + score3) / 3;

// if (average >= 50) {
//     console.log(`Average:  ${average.toFixed(2)}, Status: Pass`);
// } else {
//     console.log(`Average:  ${average.toFixed(2)}, Status: fail`);
// }





// Question 6

// let num1 = Number(prompt("Enter first number:"));
// let num2 = Number(prompt("Enter second number:"));
// let operator = prompt("Enter operator (+, -, *, /):");
// let result;

// switch (operator) {
//     case "+":
//         result = num1 + num2;
//         break;
//     case "-":
//         result = num1 - num2;
//         break;
//     case "*":
//         result = num1 * num2;
//         break;
//     case "/":
//         result = num1 / num2;
//         break;
//     default:
//         console.log("Invalid operator");
// }

// if (result !== undefined) {
//     console.log(`${num1} ${operator} ${num2} = ${result}`);
// }




// Question 7

// var num = Number(window.prompt("Enter a number"));

// for (var i = 1; i <= 10; i++) {

//     var res = num * i;
//     console.log(`${num} x ${i} = ${res}`);

// }

// Question 8

// for (var i = 2; i <= 10; i += 2) {
//     console.log(i)
// }



// Question 9
// var num = 1;

// for (var i = 5; i >= 1; i--) {
//     num *= i;
// }
// console.log(num)





// Question 10
// var n = 1;
// while (n * n <= 50) {
//     n++;
// }
// console.log(n);





// Question 11

// for (let i = 0; i < 3; i++) {
//     var num1 = Number(window.prompt('Enter first number'))
//     var num2 = Number(window.prompt('Enter second number'))

//     console.log(`After Swapping: num1=${num2}, num2=${num1}`);
// }

// var num1 = Number(window.prompt('Enter first number'))
// var num2 = Number(window.prompt('Enter second number'))

// num1 = num1 + num2;
// num2 = num1 - num2;
// num1 = num1 - num2;

// console.log(`After Swapping: num1=${num1}, num2=${num2}`);




// Question 12
// var age = Number(window.prompt('Enter your age:'));
// var hasTicket = window.prompt('Do you have a ticket? (yes/no):');
// if (age >= 18 || hasTicket == 'yes') {
//     console.log("Access granted: true");
// } else {
//     console.log("Access granted: false");
// }


// Question 13
// var a = Number(prompt("Enter first number (a):"));
// var b = Number(prompt("Enter second number (b):"));
// var c = Number(prompt("Enter third number (c):"));
// var largest;

// if (a >= b) {
//     if (a >= c) {
//         largest = a;
//     } else {
//         largest = c;
//     }
// } else {
//     if (b >= c) {
//         largest = b;
//     } else {
//         largest = c;
//     }
// }
// console.log(`a ="${a}", b ="${b}", c ="${c}" =>  Largest number is: ${largest}`);



// Question 14
// var hours = Number(window.prompt('Enter hours worked:'));
// var rate = Number(window.prompt('Enter hours rate:'));

// var regular = 0;
// var overtime = 0;


// if (hours > 40) {
//     regular = 40 * rate;
//     overtime = (hours - 40) * rate * 1.5;
//     var res = regular + overtime;
// } else {
//     regular = hours * rate;
//     res = regular + overtime;
// }

// console.log(`hours = ${hours}, rate = ${rate} >> Regular: $${regular}, Overtime $${overtime}, Total: $${res}`)


// Question 15
// var weight = Number(prompt("Enter weightt in kg:"));
// var height = Number(prompt("Enter height in meters:"));

// var bmi = weight / (height * height);
// var category = '';

// if (bmi < 18.5) {
//   category = "Underweight";
// } else if (bmi < 25) {
//   category = "Normal weight";
// } else if (bmi < 30) {
//   category = "Overweight";
// } else {
//   category = "Obese";
// }
// console.log(`weight = ${weight}, height = ${height} >> BMI: ${bmi.toFixed(2)} - ${category}`)


// Question 16
// var amount = Number(prompt("Enter purchase amount:"));
// var tax = amount * 0.1;
// var discount = 0;

// if (amount > 100) {
//   discount = amount * 0.05;
// }
// var finalPrice = amount + tax - discount;
// console.log(`amount = ${amount} >> Subtotal: $${amount}, Tax: $${tax.toFixed(2)},
//  Discount: $${discount.toFixed(2)}, Final: $${finalPrice}`)


// Question 17
// var currentBalance = 500;
// var operation = Number(prompt('Choose operation (1: Balance, 2: Withdraw, 3: Deposit):'));

// switch (operation) {
//   case 1:
//     console.log(`operation = "${operation}", CurrentBalance = ${currentBalance} >> Your balance is: $${currentBalance}`);

//   case 2:
//     var amount = Number(prompt("Enter amount to Withdrew"));
//     var res = currentBalance - amount;
//     console.log(`operation = ${operation}, amount = ${amount}, CurrentBalance = ${currentBalance} >>
//     Withdrew $${amount}. New balance: $${res}`)

//   case 3:
//     var amount = Number(prompt("Enter amount to Deposited"));
//     var res = currentBalance + amount;
//     console.log(`operation = ${operation}, amount = ${amount}, CurrentBalance = ${currentBalance} >>
//     Deposited $${amount}. New balance: $${res}`)
// }


// Question 18
// for (var i = 1; i <= 100; i++) {
//   if (i % 3 === 0 && i % 5 === 0) {
//     console.log('FizzBuzz');
//   } else if (i % 3 === 0) {
//     console.log('Fizz');
//   } else if (i % 5 === 0) {
//     console.log('Buzz');
//   } else {
//     console.log(i)
//   }
// }



// Question 19
// var rows = Number(prompt("Enter number of rows:"));
// console.log(`rows = "${rows}"`);
// for (var i = 1; i <= rows; i++) {
//   var pattern = "";

//   for (var x = 1; x <= i; x++) {
//     pattern += "*";
//   }

//   console.log(pattern);
// }



// Question 20

// // حاولت هنا و بعدين عرفت فين الخطأ
// var num = Number(prompt("Enter a number:"));
// var sum = 0;

// for (var i = 0; i < num; i++) {
//   var res = sum + num[i];
// }

// console.log(`Sum of digits: ${res}`);


// // prompt("Enter a number:")  lengh لازم يبقا استرينج عشان نجيب
// var num = prompt("Enter a number:");
// var sum = 0;

// for (var i = 0; i < num.length; i++) {
//   // تاني number و هنا نحول
//   sum += Number(num[i]);
// }

// console.log("Sum of digits: " + sum);
