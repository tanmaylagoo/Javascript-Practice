/*
  This code demonstrates how to use async/await with Promises to handle asynchronous operations.

  1. The 'fetchUserdata' function returns a Promise that simulates fetching data from a server.
     - It waits 2 seconds using setTimeout, then resolves with a user object { name: "tanny", url: "https://www.youtube.com/" }.

  2. The 'getUserdata' function is an async function that handles this asynchronous behavior cleanly using 'await'.
     - It logs "Fetching User Data..." immediately.
     - Then it waits for the fetchUserdata() Promise to resolve using 'await'.
     - Once data is received, it logs a success message and the actual user data.
     - If an error occurs during the process, it's caught using try/catch and an error message is logged.

  This pattern is commonly used in real-world applications (like APIs or database calls)
  to write readable asynchronous code that behaves more like synchronous code.
*/
function fetchUserdata() {
    return new Promise((resolve,reject)=>{
        setTimeout(() => {
            resolve({name:"tanny", url: "https://www.youtube.com/"})

        }, 2000);
    })
    
}
async function getUserdata() {
    try {
        console.log("Fetching User Data...");
        const Userdata= await fetchUserdata();
        console.log("User Data Fetched Successfully!");
        
        console.log("User Data:",Userdata);
    } catch (error) {
        console.log("Error in Fetching Data",error);
        
        
    }
    
}
getUserdata();