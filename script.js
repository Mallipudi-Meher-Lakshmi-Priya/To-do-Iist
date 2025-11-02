const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");
window.onload = loadTasks;
addTaskBtn.addEventListener("click", addTask);
taskInput.addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    addTask();
  }
});
function addTask() {
  const taskText = taskInput.value.trim();
  if (taskText === "") return;
  const li = createTaskElement(taskText);
  taskList.appendChild(li);
  saveTasks();
  taskInput.value = "";
}
function createTaskElement(text, isCompleted = false) {
  const li = document.createElement("li");
  if (isCompleted) li.classList.add("completed");
  const span = document.createElement("span");
  span.textContent = text;
  span.addEventListener("click", () => {
    li.classList.toggle("completed");
    saveTasks();
  });
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "✖";
  deleteBtn.classList.add("delete-btn");
  deleteBtn.addEventListener("click", () => {
    taskList.removeChild(li);
    saveTasks();
  });
  li.appendChild(span);
  li.appendChild(deleteBtn);
  return li;
}
function saveTasks() {
  const tasks = [];
  taskList.querySelectorAll("li").forEach((li) => {
    tasks.push({
      text: li.querySelector("span").textContent,
      completed: li.classList.contains("completed")
    });
  });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}
function loadTasks() {
  const saved = localStorage.getItem("tasks");
  if (!saved) return;

  const tasks = JSON.parse(saved);
  tasks.forEach((task) => {
    const li = createTaskElement(task.text, task.completed);
    taskList.appendChild(li);
  });
}