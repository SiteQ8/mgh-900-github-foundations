<!-- logo -->
<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/about/logo-dark.svg">
    <img src="docs/about/logo.svg" height="84" alt="MGH-900">
  </picture>
</p>
<!-- /logo -->

# MGH-900

The student workspace of MGH-900, GitHub Foundations, a one-day course on 10 September 2026. You learn GitHub by using it: you make a repository, change it on a branch, have the change reviewed in a pull request, plan work with an issue and a Project, and read the result of a GitHub Actions workflow.

The site of the course is https://siteq8.github.io/mgh-900-github-foundations/.

![The front page of the course site](docs/about/shot-en.webp)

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
## The author and the book

<a href="https://cyberingulf.3li.info/"><img src="docs/about/books-en.webp" width="360" align="right" alt="The two books standing side by side, the English textbook in front and the Arabic reference behind it"></a>

MGH-900 is by [Ali AlEnezi](https://3li.info), a senior security architect in Kuwait who leads security architecture at one of the largest financial institutions in the country and chairs cybersecurity risk committees in the financial sector in Kuwait and the Arabian Gulf.

Its information is used to update his textbook, [Cybersecurity in the Gulf](https://cyberingulf.3li.info/). The book says what a repository should have, review and checks included, and here a student does it by hand. Where students stumble shows what the chapter on application security should explain better. It adds:

- Why deleting a leaked key from a repository is not enough, and what to do first (chapter 9, Application Security and Open Banking)
- A pull request, a review and an automatic check in their order, the base of any delivery pipeline (chapter 9, Application Security and Open Banking)
- Four short labs that leave a student with a first repository (chapter 21, People, Culture and Workforce)

The [About page](https://siteq8.github.io/mgh-900-github-foundations/about/) shows where each of these lands in the book.

<br clear="both">

<div dir="rtl">

## عن الأداة والكتاب

<a href="https://gulfcyber.3li.info/"><img src="docs/about/books-ar.webp" width="360" align="left" alt="الكتابان واقفان جنبا إلى جنب، المرجع العربي في الأمام والكتاب الإنجليزي خلفه"></a>

موقع طلاب دورة MGH-900 في أساسيات GitHub، وفيه خطة اليوم وأربعة مختبرات وقائمة تحقق وأوامر Git ومعاني المصطلحات.

الأداة من إعداد [علي العنزي](https://3li.info)، وهو مهندس وقيادي في أمن المعلومات يقود هندسة الأمن في إحدى كبرى المؤسسات المالية في الكويت، ويرأس لجانا لمخاطر الأمن السيبراني في القطاع المالي في الكويت والخليج العربي.

تستخدم معلومات الأداة في تحديث كتابه [«المرجع الخليجي الشامل في الأمن السيبراني»](https://gulfcyber.3li.info/).

يذكر الكتاب ما ينبغي أن يكون في المستودع من مراجعة وفحص، وهنا ينفذه الطالب بيده، فما يتعثر فيه الطلاب يدل على ما يحتاج إلى شرح أوضح في فصل أمن التطبيقات.

- لماذا لا يكفي حذف كلمة مرور رفعت إلى مستودع، وما الذي تفعله أولا (الفصل 9، أمن التطبيقات والتطوير الآمن)
- طلب الدمج والمراجعة والفحص التلقائي بترتيبها، وعليها يقوم خط التسليم (الفصل 9، أمن التطبيقات والتطوير الآمن)
- أربعة مختبرات قصيرة يخرج منها الطالب بأول مستودع له (الفصل 19، المسيرة المهنية في أمن المعلومات)

في [صفحة عن الأداة](https://siteq8.github.io/mgh-900-github-foundations/about/ar/) موضع كل إضافة من فصول الكتاب.

<br clear="both">

</div>
<!-- /about -->
