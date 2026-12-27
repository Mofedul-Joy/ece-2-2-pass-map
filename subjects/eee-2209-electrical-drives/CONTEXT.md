# EEE 2209 Electrical Drives and Instrumentation: context for an AI agent

Read this file before you change anything in this folder. The reader of the site is a junior who will sit this exam next year.

## The course and the exam
- KUET ECE, 2nd Year 2nd Term, theory, 3 credits. Section A = machines (Robin Sir). Section B = instrumentation (Sajjad Sir).
- 3 hours, 210 marks. Each section has 4 questions of 35 marks. Answer any 3 from each section.
- Section A: Q1 dc generator, Q2 dc motor, Q3 and Q4 transformer, induction motor, alternator, special machines.
- Section B: Q5 measurement and errors, Q6 transducers, Q7 and Q8 photoelectric, recorders, analyzers, Q-meter, DMM, op-amps.

## The green circle (ring 1): 2 questions from A + 2 from B
- Chosen questions: Q1 and Q2 (Section A), Q5 and Q6 (Section B). Both sections need about the same work.
- Topics: STA, DRV, CAP, PZ, MEA, ERR, SPM, TRD, GEN, MOT.
- Full question rule: every part of a chosen question must be green, in the 2025, 2024 and 2023 papers. Never leave one part in an outer ring.
- 2025 forced 3 moves into green: DRV (2025 1a), SPM (2025 2c), PZ (2025 6b).
- Ring 2 gives the 3rd question: QM, ALT, PHO, DSP, TRF. ALT and QM moved here so that 2025 Q4 and Q8 are complete.
- Ring 3 is the 4th question: OPA, IM. Ring 4 is rare: CRO, DAQ (not in the last 3 papers).
- Choose by least effort, least time, most marks, most syllabus. Inside a ring: easy and short first.
- Do not pick the circle again from zero. Move only what a new paper forces.

## How to prepare this subject
This subject is video heavy.
1. Open a green circle. Watch the one-shot, then the listed parts of the full videos. The player skips the parts you do not need.
2. Read the box that says what the video does not cover, and use the alternative video or the written answer.
3. Solve the 2025, 2024 and 2023 questions. Open the solution only when stuck.
4. Do the numericals with a pen: generator emf, motor current, OC and SC test, RTD, error, loading.
5. Red layer = Sajjad Sir's part. Only the last 3 papers are needed there.
6. Yellow layer = the class note on alternators and transformers (16 pages). Each page is matched to a question. It was taught in class, so finish it.

## Source priority
1. Teachers' slides (Robin Sir R1 to R8, Sajjad Sir S1 to S14) and Yaad Bhai's notes on the same slides (Y = Section A, Z = Section B).
2. Class note (O1), for content the slides and Yaad Bhai's notes do not have.
3. Other senior notes (N5, N7, N8, ZQ).
4. Textbook, only for gaps, and always labelled as textbook. (Theraja for machines, Sawhney for instrumentation.)
Use the exact words of the notes for definitions. If a note has an error, keep it and add a `slipn` box with the fix.

## Video priority: by teacher, not by channel
1. Ranjan Rai Sir (Delta Academy family of channels). 2. Ashu Sir (Centre for Engineering Studies). 3. Varun Srivastava Sir.
- Other teachers only fill gaps, in the "Extra alternative videos" part. Mind of Engineer is only an alternative.
- A recorded video is better than a live class. If a priority 1 video is live, keep it on top and point to the recorded one.
- Order on the page: one-shot, full videos, alternatives (closed). Say what the one-shot misses and where to find it.
- Timestamps must come from chapters, a transcript or frames. Never guess one.

## Files and data shapes
- `index.html`: all UI, plus `RINGS`, `TOPICS` (id, h = hours, ring, ang and rr = place on the map, why) and `O1` (class note pages to questions).
- `questions.js`: `QUESTIONS` = main papers, newest first: `{id:"2025-1a",topic,year,q:"1(a)",marks,text,sol,typed?}`. `typed:1` shows the text under a scan with pen marks.
- `old.js`: `OLDQ`, same shape, 2015 to 2022.
- `notes.js`: `NOTES[id]={src,slides,write}` = source line, slide pictures, how to write it in the exam.
- `groups.js`: `GROUPS` = same question in many years: `{topic,ids,answer,gap,also?}`. `answer` = the id whose solution is shown. `also` = extra answers with their own button.
- `videos.js`: `VIDEOS[topic]`, `VGAPS[topic]` (what the top 3 teachers miss), `VONE[topic]` (what the one-shot covers).
- `defs.js`, `ours.js`: long definitions. `short.js`: topic groups, short definitions, formulas. `viz.js`: memory pictures. `full.js`: crop name to full page.
- `q/<id>.png` = question crop. `s/<name>.png` = light crop, `s/dark/<name>.png` = dark copy, `s/full/*.jpg` = full page.
- LaTeX inside JS strings needs doubled backslashes or `String.raw`.

## How to add a new paper
1. Crop each part to `q/<year>-<n><letter>.png`. Do not cut text.
2. Add each part at the front of `QUESTIONS`. Years, headings and mark totals are read from the data. Check that the marks of each question add to 35.
3. If it repeats an older question, add the id at the front of `ids` in `groups.js`. If only a part is new, write that part and list the id in `also`.
4. Check the full question rule for Q1, Q2, Q5, Q6. Move only what it forces. Then update `TOPICS.why`, the "How you pass" text, `RINGS`, and the groups in `short.js`.
5. Add the id to `ids` in `defs.js` and to `O1` where it fits. Move the oldest main year to `old.js` if you want only 3 main years.
6. Recompute every number with a script. Write paper misprints inside the answer.
7. Test at 1280 dark and 390 light: every topic opens, no KaTeX error, no missing picture, no sideways scroll, search and back button work.

## Text rules
Short plain English. No em or en dashes, no exclamation marks. Names: Yaad Bhai, Robin Sir, Sajjad Sir. Each picture once per answer. No private details.

## Known gaps
- RTD numerical (2025 6c, 2023 6d): the answer is 34.8 ohm and 1.99 m. The slide picture still shows 35.65 ohm, because it uses the 0 C alpha from a 20 C start. A note in the answer says so.
- No video for: chopper and bio amplifier, input-output configuration, the 98% back emf numerical.
- Many 2015 to 2022 questions have no written answer of their own. 2021 7(b) is only partly covered.
- The 2025 answers have no memory pictures of their own.
