# Add a new question paper

1. Put the scan in `papers/<year>/`.
2. Read `subjects/<dir>/CONTEXT.md`. It shows the data shapes of that subject.
3. Give every part an id: `<year>-<question><letter>`, for example `2026-1a`.
4. Crop each question to `q/<id>.png`. Do not cut any text.
5. Add each part to `questions.js`: exact text, marks, topic and answer.
6. Did an older year ask the same thing? Link them in `groups.js`. Answer only the difference.
7. Update the marks in each topic's `why` line in `index.html`.
8. Check the green circle again with the full question rule in `docs/ALGORITHM.md`.
9. Test: open every changed topic, search for the new id, and check a phone width.
