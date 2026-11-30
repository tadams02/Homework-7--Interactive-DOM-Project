const encouragementMessages = [
  "Small steps still move you forward.",
  "You don't have to do it all at once.",
  "A little progress is worth celebrating.",
  "Start where you are. That's enough."
];

const taskForm = document.querySelector("#task-form");
const taskInput = document.querySelector("#task-input");
const taskList = document.querySelector("#task-list");
const taskPreview = document.querySelector("#task-preview");
const previewText = document.querySelector("#preview-text");
const inputHint = document.querySelector("#input-hint");
const listCount = document.querySelector("#list-count");
const emptyState = document.querySelector("#empty-state");
const encouragementTitle = document.querySelector("#encouragement-title");
const encouragementButton = document.querySelector("#encouragement-button");

let encouragementIndex = 0;

taskInput.addEventListener("input", () => {
  const taskName = taskInput.value.trim();
  const hasTaskName = taskName.length > 0;

  taskInput.classList.toggle("is-ready", hasTaskName);
  taskPreview.classList.toggle("is-active", hasTaskName);
  previewText.textContent = hasTaskName
    ? taskName
    : "Your next little win will appear here as you type.";
  inputHint.textContent = hasTaskName
    ? "Looks good. Add it when you're ready."
    : "Your idea will show up below.";
});

taskForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const taskName = taskInput.value.trim();
  if (!taskName) {
    taskInput.focus();
    return;
  }

  const listItem = document.createElement("li");
  listItem.className = "task-item";

  const taskText = document.createElement("span");
  taskText.className = "task-text";
  taskText.textContent = taskName;

  const removeButton = document.createElement("button");
  removeButton.className = "remove-button";
  removeButton.type = "button";
  removeButton.textContent = "Remove";
  removeButton.setAttribute("aria-label", `Remove ${taskName}`);
  removeButton.addEventListener("click", () => {
    listItem.remove();
    updateListStatus();
  });

  listItem.appendChild(taskText);
  listItem.appendChild(removeButton);
  taskList.appendChild(listItem);

  taskForm.reset();
  taskInput.classList.remove("is-ready");
  taskPreview.classList.remove("is-active");
  previewText.textContent = "Your next little win will appear here as you type.";
  inputHint.textContent = "Your idea will show up below.";
  updateListStatus();
  taskInput.focus();
});

encouragementButton.addEventListener("click", () => {
  encouragementIndex = (encouragementIndex + 1) % encouragementMessages.length;
  encouragementTitle.textContent = encouragementMessages[encouragementIndex];
});

function updateListStatus() {
  const taskCount = taskList.children.length;
  listCount.textContent = `${taskCount} ${taskCount === 1 ? "item" : "items"}`;
  emptyState.hidden = taskCount > 0;
}
