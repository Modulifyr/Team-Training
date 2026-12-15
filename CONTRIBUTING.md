# Contributing to Your Training Repository

This repository is your individual training workspace. You are responsible for creating your own branches and submitting your work for review.

## 1. Before changing files

- Confirm that you are working in your own assigned private repository.
- Read `README.md` and the relevant exercise guide.
- Read the matching lesson and case pack in the linked Notion curriculum.
- Check the project README and assigned architecture decision before choosing a framework or changing project structure.
- Ask the supervisor if the task, repository, or expected output is unclear.

## 2. Create your own branch

Do not work directly on `main`. Create a short-lived branch for one focused exercise or change.

Branch naming format:

```text
training/<exercise-id>-<short-description>
```

Examples:

```text
training/E04-meridian-architecture
training/E11-everest-static-page
training/E12-lantern-house-workflow
training/E13-meridian-capstone
```

The trainee creates the branch. No trainee branches are pre-created for you.

## 3. Make focused commits

Use Conventional Commit-style messages:

- `docs: add workflow design`
- `feat: implement appointment request form`
- `test: cover appointment validation`
- `fix: reject duplicate reservation events`
- `refactor: separate domain logic`

Keep commits focused and explain what changed. Avoid vague messages such as `update`, `changes`, or `stuff`.

## 4. Validate before pushing

Run the checks required by the assigned project, such as formatting, linting, type checking, unit tests, integration tests, or build checks. Do not claim a check passed unless you ran it and observed the result.

Do not invent commands. Use the project's README and package scripts.

## 5. Push and open a pull request

- Push your branch to your assigned private repository.
- Open a pull request from your branch into `main`.
- Use the repository pull request template.
- Include the exercise ID in the title.
- Link the relevant Notion lesson or exercise.
- Describe what you changed, how you tested it, and what remains incomplete.
- Request review from the assigned supervisor.

## 6. Respond to review

Address review comments on the same branch. Push follow-up commits and reply to the reviewer. Do not merge your own pull request. The supervisor decides when the work is approved and merged.

## 7. Keep the repository safe

Never commit passwords, API keys, access tokens, private keys, production environment files, or real client/patient/guest data. Do not paste secrets into issues, pull requests, commit messages, screenshots, or logs. If a secret is exposed, notify the supervisor immediately and follow the credential-rotation instructions.

## Pull request completion

A submission is ready for final review only when the required work is present, relevant checks have been run, documentation is updated, and all reviewer questions are answered.
