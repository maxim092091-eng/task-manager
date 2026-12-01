import { debounce } from "../shared/debounce.js";

export function setupTaskFilterForm(refreshTasks) {
  const debouncedLoadTasks = debounce(() => refreshTasks(true), 500);

  document
    .getElementById("task-filters-form")
    .addEventListener("change", debouncedLoadTasks);
}

export function setupTaskPageForm(refreshTasks) {
  const form = document.getElementById("select-page-form");

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const submitButton = form.querySelector('button[type="submit"]');

    submitButton.disabled = true;
    await refreshTasks();
    submitButton.disabled = false;
  });
}

export function setupPageButtons(refreshTasks) {
  const currentPageNumInput = document.getElementById("current-page-num");
  const debouncedLoadTasks = debounce(() => refreshTasks(), 500);

  document
    .getElementById("previous-page-button")
    .addEventListener("click", () => {
      const newPage = Number(currentPageNumInput.value) - 1;

      if (newPage >= 1) {
        currentPageNumInput.value = newPage;
        debouncedLoadTasks();
      }
    });

  document.getElementById("next-page-button").addEventListener("click", () => {
    const newPage = Number(currentPageNumInput.value) + 1;
    const maxPage = Number(currentPageNumInput.max);

    if (newPage <= maxPage) {
      currentPageNumInput.value = newPage;
      debouncedLoadTasks();
    }
  });
}
