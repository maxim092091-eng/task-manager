export function showPassword() {
  document.querySelectorAll(".password-field button").forEach((button) => {
    button.addEventListener("click", (event) => {
      event.preventDefault();

      const passwordInput = button.parentElement.querySelector("input");

      passwordInput.type =
        passwordInput.type === "password" ? "text" : "password";

      button.classList.toggle("active");
    });
  });
}
