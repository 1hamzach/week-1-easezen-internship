// Checks if a number is even
const isEven = num => num % 2 === 0;
console.log(isEven(4));
console.log(isEven(7))

// Checks if a string is empty
const isEmpty = str => str.length === 0;
console.log(isEmpty(""));
console.log(isEmpty("hello"));

// Checks if a year is a leap year
const isLeapYear = year => (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
console.log(isLeapYear(2026));
console.log(isLeapYear(2023)); 

// Checks if a value is a number
const isNumber = value => typeof value === "number";
console.log(isNumber(5));
console.log(isNumber("5")); 

// Checks if a number is divisible by another
const isDivisibleBy = (num, divisor) => num % divisor === 0;
console.log(isDivisibleBy(10, 5));
console.log(isDivisibleBy(10, 3)); 