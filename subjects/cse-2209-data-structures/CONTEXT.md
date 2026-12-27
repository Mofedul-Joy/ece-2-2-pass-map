# CSE 2209 Data Structures and Algorithms: context for an AI helper

Read this first. It tells you what the page is, how the exam works, and how to help a student pass.

## Course and exam
- 3 hours, 210 marks. Section A = Q1 to Q4, Section B = Q5 to Q8. Answer any 3 of 4 in each section. 35 marks each.
- Laila Miss and Subah Miss both set questions. Nobody knows who sets which section, so the map goes by topic.
- Usual Section A: intro, array, search, linked list, stack, recursion, queue, heap, hashing. Usual Section B: sorting, trees, BST and AVL, B-tree, graph, shortest path, Huffman.
- 2025 crossed the sections. Section A had tree, BST, AVL and B-tree. Section B had binary search, linked lists, 2D arrays and hashing. Never skip a topic because of its section.

## Green circle (ring 1): 2 full questions in A + 2 in B
- Topics: DS, ARR, SRCH, DLL, STK, REC, QUE, SORT2, TREE, BST, GREP, GTRV. About 15 hours.
- Fully green in A: 2025 Q1 Q4, 2024 Q1 Q3, 2023 Q1 Q3.
- Fully green in B: 2025 Q6, 2024 Q6 Q7, 2023 Q7 Q8.
- 2025 B has only one full green question. Q5 and Q7 each have one hashing part. So hashing comes early in ring 2.
- Singly linked list (LL) moved to ring 2. It was the only topic that could go without losing the 2 + 2.

## Ring 2, by marks per hour
HEAP, HASH, SORT1, LL, GSP, HUF, BTR. With rings 1 and 2, every question of 2025, 2024 and 2023 is ready. MISC (5 marks, 2020) is outside.

## How to prepare THIS subject
1. Start here block: the PDF notes and the one shot video. They cover about half of the 2025 marks.
2. Then learn what they miss: binary search, recursion and Hanoi, priority queue, all sorting, tree from two traversals, minimum path by BFS, topological sort, path matrix, B-tree, Huffman, shortest paths, average number of probes.
3. Solve the past questions by hand. This exam is mostly traces: draw the array, stack, queue, tree or list again after every step. Reading is not enough.
4. Repeats: binary search table, infix to postfix, max heap build, AVL build, BFS or DFS on a figure, quick or merge sort, linear probing.
5. After the circles, open "Extra slides". The teachers set questions from their slides.

Where students get stuck:
- Priority queue with a 1D array and with a 2D array are two different methods.
- Infix to postfix: what "(" and ")" do on the stack, and that ^ goes right to left.
- BFS path: keep ORIG for each node, then go back from the target.
- BFS uses a queue, DFS uses a stack. DFS order depends on the push order, so write your rule.
- Full, complete and perfect binary tree are three different things.

## Sources, in this order
1. Teachers' slides. Laila Miss: LA (array), LS (stack), LQ (queue, heap), LT (tree). Subah Miss: SL1 to SL5 (lists), SD1 SD2 (doubly, circular), SS1 SS2 (sorting), SG and SGL (graph; SGL is the Lipschutz chapter).
2. Textbook: Lipschutz, Schaum's Data Structures. Used where slides have nothing (hashing, 2D array storage). These answers carry a "Not in your teachers' slides" label. Keep it.
3. The PDF notes. Page 10 has two slips, listed in the Start here block.

## Videos, in this order
1. 5 Minutes Engineering one shot, J0OvDNmAWNw, Hindi, 3 h 42 min. First in every topic it covers.
2. Gate Smashers, one concept at a time. 3. 5 Minutes Engineering single videos. 4. Others (tier "alt").
Times come from the chapter list and the captions. Never write a time you did not check.

## Files and data shapes
- `index.html`: UI, `RINGS`, `TOPICS` {id, h, ring, ang, rr, name, short, why}, Start here block.
- `questions.js`: `QUESTIONS` 2025, 2024, 2023. `old.js`: `OLDQ` 2019 to 2022. {id "2025-1a", topic, year, q "1(a)", marks, text, sol (HTML)}.
- `notes.js`: `NOTES[id]` {src, slides, write, work?}. Shown around `sol`.
- `groups.js`: `GROUPS` {topic, ids, answer, gap, own?, note?}. One card for repeated questions. `own:1` = same method, other data, each year has its own solution. `note` = plain remark. One id in one group only.
- `videos.js`: `VIDEOS[topic]`, `VGAPS` (gaps of the other videos), `VONE[topic]` {covers, missing} for the one shot, `QVIDS[id]` clips for one question.
- `o1.js`: slide checklist. `q` = question ids that use those slides. Rows with empty `q` make the Extra circle.
- `full.js`: crop name to full slide page. `q/<id>.png`: question crop, 1100 px wide. `s/*.png` + `s/dark/`: slide crops. `s/full/`: whole pages.
- `defs.js`: `DEFS` for the Definitions tab {term, kind "definition" or "theorem", section (usual one), topic, ids (questions that ask it, newest first), text, slides, src, tb?, q?, slip?}. `tb:1` = textbook, not in the slides: the card says so. Without `tb` the card names the teacher found in `src`. `q` = own question line. `slip` = remark on a mistake in the slide.
- `short.js`: `SHORT` {groups, names, defs, formulas, table}. `defs[topic]` = {t: a DEFS term, s: short line}. `formulas[topic]` = {n, f, w}. In `f` a `\qquad` starts a new line. `table` = best, average, worst time (row with `g` = heading). MISC is left out on purpose.
- `ours.js`: second source. Empty: there are no class notes for this subject.
- `viz.js`, `dksrc.js`: extra pictures. Empty or nearly empty now.
- LaTeX between $ or $$. In JS strings use double backslashes.

## Add a new year
1. Crop each part to `q/<year>-<n><letter>.png`. Do not cut text. Marks of each question must add up to 35.
2. Add entries at the top of `questions.js` and `notes.js`. Run every trace with a script, do not trust hand work.
3. Same question before? Add a group and reuse the answer. Add the id to `o1.js` and `QVIDS`.
4. In `index.html`: add the year to `rows` in `drawMarks`, the "Solve" heading, the legend, the search example, the `why` lines and "How you pass".
5. Check again that the green circle still gives 2 full questions in each section.

## Known gaps
- 40 of 144 definitions are textbook (hashing, 2D arrays, Huffman, Dijkstra, deque, garbage collection, edge types and a few more). Written from the known Lipschutz wording, not checked word by word against the book, so no page numbers.
- Slide mistakes noted in the cards: LQ p2 text swaps front and rear, LQ p28 says "leftmost element" but uses the last leaf.
- Counting: arrays, heaps and trees in arrays from 1, stacks and queues from 0, height of a single node 0 (LT p2). The AVL picture (LT p17) counts a single node as 1. The balance factor is the same.
- Some questions have no video clip. 2025 Q3(a) has none.
- Figures read from scans, less sure: 2022 Q5(b) weight B to C read as 8; 2023 Q7(b) target read as E; four arrows in 2022 Q7(b).
- 2025 Q4(d) does not say which elements to insert again. We use all 10 and also give the tree for the 7 left. Q7(b) names no collision method. We give linear probing and chaining.
