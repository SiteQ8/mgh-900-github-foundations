# Lab 4: Issues, Projects and Actions

**Time:** 45 to 60 minutes  
**Goal:** Connect the plan, the change and the automatic check.

## Part A: An issue someone can act on

Create an issue for an improvement to your practice project. Give it a short and specific title, what happens now, what should happen instead, and acceptance criteria written as checkboxes. Add a label or a milestone if your project uses them.

A title such as `Fix stuff` helps nobody. `Add a getting started example for first time contributors` tells the reader what to do.

## Part B: The issue on a board

Add the issue to a GitHub Project with a simple set of statuses such as Todo, In progress and Done. Move it to the status it is really in.

## Part C: A workflow

1. Open `automation/validate.yml` in this repository and read it. Find the events that start it, the operating system the job runs on, the step that checks out the repository, and what makes the run pass or fail.
2. Copy it into your practice repository as `.github/workflows/validate.yml`. GitHub runs only the workflows it finds in that folder.
3. If your repository is new and not a fork of this one, change the list of files in the last step to the files you have.
4. Make a small safe change on a branch, open a pull request, and look at the result of the check on its page.

## You are done when

- [ ] The issue describes something another person can act on.
- [ ] Its acceptance criteria can be tested.
- [ ] The issue shows up in a Project.
- [ ] You can say what starts the workflow.
- [ ] You can find whether the run passed or failed.
