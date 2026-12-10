# Junior Lecturer Mathematics – Metric Spaces Mock Test (CBT)

Free computer-based mock tests on **Metric Spaces and Topology** for the Junior Lecturer / RGUKT Lecturer Mathematics examination. There are four papers of 50 questions each:
- **Paper 1, full syllabus:** all four units, weighted like previous papers.
- **Paper 3, previous-year questions:** 50 real questions taken from the uploaded previous-year papers (AP Mathematics DL 2020, MPPSC Assistant Professor 2025, AP (CC) 2018 and other state and university papers). Every question names its source paper. Each answer was re-derived and checked independently of the printed key. Where a source question or key was faulty (for example one paper's key says ℝ is "neither compact nor connected"), it is corrected and the change is stated in the question's source line.
- **Paper 4, mixed practice:** 50 new original questions on the whole of syllabus Unit II.
- **Paper 2, weak-area practice:** 50 new questions on the ideas most often missed in Paper 1. It covers the cofinite and lower-limit (Sorgenfrey) topologies, open versus continuous maps (the closure criterion), continuity on finite spaces, and homeomorphisms and topological invariants. It also covers characterisations of compact metric spaces (total boundedness), compactness in ℓ² and non-usual topologies, the Baire category theorem, completeness depending on the metric, and complete and incomplete function spaces.

**Take the test:** https://vuppalavanchunavya.github.io/Junior-Lecturer-Metric-Spaces-Mock-Test/. Choose the paper on the first screen.

**Direct links:** [Paper 2](https://vuppalavanchunavya.github.io/Junior-Lecturer-Metric-Spaces-Mock-Test/?paper=2) · [Paper 3, previous-year questions](https://vuppalavanchunavya.github.io/Junior-Lecturer-Metric-Spaces-Mock-Test/?paper=3) · [Paper 4](https://vuppalavanchunavya.github.io/Junior-Lecturer-Metric-Spaces-Mock-Test/?paper=4)

## Syllabus covered (Paper 1)
1. Metric spaces – completeness, compactness and connectedness
2. Continuity and uniform continuity of functions from one metric space into another
3. Topological spaces – base and subbase
4. Continuous functions in topological spaces

| Topic | Questions |
|---|---|
| Metric space basics: open/closed sets, closure, density | 7 |
| Completeness and Cauchy sequences, Baire, contraction mapping | 9 |
| Compactness | 9 |
| Connectedness | 7 |
| Continuity and uniform continuity, homeomorphism | 7 |
| Topological spaces, base and subbase | 6 |
| Continuous functions on topological spaces | 5 |

The difficulty rises through the paper:
- **Q1–10:** Beginner (definitions)
- **Q11–25:** Easy to intermediate (standard examples)
- **Q26–40:** Intermediate to difficult (applying theorems)
- **Q41–50:** Advanced ("which is NOT true" traps and classic counterexamples)

The topic weights and question styles follow an analysis of previous Degree Lecturer, Assistant Professor and RGUKT-type papers.

## Features
- **Real CBT layout:**
  - a 60-minute countdown;
  - one question at a time;
  - Previous, Save & Next, Mark for Review & Next, Clear Response and Submit;
  - a 50-question palette with the five standard statuses (Not Visited, Not Answered, Answered, Marked for Review, Answered & Marked).
- **Submitting:**
  - The test asks for confirmation before submitting.
  - It submits automatically when time runs out.
  - **⏸ Pause** (next to the timer) stops the clock and hides the questions, for when something urgent comes up. **Resume** carries on with the same time left. A paused test stays paused after a refresh or after closing the browser, and paused time is not counted in "time taken".
  - Each paper keeps its own saved attempt and result.
  - Answers and the timer survive a page refresh (saved in your browser's local storage).
- **Results:**
  - Score with and without negative marking, plus correct, incorrect, unanswered, accuracy and time taken.
  - Topic-wise analysis, your weak topics, the concepts you need to revise, and a list of the questions you got wrong.
  - All 50 answers with beginner-friendly explanations: the key idea, why the correct option is correct, why **each** other option is wrong, and step-by-step solutions for the harder questions.
  - A revision sheet of definitions, theorems and standard examples and counterexamples, plus notes on what previous papers ask.
  - A personalised **10-day revision plan**.
  - **Download / Print PDF** prints the results, every explanation, the plan and the revision sheet. Choose "Save as PDF" in the print dialog.
  - **Retake** starts a fresh attempt.
- Works on desktop, tablet and mobile. It is a static site with no external libraries, so it works offline once loaded.

**Marking.** The test uses +1 for a correct answer and −⅓ for a wrong answer. This scheme is an assumption that matches recent AP CBT lecturer exams. The result screen also shows your score without negative marking.

## Notes
- Papers 1, 2 and 4 are original practice questions. Paper 3 reproduces the content of questions from previous-year recruitment papers for exam preparation only, with the source named for each; some options were re-ordered or re-worded and corrected where the source was faulty. The test is not affiliated with APPSC, RGUKT or any recruiting body.
- The answer key is in the page source, as it is for any static site. The test is meant for honest self-practice.

## Development
```bash
npm install          # only needed for the browser tests (Playwright)
npm run validate     # checks the question bank: 50 questions, 4 distinct options, valid key, explanations for every option, levels, topics
npm run serve        # http://localhost:4173
npm test             # validator + end-to-end tests on desktop, tablet and mobile viewports
```
Files:
- `index.html`
- `css/style.css`
- `js/questions.js`: Paper 1 questions, answers and explanations
- `js/questions2.js`: Paper 2 questions, answers and explanations
- `js/questions3.js`: Paper 3 (previous-year) questions, with a `src` source line for each
- `js/questions4.js`: Paper 4 questions, answers and explanations
- `js/content.js`: the revision sheet, Paper 2 focus notes, previous-paper notes and plan
- `js/app.js`: the exam engine
