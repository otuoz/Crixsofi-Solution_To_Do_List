const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

// Load tasks from local storage
window.onload = loadTasks;

addBtn.addEventListener("click", addTask);

function addTask() {
  const taskText = taskInput.value.trim();
  
  if (taskText === "") {
    alert("Please enter a task");
    return;
  }
  
  createTaskElement(taskText);
  
  saveTask(taskText);
  
  taskInput.value = "";
}

function createTaskElement(taskText, completed = false) {
  const li = document.createElement("li");
  
  if (completed) {
    li.classList.add("completed");
  }
  
  li.innerHTML = `
    <span>${taskText}</span>
    <div>
      <button class="complete-btn">✔</button>
      <button class="delete-btn">X</button>
    </div>
  `;
  
  // Complete task
  li.querySelector(".complete-btn").addEventListener("click", () => {
    li.classList.toggle("completed");
    updateLocalStorage();
  });
  
  // Delete task
  li.querySelector(".delete-btn").addEventListener("click", () => {
    li.remove();
    updateLocalStorage();
  });
  
  taskList.appendChild(li);
}

// Save task
function saveTask(task) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  
  tasks.push({
    text: task,
    completed: false
  });
  
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Load tasks
function loadTasks() {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  
  tasks.forEach(task => {
    createTaskElement(task.text, task.completed);
  });
}

// Update local storage
function updateLocalStorage() {
  const tasks = [];
  
  document.querySelectorAll("#taskList li").forEach(li => {
    tasks.push({
      text: li.querySelector("span").innerText,
      completed: li.classList.contains("completed")
    });
  });
  
  localStorage.setItem("tasks", JSON.stringify(tasks));
}