export function setupAuthSwitch() {
  const loginPanel = document.querySelector("#login-panel");
  const registerPanel = document.querySelector("#register-panel");

  document.querySelectorAll("[data-auth-view]").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();

      const showRegistration = link.dataset.authView === "register";
      loginPanel.hidden = showRegistration;
      registerPanel.hidden = !showRegistration;

      document.getElementById("error-message").textContent = "";
    });
  });
}
