import { getAccessToken } from "../shared/token.js";

export async function getTasks(
  firstCurrentPageNum = false,
  taskFiltersData,
  pageData,
) {
  const currentPageNum = firstCurrentPageNum
    ? 1
    : Number(pageData.get("current_page_num") ?? 1);

  taskFiltersData.set("current_page_num", String(currentPageNum));

  const params = new URLSearchParams(taskFiltersData);

  const response = await fetch(`/api/tasks?${params}`, {
    headers: { Authorization: `Bearer ${getAccessToken()}` },
  });

  await checkResponse(response);

  return { ...(await response.json()), current_page_num: currentPageNum };
}

export async function getCurrentUsername() {
  const response = await fetch("/api/users/username", {
    headers: { Authorization: `Bearer ${getAccessToken()}` },
  });

  await checkResponse(response);

  return response.json();
}

export async function createNewTask(data) {
  const response = await fetch("/api/tasks", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${getAccessToken()}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  await checkResponse(response);
}

export async function updateTask(data, taskId, status) {
  const response = await fetch(`/api/tasks/${taskId}/${status}`, {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${getAccessToken()}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  await checkResponse(response);
}

export async function deleteTask(taskId) {
  const response = await fetch(`/api/tasks/${taskId}`, {
    method: "delete",
    headers: { Authorization: `Bearer ${getAccessToken()}` },
  });

  await checkResponse(response);
}

export async function deleteUser() {
  const response = await fetch("/api/users/delete", {
    method: "delete",
    headers: { Authorization: `Bearer ${getAccessToken()}` },
  });

  await checkResponse(response);
}

async function checkResponse(response) {
  if (response.ok) return;

  const responseData = await response.json();
  handleResponseStatus(response.status, responseData);
}

function handleResponseStatus(status, data = {}) {
  if (status === 401) {
    sessionStorage.removeItem("access_token");
    window.location.href = "/";
    throw new Error("Session expired");
  }

  throw new Error(data.error || `HTTP error: ${status}`);
}
