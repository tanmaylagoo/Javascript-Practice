/*function sayhello() {
    console.log("I would like to greet you by saying \"Hello\"");  
}
setTimeout(() => {
    sayhello();
}, 2000); //units in ms

for(let index=0;index<10;index++){
    console.log(index);    
}*/

//CLOSURE   
// A function inside a function can still access the variables of the outside function — even when that outside function is done running.
//FUNCTION DEFINITION
function outer() {
    // This is the private variable (like a secret counter inside a machine)
    let counter=4;
      // This is the machine being returned — it has a button you can press
    return function () {
         // Every time you press the button (call the function), the counter increases
        counter++;
        return counter;
         // It shows you the updated counter
        
    }
    
}
// Create a machine (closure) by calling the outer factory
let increment =outer();
// Now we press the machine’s button multiple times:
console.log(increment()); // 5 → counter was 4, now becomes 5
console.log(increment()); // 6 → remembers it was 5, now becomes 6
console.log(increment()); // 7 → now becomes 7
console.log(increment()); // 8 → keeps increasing


// Even though 'outer()' is done running,
// 'increment' still has access to the 'counter' variable.
// That "memory" is the closure in action.

// CLOSURES in JavaScript:
// A closure is created when an inner function "remembers" variables
// from its outer function, even after the outer function has finished executing.
// This allows functions to keep access to private state.


// ANALOGY:
// Think of 'outer' as a factory that builds counter machines.
// Each machine (inner function) remembers its own private counter,
// and pressing its button (calling the function) increases the counter.

//Why It's Important
//Data privacy: The counter variable is protected — it can’t be changed directly.

//Persistent state: You can keep state between function calls without using globals.

//Used in async, callbacks, timers, React hooks, etc.

