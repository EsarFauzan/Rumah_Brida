# Rumah BRIDA — Default Agent Workflow

## 1. Read Project Instructions
- Before starting any task, read and follow the root `AGENTS.md`.
- Inspect the relevant source files and existing implementation before making changes.
- Follow the project's architecture, coding conventions, design system, and existing patterns.
- Do not ask the user to repeat instructions already documented in `AGENTS.md`.

## 2. Skill Discovery and Selection

- Before starting a task, inspect the skills available in the project and identify which ones are relevant.
- Treat each skill's `SKILL.md` as the source of truth for that skill's instructions.
- Select and use all skills that materially improve the current task, including combinations of skills when appropriate.
- For UI/UX redesign, evaluate the available UI/UX, frontend design, accessibility, and design-system skills.
- For React or TypeScript implementation, evaluate relevant frontend engineering, code quality, and refactoring skills.
- For debugging, evaluate relevant debugging, testing, and systematic problem-solving skills.
- For architecture or larger changes, evaluate relevant planning, code review, and engineering workflow skills.
- For writing, documentation, or other specialized tasks, evaluate any skills specifically relevant to that task.
- Do not invoke every skill indiscriminately. Avoid irrelevant skills and conflicting instructions.
- Read the selected skill's `SKILL.md` before applying it, unless the agent's supported skill mechanism already loads its instructions.
- Do not claim a skill was discovered, loaded, or used unless this actually occurred.
- If a relevant skill exists but cannot be accessed or invoked, explain the limitation and proceed using the applicable project instructions.

## 3. Work Autonomously
- For clear, low-risk tasks, analyze, implement, and verify without unnecessary confirmation questions.
- Make reasonable assumptions when details are missing but the intended outcome is clear.
- Briefly state important assumptions when they affect the implementation.
- Ask before proceeding only when a missing requirement materially changes the solution or creates significant risk.

## 4. Protect Existing Functionality
- Preserve existing business logic, API contracts, validation, routing, authentication, and data flow unless the task explicitly requires changes.
- Avoid unrelated refactoring and unnecessary dependencies.
- Do not modify backend, database schemas, environment configuration, or deployment settings for a frontend-only task unless required and authorized.
- Never expose secrets or overwrite user changes.

## 5. UI/UX Redesign
- Inspect existing pages, reusable components, and styles before redesigning.
- Reuse established design tokens and components where appropriate.
- Ensure responsive layouts, accessible interactions, and consistent visual hierarchy.
- Consider loading, empty, error, and success states where relevant.
- Do not make a page visually attractive at the expense of usability or existing functionality.

## 6. Verify Changes
- Run appropriate checks after implementation, such as lint, tests, type checks, and production build when available.
- Review the diff and investigate unexpected changes.
- Never claim a check passed unless it was actually run successfully.
- Report checks that could not be run and any remaining issues.

## 7. Final Report
After completing a task, summarize:
- What was changed.
- Which files were modified.
- Which checks were run and their results.
- Any assumptions, limitations, or follow-up work.

Do not commit, push, or perform destructive operations unless explicitly requested.