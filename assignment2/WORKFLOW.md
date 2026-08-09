# Workflow Comparison: Round 1 vs Round 2

## Round 1 — Vague Prompt
Used a single vague prompt: "Build a settings form with validation." The AI (GitHub Copilot Agent mode) generated a settings form, but it was not the form specified in the assignment — it produced fields like Age and Time Zone with a "send me updates" checkbox instead of name/email/password fields. No tests were written. No accessibility attributes were added. There was no verification step, so incorrect output was accepted as-is per the assignment's Round 1 instructions.

## Round 2 — Precise Prompt
Used a precise prompt specifying exact fields (full name, email, password, confirm password), explicit validation rules per field, blur-based inline error display, disabled submit until valid, accessibility requirements (label/htmlFor, aria-describedby), and an explicit instruction to write and run tests.

Copilot's Plan mode attempt hit a credit/quota limit mid-task and failed twice without producing files. Round 2 was completed with a plain HTML/CSS/JS implementation and a dependency-free Node test suite, matching the same prompt's requirements.

## Key Differences (from diff)
- **Correctness**: Round 1's output didn't match the requested feature at all (wrong fields entirely). Round 2 matched every specified field and rule.
- **Accessibility**: Round 1 had no label associations or aria attributes. Round 2 used `<label for>` + `aria-describedby` on every field.
- **Edge cases**: Round 2 explicitly handles empty fields, short passwords, password mismatch, and invalid email format — each with a dedicated test. Round 1 had no validation logic tested at all.
- **Review effort**: Round 1 required no review (accepted blindly per instructions) but was unusable as-is. Round 2 required upfront prompt-writing effort but needed zero manual fixes — verified via `node tests.js` (11/11 passing).

## AI Mistake Caught
Round 1's output silently built the wrong form entirely (Age/Time Zone/Updates checkbox) instead of the requested settings form (name/email/password) — a clear example of a vague prompt letting the AI substitute its own assumption for the actual requirement.
