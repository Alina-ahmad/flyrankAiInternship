document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("settings-form");
  const submitBtn = document.getElementById("submit-btn");
  const successMessage = document.getElementById("success-message");

  const fields = ["fullName", "email", "password", "confirmPassword"];
  const inputs = Object.fromEntries(
    fields.map((id) => [id, document.getElementById(id)])
  );

  function getValues() {
    return {
      fullName: inputs.fullName.value,
      email: inputs.email.value,
      password: inputs.password.value,
      confirmPassword: inputs.confirmPassword.value,
    };
  }

  function showError(field, message) {
    const errorEl = document.getElementById(`${field}-error`);
    errorEl.textContent = message;
    inputs[field].classList.toggle("invalid", Boolean(message));
  }

  function updateSubmitState(isValid) {
    submitBtn.disabled = !isValid;
  }

  function runValidation() {
    const { isValid, errors } = validateForm(getValues());
    fields.forEach((field) => showError(field, errors[field]));
    updateSubmitState(isValid);
    return isValid;
  }

  // Validate on blur, not on every keystroke — per the spec.
  fields.forEach((field) => {
    inputs[field].addEventListener("blur", runValidation);
  });

  // Keep the submit button state in sync as the user types, without
  // showing error text until the field has actually been blurred once.
  fields.forEach((field) => {
    inputs[field].addEventListener("input", () => {
      const { isValid } = validateForm(getValues());
      updateSubmitState(isValid);
    });
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const isValid = runValidation();
    if (!isValid) return;

    successMessage.textContent = "Settings saved successfully.";
    form.reset();
    updateSubmitState(false);
    fields.forEach((field) => showError(field, ""));

    setTimeout(() => {
      successMessage.textContent = "";
    }, 3000);
  });
});
