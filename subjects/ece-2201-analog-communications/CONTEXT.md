# ECE 2201 Analog Communications: context for an AI agent

Read this file before you help a student or edit this folder. Use plain, short English.

## The course and the exam
- 3.00 credits. Term final: 3 hours, 210 marks. Two sections, 4 questions each, 35 marks each. The student answers any 3 of 4 in each section.
- Section A (Q1 to Q4), Monir Sir: intro, AM, modulators, receivers, SSB/VSB, QAM, FM and PM. He follows his slides. This is the easier section.
- Section B (Q5 to Q8), Arnab Sir: noise (Kennedy ch 2, Taub ch 7, 8, 9), TV, FDM and TDM.

## Green circle (Ring 1) = 3 + 1 full questions
- Section A: Q1, Q2, Q3. Topics COM, AM, MODC, RX, SSB, QAM, ANG.
- Section B: Q5. Topics NSRC, TPSD, NREP.
- Why: these topics gave 105/105 in Section A and a full Q5 (35/35) in the 2025, 2024 and 2023 papers. About 19 hours.
- Why only one Section B question: it is harder and needs long derivations. Q5 is the cheapest one that was complete three years in a row.
- Ring 2: FMB (choice in Section A), MUX, NF, NAM (2nd Section B question; full Q6 in 2025).
- Ring 3: FMT, NFM, TV (3rd Section B question).

| Year | Ring 1 (A + B) | Rings 1 + 2 | All |
|---|---|---|---|
| 2025 | 105 + 35 | 105 + 85 | 210 |
| 2024 | 105 + 43 | 105 + 87 | 210 |
| 2023 | 105 + 45 | 105 + 82 | 210 |

These numbers assume a full answer to every part. Real marks are lower.

## How to prepare this subject
1. Section A first, in the order the page shows. Give it most of the time.
2. For each topic: watch only the listed clip, close it, write the answer from memory, then open the solution.
3. Learn the proofs by writing them: modulation index, power at 100% modulation, balanced modulator, phase discrimination SSB, PM and FM from instantaneous frequency.
4. Do every numerical of ANG and AM. The same types come back with new numbers.
5. Section B: learn all of Q5 before you touch ring 2.
6. Draw the block diagram in every answer that has one.
7. After the green circle, read the dotted yellow circle: slides of Monir Sir that no past question asked.

## Which source to trust
- Section A: Monir Sir's slides, then Yaad Bhai's notes on those slides, then Tahera's notes.
- Section B: Arnab Sir's class note, then Pollob Sir's note, Yaad Bhai's notes, Tahera's marked book pages, then Taub and Kennedy.
- If a note has a slip, the answer says so in a yellow box. Keep that habit.
- `sug.js` is Arnab Sir's suggestion for the 2025 exam only. 13 of its 44 items came (`in25` names the question). Ask Sir for the list of your own year.
- He said noise in reactive circuits (Kennedy ch 2) is not needed.

## Videos
- Teachers used most: ALL ABOUT ELECTRONICS, EC Academy, R K Classes (Hindi), Technically Explained, Padmasri Naban, Iain Explains.
- Prefer a teacher with energy and a clip that answers the exact question. Avoid Engineering Funda.
- Give a timestamp only after you read the transcript. Never guess one.

## Files
- `index.html`: the page. `RINGS` (circle names), `TOPICS` (hours, ring, position, `why`), `GOALS`.
- `questions.js`: `QUESTIONS`, the 2025, 2024 and 2023 papers. `{id:"2025-3c", topic, year, q:"3(c)", marks, text, sol}`.
- `old.js`: `OLDQ`, 2019 to 2022, same shape.
- `notes.js`: `NOTES[id] = {src, slides, write, work}`. `slides` and `write` are HTML.
- `groups.js`: `GROUPS`, the same question in many years. `{topic, ids, answer, gap}`. Newest id first. `answer` is the id whose solution is shown for all. `gap` is a note on what other years ask.
- `videos.js`: `VIDEOS[topic]`, `QVIDS[id]` (clips for a question), `QSEC[id][heading]` (clip for one part). A heading key is lower case with letters and digits only.
- `defs.js`, `ours.js`: definitions. `short.js`: short definitions, formulas, ring groups.
- `o1.js`: rows of slide pages and the questions that ask them. A row with an empty `q` goes in an "Extra" circle.
- `dksrc.js`: `MSL` lists Monir Sir's slides. They must show in their own white colours by default.
- `q/<id>.png`: question crop. `s/`: note and slide crops, `s/dark/`: dark copies, `s/full/`: full pages.

## Add a new year's paper
1. Crop each part to `q/<year>-<n><letter>.png`. Never cut text.
2. Add one row per part at the top of `QUESTIONS`. Check that each question sums to 35 marks. The page finds the years by itself.
3. If an old answer covers it, add the id to the front of that group. If not, write `sol` and a `NOTES` entry.
4. Recompute every number. Say in the answer if the paper has a misprint.
5. Add the id to `DEFS` ids and to the `q` list in `o1.js`.
6. Update each topic's `why`. Then check that the green topics still give 3 + 1 full questions.
7. LaTeX inside JSON needs double backslashes. Open every topic in a browser and look for red KaTeX text.

## Known gaps
- 2025 5(c) gives no unit for the time constant; the answer takes seconds. It takes 0.001 as the one-sided value, so the two-sided PSD is half of it.
- 2025 6(c) follows the book: the given PSD is two-sided. The other reading halves the powers. Ask Sir.
- 2025 7(c) gives no guard band; the answer assumes 1 kHz.
- 2025 8(b) result is an approximation for a large ratio of the two frequencies.
- 2021 4(c): the transmitter structure is assumed.
- TDM disadvantages, the Friis formula and part of the information and message table come from books, not from class notes.
- Taub exercise numbers follow the 4th edition.
