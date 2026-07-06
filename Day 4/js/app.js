// 1. Promise code

function getMessage() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Promise completed");
        }, 2000);
    });
}

// Promise version
getMessage().then((message) => {
    console.log("Promise version:", message);
});


// 2. Converted into async/await

async function showMessage() {
    const message = await getMessage();
    console.log("Async/Await version:", message);
}

showMessage();


// 3. Fetch data from JSONPlaceholder API with try/catch

async function getUsers() {
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users");
        const users = await response.json();

        console.log(users);
    } catch (error) {
        console.log(error);
    }
}

// 4. Promise.all() with multiple API endpoints

async function getMultipleData() {
    try {
        const [usersResponse, postsResponse, commentsResponse] = await Promise.all([
            fetch("https://jsonplaceholder.typicode.com/users"),
            fetch("https://jsonplaceholder.typicode.com/posts"),
            fetch("https://jsonplaceholder.typicode.com/comments")
        ]);

        const users = await usersResponse.json();
        const posts = await postsResponse.json();
        const comments = await commentsResponse.json();

        console.log("Promise.all Users:", users);
        console.log("Promise.all Posts:", posts);
        console.log("Promise.all Comments:", comments);
    } catch (error) {
        console.log("Error fetching multiple data:", error);
    }
}

getMultipleData();


// 5. Async file operation example using browser File API

async function readTextFile(file) {
    try {
        const text = await file.text();
        console.log("File Content:", text);
    } catch (error) {
        console.log("Error reading file:", error);
    }
}

console.log("Async file operation function created. Use it with a selected file.");