# Workflow Comparison: Round 1 vs Round 2

## Round 1 — Vague Prompt
Used a single vague prompt: "Build a settings form with validation." The AI (GitHub Copilot, Agent mode) generated a settings form, but not the one specified by the assignment — it produced fields like Age and Time Zone with a "send me updates" checkbox, instead of name/email/password fields. No tests were written, no accessibility attributes were added, and no verification step ran. Per the assignment's Round 1 instructions, this incorrect output was accepted as-is.

## Round 2 — Precise Prompt
Used a precise prompt specifying exact fields (full name, email, password, confirm password), explicit validation rules per field, blur-triggered inline errors, a disabled submit button until the form is valid, accessibility requirements (label/htmlFor, aria-describedby), and an explicit instruction to write and run tests.

Copilot's Plan mode attempt hit a credit/quota limit mid-task and failed twice without producing files. Round 2 was completed as a plain HTML/CSS/JS implementation with a dependency-free Node test suite, matching the same prompt's requirements, plus a live completion tracker showing how many fields are currently valid.

## Key Differences
- **Correctness**: Round 1's output didn't match the requested feature at all — wrong fields entirely. Round 2 matched every specified field and validation rule.
- **Accessibility**: Round 1 had no label associations or aria attributes. Round 2 uses `<label for>` and `aria-describedby` on every input.
- **Edge cases**: Round 2 explicitly handles empty fields, short passwords, missing digits, password mismatch, and invalid email format — each covered by a dedicated test. Round 1 had no validation logic to test.
- **Review effort**: Round 1 required no review (accepted blindly per instructions) but was unusable as delivered. Round 2 required more upfront prompt-writing effort but needed zero manual fixes afterward — verified via `node tests.js` (11/11 passing).

## AI Mistake Caught
Round 1's output silently substituted an unrelated form (Age, Time Zone, an updates checkbox) for the requested settings form (name, email, password, confirm password). This is a clear example of a vague prompt letting the AI fill in its own assumptions rather than asking for or matching the actual requirement.