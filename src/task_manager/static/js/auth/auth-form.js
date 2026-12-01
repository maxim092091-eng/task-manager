import { showError } from "../shared/error-message.js";
import { auth } from "./auth-api.js";

export function formSend() {
  document.querySelectorAll("form").forEach((form) => {
    form.addEventListener("submit", async (event) => {
      event.preventDefault();

      const button = form.querySelector('button[type="submit"]');

      button.disabled = true;

      try {
        const data = await auth(new FormData(form), form.action);

        sessionStorage.setItem("access_token", data.access_token);
        window.location.replace("/tasks");
      } catch (error) {
        showError(error.message);
      } finally {
        await new Promise((resolve) => setTimeout(resolve, 2000));
        button.disabled = false;
      }
    });
  });
}
