//example 1
// Difference between `=>` (arrow function) and `function` (regular function):
// 1. `function` has its own `this` context, which changes depending on how it's called.
//    In event listeners, `this` refers to the HTML element that received the event.
// 2. `=>` does NOT have its own `this`. It inherits `this` from the surrounding (lexical) scope.
//    In event listeners, `this` inside an arrow function usually refers to the window or outer object, not the element.
// So: Use `function` if you need `this` to refer to the DOM element.
//      Use `=>` when you don't need `this`, or use `event.target` instead.
//DOM Manipulation involves two crucial steps
//1.Getting the element
//2.Event Listing
let hold=document.getElementById("changetextbutton").
addEventListener('click', function()  {
    //console.log(this);
    let paragraph = document.getElementById("myParagraph");
    paragraph.textContent="The paragraph is now changed"
    
    
});
document.getElementById("highlightFirstCity").
addEventListener("click",function () {
    let citieslist=document.getElementById("citieslist")
    //console.log(citieslist);
    citieslist.firstElementChild.classList.add("highlight")    
})

document.getElementById("changeorder").
addEventListener("click",function () {
    let coffeTYPE=document.getElementById("coffeetype");
    coffeTYPE.textContent="Espresso";
    coffeTYPE.style.backgroundColor="brown";
    coffeTYPE.style.padding="5px";
    coffeTYPE.style.fontStyle="italic";
})

document.getElementById("additem").addEventListener("click",function() {
    let userInput = prompt("Enter a new item:");
    if (userInput && userInput.trim() !== "") {
        let newItem = document.createElement("li");
        newItem.textContent = userInput;
        document.getElementById("shoppingList").appendChild(newItem);
    }  
})

/*
This block of code adds a new item to a shopping list on a webpage when the user clicks a button.

1. document.getElementById("additem").addEventListener("click", function() { ... })
   - This line selects the HTML element with the ID "additem" (likely a button).
   - It then attaches a click event listener to it.
   - When the button is clicked, the function provided will be executed.

2. let userInput = prompt("Enter a new item:");
   - This displays a popup dialog asking the user to input text.
   - The user's input is stored in the variable 'userInput'.

3. if (userInput && userInput.trim() !== "") { ... }
   - This checks if the user actually entered something (not null or empty).
   - `trim()` removes any extra whitespace from the beginning and end.
   - This ensures blank entries or just spaces are not added.

4. let newItem = document.createElement("li");
   - If the input is valid, a new <li> element (list item) is created.

5. newItem.textContent = userInput;
   - The content of the new list item is set to the user’s input text.

6. document.getElementById("shoppingList").appendChild(newItem);
   - The new list item is added to the existing list (with ID "shoppingList").
   - This displays the new item on the webpage as part of the shopping list.

Summary:
This script allows users to add new items to a list on the webpage dynamically by entering them via a prompt popup when they click a button.
*/

/*document.getElementById("additem").addEventListener("mouseover",function () {
    let newItem=document.createElement("li");
    newItem.textContent="Instant Ramen";
    document.getElementById("shoppingList").appendChild(newItem)
    
})*/


/*
This code adds a predefined item ("Instant Ramen") to a shopping list when the user hovers over a specific element.

1. document.getElementById("additem").addEventListener("mouseover", function() { ... })
   - Selects the HTML element with the ID "additem" (likely a button or any interactive element).
   - Adds an event listener for the "mouseover" event, which triggers when the mouse pointer is moved onto the element.
   - When the user hovers over this element, the function inside is executed.

2. let newItem = document.createElement("li");
   - Creates a new list item (<li>) element.
   - This element will represent a new item in the shopping list.

3. newItem.textContent = "Instant Ramen";
   - Sets the text content of the new list item to "Instant Ramen".

4. document.getElementById("shoppingList").appendChild(newItem);
   - Selects the existing list on the webpage with the ID "shoppingList".
   - Appends the newly created list item to the end of this list.
   - The result is that "Instant Ramen" gets added to the shopping list every time the user hovers over the target element.

Summary:
Every time the user hovers over the element with ID "additem", an "Instant Ramen" item is dynamically added to the shopping list on the page.
*/



/*document.getElementById("remove_element").addEventListener("mouseover",function() {
    let task_list=document.getElementById("Task_List");
    task_list.lastElementChild.remove();
    
})*/

/*
This block of code removes the last item from a task list when the user hovers the mouse over a specific element.

1. document.getElementById("remove_element").addEventListener("mouseover", function() { ... })
   - This selects the HTML element with the ID "remove_element" (could be a button, div, etc.).
   - It adds an event listener that triggers when the user moves their mouse **over** this element.
   - When the mouse hovers over it, the provided function runs.

2. let task_list = document.getElementById("Task_List");
   - This retrieves the HTML element with the ID "Task_List".
   - This is assumed to be a list (like <ul> or <ol>) that contains several child elements (tasks).

3. task_list.lastElementChild.remove();
   - This accesses the **last** child element inside the task list.
   - The `remove()` method deletes this last child from the DOM.
   - If there are no children, nothing happens (but in real usage, it’s good to check if the list is not empty to avoid errors).

Summary:
This script removes the last task from a list when the user hovers their mouse over a specific element on the page.
*/


document.getElementById("remove_element").addEventListener("click", function() {
    const taskList = document.getElementById("Task_List");
    const tasks = taskList.children;

    if (tasks.length === 0) {
        alert("No tasks to remove.");
        return;
    }

    let taskToRemove = prompt("Enter the name of the task to remove:");
    let found = false;

    for (let i = 0; i < tasks.length; i++) {
        // Check if text matches (case-insensitive)
        if (tasks[i].textContent.trim().toLowerCase() === taskToRemove.trim().toLowerCase()) {
            taskList.removeChild(tasks[i]);
            found = true;
            break;
        }
    }

    if (!found) {
        alert("Task not found.");
    }
});
/*
This script enables users to remove a specific task from a list by typing its name.

Steps:
1. It listens for a "click" on the element with the ID "remove_element".
2. When clicked, it fetches the task list from the element with the ID "Task_List".
3. It checks if the list is empty. If so, it alerts the user and exits.
4. It then prompts the user to enter the name of the task to remove.
5. A variable 'found' tracks whether a matching task was found.
6. It loops through all the tasks in the list:
   - For each task, it compares the text content (after trimming and converting to lowercase) with the user's input.
   - If a match is found, that task is removed and the loop ends.
7. If no match was found after looping through all tasks, an alert notifies the user.

Notes:
- Comparison is case-insensitive and ignores leading/trailing spaces.
- Only the first matching task is removed (you can modify the loop to remove all matches if needed).
- The code avoids errors by validating input and checking task list length before performing removal.

*/
document.getElementById("clickme").addEventListener("dblclick",function() {
   alert("soccer/football")
   
})

//example 7
document.getElementById("clublist").addEventListener("click", function(event) {
    console.log(event.target);
    if (event.target && event.target.matches('.clubitem')) {
        alert("You selected: " + event.target.textContent);
    }
});

document.getElementById("feedbackForm").addEventListener("submit",function (event) {
   event.preventDefault();
   let feedback=document.getElementById("feedbackInput").value;
   console.log(feedback);
   document.getElementById("feedback_display").textContent=`Feedback is:${feedback}`
      
})
document.addEventListener('DOMContentLoaded', function () {
   document.getElementById('domstatus').textContent="DOM fully loaded";
   
})

document.getElementById("toggleHighlight").addEventListener("click",function (event) {
   let description_text=document.getElementById("descriptiontext")
   description_text.classList.toggle("highlight")
   
})


//Node-List and Arrays in Javascript


