let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let editIndex = -1;


function addTask() {
  let title = document.getElementById("title").value;
  let desc = document.getElementById("desc").value;
  let date = document.getElementById("date").value;
  let priority = document.getElementById("priority").value;

  if (title === "" || date === "") {
    alert("Title and Date required!");
    return;
  }

  let task = {
    id: Date.now(),
    title,
    desc,
    date,
    priority
  };

  if (editIndex === -1) {
    tasks.push(task);
  } else {
    tasks[editIndex] = task;
    editIndex = -1;
  }

  saveTasks();
  displayTasks();
  clearFields();
}


function displayTasks(data = tasks) {
  let list = document.getElementById("taskList");
  list.innerHTML = "";

  data.forEach((task, index) => {
    list.innerHTML += `
      <div class="task ${task.priority}">
        <h3>${task.title}</h3>
        <p>${task.desc}</p>
        <small>${task.date}</small><br>

        <button onclick="editTask(${index})">Edit</button>
        <button onclick="deleteTask(${index})">Delete</button>
      </div>
    `;
  });
}

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}


window.onload = function () {
  displayTasks();
};


function deleteTask(index) {
  tasks.splice(index, 1);
  saveTasks();
  displayTasks();
}


function editTask(index) {
  let task = tasks[index];

  document.getElementById("title").value = task.title;
  document.getElementById("desc").value = task.desc;
  document.getElementById("date").value = task.date;
  document.getElementById("priority").value = task.priority;

  editIndex = index;
}


function filterTasks() {
  let filter = document.getElementById("filter").value;

  if (filter === "all") {
    displayTasks();
  } else {
    let filtered = tasks.filter(t => t.priority === filter);
    displayTasks(filtered);
  }
}


function searchTasks() {
  let search = document.getElementById("search").value.toLowerCase();

  let filtered = tasks.filter(t =>
    t.title.toLowerCase().includes(search)
  );

  displayTasks(filtered);
}


function clearFields() {
  document.getElementById("title").value = "";
  document.getElementById("desc").value = "";
  document.getElementById("date").value = "";
}