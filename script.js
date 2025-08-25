// ===== Page Section Switching =====
const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll(".section");

navLinks.forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();
    navLinks.forEach(l => l.classList.remove("active"));
    link.classList.add("active");
    sections.forEach(sec => sec.classList.remove("active"));
    document.getElementById(link.dataset.section).classList.add("active");
  });
});

// ===== To-Do List =====
const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
renderTasks();

addTaskBtn.addEventListener("click", addTask);
taskInput.addEventListener("keypress", e => { if (e.key === "Enter") addTask(); });

function addTask() {
  const text = taskInput.value.trim();
  if (!text) { alert("Please enter a task!"); return; }
  tasks.push(text);
  localStorage.setItem("tasks", JSON.stringify(tasks));
  renderTasks();
  taskInput.value = "";
}

function renderTasks() {
  taskList.innerHTML = "";
  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.textContent = task;
    const btn = document.createElement("button");
    btn.textContent = "X";
    btn.onclick = () => {
      tasks.splice(index, 1);
      localStorage.setItem("tasks", JSON.stringify(tasks));
      renderTasks();
    };
    li.appendChild(btn);
    taskList.appendChild(li);
  });
}

// ===== Image Gallery =====
const imgInput = document.getElementById("imgInput");
const addImgBtn = document.getElementById("addImgBtn");
const galleryGrid = document.getElementById("galleryGrid");

let images = JSON.parse(localStorage.getItem("images")) || [];
renderImages();

addImgBtn.addEventListener("click", addImage);
imgInput.addEventListener("keypress", e => { if (e.key === "Enter") addImage(); });

function addImage() {
  const url = imgInput.value.trim();
  if (!url) { alert("Please enter an image URL!"); return; }
  images.push(url);
  localStorage.setItem("images", JSON.stringify(images));
  renderImages();
  imgInput.value = "";
}

function renderImages() {
  galleryGrid.innerHTML = "";
  images.forEach((url, index) => {
    const div = document.createElement("div");
    div.className = "img-card";
    const img = document.createElement("img");
    img.src = url;
    const btn = document.createElement("button");
    btn.textContent = "X";
    btn.onclick = () => {
      images.splice(index, 1);
      localStorage.setItem("images", JSON.stringify(images));
      renderImages();
    };
    div.appendChild(img);
    div.appendChild(btn);
    galleryGrid.appendChild(div);
  });
}
