# Repository Owner Setup — Administrators Only

This document is for the Modulifyr repository owner or authorized administrator. Trainees should follow README.md and CONTRIBUTING.md instead.

## Master template repository

The master repository is `Modulifyr/Team-Training`.

1. Keep this repository private.
2. In GitHub, open Settings → General and enable **Template repository** if the option is available.
3. Keep `main` as the default branch.
4. Update the template only when the shared onboarding process changes.
5. Do not invite trainees to this master repository.

The GitHub API currently reports this repository as `is_template: false`. The template setting has not yet been enabled.

## Create an individual trainee repository

For each developer:

1. Use **Use this template** from the master repository.
2. Create a new repository under the Modulifyr organization.
3. Set visibility to **Private**.
4. Use a clear individual name, for example `training-fullstack-sulochana`.
5. Do not add other trainees as collaborators.
6. Invite only that trainee and the required Modulifyr reviewers.
7. Give the trainee **Write** access so they can create branches, push their own work, and open pull requests. Keep Admin access restricted to authorized administrators.
8. Verify the trainee can access their own repository and cannot access another trainee's repository.

Do not use one shared repository for multiple trainees if submissions must remain private.

## Protect the default branch

The expected workflow is branch → commit → push → pull request → review → administrator merge.

Where the current GitHub plan supports it, configure branch protection or a repository ruleset for `main` to:

- require pull requests before merging;
- require at least one approval from an authorized reviewer;
- dismiss stale approvals after new commits, if appropriate;
- require status checks only when a real CI workflow has been configured;
- block force pushes and deletion of `main`.

Do not configure required status checks until the repository actually has those checks. An unconfigured required check can block all merges.

The connected GitHub integration could not read branch protection or rulesets for this private repository. Its ruleset request returned a plan restriction, so protection has not been verified or configured by this process. Check the repository Settings → Rules → Rulesets / Branches page manually. If the current plan does not support the desired protection for private repositories, the review process remains procedural rather than technically enforced; consider a plan that supports the required controls.

## Before inviting a trainee

- [ ] Individual repository is private.
- [ ] Only the trainee and authorized reviewers have access.
- [ ] Repository starts from the current master template.
- [ ] `main` is the default branch.
- [ ] Repository description identifies it as an individual training workspace.
- [ ] Template links and Notion links open for the trainee.
- [ ] Branch protection status has been checked and documented.
- [ ] No production secrets, real customer data, or production configuration are present.
