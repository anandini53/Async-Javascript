/**2. Why Does JavaScript Not Execute Asynchronously by Default?
Question:
JavaScript is often called synchronous and single-threaded, yet it handles asynchronous tasks like AJAX
requests, timers, and event listeners*/

/**
    a. Explain why JavaScript does not execute asynchronously by default
Answer: 
    JavaScript does not execute asynchronously by default because of its design architecture and execution model.

    JavaScript runs on a single thread, meaning:
    * It has one call stack.
    * It executes one task at a time.
    * It processes code line by line (top to bottom).

    If JavaScript were asynchronous by default, multiple operations would run at the same time, which would require multiple threads and heavy tasks would not block execution. However, JavaScript was intentionally designed to avoid that complexity.

    It was created to provide simple and predictable execution.
    A long-running loop blocks execution completely. This proves that JavaScript runs synchronously by default.*/





//b. Write a code snippet to prove that JavaScript is inherently synchronous 

    console.log("Start");

function task() {
  for (let i = 0; i < 100000000000; i++) {}
  console.log("Loop Done");
}

task();

console.log("End");
