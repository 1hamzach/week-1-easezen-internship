const student = {
  id: 1,
  name: "Hamza Akhtar",
  age: 21,
  enrolled: true
};

const course = {
  code: "CY334",
  title: "Digital Forensics",
  credits: 3
};

const product = {
  id: 101,
  name: "Wireless Mouse",
  price: 25.99,
  inStock: true
};

const { name: studentName, age } = student;
const { title: courseTitle, credits } = course;
const { name: productName, price } = product;

console.log(`${studentName}, age ${age}, is enrolled in ${courseTitle} (${credits} credits).`);
console.log(`Product available: ${productName} — $${price}`);