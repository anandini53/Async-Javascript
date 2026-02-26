// 4. What are the different states of a Promise, and how do they transition?

/** Answer:
        A Promise in JavaScript is an object that represents the result of an asynchronours operation(something that takes time, like API calls, file loading, timers,etc.)

        A Promise has 3 states:
        * pending: initial state, neither fulfilled nor rejected.
        * fulfilled: meaning that the operation was completed successfully.
        * rejected: meaning that the operation failed.
        

        * Pending
        - Initial state.
        - The operation is still running.
        - The result is not yet available.
        A Promise starts in the pending state.

        * Fulfilled (Resolved)
        - The operation completed successfully.
        - The Promise returns a value.
        - .then() is executed.
        
        * Rejected
        - The operation failed.
        - The Promise returns an error.
        - .catch() is executed.
        

        A Promise starts as Pending.

        State Transition:
        1. A Promise starts as Pending.
        2. It can move to either:
            - Fulfilled, or
            - Rejected.
        3. Once settled (fulfilled or rejected), the state is final.
        4. A Promise cannot change state again. */


// Example

const myPromise = new Promise((resolve, reject) => {
    let success = true;

    if (success) {
        resolve("Operation Successful");
    } else {
        reject("Operation Failed");
    }
});

myPromise
  .then(result => 
    console.log(result)
)
  .catch(error => 
    console.log(error)
);