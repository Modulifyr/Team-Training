# Git Workflow

Use this workflow for all practical submissions unless the supervisor gives you a different instruction for a specific exercise.

## Branches

Keep branches short-lived and focused on one exercise.

Naming format:

```text
training/<exercise-id>-<short-description>
```

Examples:

- `training/E04-architecture-diagram`
- `training/E11-everest-academy-page`
- `training/E12-lantern-house-workflow`
- `training/E13-meridian-capstone`

Do not commit directly to `main`. Do not force-push to `main`.

## Commits

Use Conventional Commits where practical:

- `docs: add Lantern House workflow design`
- `feat: add appointment request form`
- `test: cover appointment validation`
- `fix: handle duplicate reservation event`
- `refactor: separate appointment domain logic`

Keep each commit focused. Avoid messages such as `update`, `changes`, or `stuff`.

## Pull requests

Open a pull request from your training branch into `main`.

The pull request must include:

- Exercise ID and title.
- A short summary of the work.
- Requirements completed.
- How you tested or checked the work.
- Known limitations or incomplete items.
- Links or paths to diagrams and supporting documents.

Request review from the training supervisor. Do not merge your own pull request.

## Review cycle

1. The supervisor reviews the changes.
2. You respond to questions and requested changes.
3. Push revisions to the same branch.
4. The supervisor records the final decision.

A pull request is not complete until review feedback has been addressed and the supervisor approves it.
