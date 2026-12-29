import type { Lang } from "./types";

export const resumePdf: Record<Lang, string> = {
  fr: "/Awa_Mbaye_CV_Data_Analyst_FR.pdf",
  en: "/Awa_Mbaye_Resume_Data_Analyst_EN.pdf",
};

type Entry = { title: string; when: string; sub: string; bullets: string[]; note?: string };
export type Resume = {
  role: string;
  tagline: string;
  location: string;
  status: string;
  h: { profile: string; skills: string; projects: string; experience: string; education: string };
  profile: string;
  skills: [string, string][];
  projects: Entry[];
  experience: Entry[];
  education: Entry[];
};

export const resume: Record<Lang, Resume> = {
  fr: {
    role: "Ingénieure Data – Data Analyst junior",
    tagline: "SQL · Python · Power BI · Statistiques · Prévision",
    location: "Nantes – mobile partout en France",
    status: "Autorisée à travailler en France · Disponible immédiatement · CDI ou CDD",
    h: { profile: "Profil", skills: "Compétences", projects: "Projets data", experience: "Expériences professionnelles", education: "Formation" },
    profile:
      "Ingénieure diplômée de Bordeaux INP – ENSC (grade master, mention Très Bien), spécialisée dans l’analyse et le traitement des données. Je maîtrise Python, SQL et Power BI pour collecter, nettoyer, analyser et valoriser les données. Mes projets couvrent l’analyse statistique, la segmentation client, la prédiction du churn et la prévision de la demande. Je souhaite mettre ces compétences au service d’une équipe Data et des équipes métier.",
    skills: [
      ["SQL", "PostgreSQL, MySQL, BigQuery ; requêtes d’extraction, jointures, agrégations, vues ; modélisation en schéma en étoile (tables de faits et de dimensions)"],
      ["Data visualisation et reporting", "Power BI (tableaux de bord multi-pages, mesures DAX, modèle de données), Excel, Matplotlib ; définition et suivi de KPI"],
      ["Préparation des données", "nettoyage, transformation et contrôle qualité (pandas, SQL, dbt et ses tests de données)"],
      ["Python", "pandas, NumPy, SciPy, scikit-learn, XGBoost, statsmodels, Jupyter ; tests unitaires (pytest, unittest)"],
      ["Analyse statistique et prévision", "R, tests t, régressions, ACP ; segmentation RFM, analyse de Pareto ; séries temporelles (Holt, Holt-Winters), backtest, WAPE ; classification (churn)"],
      ["Outils data", "dbt, Airflow, PySpark, Docker, Git, GitHub, GitHub Actions ; Google Cloud (BigQuery), Firebase"],
      ["Savoir-être", "rigueur, esprit de synthèse, vulgarisation auprès des équipes métier, autonomie, travail en équipe internationale"],
      ["Langues", "français, wolof (maternelles) · anglais (C1) · coréen (débutant)"],
    ],
    projects: [
      {
        title: "Enhance Customer Intelligence – entrepôt de données et tableau de bord Power BI",
        when: "2026",
        sub: "PostgreSQL, dbt, Power BI (DAX), Airflow, Docker, PySpark – github.com/BrokerRecord/Enhance-Customer-Intelligence",
        bullets: [
          "Modélisation des ventes en schéma en étoile avec dbt (1 table de faits, 4 dimensions) ; 88 tests de qualité des données automatisés.",
          "Tableau de bord Power BI de 5 pages connecté à PostgreSQL (vue d’ensemble, segmentation RFM, produits, géographie, saisonnalité), mesures DAX et chiffre d’affaires rapproché au centime de l’audit de chargement (17,37 M£).",
          "Recommandations métier : 31 % des clients (Champions) génèrent 76 % du CA ; 694 clients « à risque » ciblés pour la réactivation ; pic d’activité en novembre (T4 = 35 % du CA).",
        ],
      },
      {
        title: "Customer Intelligence – analyse client, churn et valeur client",
        when: "2026",
        sub: "Python, MySQL, scikit-learn, XGBoost, Power BI – github.com/BrokerRecord/Customer-Intelligence",
        bullets: [
          "Nettoyage de 1 067 371 lignes de transactions, ramenées à 779 425 lignes valides et structurées dans une base MySQL.",
          "Indicateurs commerciaux par requêtes SQL d’agrégation ; segmentation RFM en 11 segments ; 4 modèles de churn comparés (ROC-AUC 0,73) et prévision de la CLV ; tableau de bord Power BI de 8 pages.",
        ],
      },
      {
        title: "Supply Chain Analytics et prévision de la demande",
        when: "2026",
        sub: "Python, MySQL, statsmodels, Power BI – github.com/BrokerRecord/supply_chain_analytics",
        bullets: [
          "Indicateurs de performance et de risque fournisseurs calculés avec des vues et requêtes SQL ; analyse de Pareto.",
          "Prévision de la demande (Holt, Holt-Winters, Seasonal Naive), backtest glissant : WAPE inférieur à 3 % sur 5 catégories.",
        ],
      },
    ],
    experience: [
      {
        title: "Stagiaire ML Engineer – vision par ordinateur (débruitage d’images IRM)",
        when: "Janv. – juil. 2025",
        sub: "POSTECH, département de mathématiques – Pohang, Corée du Sud (26 semaines)",
        bullets: [
          "Comparaison de trois méthodes sur jeux séparés (PSNR, SSIM, MAE) : 30,22 dB pour le modèle hybride contre 29,72 et 28,31 dB.",
          "Mesure des temps de calcul (0,8 s contre 12,5 s par image) ; application PyQt5 d’export des résultats ; rapport de 36 pages présenté à l’équipe.",
        ],
      },
      {
        title: "Stagiaire Data Analyst appliquée – projet de recherche EMA-SENS",
        when: "Mai – juil. 2024",
        sub: "IMS Bordeaux (CNRS / Université de Bordeaux), avec l’ENSC – Bordeaux, équipe de 3",
        bullets: [
          "Étude pilote (13 participants) : nettoyage et structuration des données, statistiques sous R (tests t appariés, régressions, ACP) ; écart significatif du taux d’erreur (2,96 % contre 5,5 %, p < 0,001).",
          "Collecte des données via une application mobile (Firebase) ; utilisabilité évaluée à 5,7/7 ; rapport final de 47 pages.",
        ],
      },
    ],
    education: [
      {
        title: "Diplôme d’ingénieure en Cognitique, grade master – mention Très Bien (16/20)",
        when: "2022 – 2025",
        sub: "ENSC – École nationale supérieure de cognitique, Bordeaux INP – Talence",
        bullets: [],
        note: "Probabilités et statistiques, modélisation statistique, analyse de données, intelligence artificielle, génie logiciel, traitement du signal.",
      },
      {
        title: "Semestre d’échange – Graduate School of Artificial Intelligence (16,4/20)",
        when: "Sept. – déc. 2024",
        sub: "POSTECH, Corée du Sud – Machine Learning, Deep Learning, Mathematical Statistics, Linear Algebra",
        bullets: [],
      },
      {
        title: "Classes préparatoires scientifiques PCSI / PSI",
        when: "2020 – 2022",
        sub: "Lycée Saliège, Toulouse – 1re sur 42 en mathématiques au premier semestre (15,98/20)",
        bullets: [],
      },
    ],
  },
  en: {
    role: "Data Engineer – Junior Data Analyst",
    tagline: "SQL · Python · Power BI · Statistics · Forecasting",
    location: "Nantes, France – open to relocation anywhere in France",
    status: "Authorised to work in France · Available immediately · Permanent or fixed-term contract",
    h: { profile: "Profile", skills: "Skills", projects: "Data projects", experience: "Professional experience", education: "Education" },
    profile:
      "Engineering graduate from Bordeaux INP – ENSC (master’s degree level, highest honours), specialised in data analysis and data processing. I use Python, SQL and Power BI to collect, clean, analyse and get value out of data. My projects cover statistical analysis, customer segmentation, churn prediction and demand forecasting. I want to put these skills to work for a data team and its business partners.",
    skills: [
      ["SQL", "PostgreSQL, MySQL, BigQuery; extraction queries, joins, aggregations, views; star-schema modelling (fact and dimension tables)"],
      ["Data visualisation & reporting", "Power BI (multi-page dashboards, DAX measures, data model), Excel, Matplotlib; defining and tracking KPIs"],
      ["Data preparation", "cleaning, transformation and quality control (pandas, SQL, dbt and its data tests)"],
      ["Python", "pandas, NumPy, SciPy, scikit-learn, XGBoost, statsmodels, Jupyter; unit testing (pytest, unittest)"],
      ["Statistics & forecasting", "R, t-tests, regression, PCA; RFM segmentation, Pareto analysis; time series (Holt, Holt-Winters), backtesting, WAPE; classification (churn)"],
      ["Data tools", "dbt, Airflow, PySpark, Docker, Git, GitHub, GitHub Actions; Google Cloud (BigQuery), Firebase"],
      ["Soft skills", "rigour, synthesis, explaining results to business teams, autonomy, working in international teams"],
      ["Languages", "French, Wolof (native) · English (C1) · Korean (beginner)"],
    ],
    projects: [
      {
        title: "Enhance Customer Intelligence – data warehouse and Power BI dashboard",
        when: "2026",
        sub: "PostgreSQL, dbt, Power BI (DAX), Airflow, Docker, PySpark – github.com/BrokerRecord/Enhance-Customer-Intelligence",
        bullets: [
          "Modelled sales data as a star schema with dbt (1 fact table, 4 dimensions); 88 automated data quality tests.",
          "5-page Power BI dashboard connected to PostgreSQL (overview, RFM segmentation, products, geography, seasonality), DAX measures, revenue reconciled to the penny with the load audit (£17.37M).",
          "Business recommendations: 31% of customers (Champions) generate 76% of revenue; 694 “at risk” customers targeted for reactivation; activity peaks in November (Q4 = 35% of revenue).",
        ],
      },
      {
        title: "Customer Intelligence – customer analytics, churn and customer lifetime value",
        when: "2026",
        sub: "Python, MySQL, scikit-learn, XGBoost, Power BI – github.com/BrokerRecord/Customer-Intelligence",
        bullets: [
          "Cleaned 1,067,371 transaction rows down to 779,425 valid rows, structured in a MySQL database.",
          "Business KPIs with SQL aggregation queries; RFM segmentation into 11 segments; 4 churn models compared (ROC-AUC 0.73) and CLV forecasting; 8-page Power BI dashboard.",
        ],
      },
      {
        title: "Supply Chain Analytics and demand forecasting",
        when: "2026",
        sub: "Python, MySQL, statsmodels, Power BI – github.com/BrokerRecord/supply_chain_analytics",
        bullets: [
          "Supplier performance and risk indicators computed with SQL views and queries; Pareto analysis.",
          "Demand forecasting (Holt, Holt-Winters, Seasonal Naive) with a rolling backtest: WAPE below 3% across 5 categories.",
        ],
      },
    ],
    experience: [
      {
        title: "ML Engineer Intern – Computer Vision (MRI image denoising)",
        when: "Jan – Jul 2025",
        sub: "POSTECH, Department of Mathematics – Pohang, South Korea (26 weeks)",
        bullets: [
          "Compared three methods on separate test sets (PSNR, SSIM, MAE): 30.22 dB for the hybrid model vs 29.72 and 28.31 dB.",
          "Measured computation time (0.8 s vs 12.5 s per image); built a PyQt5 app to export results; 36-page report presented to the team.",
        ],
      },
      {
        title: "Applied Data Analyst Intern – EMA-SENS research project",
        when: "May – Jul 2024",
        sub: "IMS Bordeaux (CNRS / University of Bordeaux), with ENSC – Bordeaux, team of 3",
        bullets: [
          "Pilot study (13 participants): data cleaning and structuring, statistics in R (paired t-tests, regression, PCA); significant difference in error rate (2.96% vs 5.5%, p < 0.001).",
          "Data collected through a mobile app (Firebase); usability rated 5.7/7; 47-page final report.",
        ],
      },
    ],
    education: [
      {
        title: "Engineering degree in Cognitive Science, master’s level – highest honours (16/20)",
        when: "2022 – 2025",
        sub: "ENSC – École nationale supérieure de cognitique, Bordeaux INP – Talence, France",
        bullets: [],
        note: "Probability and statistics, statistical modelling, data analysis, artificial intelligence, software engineering, signal processing.",
      },
      {
        title: "Exchange semester – Graduate School of Artificial Intelligence (16.4/20)",
        when: "Sep – Dec 2024",
        sub: "POSTECH, South Korea – Machine Learning, Deep Learning, Mathematical Statistics, Linear Algebra",
        bullets: [],
      },
      {
        title: "Scientific preparatory classes (CPGE) PCSI / PSI",
        when: "2020 – 2022",
        sub: "Lycée Saliège, Toulouse – ranked 1st of 42 in mathematics in the first semester (15.98/20)",
        bullets: [],
      },
    ],
  },
};
