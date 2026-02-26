// 5. How does the JavaScript event loop handle Promises differently from setTimeout?

/** Answer:

* Promise Callbacks → Microtask Queue
    When a Promise is resolved or rejected:
    - Its .then() / .catch() callback goes into the Microtask Queue.
    - Microtasks have higher priority.
    - They run immediately after the current call stack is empty.
    - They run before any macrotasks. 
    
* setTimeout → Macrotask (Callback) Queue
    When setTimeout() finishes its timer:
    - Its callback goes into the Macrotask Queue (also called Callback Queue).
    - Macrotasks run after all microtasks are completed.
    - Even setTimeout(fn, 0) does NOT run immediately.
    
    
Execution Priority Order
    The Event Loop follows this order:
    1. Execute Call Stack (synchronous code)
    2. Run all Microtasks (Promises)
    3. Run one Macrotask (setTimeout, setInterval, etc.)
    4. Repeat
    */


    // Example


console.log("Start");

setTimeout(() => {
        console.log("setTimeout");
    }, 1000);

Promise.resolve()
.then(() => {
  console.log("Promise");
});

console.log("End");