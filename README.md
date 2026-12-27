# ECE 2-2 Pass Map

Free exam preparation for KUET ECE, 2nd year 2nd term. Five subjects in one place: past questions, worked answers, notes and the exact video parts to watch.

**Open the app: https://ece-2-2-pass-map.vercel.app**

## Video walkthrough

[![Watch the 11 minute walkthrough](docs/video-preview.jpg)](https://ece-2-2-pass-map.vercel.app/#video)

Tap the picture to watch it in the app (11 min, no login). You can also [watch it on Google Drive](https://drive.google.com/file/d/1Igt0j-6hxCTejZhmRXcPQxCr-d4T8AqS/view).

## Subjects

| Subject | Code | Green circle: Section A | Green circle: Section B |
|---|---|---|---|
| Math | Math 2209 | 1 question | 3 questions |
| Microprocessor | ECE 2203 | 2 questions | 2 questions |
| Electrical Drives | EEE 2209 | 2 questions | 2 questions |
| Analog Communication | ECE 2201 | 3 questions | 1 question |
| Data Structures | CSE 2209 | 2 questions | 2 questions |

Each section has 4 questions. You answer 3.

## How it works

1. **Pass first.** The green circle has only what you need to pass: 4 full questions.
2. **Easier section, more questions.** If one section is easier, prepare 3 questions there and 1 in the hard one.
3. **Less effort, more marks.** Inside a circle, quick topics with many marks come first.
4. **Outer circles come later.** They are for a better grade.

The full method is in [docs/ALGORITHM.md](docs/ALGORITHM.md).

## Run it on your computer

There is nothing to install and nothing to build.

```bash
git clone --depth 1 https://github.com/Mofedul-Joy/ece-2-2-pass-map.git
cd ece-2-2-pass-map
python3 -m http.server 8000
```

Open http://localhost:8000. The download is large, because the note pictures are inside.

Want only one subject? This gets the shared files and Math only:

```bash
git clone --depth 1 --filter=blob:none --sparse https://github.com/Mofedul-Joy/ece-2-2-pass-map.git
cd ece-2-2-pass-map
git sparse-checkout set shared docs papers subjects/math-2209
```

## Change it with your AI agent

Open the folder in Claude Code or another coding agent. It reads `CLAUDE.md` first, and that file sends it to the right place. Then ask in plain words:

- "Add the 2026 question paper to Microprocessor."
- "I already know probability. Change my Math study order."
- "Make a new subject for my next term, the same way as Math."

## Folders

```
CLAUDE.md        the agent starts here
CONTEXT.md       which file to read for which task
docs/            the method, and how to add a paper or a subject
papers/          question papers
shared/          sidebar and subject list
subjects/        one folder per subject, with its own CONTEXT.md rules
index.html       home page
```

## Rules for changes

You can copy this project and change your copy. Only the owner can change this repository. Found a wrong answer? Open an issue with the subject and the question number.

## Credits and licence

Made by Md. Mofedul Alam Joy. Thanks to Yaad Bhai, Tahera, and our teachers for their notes and slides, and to the YouTube teachers linked in each subject.

The code is under the [MIT licence](LICENSE). Notes, slides, question papers and the PDF from 5 Minutes Engineering belong to the people who made them. The MIT licence does not cover them. See [CONTENT-NOTICE.md](CONTENT-NOTICE.md).
