import { renderCurrentUsername } from "./render.js";
import { getCurrentUsername, deleteUser } from "./api-tasks.js";
import { createConfirmModal, setupModal } from "./modal.js";
import { handleRequest } from "./request.js";

export async function setupUsername() {
  const username = await handleRequest(
    getCurrentUsername,
    "Failed to load username",
  );

  if (username === null) {
    return;
  }

  renderCurrentUsername(username);
}

function setupDeleteUserButton() {
  document
    .getElementById("confirm-button")
    .addEventListener("click", async () => {
      const result = await handleRequest(
        deleteUser,
        "Failed to delete account",
      );

      if (result === null) {
        return;
      }

      sessionStorage.removeItem("access_token");
      window.location.replace("/");
    });
}

export function setupModalDeleteUser() {
  document.getElementById("delete-account").addEventListener("click", () => {
    const [dialog, cancelButton] = createConfirmModal(
      "Are you sure you want to delete your account?",
    );

    setupModal(dialog, cancelButton);
    setupDeleteUserButton();
  });
}

export function setupLogOutbutton() {
  document.getElementById("log-out").addEventListener("click", () => {
    sessionStorage.removeItem("access_token");
    window.location.replace("/");
  });
}
