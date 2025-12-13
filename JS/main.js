// Selectors
const toDoInput = document.querySelector(".todo-input");
const toDoButton = document.querySelector(".todo-btn");
const toDoList = document.querySelector(".todo-list");

// Theme Selectors
const standardTheme = document.querySelector(".standard-theme");
const lightTheme = document.querySelector(".light-theme");
const darkerTheme = document.querySelector(".darker-theme");
const sunsetTheme = document.querySelector(".sunset-theme");

standardTheme.addEventListener("click", () => changeTheme("standard"));
lightTheme.addEventListener("click", () => changeTheme("light"));
darkerTheme.addEventListener("click", () => changeTheme("darker"));
if (sunsetTheme)
  sunsetTheme.addEventListener("click", () => changeTheme("sunset"));

// Check if one theme has been set previously and apply it (or std theme if not found):
let savedTheme = localStorage.getItem("savedTheme");
savedTheme === null
  ? changeTheme("standard")
  : changeTheme(localStorage.getItem("savedTheme"));

// Functions;
function addToDo(event) {
  event.preventDefault();
  const todoText = toDoInput.value.trim();
  if (todoText === "") {
    alert("You must write something!");
    return;
  }

  // Add ToDo
  const toDoDiv = document.createElement("div");
  toDoDiv.classList.add("todo");

  // Create LI
  const newToDo = document.createElement("li");
  newToDo.innerText = todoText;
  newToDo.classList.add("todo-item");
  toDoDiv.appendChild(newToDo);

  // Check button
  const checked = document.createElement("button");
  checked.innerHTML = '<i class="fas fa-check"></i>';
  checked.classList.add("check-btn");
  toDoDiv.appendChild(checked);

  // Delete button
  const deleted = document.createElement("button");
  deleted.innerHTML = '<i class="fas fa-trash"></i>';
  deleted.classList.add("delete-btn");
  toDoDiv.appendChild(deleted);

  // Append to list
  toDoList.appendChild(toDoDiv);

  // Store in local storage
  saveLocalTodos(todoText);

  // Clear input
  toDoInput.value = "";
}

function deleteCheck(event) {
  const item = event.target;

  // Delete todo
  if (
    item.classList.contains("delete-btn") ||
    item.parentElement.classList.contains("delete-btn")
  ) {
    const todo = item.classList.contains("delete-btn")
      ? item.parentElement
      : item.parentElement.parentElement;
    todo.classList.add("fall");
    removeLocalTodos(todo);
    todo.addEventListener("transitionend", function () {
      todo.remove();
    });
  }

  // Check mark
  if (
    item.classList.contains("check-btn") ||
    item.parentElement.classList.contains("check-btn")
  ) {
    const todo = item.classList.contains("check-btn")
      ? item.parentElement
      : item.parentElement.parentElement;
    todo.classList.toggle("completed");
  }
}

function saveLocalTodos(todo) {
  let todos;
  if (localStorage.getItem("todos") === null) {
    todos = [];
  } else {
    todos = JSON.parse(localStorage.getItem("todos"));
  }
  todos.push(todo);
  localStorage.setItem("todos", JSON.stringify(todos));
}

function getTodos() {
  let todos;
  if (localStorage.getItem("todos") === null) {
    todos = [];
  } else {
    todos = JSON.parse(localStorage.getItem("todos"));
  }

  todos.forEach(function (todoText) {
    const toDoDiv = document.createElement("div");
    toDoDiv.classList.add("todo");

    const newToDo = document.createElement("li");
    newToDo.innerText = todoText;
    newToDo.classList.add("todo-item");
    toDoDiv.appendChild(newToDo);

    const checked = document.createElement("button");
    checked.innerHTML = '<i class="fas fa-check"></i>';
    checked.classList.add("check-btn");
    toDoDiv.appendChild(checked);

    const deleted = document.createElement("button");
    deleted.innerHTML = '<i class="fas fa-trash"></i>';
    deleted.classList.add("delete-btn");
    toDoDiv.appendChild(deleted);

    toDoList.appendChild(toDoDiv);
  });
}

function removeLocalTodos(todo) {
  let todos;
  if (localStorage.getItem("todos") === null) {
    todos = [];
  } else {
    todos = JSON.parse(localStorage.getItem("todos"));
  }

  const todoIndex = todo.children[0].innerText;
  todos.splice(todos.indexOf(todoIndex), 1);
  localStorage.setItem("todos", JSON.stringify(todos));
}

function changeTheme(theme) {
  localStorage.setItem("savedTheme", theme);
  savedTheme = theme;

  // One source of truth for theming
  document.body.setAttribute("data-theme", theme);

  theme === "darker"
    ? document.getElementById("title").classList.add("darker-title")
    : document.getElementById("title").classList.remove("darker-title");
}

// Event Listeners
document.addEventListener("DOMContentLoaded", getTodos);
toDoButton.addEventListener("click", addToDo);
toDoList.addEventListener("click", deleteCheck);
