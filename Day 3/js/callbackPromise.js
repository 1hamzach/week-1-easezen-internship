console.log("===== Callback Example =====");

function getUser(callback) {

    setTimeout(() => {

        const user = {
            id: 1,
            name: "Ali"
        };

        callback(user);

    }, 2000);

}

getUser((user) => {
    console.log("User Received:", user);
});



console.log("\n===== Promise Example =====");

function getUserPromise() {

    return new Promise((resolve, reject) => {

        setTimeout(() => {

            const user = {
                id: 2,
                name: "Hamza"
            };

            resolve(user);

        }, 2000);

    });

}

getUserPromise()
.then((user) => {
    console.log("Promise User:", user);
})
.catch((error) => {
    console.log(error);
});