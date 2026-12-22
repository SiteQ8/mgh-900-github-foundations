# Git and GitHub commands

## On the website

1. Open or fork a repository.
2. Create a branch before you change anything.
3. Edit one part of the project.
4. Commit with a message that starts with a verb.
5. Open a pull request into the default branch.
6. Read the review and update the branch.
7. Merge when the change is understood and the checks have passed.
8. Delete the branch when you no longer need it.

## On your computer

| To | Command |
| --- | --- |
| See the current state | `git status` |
| List the branches | `git branch` |
| Create a branch and switch to it | `git switch -c feature/my-change` |
| Stage a file | `git add path/to/file` |
| Make a commit | `git commit -m "Describe the change"` |
| See the recent history | `git log --oneline` |
| Compare changes | `git diff` |
| Publish a branch | `git push -u origin feature/my-change` |
| Update the local default branch | `git pull` |

## Commit messages

These tell the reader what happened:

- `Add learner profile starter`
- `Clarify pull request review steps`
- `Fix broken lab link`

These do not:

- `stuff`
- `update`
- `final final`

## Safety

- Look at what is staged before you commit.
- Never paste a password or an API key into a repository.
- Use made-up samples in place of real customer data.
- If a secret gets out, revoke or change it at once.
