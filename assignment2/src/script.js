document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("settings-form");
  const submitBtn = document.getElementById("submit-btn");
  const successMessage = document.getElementById("success-message");
  const progressFill = document.getElementById("progress-fill");
  const progressLabel = document.getElementById("progress-label");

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

  function updateProgress(errors) {
    const readyCount = fields.filter((f) => errors[f] === "").length;
    fields.forEach((f) => {
      inputs[f].classList.toggle("valid", errors[f] === "" && inputs[f].value !== "");
    });
    const pct = (readyCount / fields.length) * 100;
    progressFill.style.width = `${pct}%`;
    progressLabel.textContent = `${readyCount} of ${fields.length} fields ready`;
  }

  function updateSubmitState(isValid) {
    submitBtn.disabled = !isValid;
  }

  function runValidation() {
    const { isValid, errors } = validateForm(getValues());
    fields.forEach((field) => showError(field, errors[field]));
    updateProgress(errors);
    updateSubmitState(isValid);
    return isValid;
  }

  // Full error text only appears on blur, per the spec — but the
  // progress bar and checkmarks update live as the person types, so
  // the form still feels responsive without shouting errors early.
  fields.forEach((field) => {
    inputs[field].addEventListener("blur", runValidation);
  });

  fields.forEach((field) => {
    inputs[field].addEventListener("input", () => {
      const { isValid, errors } = validateForm(getValues());
      updateProgress(errors);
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
    fields.forEach((field) => {
      showError(field, "");
      inputs[field].classList.remove("valid");
    });
    progressFill.style.width = "0%";
    progressLabel.textContent = `0 of ${fields.length} fields ready`;

    setTimeout(() => {
      successMessage.textContent = "";
    }, 3000);
  });
});
