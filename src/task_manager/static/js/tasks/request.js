import { showError } from "../shared/error-message.js";

export async function handleRequest(callback, fallbackMessage, ...args) {
  const errorMessage = document.getElementById("error-message");
  errorMessage.textContent = "";

  try {
    const result = await callback(...args);
    return result;
  } catch (error) {
    showError(
      error instanceof Error && error.message
        ? error.message
        : `${fallbackMessage}`,
    );
  }
  return null;
}
