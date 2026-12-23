# <img src="docs/about/mark.svg" width="36" height="36" alt="" align="center"> MGH-900

<!-- film -->
![Ten seconds of lab 2: a branch is made, one commit goes into it, the default branch is seen unchanged, and the three conditions of the lab are ticked](docs/about/flow.gif)

The materials of a one-day GitHub course.

**[Open it](https://siteq8.github.io/mgh-900-github-foundations/)** | [How it works](https://siteq8.github.io/mgh-900-github-foundations/about/) | [بالعربية](#بالعربية)
<!-- /film -->

The student workspace of MGH-900, GitHub Foundations, a one-day course on 10 September 2026. You learn GitHub by using it: you make a repository, change it on a branch, have the change reviewed in a pull request, plan work with an issue and a Project, and read the result of a GitHub Actions workflow.

## The day

| Part | What you do |
| --- | --- |
| [Lab 1](labs/01-repository-basics.md) | Make a repository that explains itself |
| [Lab 2](labs/02-commits-and-branches.md) | Change one file on a branch |
| [Lab 3](labs/03-pull-requests.md) | Open a pull request, have it reviewed and merge it |
| [Lab 4](labs/04-issues-projects-actions.md) | Track work in an issue and a Project, and read a check |
| [Final challenge](challenge.md) | Do all of it once more around one small improvement |

The [schedule](schedule.md) has the order of the day and what you leave with after each part.

## Before you come

- Sign in to a GitHub account you can practise with.
- Think of a small project idea that has nothing private in it.
- Choose how you will work: the web editor, GitHub Desktop or Git on your computer. All three are fine.
- Keep passwords, API keys, customer data and confidential files out of the exercises.

The [preparation sheet](learner-preflight.md) goes through these one by one.

## At the end of the day you can point to

- one commit with a clear message
- one branch that is not the default branch
- one pull request with a clear description and a review comment
- one issue with acceptance criteria that can be tested
- one Project item in the right status
- one Actions result you can explain in your own words

## What is in the repository

| Path | What it is |
| --- | --- |
| `labs/`, `challenge.md` | The exercises |
| `starter/profile.md` | The file you copy and fill in during lab 2 |
| `templates/` | Texts for an issue and a pull request, ready to copy |
| `automation/validate.yml` | The workflow you read in lab 4 |
| [`git-github-cheatsheet.md`](git-github-cheatsheet.md), [`glossary.md`](glossary.md) | The commands and the words |
| [`discussion-prompts.md`](discussion-prompts.md) | Questions to talk through with a partner |
| `docs/` | The site, plain HTML with one style sheet and a small script, published with GitHub Pages |

## If a secret gets into a commit

Deleting the file is not enough, because the history keeps it. Revoke or change the secret at once, then ask for help.

<!-- about -->
## In my textbook

<a href="https://cyberingulf.3li.info/"><img src="docs/about/books-en.webp" width="280" align="right" alt="The two books standing side by side, the English textbook in front and the Arabic reference behind it"></a>

Chapter 9 of my textbook, [Cybersecurity in the Gulf](https://cyberingulf.3li.info/), has the pull request, the review and the automatic check in this order, because every delivery pipeline stands on them. It also explains why deleting a leaked password is not enough. Chapter 21 sends newcomers to the four labs.

MGH-900 is the work of [Ali AlEnezi](https://3li.info), a senior security architect in Kuwait. [My other tools](https://github.3li.info/)

<br clear="both">

<div dir="rtl">

## بالعربية

<!-- film-ar -->
مواد دورة GitHub في يوم واحد.

**[افتحها](https://siteq8.github.io/mgh-900-github-foundations/)** | [شرحها](https://siteq8.github.io/mgh-900-github-foundations/about/ar/)
<!-- /film-ar -->

<a href="https://gulfcyber.3li.info/"><img src="docs/about/books-ar.webp" width="280" align="left" alt="الكتابان واقفان جنبا إلى جنب، المرجع العربي في الأمام والكتاب الإنجليزي خلفه"></a>

في الفصل التاسع من كتابي [«المرجع الخليجي الشامل في الأمن السيبراني»](https://gulfcyber.3li.info/) طلب الدمج ثم المراجعة ثم الفحص الآلي بهذا الترتيب لأن خط التسليم كله يقوم عليها، وفيه لماذا لا يكفي حذف كلمة مرور وصلت إلى المستودع، ويدل الفصل التاسع عشر من يبدأ في المجال على المختبرات الأربعة.

&rlm;MGH-900 من عمل [علي العنزي](https://3li.info)، وهو مهندس وقيادي في أمن المعلومات في الكويت، و[هذه بقية أدواتي](https://github.3li.info/ar/).

<br clear="both">

</div>
<!-- /about -->
