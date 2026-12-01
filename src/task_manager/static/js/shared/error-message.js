export function showError(message) {
  const modalError = document.querySelector(
    "dialog[open] [data-error-message]",
  );
  const target = modalError ?? document.getElementById("error-message");

  target.textContent = message;
}
