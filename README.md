# Find the Witness

**Three clues. One witness.**

Find the Witness is a fast classroom warm-up built around 12 fictional, low-stakes civil disputes. Each case shows three clues and nine visible witness cards. Exactly one person matches all three facts.

## How it works

- A case is selected randomly from the unplayed cases stored in the browser.
- Nine cards are quickly shuffled, dealt, and flipped. The sequence can be skipped.
- Incorrect choices are ruled out with one conflicting fact and no penalty.
- A correct choice receives a WITNESS FOUND stamp and unlocks the next case.
- Completed case IDs are stored in `localStorage`; no account or server is used.
- Puzzle content lives in `src/data/cases.js`, separate from the React presentation.
- Automated validation and tests confirm that every case has exactly one answer.

## Local development

Requires Node.js 22 or newer.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Test and build

```bash
npm test
npm run build
npm run preview
```

The test suite covers puzzle uniqueness, incorrect and correct feedback, keyboard selection, and next-case progression.

## Deployment

`jens publish find-the-witness` builds the site and puts it live. All links inside are relative, so it works at whatever address it is given (`jens address find-the-witness`). The older copy at GitHub Pages is frozen: it stays online for links shared before the move, and its workflow is switched off on purpose.

Production site: https://jens.games/find-the-witness/

Repository: https://github.com/JenS246/find-the-witness

## Artwork

The witness portrait atlas is an original AI-assisted gouache-and-ink illustration created for this project. It contains no embedded personal data or external image dependencies.
