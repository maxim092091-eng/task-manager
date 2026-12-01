import { getTasks } from "./api-tasks.js";
import { renderTasks } from "./render.js";
import { handleRequest } from "./request.js";

export async function loadTasks(firstCurrentPageNum = false) {
  const taskFiltersformData = new FormData(
    document.getElementById("task-filters-form"),
  );
  const pageFormData = new FormData(
    document.getElementById("select-page-form"),
  );

  const currentPageInput = document.getElementById("current-page-num");

  if (!currentPageInput.reportValidity()) {
    return false;
  }

  const data = await handleRequest(
    getTasks,
    "Failed to load tasks",
    firstCurrentPageNum,
    taskFiltersformData,
    pageFormData,
  );

  if (data === null) {
    return false;
  }

  renderTasks(data);
  return true;
}
