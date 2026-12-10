# PHY 081 — Light Propagation & Geometric Optics Workbook

Offline-ready interactive exam reviewer and digital workbook for **PHY 081 (University Physics 2)** built with React, TypeScript, and Tailwind CSS. All study progress, graded lab tables, quiz scores, and mock exam attempts save locally in `localStorage` with zero backend or login required.

## Included Study Features
- **Topic Study Guides** with interactive SVG ray-optics diagrams, on-demand animated physics explainers (`public/audio/` `.mp3` support or local audio file attachment), and per-topic lecture slide PDFs (`public/slides/`).
- **Worked Calculation Ladders & Practice Data Tables** with randomized practice problems and auto-graded tables.
- **160-Item Question Bank** (80 balanced situational MCQs + 80 identifications) and a **Timed Mock Exam**.
- **All-in-One Quick Sheet & Flashcards** covering constants, Table 33.1 indices, master sign conventions, ray-tracing rules, formulas, exam traps, and key terms.
- **Degree-Mode Optics Calculator** and quick mirror/lens solver in the bottom study bar.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## GitHub Pages Deployment

This repository includes `.github/workflows/deploy.yml`, `public/.nojekyll`, and a relative Vite `base: './'` configuration so it works both at root domains and under `https://<username>.github.io/<repo>/`.

1. Push the repository to GitHub (all lecture slide PDFs in `public/slides/` are under 3 MB each).
2. Open **Settings → Pages** in your GitHub repository.
3. Set **Source** to **GitHub Actions**.
4. Push to `main` (or trigger the workflow manually) to publish.
