# Math 2209 pass map: handoff and rules

For the next student, and for the AI agent that helps them. Read this before you change anything in this folder.

## The course and the exam
- Math 2209: Complex Variables, Statistics and Special Functions. KUET ECE, 2nd year 2nd term.
- 3 hours, 210 marks. Section A = Q1 to Q4, Section B = Q5 to Q8. Answer any 3 of 4 in each section, 35 marks each.
- Section A: complex variables, Bessel, heat and wave equation. Section B: statistics, probability, Legendre.
- The split can move. In 2025 Legendre was 8(b) and 8(c) in Section B, and Bessel (Q4) and the heat equation (3(c)) were in Section A.
- Pass target on the page: about 120 of 210. Good marks: 150. Both are editable on the page.

## Green circle: 1 full question of Section A + 3 full questions of Section B
- Section B: Q5, Q6, Q7. Topics T1 to T7 (all statistics and probability). It is the easier section.
- Section A: Q1. Topics C1, C2, C3, C6.
- **Main rule: every part of a chosen question must have a green topic.** One missed part loses real marks. Check this by script after each new paper.
- With only the green topics, the best 3 + 3 questions give 160 (2025), 172 (2024), 175 (2023) marks. This assumes full answers.
- Ring 2: C5, P1, C7, C4. It completes 3 questions in Section A in all three papers.
- Ring 3: S2 Legendre and S1 Bessel. Long proofs. Only for top marks. 2025 8(b) alone is easy.
- Order inside a ring: most marks per study hour, then ease. A topic comes after its `pre` topics. The page computes this order.

## How to prepare this subject
Video heavy, then practice. This is not a reading subject.
1. Open a topic. Watch only the listed timestamps.
2. Solve the past questions of that topic with a calculator, newest paper first. Open a solution only when stuck.
3. Read the note screenshot, then the worked answer. Copy the exam style from "How to write it in the exam".
4. Tick the topic. Learn the short definitions and formulas at the end of each day.
Start with T2, T3 and T5: least time, most marks. Calculation questions are safer than theory questions.

## Source priority
- Question bank first: 2025, then 2024, 2023, then older years. The question decides what to study.
- Answers: Yaad Bhai's senior notes first. Class notes when he has no answer or the class note is clearly better.
- Class notes: Alhaz Sir (statistics, Legendre), Munni Miss (complex, Bessel, heat and wave).
- Definitions: class notes first, then Yaad Bhai's notes.
- If no note covers a part, write a correct textbook answer and say so in `src` or in the slide text. Never invent a source.
- The notes have slips. Each known slip is named beside its picture. Recompute every number.

## Video priority
- GP Sir (Dr Gajendra Purohit) first, for every topic. Another teacher only where he has no video.
- A clip on a question card must teach what that question asks. If it only helps, `covers` says so. No match, no clip.
- List only the part that matches the syllabus, with real timestamps read from the chapters or transcript. Never guess one.

## File map
| File | Holds |
|---|---|
| `index.html` | Page, styles, `RINGS`, `TOPICS`, all logic |
| `questions.js` | `window.QUESTIONS`: 2025, 2024, 2023. `{id,topic,year,q,marks,text,sol}` |
| `old.js` | `window.OLDQ`: 2015 to 2022, same shape. `sol` may be missing, then `NOTES[id].work` is shown |
| `groups.js` | `window.GROUPS`: same question in different years. `{topic,ids,answer,gap,note}` |
| `notes.js` | `window.NOTES[id]`: `{src,slides,write,work}`, HTML strings |
| `videos.js` | `window.VIDEOS[topic]`: `[{title,url,id,gp,ch,teacher,lang,tier,rank,segments:[{start,end,covers}],verified,method}]`. `tier`: `main` = GP Sir, `alt` = other teachers (closed list). Same file: `VGAPS`, `QVIDS`, `QSEC` |
| | `window.VGAPS[topic]`: what GP Sir's videos miss. `{concept,id,start,note}` when another video has it, `{concept,why}` when no checked video has it |
| | `window.QVIDS[question id]`: the clips for the "Watch video" button on a card. For a group card one id with clips is enough |
| | `window.QSEC[question id].fromthenotes`: the one clip that fits the whole answer. Used by "Watch this part" |
| `o1.js` | `window.O1`: class note pages that are not in the main answers. `{f,fl,p:[from,to],t,w,q,note,a}`. `a:1` = Munni Miss (red), else Alhaz Sir (yellow). `q` empty = no past question asks it, so it is in the "Extra note" circle. Ticks are saved by row number in `m2209-o1`: add new rows only at the END |
| `dksrc.js` | `window.DKSRC`: crops whose real page is dark. Used by "See actual colours" |
| `defs.js` | `window.DEFS`: asked definitions, `ids` = the papers that asked |
| `ours.js` | `window.OURS`: class note definitions. `defs` = the matching `term` in `defs.js` |
| `short.js` | `window.SHORT`: topic groups, short definitions, formulas |
| `viz.js` | `window.VIZ[id]`: memory pictures |
| `full.js` | `window.FULL`: crop name to the full note page |
| `q/` | Question crops, `<year>-<n><letter>.png` |
| `s/full/` | Whole note pages, `<deck>-<page>.jpg`. A1 to B4 = Yaad Bhai. C1 statistics, C2 probability, C3 Legendre, C4 dispersion, C5 Poisson and normal = Alhaz Sir. M1 differentiation, M2 limit and continuity, M3 series, Bessel, PDE, M4 integration, M5 complex number = Munni Miss |
| `s/`, `s/dark/` | Note crops and the dark copy with the same name |

- `ids` go newest first. `ids[0]` gives the marks on a group card.
- `gap` = the shown answer misses something. `note` = how the years differ. `note` may hold `$math$`.
- In JS strings use `String.raw`, or double every backslash. Write `\lt` in math, not `<`.

## Add a new year's paper
1. Crop each part into `q/<year>-<n><letter>.png`. Never cut text.
2. Add each part at the top of `questions.js`: exact text, marks, topic, full worked answer. The year rows, headings and marks totals update by themselves.
3. Add a `notes.js` entry. Reuse `s/` crops that fit.
4. Same question in an old year: add it to `groups.js` and answer only the difference.
5. Add the new id to `defs.js` or `ours.js` if the part asks a definition.
6. Update every `why` line in `TOPICS`, the "How you pass" and study order text, and the example search.
7. Check the main rule again. Move a topic only when a chosen question is no longer complete.
8. Test at phone and desktop width, dark and light: topics open, no KaTeX error, no missing image, no sideways scroll.

## Text rules
Short plain English. No em dashes, no exclamation marks. Each answer shows a picture once. Use respectful names: Yaad Bhai, Alhaz Sir, Munni Miss, GP Sir.

## Known gaps and print errors
- 2025 6(e): f(x) = 0.07 on [0, 30] has area 2.1, so it is not a density. Solved with 1/30. The printed numbers are shown too.
- 2025 7(a): the numbers give P(A and B) = 0, which does not fit "not mutually exclusive".
- 2025 2(c): prints e^(2t). Read as e^(zt), like 2017 2(c). All readings are in the answer.
- Not in the notes, textbook method used: 2025 3(c) insulated ends, the J(5/2) and J(-5/2) step of 4(b), the numbers of 7(b) and 7(c).
- Some 2025 crops have pen marks from the scan.
- Study hours per topic are estimates.
- Short definitions of T7 and C4 use textbook wording. The notes have none.
- These old parts are in the papers but not in `old.js`: 2015 4(b), 8(a), 8(b). 2016 8(a), 8(b), 8(d). 2017 5(a), 8(a), 8(b), 8(c). 2018 7(d), 8(a), 8(c). 2019 7(c), 8(a), 8(b), 8(c). 2020 6(a). 2021 4(b), 7(c), 8(c). 2022 6(c), 7(b). Many are binomial, Poisson and normal, so T6 is asked more than its count shows.
- Clips: 208 of 242 questions have one. 2025: 28 of 28, 2024: 27 of 27, 2023: 24 of 25. 2023 1(a) and 33 older parts have none. See also the lines without a video in `VGAPS`.
- A clip that teaches only a part says "Not shown: ..." at the end of its `covers`. Keep this rule for new clips.
- A group card shows the clips of the first id in the group that has clips. If a clip fits only one year, start its `covers` with "Only for 2025 4(b)".
- `o1.js` has 57 rows: 20 of Alhaz Sir and 25 of Munni Miss in the circles, 12 beside a past question in the topic.
