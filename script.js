import {
  saveTodosIntoLocalStorage,
  getTodosFromLocalStorage,
  getDateRepresentation,
} from "./utils.js";

const addTodoInput = document.querySelector("[data-add-todo-input]");
const searchInput = document.querySelector("[data-search-todo-input]");
const addTodoButton = document.querySelector("[data-add-todo-btn]");
const todoContainer = document.querySelector("[data-todo-container]");
const todoTemplate = document.querySelector("[data-todo-template]");

let todoList = getTodosFromLocalStorage();
let filteredTodoList = [];

addTodoInput.addEventListener("input", () => {
  if (searchInput.value.trim()) {
    searchInput.value = "";
    renderTodos();
  }
});

addTodoButton.addEventListener("click", () => {
  if (addTodoInput.value.trim()) {
    const newTodo = {
      id: Date.now(),
      text: addTodoInput.value.trim(),
      completed: false,
      createdDate: getDateRepresentation(new Date()),
    };
    todoList.push(newTodo);
    addTodoInput.value = "";

    saveTodosIntoLocalStorage(todoList);
    renderTodos();
  }
});

const filterAndRenderFilteredTodos = (searchValue) => {
  filteredTodoList = todoList.filter((t) => {
    return t.text.includes(searchValue);
  });
  renderFilteredTodos();
};

searchInput.addEventListener("input", (e) => {
  const searchValue = e.target.value.trim();

  filterAndRenderFilteredTodos(searchValue);
});

const createTodoLayout = (todo) => {
  const todoElement = document.importNode(todoTemplate.content, true);

  const checkbox = todoElement.querySelector("[data-todo-checkbox]");
  checkbox.checked = todo.completed;

  const todoText = todoElement.querySelector("[data-todo-text]");
  todoText.textContent = todo.text;

  const todoDate = todoElement.querySelector("[data-todo-date]");
  todoDate.textContent = todo.createdDate;

  const removeTodoButton = todoElement.querySelector("[remove-todo-btn]");
  removeTodoButton.disabled = !todo.completed;

  checkbox.addEventListener("change", (e) => {
    todoList = todoList.map((t) => {
      if (t.id === todo.id) {
        t.completed = e.target.checked;
      }
      return t;
    });
    saveTodosIntoLocalStorage(todoList);

    if (searchInput.value.trim()) {
      filterAndRenderFilteredTodos(searchInput.value.trim());
    } else {
      renderTodos();
    }
  });

  removeTodoButton.addEventListener("click", () => {
    todoList = todoList.filter((t) => {
      if (t.id !== todo.id) {
        return t;
      }
    });
    saveTodosIntoLocalStorage(todoList);

    if (searchInput.value.trim()) {
      filterAndRenderFilteredTodos(searchInput.value.trim());
    } else {
      renderTodos();
    }
  });

  return todoElement;
};

const renderTodos = () => {
  todoContainer.innerHTML = "";

  if (todoList.length === 0) {
    todoContainer.innerHTML = "<h3>No todos...</h3>";
    return;
  }

  todoList.forEach((todo) => {
    const todoElement = createTodoLayout(todo);
    todoContainer.append(todoElement);
  });
};

const renderFilteredTodos = () => {
  todoContainer.innerHTML = "";

  if (filteredTodoList.length === 0) {
    todoContainer.innerHTML = "<h3>No todos...</h3>";
    return;
  }

  filteredTodoList.forEach((todo) => {
    const todoElement = createTodoLayout(todo);
    todoContainer.append(todoElement);
  });
};

renderTodos();
