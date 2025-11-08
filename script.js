
// Select elements
const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

// Load tasks from localStorage or start with empty array
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Display tasks on page load
displayTasks();

// Function to display all tasks
function displayTasks() {
  taskList.innerHTML = ""; // clear existing

  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    if (task.completed) li.classList.add("completed");

    // Checkbox
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;
    checkbox.addEventListener("change", () => {
      task.completed = checkbox.checked;
      localStorage.setItem("tasks", JSON.stringify(tasks));
      li.classList.toggle("completed");
    });

    // Task text
    const span = document.createElement("span");
    span.innerText = task.text;

    // Delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete";
    deleteBtn.addEventListener("click", () => deleteTask(index));

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteBtn);
    taskList.appendChild(li);
  });
}

// Add new tasks
function addTask() {
  const input = taskInput.value.trim();
  if (!input) return;

  // Split by comma or new lines
  const newTasks = input
    .split(/[\n,]+/)
    .map(task => task.trim())
    .filter(task => task !== "");

  // Add to tasks array as objects
  newTasks.forEach(task => tasks.push({ text: task, completed: false }));

  // Save to localStorage
  localStorage.setItem("tasks", JSON.stringify(tasks));

  taskInput.value = ""; // clear input
  displayTasks();
}

// Delete task
function deleteTask(index) {
  tasks.splice(index, 1);
  localStorage.setItem("tasks", JSON.stringify(tasks));
  displayTasks();
}

// Event listener for Add button
addTaskBtn.addEventListener("click", addTask);
