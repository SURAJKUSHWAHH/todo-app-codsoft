let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {
  const list = document.getElementById("taskList");
  list.innerHTML = "";

  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.className = task.completed ? "completed" : "";

    li.innerHTML = `
      <strong>${task.title}</strong><br>
      <small>${task.desc}</small><br>
      <button class="small" onclick="toggleTask(${index})">Complete</button>
      <button class="small" onclick="editTask(${index})">Edit</button>
      <button class="small" onclick="deleteTask(${index})">Delete</button>
    `;

    list.appendChild(li);
  });
}

function addTask() {
  const title = document.getElementById("title").value;
  const desc = document.getElementById("desc").value;

  if (title === "") {
    alert("Please enter task title");
    return;
  }

  tasks.push({ title, desc, completed: false });
  saveTasks();
  renderTasks();

  document.getElementById("title").value = "";
  document.getElementById("desc").value = "";
}

function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed;
  saveTasks();
  renderTasks();
}

function editTask(index) {
  const newTitle = prompt("Edit title", tasks[index].title);
  const newDesc = prompt("Edit description", tasks[index].desc);

  if (newTitle !== null) tasks[index].title = newTitle;
  if (newDesc !== null) tasks[index].desc = newDesc;

  saveTasks();
  renderTasks();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  saveTasks();
  renderTasks();
}

renderTasks();
