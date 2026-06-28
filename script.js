// Array to store tasks
let tasks = [];

// Function to add task
function addTask() {

    let taskInput = document.getElementById("taskInput");
    let taskText = taskInput.value;

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    let task = {
        text: taskText,
        completed: false
    };

    tasks.push(task);

    displayTasks();

    taskInput.value = "";
}

// Function to display tasks
function displayTasks() {

    let taskList = document.getElementById("taskList");

    taskList.innerHTML = "";

    for (let i = 0; i < tasks.length; i++) {

        let li = document.createElement("li");

        let span = document.createElement("span");
        span.textContent = tasks[i].text;

        if (tasks[i].completed) {
            span.classList.add("completed");
        }

        // Complete task
        span.onclick = function () {
            tasks[i].completed = !tasks[i].completed;
            displayTasks();
        };

        // Delete button
        let deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.classList.add("delete-btn");

        deleteBtn.onclick = function () {
            tasks.splice(i, 1);
            displayTasks();
        };

        li.appendChild(span);
        li.appendChild(deleteBtn);

        taskList.appendChild(li);
    }
}