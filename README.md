# Internet Programming Lab Experiments

This repository contains a simple browser-based demo for each project brief in the supplied lab PDF. The source repeats question numbers 28 and 36; the demos use document order and include all 47 briefs.

## Run

Open `index.html` in a browser, or start a local server from this folder:

```sh
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

Questions 1–6 have dedicated demos in `question-01/` through `question-06/`. The other experiments use `demo.html?q=NUMBER` and share a small record form so the examples stay easy to read.

These are front-end practice demos. Sample records are stored in browser local storage. They do not provide secure accounts, server storage, email, or real payments.

The electricity demo uses progressive unit bands and the listed late fee. The income-tax demo follows the tax slabs printed in the brief.
