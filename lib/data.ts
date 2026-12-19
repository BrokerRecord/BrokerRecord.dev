const ext: Record<string, string> = { "robotics-vision": "svg" };
const logos = new Set(["mri-denoising","titanic-survival","customer-intelligence","ema-sens","heat-equation","cognitive-load","supply-chain-analytics","fourier-series","world-happiness","robotics-vision","covid19-analysis"]);
export const logo = (slug: string) => `/logos/${logos.has(slug) ? slug : "customer-intelligence"}.${ext[slug] ?? "png"}`;

type Group = { fr: string; en: string; items: [string, string][] };
// icon = file name in /public/skills (letters only) or a glyph
export const skills: Group[] = [
  { fr: "SQL & modélisation", en: "SQL & modelling", items: [["PostgreSQL","⛁"],["MySQL","mysql"],["BigQuery","⛁"],["dbt","⧉"],["Schéma en étoile / Star schema","✦"]] },
  { fr: "Visualisation & reporting", en: "Visualisation & reporting", items: [["Power BI","powerbi"],["DAX","ƒ"],["Excel","▦"],["Matplotlib","matplotlib"],["KPI","%"]] },
  { fr: "Python & data", en: "Python & data", items: [["Python","python"],["pandas","pandas"],["NumPy","numpy"],["scikit-learn","scikitlearn"],["XGBoost","⟁"],["statsmodels","∿"],["PySpark","✺"],["PyTorch","pytorch"]] },
  { fr: "Statistiques & prévision", en: "Statistics & forecasting", items: [["R","r"],["Tests t / t-tests","σ"],["Régression / Regression","∕"],["ACP / PCA","⊥"],["RFM · Pareto","Σ"],["Holt-Winters · WAPE","∿"]] },
  { fr: "Ingénierie & outils", en: "Engineering & tools", items: [["Airflow","↻"],["Docker","▣"],["Git","git"],["GitHub Actions","github"],["pytest","✓"],["Firebase","firebase"],["React · TypeScript","react"]] },
];
export const certs = [
  { name: "Data Analysis with Python (≈ 300 h)", org: "freeCodeCamp", date: "2025-10-10", img: "/certs/freecodecamp-data-analysis-python.jpg" },
  { name: "Excel Fundamentals", org: "Coddy", date: "2026-12-17", img: "/certs/coddy-excel.jpg" },
  { name: "Python Logic & Flow", org: "Coddy", date: "2026-12-04", img: "/certs/coddy-python-logic.jpg" },
  { name: "Python Fundamentals", org: "Coddy", date: "2026-11-26", img: "/certs/coddy-python.jpg" },
  { name: "SQLite Fundamentals", org: "Coddy", date: "2026-11-23", img: "/certs/coddy-sqlite.jpg" },
  { name: "Data Fundamentals", org: "IBM SkillsBuild", date: "2026-10-28", img: "/certs/ibm-data-fundamentals.jpg" },
  { name: "Python", org: "Kaggle", date: "2024-02-19", img: "/certs/python.jpg" },
  { name: "Intro to Machine Learning", org: "Kaggle", date: "2024-02-22", img: "/certs/intro-ml.jpg" },
  { name: "Pandas", org: "Kaggle", date: "2024-03-19", img: "/certs/pandas.jpg" },
  { name: "Intermediate Machine Learning", org: "Kaggle", date: "2024-03-26", img: "/certs/intermediate-ml.jpg" },
];
export const inProgress = [{ name: "Data Analytics Essentials", org: "Cisco" }, { name: "Web Development Fundamentals", org: "IBM" }];
