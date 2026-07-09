// Get the HTML elements
const form = document.querySelector("form");
const todoInput = document.getElementById("todo-input");
const todoList = document.getElementById("todo-list");

// When the form is submitted
form.addEventListener("submit", function (e) {

    // Stop the page from refreshing
    e.preventDefault();

    // Get what the user typed
    let task = todoInput.value.trim();

    // Check if the input is empty
    if (task === "") {
        alert("Please enter a task.");
        return;
    }

    // Create a new list item
    const li = document.createElement("li");

    // Add the task text
    li.textContent = task;

    // Create a Delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";

    // When Delete is clicked, remove the task
    deleteBtn.addEventListener("click", function () {
        li.remove();
    });

    // When the task is clicked, mark it as completed
    li.addEventListener("click", function () {
        li.classList.toggle("completed");
    });

    // Add the Delete button to the list item
    li.appendChild(deleteBtn);

    // Add the list item to the page
    todoList.appendChild(li);

    // Clear the input box
    todoInput.value = "";
});