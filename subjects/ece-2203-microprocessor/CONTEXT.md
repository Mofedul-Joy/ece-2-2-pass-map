# ECE 2203 Microprocessor and Microcomputers: context for an AI agent

Read this before you change this subject or help a student prepare with it.

## The course and the exam
- KUET ECE, 2nd year 2nd term, theory course. The lab is a separate course (ECE 2204).
- 3 hours, 210 marks. Section A = 8086. Section B = peripherals, other processors, system software.
- Each section has 4 questions of 35 marks. Answer any 3 in each section. The MOD and R/M table is supplied with the machine code question.
- The map uses 120 of 210 as its pass target. That number was the builder's own target. Check the current rule. A student can change it on the page.

## Paper priority
1. **Term 2025** (most important). 2. **2024**. 3. **2023**. Finish these three before anything older.
4. 2022 to 2015 are practice only. They are mostly from ECE 3103, the old curriculum. `2023o` is the ECE 3103 paper of 2023; `2023` is ECE 2203.

## Green circle (Ring 1): 2 full questions from Section A, 2 from Section B
Rule: a question counts only when the topic of EVERY part is in Ring 1. Before 2025, machine code was outside Ring 1 and 2025 Q1(c) came: 15 marks. That is why the rule exists.

| Paper | Section A, full in Ring 1 | Section B, full in Ring 1 |
|---|---|---|
| 2025 | Q1, Q2, Q3 | Q5, Q8 |
| 2024 | Q1, Q2 | Q5, Q6 |
| 2023 | Q1, Q2, Q3 | Q5, Q7 |

- Ring 1: hthread, vonneu, intro, flags, i386, dma, linker, arch, regs, iset, addr, intr, avr, pic8259, proc, encode, ppi8255.
- Ring 2 (3rd question): ieee, asm87. Ring 3 (4th question): pins, timer8254. Ring 4: asm (8086 programs).
- Why these: least effort and time for the most marks. The 8254 is slow (many slides, timing diagrams), so it stays outside. Pins and 8254 are the 4th question.
- Best 3 per section, full answers assumed: Ring 1 = 197 (2025), 193 (2024), 200 (2023). Rings 1 + 2 = 210, 210, 200.
- Do not re-pick the circle from zero. Move a topic only when a new paper breaks the rule.

## How to prepare this subject
- It is a theory subject with a few fixed methods. Learn theory first, then practise the methods with a pen.
- Fixed methods, the safest marks: overflow and flags after an addition, machine code from the MOD R/M table, AVR status register, 8255A control words, IEEE 754 conversion, stack map.
- Each paper question tends to take the same slides every year. So prepare full questions, not loose topics.
- Study order: shortest and easiest first, but a topic never comes before the topic it needs (`pre` in TOPICS).
- For each topic: watch the first video, solve on paper, open the answer only when stuck, then look at the memory picture.
- Common mistakes: the parity flag counts only the low 8 bits, never the carry. 82H is 130 in decimal, not 82, so 50H + 32H overflows.

## Sources, in order
1. The course slides (Section A and Section B). Answers are cropped from them.
2. Past papers. 3. Class notes on the slides. 4. Standard textbook or data sheet, and the answer says so.
- Never invent a source. If the slide is wrong or simplified, say it inside the answer (example: `IN AX, 2305H`).

## Videos, in order
1. 5 Minutes Engineering (`tier:"main"`). 2. Engineering Funda (`"extra"`). 3. Any other channel (`"alt"`, in the closed list).
- One-shot (`oneshot:true`): only one real one was found, for `arch` and `addr`. The other topics have none. Do not call a normal video a one-shot.
- Bharat Acharya Education was tried and then removed on the student's request. Do not add it back as the default.
- Timestamps come only from chapters or transcripts. Never guess one. No marketing videos.

## Files
- `index.html`: UI with 4 tabs (Study, Definitions, Short Definitions, Formulas), `RINGS`, `TOPICS` (id, ring, h = hours, pre, name, short, why), search, progress, exam date, video player. The array order of `TOPICS` is the study order.
- `questions.js`: `window.QUESTIONS`, papers 2025, 2024, 2023. `old.js`: `window.OLDQ`, older papers. Same shape:
  `{id, topic, year, rank, course, q:"1(a)", marks, text, src, sol, fig?, figAlt?}`. `sol` is HTML. `fig` is a table or figure printed elsewhere in the paper. Lower `rank` sorts first (2025 = -1).
- `groups.js`: `window.GROUPS`, `{topic, ids, answer, gap}`. The same question over the years. The page shows one card with the answer of the id in `answer`, so that id must have a `sol`. `gap` prints a "Not fully covered" warning.
- `videos.js`: `window.VIDEOS[topic] = [{title, url, id, channel, tier, rank, dur, segments:[{start, end, covers}], verified, method}]`. `verified` says where the times come from: chapters, captions, or none. `noembed:true` = the owner blocks playing inside a page, so the player shows the YouTube link.
  - `VGAPS[topic]`: what the first two teachers do not teach. `VONE[topic]`: what the one-shot covers and misses.
  - `QVIDS[question id]`: clips for one question ("Watch video"). In a group, one id with clips is enough. No clip that teaches it, no entry.
  - `QSEC[question id][key]`: one clip under one slide of that answer. Key = heading or slide picture name, in small letters with only a to z and 0 to 9.
- `defs.js`: `window.DEFS`, `{term, q?, kind, section, topic, ids, text, slides, src}`. `ours.js`: empty, there is only one source. `short.js`: `window.SHORT`, `{groups, names, defs, formulas}`. The label on a card comes from the first words of `src`. Now: 236 definitions (220 asked in a paper, 16 core) and 123 formulas. `s/D-*.png` are the 52 slide crops made only for the definitions.
- `o1.js`: `window.O1`, checklist of the course slides: `{f deck, z two digit page names, fl deck name, p [from, to], t topic, w what it teaches, q questions, note, img}`. Rows with questions give the "Slides ..." badge. Rows with empty `q` are the dotted "Extra slides" circle. Their pages must be in `s/full/`.
- `dksrc.js`: `window.DKSRC`, slide crops that look the same in both themes. They get no "See actual colours" button.
- `viz.js`: `window.VIZ[question id]`, the memory picture under an answer. `full.js`: slide crop to full slide page.
- `q/<id>.png` question crop. `s/*.png` slide crop, `s/dark/` dark copy (same name), `s/full/` whole slide.
- `sol.css`, `viz.css`: styles for answers and pictures. `katex/`: maths.

## Add a new paper
1. Crop every part to `q/<year>-<n><letter>.png`. No cut text, no pen marks. Copy the exact words into `text`.
2. Add the entries to `questions.js` with a lower `rank` than the newest paper.
3. Same question as before: leave `sol` empty and add the id first in its group. New numbers: write a new full answer.
4. Recompute every number with a script. Note a misprint inside the answer.
5. In `index.html` update the year list in `drawMarks`, the "2023 to 2025" texts, the `why` lines and "How you pass".
6. Run the full question rule again. If a likely question has a part outside Ring 1, fix the circle.
7. Open every topic in a browser: every newest part must show an image and an answer.

## Writing style
Short plain English. Show every step of a calculation. End with "How to write it in the exam". One picture once per answer. Each new slide crop needs its dark copy and a `full.js` line. If the dark copy is the same picture, add it to `dksrc.js`.

## Known gaps
- 82 old parts (2015 to 2018, and 2021 Q3(c)) have no written answer. All 2023, 2024 and 2025 parts have one.
- 8087 data types and the I/O comparison table are not in the slides. Those answers are from textbooks. The microprocessor advantages are in the slides (deck `_intro`, page 5).
- Slide mistakes: 02C page 7 says AF = 1 for 56H + 61H, the right value is 0. Counter deck page 26, scenario 2: see the note in `o1.js`.
- More slide and class note mistakes. The answers and the definition cards that show the picture carry a correction, so keep it when you change them: 80186 memory is 1 MB, 80286 real mode is 1 MB (07 Intel pages 3 and 9); 8254 command pages print WR' = 1, RD' = 0; types 32 to 255 are for the user, not reserved (07 Interrupt page 14); FADD after FLD a must be FADD ST, ST(0) (assembly 8087 pages 14 and 15); FYL2X results lack the factor Y (page 4); signed 8 bit range is -128 to +127 (02C page 8); ES printed twice, the second is CS (02B page 2); source SP must be BP (04 page 3); "if 0 : wait" for TEST' is the wrong way round (08 page 14); binary search is log2N, not N/log2N; ADD does not add CF, LOOP does not check ZF (02B pages 5 and 6).
- 9 videos have no chapters and no usable captions, so they have no cut parts: hYV_hjwJR_M, wqZYDg_C-sE, hErD0cQIa-o, NpBYB88-oP0, Z_aS4IU89e4, LTVC8KpYBI8, 4RSUYXQm8Fc, XcNSTJgG604, mr0Za8aOm94.
- No video was found for: methods of parallel data transfer, the four kinds of CALL, kinds of peripherals, transparent DMA mode, CPU execute cycle, absolute loader. 2024 Q5(c) and 2023 Q5(a) have no clip.
- `asm` (8086 programs) has one short video and is rated rare.
