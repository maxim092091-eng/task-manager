export function setupModal(modal, close) {
  modal.addEventListener("close", () => {
    modal.remove();
  });

  close.addEventListener("click", () => {
    modal.close();
  });

  modal.showModal();
}

export function createTaskModal(title = "", description = "", buttonText) {
  const dialog = document.createElement("dialog");

  const form = document.createElement("form");
  form.id = "modal-form";

  const titleInput = document.createElement("input");
  titleInput.type = "text";
  titleInput.name = "title";
  titleInput.placeholder = "Enter title";
  titleInput.value = title;
  titleInput.required = true;
  titleInput.maxLength = 80;

  const descriptionInput = document.createElement("textarea");
  descriptionInput.name = "description";
  descriptionInput.placeholder = "Enter description";
  descriptionInput.value = description;
  descriptionInput.maxLength = 500;

  const errorMessage = document.createElement("p");
  errorMessage.setAttribute("role", "alert");
  errorMessage.dataset.errorMessage = "";

  const dialogButtons = document.createElement("div");
  dialogButtons.classList.add("modal-buttons");

  const closeDialogButton = document.createElement("button");
  closeDialogButton.type = "button";
  closeDialogButton.textContent = "Close";

  const submitFormButton = document.createElement("button");
  submitFormButton.type = "submit";
  submitFormButton.textContent = buttonText;

  dialogButtons.append(closeDialogButton, submitFormButton);

  form.append(titleInput, descriptionInput, errorMessage, dialogButtons);

  dialog.append(form);

  document.body.append(dialog);

  return [dialog, closeDialogButton];
}

export function createConfirmModal(message) {
  const dialog = document.createElement("dialog");
  dialog.id = "confirm-modal";

  const messageElement = document.createElement("p");
  messageElement.textContent = message;

  const dialogButtons = document.createElement("div");
  dialogButtons.classList.add("modal-buttons");

  const cancelButton = document.createElement("button");
  cancelButton.type = "button";
  cancelButton.textContent = "Cancel";

  const confirmButton = document.createElement("button");
  confirmButton.type = "button";
  confirmButton.id = "confirm-button";
  confirmButton.textContent = "Confirm";

  dialogButtons.append(cancelButton, confirmButton);

  dialog.append(messageElement, dialogButtons);

  document.body.append(dialog);

  return [dialog, cancelButton];
}
