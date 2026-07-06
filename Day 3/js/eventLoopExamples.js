// 1. Synchronous Example

console.log("===== Synchronous Example =====");

console.log("Step 1");
console.log("Step 2");
console.log("Step 3");


// 2. Asynchronous Example

console.log("\n===== Asynchronous Example =====");

console.log("Downloading file...");

setTimeout(() => {
    console.log("Download completed!");
}, 3000);

console.log("You can continue using the website.");


// 3. Call Stack Example

console.log("\n===== Call Stack Example =====");

function first() {
    console.log("Inside First Function");
}

function second() {
    first();
    console.log("Inside Second Function");
}

second();


// 4. Event Loop Example (Interview Question)

console.log("\n===== Event Loop Example =====");

console.log("1");

setTimeout(() => {
    console.log("2");
}, 0);

console.log("3");


// 5. Busy Call Stack Example

console.log("\n===== Busy Call Stack Example =====");

console.log("Start");

setTimeout(() => {
    console.log("Timer Finished");
}, 2000);

for (let i = 0; i < 1000000000; i++) {
    // Busy work
}

console.log("Loop Finished");