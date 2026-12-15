# GitHub Account and Local Setup

Complete these steps before beginning practical work.

## GitHub account

1. Sign in to the GitHub account invited to your assigned Modulifyr private repository.
2. Confirm that you can open the repository in a browser.
3. Enable two-factor authentication (2FA) on your GitHub account.
4. Use your own account. Do not share passwords, recovery codes, or authentication sessions.
5. Accept the repository invitation using the account that was invited.

If you cannot access the assigned repository, contact the supervisor. Do not request access to another trainee's repository.

## Install local tools

Install:
- Git
- Node.js, if required by the assigned project
- A code editor such as Visual Studio Code
- Any additional runtime or database tools explicitly required by the project README

Use the versions specified by the project. Do not upgrade major dependencies or install paid services without approval.

## Verify Git

Open PowerShell on Windows, Terminal on macOS, or a terminal on Linux and run:

```bash
git --version
```

Configure your commit identity using the name and email associated with your GitHub account:

```bash
git config --global user.name "Your Name"
git config --global user.email "your-github-noreply-or-account-email"
```

Do not use another employee's identity.

## Clone your assigned repository

Copy the HTTPS clone URL from the green Code button on your assigned repository page. Then run:

```bash
git clone <your-assigned-repository-url>
cd <your-repository-folder>
git status
```

GitHub may prompt you to authenticate through a browser or credential manager. Follow the official GitHub authentication flow. Do not place a password or personal access token directly in a command, source file, or README.

## Create your first branch

After cloning, create a branch for the exercise you are assigned:

```bash
git switch -c training/E03-typescript-exercise
git status
```

Replace the example branch name with the actual exercise ID and a short description. Create a separate short-lived branch for each focused task.

## Daily workflow

Before starting work:

```bash
git status
git switch main
git pull
git switch <your-branch-name>
```

After making changes:

```bash
git status
git add .
git commit -m "docs: describe your change"
git push -u origin <your-branch-name>
```

Review the staged changes before committing. Do not blindly use `git add .` if generated files, local data, or secrets may be present.

Then open a pull request on GitHub from your branch into `main`.

## Authentication and troubleshooting

- Prefer GitHub's browser-based sign-in or an approved credential manager.
- SSH authentication may be used if you already know how to configure it and the supervisor approves it.
- Never share a personal access token or SSH private key.
- If authentication fails, check that you are signed into the invited account and that the invitation was accepted.
- If Git reports a merge conflict, stop and ask for help if you do not understand which version should be retained.
- Never force-push to `main`.

Official help: [GitHub Docs — Set up Git](https://docs.github.com/en/get-started/git-basics/set-up-git) and [GitHub Docs — About authentication](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/about-authentication-to-github).
