/* Controladores de las pantallas de registro e inicio de sesión. */
(() => {
  "use strict";

  const form = document.querySelector("[data-auth-form]");
  const alertBox = document.querySelector("[data-alert]");
  const toggles = document.querySelectorAll("[data-password-toggle]");

  const activeUser = IdiomaxStore.currentUser();
  if (activeUser && document.body.dataset.page !== "app") {
    window.location.replace("app.html");
  }

  toggles.forEach((button) => {
    button.addEventListener("click", () => {
      const input = document.getElementById(button.dataset.passwordToggle);
      const visible = input.type === "text";
      input.type = visible ? "password" : "text";
      button.textContent = visible ? "👁️" : "🙈";
      button.setAttribute("aria-label", visible ? "Mostrar contraseña" : "Ocultar contraseña");
    });
  });

  function showAlert(message, type = "error") {
    if (!alertBox) return;
    alertBox.textContent = message;
    alertBox.className = `alert alert-${type}`;
    alertBox.hidden = false;
  }

  function setLoading(button, loading) {
    button.disabled = loading;
    button.dataset.originalText ||= button.textContent;
    button.textContent = loading ? "Procesando..." : button.dataset.originalText;
  }

  if (form) {
    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      alertBox.hidden = true;

      const submitButton = form.querySelector('button[type="submit"]');
      const values = Object.fromEntries(new FormData(form));
      setLoading(submitButton, true);

      try {
        if (form.dataset.authForm === "register") {
          if (values.password !== values.confirmPassword) {
            throw new Error("Las contraseñas no coinciden.");
          }
          if (!values.acceptTerms) {
            throw new Error("Debes aceptar el uso educativo y responsable de la plataforma.");
          }
          await IdiomaxStore.register(values);
        } else {
          await IdiomaxStore.login(values);
        }
        showAlert("Acceso correcto. Abriendo tu espacio de aprendizaje...", "success");
        setTimeout(() => window.location.replace("app.html"), 450);
      } catch (error) {
        showAlert(error.message || "No se pudo completar la operación.");
      } finally {
        setLoading(submitButton, false);
      }
    });
  }
})();
