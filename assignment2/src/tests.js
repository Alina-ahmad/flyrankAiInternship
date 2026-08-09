// Dependency-free test suite — uses only Node's built-in "assert" module,
// so it runs with a plain `node tests.js`, no npm install required.

const assert = require("assert");
const {
  validateFullName,
  validateEmail,
  validatePassword,
  validateConfirmPassword,
  validateForm,
} = require("./validation");

let passed = 0;
let failed = 0;

function test(name, fn) {
  try {
    fn();
    console.log(`  PASS  ${name}`);
    passed++;
  } catch (err) {
    console.log(`  FAIL  ${name}`);
    console.log(`        ${err.message}`);
    failed++;
  }
}

console.log("Running settings form validation tests...\n");

test("valid submission passes with no errors", () => {
  const { isValid, errors } = validateForm({
    fullName: "Laiba Ahmad",
    email: "laiba@example.com",
    password: "password123",
    confirmPassword: "password123",
  });
  assert.strictEqual(isValid, true);
  Object.values(errors).forEach((msg) => assert.strictEqual(msg, ""));
});

test("full name: empty is rejected", () => {
  assert.notStrictEqual(validateFullName(""), "");
});

test("full name: single character is rejected", () => {
  assert.notStrictEqual(validateFullName("A"), "");
});

test("email: missing @ is rejected", () => {
  assert.notStrictEqual(validateEmail("not-an-email"), "");
});

test("email: valid format is accepted", () => {
  assert.strictEqual(validateEmail("user@example.com"), "");
});

test("password: too short is rejected", () => {
  assert.notStrictEqual(validatePassword("abc123"), "");
});

test("password: no digit is rejected", () => {
  assert.notStrictEqual(validatePassword("abcdefgh"), "");
});

test("password: valid password is accepted", () => {
  assert.strictEqual(validatePassword("abcdefg1"), "");
});

test("confirm password: mismatch is rejected", () => {
  assert.notStrictEqual(validateConfirmPassword("abcdefg1", "abcdefg2"), "");
});

test("confirm password: match is accepted", () => {
  assert.strictEqual(validateConfirmPassword("abcdefg1", "abcdefg1"), "");
});

test("form: multiple invalid fields all report errors", () => {
  const { isValid, errors } = validateForm({
    fullName: "",
    email: "bad",
    password: "123",
    confirmPassword: "456",
  });
  assert.strictEqual(isValid, false);
  assert.notStrictEqual(errors.fullName, "");
  assert.notStrictEqual(errors.email, "");
  assert.notStrictEqual(errors.password, "");
  assert.notStrictEqual(errors.confirmPassword, "");
});

console.log(`\n${passed} passed, ${failed} failed`);
process.exit(failed > 0 ? 1 : 0);
