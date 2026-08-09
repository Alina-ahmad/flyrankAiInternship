const form = document.getElementById('settingsForm');
const messageBox = document.getElementById('formMessage');

const fields = {
  fullName: document.getElementById('fullName'),
  email: document.getElementById('email'),
  password: document.getElementById('password'),
  confirmPassword: document.getElementById('confirmPassword'),
  age: document.getElementById('age'),
  timezone: document.getElementById('timezone')
};

const errorFields = {
  fullName: document.getElementById('fullNameError'),
  email: document.getElementById('emailError'),
  password: document.getElementById('passwordError'),
  confirmPassword: document.getElementById('confirmPasswordError'),
  age: document.getElementById('ageError'),
  timezone: document.getElementById('timezoneError')
};

function setError(fieldName, message) {
  fields[fieldName].setAttribute('aria-invalid', 'true');
  errorFields[fieldName].textContent = message;
}

function clearError(fieldName) {
  fields[fieldName].removeAttribute('aria-invalid');
  errorFields[fieldName].textContent = '';
}

function validateName() {
  const value = fields.fullName.value.trim();
  if (!value) {
    setError('fullName', 'Full name is required.');
    return false;
  }
  if (value.length < 2) {
    setError('fullName', 'Full name must be at least 2 characters.');
    return false;
  }
  clearError('fullName');
  return true;
}

function validateEmail() {
  const value = fields.email.value.trim();
  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!value) {
    setError('email', 'Email is required.');
    return false;
  }
  if (!pattern.test(value)) {
    setError('email', 'Please enter a valid email address.');
    return false;
  }
  clearError('email');
  return true;
}

function validatePassword() {
  const value = fields.password.value;
  const strongPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z\d]).{8,}$/;

  if (!value) {
    setError('password', 'Password is required.');
    return false;
  }
  if (!strongPattern.test(value)) {
    setError('password', 'Use 8+ chars with upper, lower, number, and symbol.');
    return false;
  }
  clearError('password');
  return true;
}

function validateConfirmPassword() {
  if (!fields.confirmPassword.value) {
    setError('confirmPassword', 'Please confirm your password.');
    return false;
  }
  if (fields.confirmPassword.value !== fields.password.value) {
    setError('confirmPassword', 'Passwords must match.');
    return false;
  }
  clearError('confirmPassword');
  return true;
}

function validateAge() {
  const value = Number(fields.age.value);
  if (!fields.age.value) {
    setError('age', 'Age is required.');
    return false;
  }
  if (!Number.isInteger(value) || value < 13 || value > 120) {
    setError('age', 'Age must be between 13 and 120.');
    return false;
  }
  clearError('age');
  return true;
}

function validateTimezone() {
  if (!fields.timezone.value) {
    setError('timezone', 'Please select a time zone.');
    return false;
  }
  clearError('timezone');
  return true;
}

function validateForm() {
  const checks = [
    validateName(),
    validateEmail(),
    validatePassword(),
    validateConfirmPassword(),
    validateAge(),
    validateTimezone()
  ];

  return checks.every(Boolean);
}

Object.values(fields).forEach((field) => {
  field.addEventListener('input', () => {
    if (field === fields.fullName) validateName();
    if (field === fields.email) validateEmail();
    if (field === fields.password) {
      validatePassword();
      if (fields.confirmPassword.value) validateConfirmPassword();
    }
    if (field === fields.confirmPassword) validateConfirmPassword();
    if (field === fields.age) validateAge();
    if (field === fields.timezone) validateTimezone();
  });
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const isValid = validateForm();

  if (!isValid) {
    messageBox.textContent = 'Please fix the highlighted errors.';
    messageBox.className = 'form-message error';
    return;
  }

  messageBox.textContent = 'Settings saved successfully!';
  messageBox.className = 'form-message success';
  form.reset();
});
