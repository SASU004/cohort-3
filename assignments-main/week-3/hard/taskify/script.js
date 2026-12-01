// STEP 1: Select the HTML elements we need

// Selects the task input field
const taskInput = document.getElementById("task-input");

// Selects the Add Task button
const addButton = document.getElementById("add-task-btn");

// Selects the To Do task container
const todoList = document.getElementById("todo-list");

// Selects the In Progress task container
const progressList = document.getElementById("progress-list");

// Selects the Completed task container
const completedList = document.getElementById("completed-list");


// STEP 2: Create an array to store all tasks

// Every task will be stored as an object inside this array
let tasks = [];


// STEP 3: Add an event listener to the Add Task button

// Calls addTask() whenever the user clicks the button
addButton.addEventListener("click", addTask);


// STEP 4: Allow users to add tasks using the Enter key

// Detects keyboard input inside the task input field
taskInput.addEventListener("keydown", function(event) {

    // Checks whether the pressed key is Enter
    if (event.key === "Enter") {

        // Calls the addTask function
        addTask();

    }

});


// STEP 5: Create a function to add new tasks

function addTask() {

    // Gets the task name entered by the user and removes extra spaces
    const taskName = taskInput.value.trim();

    // Checks whether the input is empty
    if (taskName === "") {

        // Displays an alert if no task was entered
        alert("Please enter a task.");

        // Stops the function
        return;

    }


    // Creates a new task object
    const newTask = {

        // Generates a unique ID using the current timestamp
        id: Date.now(),

        // Stores the task name
        name: taskName,

        // Every new task starts in the To Do category
        status: "todo"

    };


    // Adds the new task object to the tasks array
    tasks.push(newTask);


    // Updates the board to display the newly added task
    renderTasks();


    // Clears the input field after adding the task
    taskInput.value = "";

}


// STEP 6: Create a function to display all tasks

function renderTasks() {

    // Clears all three columns before displaying updated tasks
    todoList.innerHTML = "";

    // Clears the In Progress column
    progressList.innerHTML = "";

    // Clears the Completed column
    completedList.innerHTML = "";


    // Creates an object that connects each status to its HTML container
    const columns = {

        // Connects To Do status with its container
        todo: todoList,

        // Connects In Progress status with its container
        progress: progressList,

        // Connects Completed status with its container
        completed: completedList

    };


    // Loops through every task in the tasks array
    tasks.forEach(task => {

        // Creates a new div for the current task
        const taskCard = document.createElement("div");

        // Adds the task-card CSS class
        taskCard.classList.add("task-card");


        // Makes the task card draggable
        taskCard.draggable = true;


        // Stores the task ID inside the HTML element
        // We need this ID to identify which task is being dragged
        taskCard.dataset.id = task.id;


        // Adds the task name and delete button inside the card
        taskCard.innerHTML = `

            <!-- Displays the task name -->
            <h4>${escapeHTML(task.name)}</h4>

            <!-- Contains the task footer -->
            <div class="task-footer">

                <!-- Displays the task category -->
                <span class="task-tag">Task</span>

                <!-- Delete button -->
                <button class="delete-btn" data-id="${task.id}" title="Delete task">×</button>

            </div>

        `;


        // Adds the task card to the correct column based on its status
        columns[task.status].appendChild(taskCard);

    });


    // STEP 7: Update the task counts

    // Filters tasks belonging to To Do and counts them
    const todoCount = tasks.filter(task => task.status === "todo").length;

    // Filters tasks belonging to In Progress and counts them
    const progressCount = tasks.filter(task => task.status === "progress").length;

    // Filters tasks belonging to Completed and counts them
    const completedCount = tasks.filter(task => task.status === "completed").length;


    // Displays the To Do task count
    document.getElementById("todo-count").innerText = todoCount;

    // Displays the In Progress task count
    document.getElementById("progress-count").innerText = progressCount;

    // Displays the Completed task count
    document.getElementById("completed-count").innerText = completedCount;


    // STEP 8: Show an empty message if a column has no tasks

    // Checks the To Do column
    showEmptyMessage(todoList);

    // Checks the In Progress column
    showEmptyMessage(progressList);

    // Checks the Completed column
    showEmptyMessage(completedList);

}


// STEP 9: Create a function to show empty messages

function showEmptyMessage(column) {

    // Checks whether the column contains any task cards
    if (column.children.length === 0) {

        // Creates a paragraph element
        const message = document.createElement("p");

        // Adds the empty-message CSS class
        message.classList.add("empty-message");

        // Sets the message text
        message.innerText = "No tasks yet";

        // Adds the message to the column
        column.appendChild(message);

    }

}


// STEP 10: Handle task deletion

// Adds a click event listener to the entire document
document.addEventListener("click", function(event) {

    // Checks whether the clicked element is a delete button
    if (event.target.classList.contains("delete-btn")) {

        // Gets the ID of the task from the delete button
        const taskId = Number(event.target.dataset.id);

        // Removes the task with the matching ID from the array
        tasks = tasks.filter(task => task.id !== taskId);

        // Updates the board after deleting the task
        renderTasks();

    }

});


// STEP 11: Handle dragging of tasks

// Adds a dragstart event listener to the document
document.addEventListener("dragstart", function(event) {

    // Checks whether the dragged element is a task card
    if (event.target.classList.contains("task-card")) {

        // Stores the ID of the dragged task
        // dataTransfer allows us to pass data during drag and drop
        event.dataTransfer.setData("text/plain", event.target.dataset.id);

        // Sets the drag effect to move
        event.dataTransfer.effectAllowed = "move";

    }

});


// STEP 12: Allow tasks to be dragged over columns

// Selects all three task containers
const taskLists = document.querySelectorAll(".task-list");


// Loops through each task container
taskLists.forEach(column => {

    // Detects when a dragged element enters a column
    column.addEventListener("dragover", function(event) {

        // Prevents the browser's default behaviour
        // This is necessary to allow dropping
        event.preventDefault();

        // Adds a CSS class to highlight the column
        column.classList.add("drag-over");

        // Sets the drag effect to move
        event.dataTransfer.dropEffect = "move";

    });


    // Detects when the dragged element leaves a column
    column.addEventListener("dragleave", function(event) {

        // Removes the highlight from the column
        column.classList.remove("drag-over");

    });


    // STEP 13: Handle dropping tasks into a column

    // Detects when a task is dropped inside the column
    column.addEventListener("drop", function(event) {

        // Prevents the browser's default behaviour
        event.preventDefault();

        // Removes the column highlight
        column.classList.remove("drag-over");


        // Gets the ID of the dragged task
        const taskId = Number(event.dataTransfer.getData("text/plain"));

        // Gets the status of the column where the task was dropped
        const newStatus = column.dataset.status;


        // Finds the task with the matching ID
        const task = tasks.find(task => task.id === taskId);


        // Checks whether the task exists
        if (task) {

            // Changes the task status to the new column's status
            task.status = newStatus;

            // Updates the board to display the task in its new column
            renderTasks();

        }

    });

});


// STEP 14: Create a function to safely display user input

function escapeHTML(text) {

    // Creates a temporary HTML element
    const element = document.createElement("div");

    // Uses textContent so user input is treated as plain text, not HTML
    element.textContent = text;

    // Returns the safely escaped text
    return element.innerHTML;

}


// STEP 15: Display the initial empty board

// Calls renderTasks once when the webpage loads
renderTasks();