// Pure validation functions — no DOM access — so they can be unit tested
// directly with Node, and also loaded in the browser via a <script> tag.

function validateFullName(value) {
  if (!value || !value.trim()) return "Full name is required.";
  if (value.trim().length < 2) return "Full name must be at least 2 characters.";
  return "";
}

function validateEmail(value) {
  if (!value || !value.trim()) return "Email is required.";
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(value.trim())) return "Enter a valid email address.";
  return "";
}

function validatePassword(value) {
  if (!value) return "Password is required.";
  if (value.length < 8) return "Password must be at least 8 characters.";
  if (!/\d/.test(value)) return "Password must contain at least one number.";
  return "";
}

function validateConfirmPassword(password, confirmValue) {
  if (!confirmValue) return "Please confirm your password.";
  if (confirmValue !== password) return "Passwords do not match.";
  return "";
}

// Runs all four checks and returns { isValid, errors }
function validateForm({ fullName, email, password, confirmPassword }) {
  const errors = {
    fullName: validateFullName(fullName),
    email: validateEmail(email),
    password: validatePassword(password),
    confirmPassword: validateConfirmPassword(password, confirmPassword),
  };
  const isValid = Object.values(errors).every((msg) => msg === "");
  return { isValid, errors };
}

// Export for Node (tests) while staying usable as globals in the browser.
if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    validateFullName,
    validateEmail,
    validatePassword,
    validateConfirmPassword,
    validateForm,
  };
}
