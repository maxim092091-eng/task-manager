import { createNewTask, updateTask, deleteTask } from "./api-tasks.js";
import { createTaskModal, createConfirmModal, setupModal } from "./modal.js";
import { handleRequest } from "./request.js";

function setupCreateTaskForm(refreshTasks) {
  const createTaskForm = document.getElementById("modal-form");

  createTaskForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const formData = new FormData(createTaskForm);
    const data = Object.fromEntries(formData);

    const result = await handleRequest(
      createNewTask,
      "Failed to create task",
      data,
    );

    if (result === null) {
      return;
    }

    createTaskForm.closest("dialog").close();

    refreshTasks();
  });
}

export function setupModalCreateTask(refreshTasks) {
  document
    .getElementById("create-task-open-modal")
    .addEventListener("click", () => {
      const [dialog, closeButton] = createTaskModal(
        undefined,
        undefined,
        "Create",
      );
      setupModal(dialog, closeButton);
      setupCreateTaskForm(refreshTasks);
    });
}

function setupUpdateTaskForm(taskId, refreshTasks) {
  const updateTaskForm = document.getElementById("modal-form");

  updateTaskForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const formData = new FormData(updateTaskForm);
    const data = Object.fromEntries(formData);

    const result = await handleRequest(
      updateTask,
      "Failed to update task",
      data,
      taskId,
      "context",
    );

    if (result === null) {
      return;
    }

    updateTaskForm.closest("dialog").close();

    refreshTasks();
  });
}

export function setupModalUpdateTask(refreshTasks) {
  const updateTaskOpenModals = document.querySelectorAll(
    ".update-task-open-modal",
  );

  updateTaskOpenModals.forEach((element) => {
    element.addEventListener("click", () => {
      const task = element.parentElement;

      const [dialog, closeButton] = createTaskModal(
        task.querySelector("h3").textContent,
        task.querySelector(".task-description").textContent,
        "Update",
      );

      setupModal(dialog, closeButton);
      setupUpdateTaskForm(task.querySelector(".id").textContent, refreshTasks);
    });
  });
}

export function setupUpdateTaskStatus(refreshTasks) {
  const updateTaskSelect = document.querySelectorAll(".status-select");

  updateTaskSelect.forEach((element) => {
    let previousStatus = element.value;

    element.addEventListener("change", async () => {
      const task = element.parentElement;
      const newStatus = element.value;

      element.disabled = true;

      const result = await handleRequest(
        updateTask,
        "Failed to update task",
        { status: newStatus },
        task.querySelector(".id").textContent,
        "status",
      );

      if (result === null) {
        element.value = previousStatus;
        element.disabled = false;
        return;
      }

      element.disabled = false;
      previousStatus = newStatus;
      refreshTasks();
    });
  });
}

function setupDeleteTask(taskId, refreshTasks) {
  const confirmDeleteModal = document.getElementById("confirm-button");

  confirmDeleteModal.addEventListener("click", async () => {
    const result = await handleRequest(
      deleteTask,
      "Failed to delete task",
      taskId,
    );

    if (result === null) {
      return;
    }

    confirmDeleteModal.closest("dialog").close();
    refreshTasks();
  });
}

export function setupModalDeleteTask(refreshTasks) {
  const deleteTaskButtons = document.querySelectorAll(".delete-button");

  deleteTaskButtons.forEach((element) => {
    element.addEventListener("click", () => {
      const task = element.parentElement;

      const taskTitle = task.querySelector("h3");
      const [dialog, cancelButton] = createConfirmModal(
        `Are you sure want to delete the task "${taskTitle.textContent}"?`,
      );

      setupModal(dialog, cancelButton);
      setupDeleteTask(task.querySelector(".id").textContent, refreshTasks);
    });
  });
}

export function setupShowMoreButton() {
  document.querySelectorAll(".show-more").forEach((element) => {
    const description = element.parentElement.querySelector(".task-description");

    description.classList.remove("collapsed");
    const fullHeight = description.clientHeight;

    description.classList.add("collapsed");
    const collapsedHeight = description.clientHeight;

    element.hidden = fullHeight > collapsedHeight ? false : true;

    element.addEventListener("click", () => {
      description.classList.toggle("collapsed");

      element.textContent = description.classList.contains("collapsed")
        ? "More"
        : "Less";
    });
  });
}
