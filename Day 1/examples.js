//Let Const Examples

//Example 1:
const currentYear = new Date().getFullYear();
console.log(currentYear);

//Example 2:
let username = 'dreamer123';
console.log(username);

username = 'hamza'; 
console.log(username);

// Example 3
const taxRate = 0.17;
let total = 100 * (1 + taxRate);
console.log(total);

//Arrow Function Example
//Example 4
const add = (a, b) => a + b;
console.log(add(5, 3));

//Example 5
let numbers = [1, 2, 3, 4, 5];
let doubled = numbers.map(n => n * 2);
console.log(doubled); 

//Templates Literal
//example 6
let name = 'Hamza'

const message = 
`Hello ${name},

This is a message sent using template literals.`;

console.log(message);

//example 7

const item = "Notebook";
const quantity = 3;
const pricePerItem = 5;

console.log(`You bought ${quantity} ${item}(s) for a total of $${quantity * pricePerItem}.`);

//Desttructiring

// Example 8
const student = { myname: "Hamza", age: 22, city: "Lalamusa" };
const { myname, age } = student;
console.log(`${name} is ${age} years old.`);

// Example 9
const colors = ["red", "green"];
const [firstColor, secondColor] = colors;
console.log(`First: ${firstColor}, Second: ${secondColor}`);

//Default Parameter
//Example 10
function sayHello(name = "Guest") {
  console.log(`Hello, ${name}!`);
}
sayHello(); 

//Example 10
function sayHello(name = "Guest") {
  console.log(`Hello, ${name}!`);
}
sayHello("Hamza");