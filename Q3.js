/**3. Chaining Promises with setTimeout
Modify the delay function to chain multiple promises so that three messages are logged in sequence with
delays */

function delay(message, time) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log(message)
            resolve();
        }, time);
    });
}

delay("Fist message of the promise chain", 3000)

.then(() =>
    delay("Second message of the promise chain", 3000)
)
.then(() =>
    delay("Third message of the promise chain", 3000)
)
.then(() =>
    delay("Execution of multiple promises done")
)