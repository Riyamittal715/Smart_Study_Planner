// ✅ LOGIN FUNCTIONALITY
function login() {
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  const validUser = "student";
  const validPass = "12345";

  if (username === validUser && password === validPass) {
    localStorage.setItem("loggedIn", "true");
    alert("Login successful!");
    window.location.href = "index.html";
  } else {
    document.getElementById("msg").innerText = "Invalid username or password!";
  }
}

// ✅ CHECK LOGIN STATUS ON PLANNER PAGE
if (window.location.pathname.includes("index.html")) {
  if (localStorage.getItem("loggedIn") !== "true") {
    window.location.href = "login.html";
  }
}

// ✅ LOGOUT FUNCTION
function logout() {
  localStorage.removeItem("loggedIn");
  window.location.href = "login.html";
}

// ✅ TASK MANAGEMENT (same as before)
function addTask() {
  const subject = document.getElementById("subject").value;
  const date = document.getElementById("date").value;

  if (subject === "" || date === "") {
    alert("Please fill in all fields!");
    return;
  }

  const task = { subject, date };
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.push(task);
  localStorage.setItem("tasks", JSON.stringify(tasks));

  displayTasks();
  document.getElementById("subject").value = "";
  document.getElementById("date").value = "";
}

function displayTasks() {
  const taskList = document.getElementById("taskList");
  if (!taskList) return; // avoid errors on login page

  taskList.innerHTML = "";
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

  tasks.forEach((t, index) => {
    const li = document.createElement("li");
    li.innerHTML = `${t.subject} - ${t.date} 
      <button onclick="deleteTask(${index})">Done</button>`;
    taskList.appendChild(li);
  });
}

function deleteTask(index) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.splice(index, 1);
  localStorage.setItem("tasks", JSON.stringify(tasks));
  displayTasks();
}

displayTasks();
