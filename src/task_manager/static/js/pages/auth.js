import { formSend } from "../auth/auth-form.js";
import { setupAuthSwitch } from "../auth/auth-view.js";
import { showPassword } from "../auth/password-visibility.js";
import { getAccessToken } from "../shared/token.js";
import { showError } from "../shared/error-message.js";

const errorMessage = document.querySelector("#error-message");
errorMessage.textContent = "";

setupAuthSwitch();
showPassword();
formSend();

const token = getAccessToken();

if (token) {
  try {
    const response = await fetch("/api/auth/session", {
      headers: { Authorization: `Bearer ${token}` },
    });

    if (response.ok) {
      window.location.replace("/tasks");
    } else if (response.status === 401) {
      sessionStorage.removeItem("access_token");
    }
  } catch (error) {
    showError(error.message);
  }
}
