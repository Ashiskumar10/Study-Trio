# Study Trio · GATE CS + JAM PH and MA

## Run in VS Code on Windows

1. Extract the ZIP. Open the folder containing index.html in VS Code.
2. Select Terminal → New Terminal.
3. Run `python -m http.server 8000 --bind 127.0.0.1`.
4. Visit http://127.0.0.1:8000/ in your browser. Stop the server with Ctrl+C.

If Windows uses the Python launcher, use `py -m http.server 8000 --bind 127.0.0.1`. You can also double-click START.cmd. No Python packages or Node packages are needed. A current browser can open StudyTrio.html on its own. A stable local server address is better for browser storage.

## Use the dashboard

- Choose You, Girija or Satyajit. Open a unit, select a topic, then look up its question numbers in the linked official PDF. Links need internet. Questions themselves remain in those PDFs. Diagrams, answers and worked solutions are not embedded.
- Use PYQ finder to filter by year, format and practice status. Mark difficult questions Review. Practice shows your retry list, timer, score log and backup tools.
- Use Checklist to tick subtopics. Source links, exam patterns, annually reconciled marks and classification rules appear in Sources, Yearly marks and Syllabus.
- The original GATE dashboard remains under Original GATE. Its original 28-group selection and 249-item checklist are independent of the new uniform 80% per-unit checklist. The latter can select more groups.
- One browser profile stores all three sets of progress locally. They are separate records, not password-protected accounts. There is no cloud sync. Backup files include all three profiles. Import merges solved/review states, completed tasks and distinct score entries. It leaves study preferences unchanged. Keep the same address and port. Your existing hosted dashboard uses a different browser origin and its progress does not automatically migrate.
- The website starts with the GATE profile. To change the display name, edit the CS entry in catalog.js. If hosting publicly, first consider removing names.

## Edit the source

- index.html and style.css contain the layout and visual design.
- app.js handles analytics, timers, progress and exports.
- catalog.js contains profiles, topic codes, checklists and estimated difficulty.
- questions.js stores two arrays of JAM papers in printed question order. Item 0 is Q1. A topic tag is an analyst label. MA and PH use separate dictionaries. The PH codes MR, MQ, MT and MN belong to Modern Physics.
- gate/ contains the existing site and GATE question data. All paths are relative for static hosting.
- After editing, run `python bundle.py` to regenerate StudyTrio.html. The normal index.html automatically uses your source edits.
- Optional checks with Node.js use `node verify.cjs`. These validate question counts, tag membership, 100 marks per paper, JAM section totals and dashboard rendering. Arithmetic checks do not certify the subjective topic assignments.

## Data notes

Data snapshot 23 December 2026. The dashboard tracks days to the exam using India time. The tentative CS date is 6 February. Both JAM papers are scheduled for 14 February. Check the official notice and admit card before travelling.

- JAM uses official papers for 2017–2026. Final keys for 2019–2021 were not verified for either JAM paper. Marks-to-all questions remain in printed totals. PH 2025 was classified from official indexed excerpts. Some mathematics PDF symbols were hard to extract. Review mixed-label questions against the original before relying on small differences.
- For the 2017–2021 MA papers, material outside the current syllabus is counted separately. The full 10-year figures describe historical marks, while 2022–2026 drives recommendations.
- GATE CS format totals are available from the linked keys for 2023–2026. Earlier formats are explicitly unmapped. The mean uses equal weight per year.
- All difficulty ratings, priorities, checklists, mock budgets and timing recommendations are study advice. They do not guarantee marks.

Official documents and links by year are included in each profile. JAM brochure sections 2.5–2.6 are at https://jam.iitkgp.ac.in/docs/Info_Brochure_v3.pdf and the latest syllabus PDFs are on https://jam.iitkgp.ac.in/syllabus.html.
