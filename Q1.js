/**1. Demonstrate JavaScript's Single-Threaded Nature
Question:
Write an example to show that JavaScript is single-threaded by creating two competing tasks, one that
blocks the event loop and another async function that waits for a promise. */

// Example to demonstrate JavaScript's single-threaded nature

// Blocking task: A long-running loop that blocks the event loop

function blockingTask() {
    console.log("Starting blocking task...");
    for (let i = 0; i < 100000000; i++) {
        // Simulating a blocking task
    }
    console.log("Blocking task completed");
}

// Async function that waits for a promise

function asyncTask() {
    console.log("Starting async task...");
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("Async task completed");
            resolve();
        }, 1000);
    });
}

blockingTask();

asyncTask().then(() => {
    console.log("Async task resolved.");        // This will only execute after the blocking task is completed
});
