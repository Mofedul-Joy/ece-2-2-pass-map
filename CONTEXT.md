# Task routing

| Task | Read | Change |
|---|---|---|
| Fix or add an answer | `subjects/<dir>/CONTEXT.md` | `questions.js` or `old.js` in that folder |
| Change a study plan or circle | `docs/ALGORITHM.md`, `subjects/<dir>/CONTEXT.md` | `RINGS` and `TOPICS` in that folder's `index.html`; the split in `shared/subjects.js` |
| Add a new year's paper | `docs/ADD-A-PAPER.md`, `subjects/<dir>/CONTEXT.md` | that subject folder, `papers/<year>/` |
| Change the videos | `subjects/<dir>/CONTEXT.md` (teacher order) | `videos.js` in that folder |
| Add a new subject | `docs/ADD-A-SUBJECT.md`, `docs/ALGORITHM.md` | new folder in `subjects/`, one row in `shared/subjects.js` |
| Change the sidebar | nothing else | `shared/shell.js`, `shared/shell.css` |
| Change the home page | nothing else | `index.html` |

Each subject folder stands alone. A change in one subject never needs a change in another.
