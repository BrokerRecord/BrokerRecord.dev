# Portfolio — Awa Mbaye

Source of [awambaye.com](https://awambaye.com): my portfolio as a junior **Data Analyst / data engineer** (SQL · Python · Power BI · statistics), with dedicated sections for AI, medical imaging and research. Bilingual (FR / EN).

## Site structure

| URL | Content |
| --- | --- |
| `/` | General portfolio: profile, experience, education, skills, certifications, contact |
| `/data-analytics/` | Data Analytics case studies + Data Analyst resume |
| `/ai/` | Machine learning and computer vision |
| `/medical-imaging/` | MRI denoising research (POSTECH) |
| `/research/` | Fourier analysis, heat equation, experimental methods |
| `/<section>/<project>/` | One case study |
| `/projects/` | Every project; old `/projects/<slug>/` links redirect to the new URLs |

Every case study follows the same 7 sections: **business problem → dataset → methodology (SQL, cleaning, transformations) → visualizations (Power BI screenshots) → key findings → business recommendations → technical implementation (repo + how to reproduce)**.

## Editing content

All project content lives in [`lib/cases.ts`](lib/cases.ts) (sections in `hubs`, case studies in `cases`, each text as `b("français", "English")`). Screenshots go in `public/projects/`. Skills and certifications are in [`lib/data.ts`](lib/data.ts); profile and experience cards in [`components/Home.tsx`](components/Home.tsx). Theme colours are CSS variables at the top of [`app/globals.css`](app/globals.css) (`--acc` is the brown accent).

## Tech stack

Next.js 15 (static export), React 19, TypeScript, plain CSS. No UI library; code blocks use a small built-in highlighter.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # static site in out/
```

## Contact

- Email: awambayelsed@gmail.com
- LinkedIn: https://www.linkedin.com/in/awa-mbaye-4930a328b/
- GitHub: https://github.com/BrokerRecord
