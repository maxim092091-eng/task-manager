import { loadTasks } from "../tasks/tasks-list.js";
import {
  setupUsername,
  setupLogOutbutton,
  setupModalDeleteUser,
} from "../tasks/account-actions.js";
import {
  setupTaskFilterForm,
  setupTaskPageForm,
  setupPageButtons,
} from "../tasks/pagination.js";
import {
  setupModalCreateTask,
  setupModalUpdateTask,
  setupUpdateTaskStatus,
  setupModalDeleteTask,
  setupShowMoreButton,
} from "../tasks/tasks-action.js";

async function refreshTasks(firstPage = false) {
  const loaded = await loadTasks(firstPage);

  if (!loaded) {
    return;
  }

  setupModalUpdateTask(refreshTasks);
  setupUpdateTaskStatus(refreshTasks);
  setupModalDeleteTask(refreshTasks);
  setupShowMoreButton(refreshTasks);
}

setupUsername();
refreshTasks();
setupTaskFilterForm(refreshTasks);
setupTaskPageForm(refreshTasks);
setupPageButtons(refreshTasks);
setupModalCreateTask(refreshTasks);
setupLogOutbutton();
setupModalDeleteUser();
