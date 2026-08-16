# Atlas AI Development Rules

## Project

Atlas AI Operating System

## Tech Stack

- Node.js
- TypeScript
- PostgreSQL
- Git

## Code Style

- Use Typescript whenever possible.
- Keep functions small.
- Write descriptive variables.
- Prefrer reusable components.
- Document important logic.

## Git 

Use Conventional Commits

Example are:
feat;
fix;
docs;
refactor;
## Rules learned from Assignment 2
- Specify exact field names and requirements in prompts — a vague prompt lets the AI invent unrelated fields instead of asking for clarification.
- Ask the AI to write and run tests as part of the same prompt, not as a follow-up step — this catches mismatches between spec and output immediately, before they're accepted.
- Watch AI tool credit/quota usage on long "explore" or Plan-mode tasks — they can burn through quota without producing any output; a direct, well-specified prompt is more reliable under time pressure.