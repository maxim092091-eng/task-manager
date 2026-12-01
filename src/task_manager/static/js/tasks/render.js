export function renderTasks({ tasks, num_tasks, num_pages, current_page_num }) {
  const tasksContainer = document.getElementById("task-container");
  const taskCountElement = document.getElementById("num-tasks");
  const numPagesElement = document.getElementById("num-page");
  const currentPageInput = document.getElementById("current-page-num");

  tasksContainer.replaceChildren();

  let position = 1;

  if (tasks.length > 0) {
    for (const task of tasks) {
      const taskNumber = (current_page_num - 1) * 10 + position;
      tasksContainer.append(createTaskElement(task, taskNumber));
      position++;
    }
  } else {
    const message = document.createElement("p");
    message.textContent = "No tasks found";

    tasksContainer.append(message);
  }

  const current_num_tasks =
    current_page_num == num_pages ? num_tasks : current_page_num * 10;
  taskCountElement.textContent = `${current_num_tasks}/${num_tasks} tasks`;

  currentPageInput.value = current_page_num;
  currentPageInput.max = num_pages;

  numPagesElement.textContent = `/${num_pages}`;
}

function createTaskElement(task, taskNumber) {
  const taskElement = document.createElement("article");

  const taskIdElement = document.createElement("p");
  taskIdElement.textContent = task.id;
  taskIdElement.hidden = true;
  taskIdElement.classList.add("id");

  const taskNumberElement = document.createElement("p");
  taskNumberElement.textContent = taskNumber;

  const title = document.createElement("h3");
  title.textContent = task.title;
  title.classList.add("text-wrap");

  const descriptionContainer = document.createElement("div");
  descriptionContainer.classList.add("task-description-container");

  const description = document.createElement("p");
  description.textContent = task.description;
  description.classList.add("task-description", "collapsed", "text-wrap");

  const moreDetailDescription = document.createElement("button");
  moreDetailDescription.type = "button";
  moreDetailDescription.classList.add("show-more", "button-compact");
  moreDetailDescription.textContent = "More";

  descriptionContainer.append(description, moreDetailDescription);

  const statusSelect = document.createElement("select");
  statusSelect.classList.add("status-select");

  const statusTodoOption = document.createElement("option");
  statusTodoOption.value = "todo";
  statusTodoOption.textContent = "To do";

  const statusInProgressOption = document.createElement("option");
  statusInProgressOption.value = "in_progress";
  statusInProgressOption.textContent = "In progress";

  const statusDoneOption = document.createElement("option");
  statusDoneOption.value = "done";
  statusDoneOption.textContent = "Done";

  switch (task.status) {
    case "todo":
      statusTodoOption.selected = true;
      break;
    case "in_progress":
      statusInProgressOption.selected = true;
      break;
    case "done":
      statusDoneOption.selected = true;
      break;
  }

  statusSelect.append(
    statusTodoOption,
    statusInProgressOption,
    statusDoneOption,
  );

  const createdAt = document.createElement("p");
  createdAt.textContent = task.created_at;

  const updateTaskButton = document.createElement("button");
  updateTaskButton.type = "button";
  updateTaskButton.classList.add("update-task-open-modal", "button-compact");
  updateTaskButton.textContent = "Update";

  const deleteTaskButton = document.createElement("button");
  deleteTaskButton.type = "button";
  deleteTaskButton.classList.add(
    "delete-button",
    "button-compact",
    "button-danger",
  );
  deleteTaskButton.textContent = "Delete";

  taskElement.append(
    taskIdElement,
    taskNumberElement,
    title,
    descriptionContainer,
    statusSelect,
    createdAt,
    updateTaskButton,
    deleteTaskButton,
  );

  return taskElement;
}

export function renderCurrentUsername({ username }) {
  const currentUsernameElement = document.getElementById(
    "task-current-username",
  );
  currentUsernameElement.textContent = `${username}'s tasks`;
}
