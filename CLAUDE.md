# ECE 2-2 Pass Map

A static study app for KUET ECE, 2nd year 2nd term. Five subjects. No build step, no backend, no login.

This file answers "where am I?". Read `CONTEXT.md` next: it tells you which files your task needs. Do not read every subject.

## Map

```
CONTEXT.md            task routing
docs/ALGORITHM.md     how topics get their circle and order
docs/ADD-A-PAPER.md   add a new year's question paper
docs/ADD-A-SUBJECT.md make a map for a new course
papers/<year>/        scanned question papers
video/walkthrough.mp4 the video on the home page (the full size copy is on Google Drive)
shared/subjects.js    the subject list: name, split, one line of advice
shared/shell.js, .css the sidebar on every page
subjects/<dir>/       one subject: CONTEXT.md (its rules), index.html (UI, RINGS, TOPICS), data files, pictures
```

## Rules

1. Read `subjects/<dir>/CONTEXT.md` before you change a subject. Each subject has its own way of preparing.
2. Never invent an answer, a source or a video time. If a source is missing, write that in the answer.
3. Recompute every number before you write it.
4. A question in the green circle is a full question: every part must have its topic in the green circle.
5. Write names with respect: Yaad Bhai, Monir Sir, Arnab Sir, Alhaz Sir, Laila Miss, Munni Miss, Subah Miss.
6. Use plain, short English. The reader is a student with little time.
7. Test after a change: `python3 -m http.server 8000`, open the subject, open the changed topic, and look for console errors. Check a phone width of 390 px too.
