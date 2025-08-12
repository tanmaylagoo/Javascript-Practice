/*
  This code demonstrates how to fetch multiple asynchronous resources (post data and comment data)
  in parallel using async/await and Promise.all.

  1. 'fetchPostdata' returns a Promise that resolves after 2 seconds with the string "Post Data Fetched".
  2. 'fetchCommentdata' returns a Promise that resolves after 5 seconds with the string "Comment Data Fetched".

  3. 'getBlogData' is an async function that:
     - Logs "Fetching Blog Data".
     - Uses 'Promise.all' to run both fetchPostdata() and fetchCommentdata() at the same time (in parallel).
     - 'Promise.all' waits until both Promises resolve and returns an array of results.
     - The resolved values are then destructured into 'postdata' and 'commentdata'.
     - Both results are logged once they’re available.

  This method is efficient because it fetches both pieces of data at the same time rather than waiting one after the other.
  If any one of the Promises fails (rejects), the catch block will handle the error and log "Error Fetching Data".
*/
function fetchPostdata() {
    return new Promise((resolve) =>{
        setTimeout(() => {
            resolve("Post Data Fetched")
        }, 2000);

    })
    
}

function fetchCommentdata() {
    return new Promise((resolve) =>{
        setTimeout(() => {
            resolve("Comment Data Fetched")
        }, 5000);

    })
    
}

async function getBlogData() {
    try{
        console.log("Fetching Blog Data");
        // const blogdata= await fetchPostdata();
        // const commentdata = await fetchCommentdata();
        const[postdata,commentdata] =await Promise.all([fetchPostdata(),fetchCommentdata(),])
        console.log(postdata);
        console.log(commentdata);  
    }
    catch(error){
       console.error("Error Fetching Data");
    }
}
getBlogData();