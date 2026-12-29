import { b, type L } from "./types";

export type HubId = "data-analytics" | "ai" | "medical-imaging" | "research";

export type Hub = {
  id: HubId;
  short: L;
  title: L;
  tagline: L;
  intro: L;
  /** primary cases, in display order */
  cases: string[];
  /** cases living in another hub but relevant here */
  related: string[];
  business: boolean;
};

export type Code = { lang: "sql" | "dax" | "python" | "bash" | "r"; title: L; src: string };
export type Shot = { file: string; cap: L };

export type Case = {
  slug: string;
  hub: HubId;
  year: string;
  title: L;
  kicker: L;
  summary: L;
  cover: string;
  github?: string;
  stack: string[];
  kpis: { v: string; l: L }[];
  problem: L;
  questions: L[];
  dataset: { source: L; size: L; structure: L; limits: L };
  method: { t: L; d: L }[];
  code: Code[];
  visuals: Shot[];
  findings: L[];
  recs: L[];
  impl: { note: L; run?: string; files?: string[] };
};

export const hubs: Hub[] = [
  {
    id: "data-analytics",
    short: b("Data Analytics", "Data Analytics"),
    title: b("Portfolio Data Analytics", "Data Analytics portfolio"),
    tagline: b("SQL · Python · Power BI · Statistiques · Prévision", "SQL · Python · Power BI · Statistics · Forecasting"),
    intro: b(
      "Quatre études de cas présentées comme en entreprise : la question métier, les données, les requêtes SQL et le nettoyage, les tableaux de bord Power BI, les résultats, les recommandations et la manière de tout reproduire.",
      "Four case studies written the way a data team would present them: the business question, the data, the SQL and cleaning, the Power BI dashboards, the findings, the recommendations and how to reproduce everything."
    ),
    cases: ["enhance-customer-intelligence", "customer-intelligence", "supply-chain-analytics", "ema-sens"],
    related: ["covid19-analysis", "world-happiness"],
    business: true,
  },
  {
    id: "ai",
    short: b("IA & ML", "AI & ML"),
    title: b("Intelligence artificielle & Machine Learning", "Artificial Intelligence & Machine Learning"),
    tagline: b("scikit-learn · XGBoost · PyTorch · Vision", "scikit-learn · XGBoost · PyTorch · Vision"),
    intro: b(
      "Modèles de classification et de régression, vision par ordinateur et deep learning, avec une attention particulière à la validation et aux limites de chaque modèle.",
      "Classification and regression models, computer vision and deep learning, with a focus on validation and on the limits of each model."
    ),
    cases: ["titanic-survival", "world-happiness", "robotics-vision"],
    related: ["mri-reconstruction", "mri-denoising", "customer-intelligence"],
    business: false,
  },
  {
    id: "medical-imaging",
    short: b("Imagerie médicale", "Medical imaging"),
    title: b("Imagerie médicale", "Medical imaging"),
    tagline: b("IRM · Reconstruction · Débruitage · PyTorch", "MRI · Reconstruction · Denoising · PyTorch"),
    intro: b(
      "Deux projets sur la qualité des images IRM : la reconstruction d’examens accélérés à partir de données fastMRI, et le débruitage d’images mené pendant mon stage de fin d’études au département de mathématiques de POSTECH (Corée du Sud).",
      "Two projects on MRI image quality: reconstructing accelerated scans from fastMRI data, and image denoising carried out during my final-year internship in the mathematics department at POSTECH (South Korea)."
    ),
    cases: ["mri-reconstruction", "mri-denoising"],
    related: ["fourier-series"],
    business: false,
  },
  {
    id: "research",
    short: b("Recherche & Maths", "Research & Maths"),
    title: b("Recherche & mathématiques appliquées", "Research & applied mathematics"),
    tagline: b("Analyse de Fourier · EDP · Méthodes expérimentales", "Fourier analysis · PDEs · Experimental methods"),
    intro: b(
      "Analyse numérique, analyse harmonique et protocoles expérimentaux : les bases mathématiques et méthodologiques derrière mon travail sur les données.",
      "Numerical analysis, harmonic analysis and experimental protocols: the mathematical and methodological groundwork behind my data work."
    ),
    cases: ["fourier-series", "heat-equation", "cognitive-load"],
    related: ["ema-sens", "mri-denoising"],
    business: false,
  },
];

const RETAIL_LIMITS = b(
  "Données historiques 2009–2011 d’un seul distributeur en ligne britannique, majoritairement B2B (grossistes) : les comportements actuels peuvent différer. Environ 23 % des lignes n’ont pas d’identifiant client et sont exclues des analyses client.",
  "Historical 2009–2011 data from a single UK online retailer, mostly B2B (wholesalers): current behaviour may differ. About 23% of rows have no customer ID and are excluded from customer-level analyses."
);

export const cases: Case[] = [
  /* ───────────────────────── DATA ANALYTICS ───────────────────────── */
  {
    slug: "enhance-customer-intelligence",
    hub: "data-analytics",
    year: "2026",
    title: b("Enhance Customer Intelligence", "Enhance Customer Intelligence"),
    kicker: b("Entrepôt de données · dbt · Power BI", "Data warehouse · dbt · Power BI"),
    summary: b(
      "Un entrepôt PostgreSQL en schéma en étoile, construit et testé avec dbt, orchestré par Airflow, et un tableau de bord Power BI de 5 pages dont le chiffre d’affaires est rapproché au centime de l’audit de chargement.",
      "A PostgreSQL star-schema warehouse built and tested with dbt, orchestrated by Airflow, feeding a 5-page Power BI report whose revenue reconciles to the penny with the load audit."
    ),
    cover: "eci_01_vue_ensemble.jpg",
    github: "https://github.com/BrokerRecord/Enhance-Customer-Intelligence",
    stack: ["PostgreSQL", "dbt", "Power BI · DAX", "Airflow", "Docker", "PySpark", "pytest", "GitHub Actions"],
    kpis: [
      { v: "17,37 M£", l: b("CA rapproché au centime", "revenue reconciled to the penny") },
      { v: "88", l: b("tests dbt automatisés", "automated dbt tests") },
      { v: "31 % → 76 %", l: b("des clients → du CA", "of customers → of revenue") },
      { v: "694", l: b("clients « à risque » ciblés", "“at risk” customers targeted") },
    ],
    problem: b(
      "Une équipe commerciale veut un reporting fiable sur ses ventes et ses clients, sans retraitements manuels dans Excel. Il faut une source de vérité unique, testée, et un tableau de bord qui réponde aux questions de la direction : qui génère le chiffre d’affaires, quels clients reconquérir, où se développer et quand préparer les campagnes.",
      "A sales team wants reliable reporting on revenue and customers, without manual Excel fixes. They need a single, tested source of truth and a dashboard that answers leadership’s questions: who drives revenue, which customers to win back, where to grow and when to prepare campaigns."
    ),
    questions: [
      b("L’activité progresse-t-elle et qui génère le chiffre d’affaires ?", "Is the business growing, and who generates the revenue?"),
      b("Quels clients récompenser, lesquels reconquérir ?", "Which customers should we reward, and which should we win back?"),
      b("Quelle dépendance au Royaume-Uni, où croître à l’étranger ?", "How dependent are we on the UK, and where can we grow abroad?"),
      b("Quand les clients achètent-ils ?", "When do customers buy?"),
    ],
    dataset: {
      source: b("UCI Online Retail II : transactions d’un distributeur en ligne britannique, décembre 2009 – décembre 2011.", "UCI Online Retail II: transactions of a UK online retailer, December 2009 – December 2011."),
      size: b("1 067 371 lignes brutes → 779 425 lignes valides · 5 878 clients · 4 631 produits · 41 pays.", "1,067,371 raw rows → 779,425 valid rows · 5,878 customers · 4,631 products · 41 countries."),
      structure: b("Une ligne par ligne de facture (facture, produit, quantité, prix, date, client, pays). Modélisée en 1 table de faits (fct_sales) et 4 dimensions (date, client, produit, pays).", "One row per invoice line (invoice, product, quantity, price, date, customer, country). Modelled as 1 fact table (fct_sales) and 4 dimensions (date, customer, product, country)."),
      limits: RETAIL_LIMITS,
    },
    method: [
      { t: b("Ingestion", "Ingestion"), d: b("Lecture des deux feuilles Excel, harmonisation des colonnes et des types, identifiant par ligne source, écriture en Parquet.", "Read both Excel sheets, harmonise columns and types, assign a source row ID, write to Parquet.") },
      { t: b("Nettoyage (pandas ou PySpark)", "Cleaning (pandas or PySpark)"), d: b("Valeurs manquantes, doublons, annulations, quantités et prix non positifs, marquage des commandes de gros. Un test vérifie que pandas et PySpark produisent exactement les mêmes lignes.", "Missing values, duplicates, cancellations, non-positive quantities and prices, bulk-order flags. A test checks that pandas and PySpark produce exactly the same rows.") },
      { t: b("Chargement et audit", "Load and audit"), d: b("TRUNCATE + COPY dans une transaction vers PostgreSQL, avec une ligne d’audit (lignes chargées, CA) à chaque exécution.", "TRUNCATE + COPY in one transaction into PostgreSQL, writing an audit row (rows loaded, revenue) on every run.") },
      { t: b("Transformations SQL (dbt)", "SQL transformations (dbt)"), d: b("Couches staging → intermediate → marts ; scores RFM recalculés en SQL avec ntile(4) ; schéma en étoile et tables d’analyse (KPI par segment, CA mensuel).", "staging → intermediate → marts layers; RFM scores recomputed in SQL with ntile(4); star schema and analysis tables (KPIs per segment, monthly revenue).") },
      { t: b("Qualité des données", "Data quality"), d: b("88 tests : unicité, non-nullité, valeurs acceptées, intégrité référentielle, rapprochement lignes/CA entre raw et fct_sales, test unitaire des règles RFM.", "88 tests: uniqueness, not-null, accepted values, referential integrity, row/revenue reconciliation between raw and fct_sales, unit test of the RFM rules.") },
      { t: b("Reporting", "Reporting"), d: b("Power BI en mode Import sur le schéma marts, relations plusieurs-à-un, table de dates marquée, mesures DAX documentées.", "Power BI in Import mode on the marts schema, many-to-one relationships, marked date table, documented DAX measures.") },
    ],
    code: [
      {
        lang: "sql",
        title: b("dbt · scores et segments RFM (int_customer_rfm.sql)", "dbt · RFM scores and segments (int_customer_rfm.sql)"),
        src: `-- RFM scores (1 = worst, 4 = best) and segments
with metrics as (
    select * from {{ ref('int_customer_metrics') }}
),
scored as (
    select
        *,
        ntile(4) over (order by recency_days desc, customer_id) as r_score,
        ntile(4) over (order by frequency, customer_id)         as f_score,
        ntile(4) over (order by monetary, customer_id)          as m_score
    from metrics
)
select
    *,
    concat(r_score, f_score, m_score)                  as rfm_score,
    r_score + f_score + m_score                        as rfm_total,
    {{ rfm_segment('r_score', 'f_score', 'm_score') }} as customer_segment,
    {{ value_tier('monetary') }}                       as value_tier
from scored`,
      },
      {
        lang: "dax",
        title: b("Power BI · mesures DAX", "Power BI · DAX measures"),
        src: `Revenue = SUM ( fct_sales[line_amount] )
Orders  = DISTINCTCOUNT ( fct_sales[invoice_number] )
Average Order Value = DIVIDE ( [Revenue], [Orders] )

UK Revenue % =
DIVIDE (
    CALCULATE ( [Revenue], dim_country[is_domestic] = TRUE () ),
    [Revenue]
)`,
      },
    ],
    visuals: [
      { file: "eci_01_vue_ensemble.jpg", cap: b("Power BI · Page 1 · Vue d’ensemble : 17,37 M£, 36 969 commandes, 5 878 clients", "Power BI · Page 1 · Overview: £17.37M, 36,969 orders, 5,878 customers") },
      { file: "eci_02_segmentation_rfm.jpg", cap: b("Page 2 · Segmentation RFM", "Page 2 · RFM segmentation") },
      { file: "eci_03_produits.jpg", cap: b("Page 3 · Produits et catégories", "Page 3 · Products and categories") },
      { file: "eci_04_geographie.jpg", cap: b("Page 4 · Géographie", "Page 4 · Geography") },
      { file: "eci_05_saisonnalite.jpg", cap: b("Page 5 · Saisonnalité", "Page 5 · Seasonality") },
      { file: "eci_airflow_dag_spark.png", cap: b("DAG Airflow exécuté avec le moteur PySpark", "Airflow DAG run with the PySpark engine") },
    ],
    findings: [
      b("Concentration du revenu : 1 811 Champions (30,8 % des clients) génèrent 75,7 % du chiffre d’affaires.", "Revenue concentration: 1,811 Champions (30.8% of customers) generate 75.7% of revenue."),
      b("694 clients « At Risk » n’ont pas acheté depuis 486 jours en moyenne, alors qu’ils dépensaient 1 145 £ chacun.", "694 “At Risk” customers have not bought for 486 days on average, yet used to spend £1,145 each."),
      b("82,8 % du CA vient du Royaume-Uni. À l’étranger, quelques grossistes pèsent lourd : l’Irlande (EIRE) rapporte 616 571 £ avec seulement 5 clients ; les Pays-Bas ont un panier moyen de 2 430 £.", "82.8% of revenue comes from the UK. Abroad, a few wholesalers carry the weight: Ireland (EIRE) brings £616,571 from only 5 customers; the Netherlands has a £2,430 average order."),
      b("Pic en novembre (1,17 M£ en 2010), environ deux fois un mois ordinaire ; le T4 représente 35,5 % du CA. Le pic vient de clients plus nombreux, pas seulement de paniers plus gros.", "November peak (£1.17M in 2010), about twice a normal month; Q4 is 35.5% of revenue. The peak comes from more customers, not just bigger baskets."),
      b("Le pipeline est cohérent de bout en bout : pandas et PySpark chargent tous deux 779 425 lignes et 17 374 804,27 £, le même montant que la mesure [Revenue] de Power BI.", "The pipeline is consistent end to end: pandas and PySpark both load 779,425 rows and £17,374,804.27, the same figure as Power BI’s [Revenue] measure."),
    ],
    recs: [
      b("Fidéliser en priorité les Champions (programme dédié, accès anticipé aux nouveautés) : perdre 5 % de ce segment coûte plus que perdre la moitié des petits segments.", "Make Champions the retention priority (dedicated programme, early access to new products): losing 5% of this segment costs more than losing half of the small segments."),
      b("Lancer une campagne de réactivation sur les 694 clients At Risk, en commençant par ceux dont la dépense historique est la plus élevée, et mesurer l’effet avec un groupe témoin.", "Run a reactivation campaign on the 694 At Risk customers, starting with the highest historical spenders, and measure the effect against a control group."),
      b("Développer l’international par des comptes B2B gérés (Irlande, Pays-Bas) plutôt que par une acquisition grand public.", "Grow abroad through managed B2B accounts (Ireland, Netherlands) rather than broad consumer acquisition."),
      b("Préparer stocks et campagnes de Noël dès fin août : la demande monte dès septembre et culmine en novembre, pas en décembre.", "Prepare Christmas stock and campaigns from late August: demand rises from September and peaks in November, not December."),
    ],
    impl: {
      note: b(
        "Tout le pipeline tourne avec Docker Compose (Airflow, PostgreSQL). La CI GitHub Actions exécute Ruff, pytest, la parité pandas/PySpark, dbt build et la construction de l’image Docker à chaque push, sur un échantillon synthétique de 3 190 lignes.",
        "The whole pipeline runs with Docker Compose (Airflow, PostgreSQL). GitHub Actions CI runs Ruff, pytest, pandas/PySpark parity, dbt build and the Docker image build on every push, using a 3,190-row synthetic sample."
      ),
      run: `git clone https://github.com/BrokerRecord/Enhance-Customer-Intelligence.git
cd Enhance-Customer-Intelligence
cp .env.example .env
docker compose up -d --build        # Airflow UI on http://localhost:8081

# trigger the DAG (sample data, PySpark engine)
docker compose exec airflow-scheduler airflow dags trigger \\
  customer_intelligence_pipeline --conf '{"source": "sample", "cleaning_engine": "spark"}'

# check the load audit, then open the .pbix on localhost:5433 / warehouse
docker compose exec postgres psql -U warehouse -d warehouse \\
  -c "select * from raw.load_audit order by load_id desc;"`,
      files: ["airflow/dags/", "src/customer_intelligence/", "dbt/models/{staging,intermediate,marts}", "powerbi/dax_measures.md", ".github/workflows/ci.yml"],
    },
  },
  {
    slug: "customer-intelligence",
    hub: "data-analytics",
    year: "2026",
    title: b("Customer Churn & CLV", "Customer Churn & CLV"),
    kicker: b("SQL · Machine learning · Power BI", "SQL · Machine learning · Power BI"),
    summary: b(
      "Qui va partir, et combien vaut chaque client ? Segmentation RFM, 4 modèles de churn comparés (ROC-AUC 0,73), prévision de la valeur vie client sur 12 mois et tableau de bord Power BI de 8 pages.",
      "Who is about to leave, and how much is each customer worth? RFM segmentation, 4 churn models compared (ROC-AUC 0.73), 12-month customer lifetime value forecast and an 8-page Power BI dashboard."
    ),
    cover: "executive_overview.png",
    github: "https://github.com/BrokerRecord/Customer-Intelligence",
    stack: ["Python", "pandas", "MySQL", "scikit-learn", "XGBoost", "Lifetimes", "SciPy", "Power BI"],
    kpis: [
      { v: "779 425", l: b("lignes valides sur 1,07 M", "valid rows out of 1.07M") },
      { v: "11", l: b("segments RFM", "RFM segments") },
      { v: "0,73", l: b("ROC-AUC (régression logistique)", "ROC-AUC (logistic regression)") },
      { v: "6,49 M£", l: b("CLV prédite à 12 mois", "predicted 12-month CLV") },
    ],
    problem: b(
      "Le marketing veut savoir où investir son budget de fidélisation. Il faut identifier les clients susceptibles de partir avant qu’ils ne partent, estimer la valeur future de chaque client, et vérifier qu’une campagne de réengagement est mesurable avant de la lancer.",
      "Marketing wants to know where to spend its retention budget. We need to spot customers likely to leave before they do, estimate each customer’s future value, and check that a re-engagement campaign can be measured before launching it."
    ),
    questions: [
      b("Quels segments de clients portent le chiffre d’affaires ?", "Which customer segments carry the revenue?"),
      b("Peut-on prédire qu’un client ne rachètera pas dans les 90 prochains jours ?", "Can we predict that a customer will not buy again in the next 90 days?"),
      b("Quelle valeur attendre de chaque client sur 12 mois ?", "What value should we expect from each customer over 12 months?"),
      b("Combien de clients faudrait-il pour tester une campagne de manière fiable ?", "How many customers would a reliable campaign test need?"),
    ],
    dataset: {
      source: b("UCI Online Retail II (2009–2011), stocké dans une base MySQL (table de faits des transactions et tables d’indicateurs).", "UCI Online Retail II (2009–2011), stored in a MySQL database (transaction fact table and metric tables)."),
      size: b("1 067 371 lignes → 779 425 après nettoyage, 19 colonnes · 5 878 clients · 5 281 clients et 25 variables pour le churn · 3 626 clients pour la CLV.", "1,067,371 rows → 779,425 after cleaning, 19 columns · 5,878 customers · 5,281 customers and 25 features for churn · 3,626 customers for CLV."),
      structure: b("Transactions ligne par ligne, puis une table client (récence, fréquence, montant, ancienneté, diversité de produits…) construite à une date de coupure.", "Line-level transactions, then a customer table (recency, frequency, monetary, tenure, product diversity…) built at a cut-off date."),
      limits: b(
        "Données historiques. Le seuil de classification a été choisi sur le jeu de test (résultat exploratoire). La validation CLV compare des horizons différents (12 mois prédits vs 90 jours observés). La campagne marketing est entièrement simulée.",
        "Historical data. The classification threshold was chosen on the test set (exploratory result). CLV validation compares different horizons (12 months predicted vs 90 days observed). The marketing campaign is fully simulated."
      ),
    },
    method: [
      { t: b("Nettoyage", "Cleaning"), d: b("Fusion des deux feuilles, doublons, valeurs manquantes, annulations, quantités/prix non positifs ; montant de ligne = quantité × prix.", "Merge both sheets, remove duplicates, missing values, cancellations, non-positive quantities/prices; line amount = quantity × price.") },
      { t: b("KPI en SQL", "KPIs in SQL"), d: b("Tables MySQL et requêtes d’agrégation : CA, commandes, panier moyen, revenu par client, tendances mensuelles, classements produits et pays.", "MySQL tables and aggregation queries: revenue, orders, average order value, revenue per customer, monthly trends, product and country rankings.") },
      { t: b("Segmentation RFM", "RFM segmentation"), d: b("Scores de récence, fréquence et montant en quartiles, regroupés en 11 segments métier.", "Recency, frequency and monetary scores in quartiles, grouped into 11 business segments.") },
      { t: b("Modèle de churn", "Churn model"), d: b("Churn = aucun achat dans les 90 derniers jours. Variables calculées avant le 10/09/2011 (620 572 transactions), séparation 4 224 / 1 057 clients par date de premier achat, standardisation et SMOTE sur l’entraînement seulement, 4 modèles comparés.", "Churn = no purchase in the last 90 days. Features computed before 2011-09-10 (620,572 transactions), 4,224 / 1,057 split by first-purchase date, scaling and SMOTE on training data only, 4 models compared.") },
      { t: b("Valeur vie client", "Customer lifetime value"), d: b("Modèles BG/NBD (nombre d’achats futurs) et Gamma-Gamma (valeur moyenne) sur un horizon de 12 mois.", "BG/NBD (future purchase count) and Gamma-Gamma (average value) models over a 12-month horizon.") },
      { t: b("Test A/B simulé", "Simulated A/B test"), d: b("Campagne de réengagement simulée sur 1 446 clients inactifs, randomisation stratifiée, test du Chi-deux et calcul de puissance.", "Re-engagement campaign simulated on 1,446 inactive customers, stratified randomisation, Chi-square test and power calculation.") },
    ],
    code: [
      {
        lang: "sql",
        title: b("MySQL · KPI commerciaux (03_kpi_queries.sql)", "MySQL · business KPIs (03_kpi_queries.sql)"),
        src: `SELECT
    ROUND(SUM(total_price), 2)                                       AS total_revenue,
    COUNT(DISTINCT invoice)                                          AS total_orders,
    COUNT(DISTINCT customer_id)                                      AS total_customers,
    ROUND(SUM(total_price) / NULLIF(COUNT(DISTINCT invoice), 0), 2)     AS avg_order_value,
    ROUND(SUM(total_price) / NULLIF(COUNT(DISTINCT customer_id), 0), 2) AS revenue_per_customer,
    MIN(invoicedate) AS first_transaction,
    MAX(invoicedate) AS last_transaction
FROM fact_transactions;`,
      },
    ],
    visuals: [
      { file: "executive_overview.png", cap: b("Power BI · Vue exécutive", "Power BI · Executive overview") },
      { file: "customer_analytics.png", cap: b("Power BI · Analyse client et segments", "Power BI · Customer analytics and segments") },
      { file: "churn_predictions.png", cap: b("Power BI · Prédictions de churn", "Power BI · Churn predictions") },
      { file: "clv_analysis.png", cap: b("Power BI · Valeur vie client (CLV)", "Power BI · Customer lifetime value") },
      { file: "sales_performance.png", cap: b("Power BI · Performance des ventes", "Power BI · Sales performance") },
      { file: "geographic_performance.png", cap: b("Power BI · Performance géographique", "Power BI · Geographic performance") },
      { file: "time_series.png", cap: b("Power BI · Tendances temporelles", "Power BI · Time trends") },
      { file: "marketing_roi.png", cap: b("Power BI · Campagne marketing simulée", "Power BI · Simulated marketing campaign") },
      { file: "ci_churn_confusion_roc.png", cap: b("Python · Matrice de confusion et courbe ROC", "Python · Confusion matrix and ROC curve") },
    ],
    findings: [
      b("Les Champions (30,98 % des clients) génèrent 13,19 M£, soit 75,89 % du CA historique.", "Champions (30.98% of customers) generate £13.19M, i.e. 75.89% of historical revenue."),
      b("Le segment At Risk (687 clients) a historiquement rapporté 787 724 £ : un potentiel de reconquête, pas une perte certaine.", "The At Risk segment (687 customers) historically brought £787,724: a win-back opportunity, not a certain loss."),
      b("La régression logistique offre la meilleure ROC-AUC (0,7294), devant Random Forest (0,7095), Gradient Boosting (0,7073) et XGBoost (0,7034) : un modèle simple et explicable suffit.", "Logistic regression has the best ROC-AUC (0.7294), ahead of Random Forest (0.7095), Gradient Boosting (0.7073) and XGBoost (0.7034): a simple, explainable model is enough."),
      b("CLV totale prédite sur 12 mois : 6,49 M£ pour 3 626 clients ; corrélation de 0,783 entre achats prédits et observés.", "Total predicted 12-month CLV: £6.49M for 3,626 customers; 0.783 correlation between predicted and observed purchases."),
      b("Le calcul de puissance montre qu’il faudrait 14 178 clients par groupe pour détecter un effet de 15 % : la base actuelle (~723 par groupe) ne permet de mesurer que des effets importants.", "The power calculation shows 14,178 customers per group would be needed to detect a 15% effect: the current base (~723 per group) can only measure large effects."),
    ],
    recs: [
      b("Croiser probabilité de churn et CLV : concentrer le budget de rétention sur les clients à forte valeur ET à fort risque.", "Cross churn probability with CLV: focus the retention budget on customers who are both high-value AND high-risk."),
      b("Déclencher automatiquement une action quand un client approche 90 jours sans achat, plutôt qu’une campagne annuelle.", "Trigger an action automatically when a customer approaches 90 days without a purchase, rather than an annual campaign."),
      b("Avant tout déploiement, valider le seuil du modèle sur une période ultérieure (validation temporelle glissante).", "Before any rollout, validate the model threshold on a later period (rolling time-based validation)."),
      b("Dimensionner les futurs tests A/B avec un calcul de puissance, ou viser des effets plus forts sur des segments plus larges.", "Size future A/B tests with a power calculation, or target bigger effects on larger segments."),
    ],
    impl: {
      note: b(
        "Cinq notebooks à exécuter dans l’ordre (01 nettoyage → 05 test A/B), des scripts SQL pour MySQL, les modèles entraînés (.pkl) et le fichier Power BI. La version industrialisée (Airflow, dbt, CI) est le projet Enhance Customer Intelligence.",
        "Five notebooks to run in order (01 cleaning → 05 A/B test), SQL scripts for MySQL, trained models (.pkl) and the Power BI file. The production-style version (Airflow, dbt, CI) is the Enhance Customer Intelligence project."
      ),
      run: `git clone https://github.com/BrokerRecord/Customer-Intelligence.git
cd Customer-Intelligence
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt

# download Online Retail II from UCI → data/raw/online_retail_II.xlsx
jupyter notebook   # run notebooks/01 → 05 in order`,
      files: ["notebooks/01_data_cleaning.ipynb … 05_ab_testing_simulation.ipynb", "sql/01_create_tables.sql · 02_load_data.sql · 03_kpi_queries.sql", "models/churn_prediction_model.pkl", "powerbi/*.pbix"],
    },
  },
  {
    slug: "supply-chain-analytics",
    hub: "data-analytics",
    year: "2026",
    title: b("Supply Chain Analytics & prévision de la demande", "Supply Chain Analytics & Demand Forecasting"),
    kicker: b("SQL · Prévision · Power BI", "SQL · Forecasting · Power BI"),
    summary: b(
      "Performance et risque fournisseurs en SQL, analyse de Pareto, prévision de la demande par catégorie (Holt, Holt-Winters, Seasonal Naive) avec un backtest glissant sous 3 % de WAPE, et trois tableaux de bord Power BI.",
      "Supplier performance and risk in SQL, Pareto analysis, demand forecasting per category (Holt, Holt-Winters, Seasonal Naive) with a rolling backtest under 3% WAPE, and three Power BI dashboards."
    ),
    cover: "sc_dash_executive_overview.jpg",
    github: "https://github.com/BrokerRecord/supply_chain_analytics",
    stack: ["Python", "pandas", "MySQL", "statsmodels", "Power BI", "DAX", "LaTeX"],
    kpis: [
      { v: "200 000", l: b("enregistrements × 41 colonnes", "records × 41 columns") },
      { v: "< 3 %", l: b("WAPE de backtest, 5 catégories", "backtest WAPE, 5 categories") },
      { v: "49,97 %", l: b("taux de livraison à l’heure", "on-time delivery rate") },
      { v: "4,8 Md$", l: b("CA exposé aux fournisseurs à risque", "revenue exposed to high-risk suppliers") },
    ],
    problem: b(
      "Un distributeur subit retards fournisseurs, ruptures et surstocks. La direction des opérations veut savoir quels fournisseurs posent problème, combien de chiffre d’affaires dépend de fournisseurs risqués, quels entrepôts passent sous leur seuil de réapprovisionnement et quelle demande prévoir pour le prochain trimestre.",
      "A retailer suffers supplier delays, stockouts and overstock. Operations leadership wants to know which suppliers cause problems, how much revenue depends on risky suppliers, which warehouses fall below reorder level and what demand to plan for next quarter."
    ),
    questions: [
      b("Quelle est la santé financière et opérationnelle de la chaîne ?", "What is the financial and operational health of the supply chain?"),
      b("Quels fournisseurs sous-performent, et quel CA est exposé aux fournisseurs à haut risque ?", "Which suppliers underperform, and how much revenue is exposed to high-risk suppliers?"),
      b("Quels entrepôts ont le plus d’enregistrements sous le seuil de réapprovisionnement ?", "Which warehouses have the most records below reorder level?"),
      b("Quelle demande prévoir par catégorie pour le T1 2026 ?", "What demand should we forecast per category for Q1 2026?"),
    ],
    dataset: {
      source: b("Jeu de données synthétique de supply chain retail (CSV).", "Synthetic retail supply-chain dataset (CSV)."),
      size: b("200 000 enregistrements, 41 colonnes, environ 3 ans d’historique mensuel ; aucune valeur manquante ni doublon.", "200,000 records, 41 columns, about 3 years of monthly history; no missing values or duplicates."),
      structure: b("Produit, catégorie, marque, SKU, stock, seuil de réapprovisionnement, fournisseur, délais, taux de livraison, score de risque, entrepôt, région, ventes et marges.", "Product, category, brand, SKU, stock, reorder level, supplier, lead times, delivery rate, risk score, warehouse, region, sales and margins."),
      limits: b(
        "Données synthétiques aux totaux très uniformes : le projet démontre une méthode plutôt que des conclusions métier réelles. Le taux affiché est un taux de livraison à l’heure, pas un OTIF complet. Prévision par catégorie, pas par SKU.",
        "Synthetic data with very even totals: the project demonstrates a method rather than real business conclusions. The rate shown is on-time delivery, not full OTIF. Forecasts are per category, not per SKU."
      ),
    },
    method: [
      { t: b("Préparation", "Preparation"), d: b("Contrôles qualité pandas et variables dérivées : Profit_Margin, OTIF_Flag, Inventory_Status, Delivery_Delay_Days.", "pandas quality checks and engineered features: Profit_Margin, OTIF_Flag, Inventory_Status, Delivery_Delay_Days.") },
      { t: b("Couche SQL", "SQL layer"), d: b("Vue supply_chain prête pour l’analyse ; requêtes de synthèse exécutive, ruptures sous seuil par entrepôt, produits critiques.", "Analysis-ready supply_chain view; queries for the executive summary, below-reorder records per warehouse, critical products.") },
      { t: b("Fournisseurs", "Suppliers"), d: b("Classement par retard moyen avec fonctions de fenêtre, courbe de Pareto complète, fournisseurs à haut risque = top 10 % du score moyen de rupture.", "Ranking by average delay with window functions, full Pareto curve, high-risk suppliers = top 10% of average disruption score.") },
      { t: b("Prévision", "Forecasting"), d: b("4 modèles par catégorie (Naive, Seasonal Naive, Holt, Holt-Winters), backtest à origine glissante sur 10 origines, choix sur le WAPE moyen, confirmation sur une période de holdout.", "4 models per category (Naive, Seasonal Naive, Holt, Holt-Winters), rolling-origin backtest over 10 origins, selection on mean WAPE, confirmed on a holdout period.") },
      { t: b("Restitution", "Delivery"), d: b("3 pages Power BI (vue exécutive, fournisseurs, prévision) et un rapport opérationnel rédigé en LaTeX.", "3 Power BI pages (executive, suppliers, forecast) and an operational report written in LaTeX.") },
    ],
    code: [
      {
        lang: "sql",
        title: b("MySQL · courbe de Pareto des fournisseurs (03_supplier_perf.sql)", "MySQL · supplier Pareto curve (03_supplier_perf.sql)"),
        src: `WITH supplier_revenue AS (
    SELECT supplier_id, SUM(revenue_usd) AS revenue_usd
    FROM supply_chain
    GROUP BY supplier_id
),
ranked AS (
    SELECT supplier_id, revenue_usd,
           ROW_NUMBER() OVER (ORDER BY revenue_usd DESC, supplier_id) AS supplier_rank,
           SUM(revenue_usd) OVER (ORDER BY revenue_usd DESC, supplier_id
                                  ROWS UNBOUNDED PRECEDING)          AS cumulative_revenue,
           SUM(revenue_usd) OVER ()                                  AS total_revenue,
           COUNT(*) OVER ()                                          AS total_suppliers
    FROM supplier_revenue
)
SELECT supplier_id, supplier_rank,
       ROUND(100.0 * cumulative_revenue / NULLIF(total_revenue, 0), 2) AS cumulative_revenue_pct,
       ROUND(100.0 * supplier_rank / NULLIF(total_suppliers, 0), 2)    AS cumulative_supplier_pct
FROM ranked
ORDER BY supplier_rank;`,
      },
      {
        lang: "python",
        title: b("Python · modèle Holt / Holt-Winters (statsmodels)", "Python · Holt / Holt-Winters model (statsmodels)"),
        src: `from statsmodels.tsa.holtwinters import ExponentialSmoothing

METHODS = ["Naive", "Seasonal naive", "Holt trend", "Holt-Winters seasonal"]

def wape(actual, forecast):
    return abs(actual - forecast).sum() / abs(actual).sum()

fit = ExponentialSmoothing(
    train, trend="add",
    seasonal="add" if seasonal else None, seasonal_periods=12,
).fit()
forecast = fit.forecast(horizon)`,
      },
    ],
    visuals: [
      { file: "sc_dash_executive_overview.jpg", cap: b("Power BI · Vue exécutive", "Power BI · Executive overview") },
      { file: "sc_dash_supplier_performance.jpg", cap: b("Power BI · Performance et risque fournisseurs", "Power BI · Supplier performance and risk") },
      { file: "sc_dash_forecast_2026_Q1.jpg", cap: b("Power BI · Prévision de la demande T1 2026", "Power BI · Q1 2026 demand forecast") },
      { file: "sc_model_comparison.png", cap: b("Python · Comparaison des modèles (WAPE de backtest)", "Python · Model comparison (backtest WAPE)") },
      { file: "sc_demand_forecast.png", cap: b("Python · Historique et prévision par catégorie", "Python · History and forecast per category") },
    ],
    findings: [
      b("50,0 Md$ de ventes, 500 M d’unités, marge bénéficiaire pondérée de 18 %.", "$50.0bn in sales, 500M units, 18% weighted profit margin."),
      b("Le taux moyen de livraison à l’heure n’est que de 49,97 % : c’est le premier levier d’amélioration.", "The average on-time delivery rate is only 49.97%: the first lever for improvement."),
      b("Les 500 fournisseurs à haut risque portent 4,8 Md$ (9,6 % des ventes), un peu moins que leur poids de 10 % : le risque est réel mais pas concentré sur les plus gros fournisseurs.", "The 500 high-risk suppliers carry $4.8bn (9.6% of sales), slightly below their 10% share: the risk is real but not concentrated on the biggest suppliers."),
      b("Tous les modèles retenus ont un WAPE de backtest inférieur à 3 % (de 2,39 % à 2,88 %), et le holdout reste proche (2,4 % à 4,0 %).", "All selected models have a backtest WAPE under 3% (2.39% to 2.88%), and the holdout stays close (2.4% to 4.0%)."),
      b("Prévision T1 2026 : environ 41,5 M d’unités, Fashion en tête (≈ 8,61 M) devant Food (≈ 8,46 M), Health, Electronics et Home.", "Q1 2026 forecast: about 41.5M units, Fashion first (≈ 8.61M) ahead of Food (≈ 8.46M), Health, Electronics and Home."),
    ],
    recs: [
      b("Lancer une revue fournisseurs en commençant par le bas du classement de ponctualité, avec les meilleurs (ex. SUP4654 à 66 %) comme référence.", "Start a supplier review from the bottom of the on-time ranking, using the best ones (e.g. SUP4654 at 66%) as benchmarks."),
      b("Sécuriser les 4,8 Md$ exposés : double sourcing ou clauses de service pour les fournisseurs à haut risque.", "Protect the exposed $4.8bn: dual sourcing or service clauses for high-risk suppliers."),
      b("Placer Fashion en tête du plan de réapprovisionnement du T1 2026, tout en gardant un plan équilibré car les écarts entre catégories sont faibles.", "Put Fashion first in the Q1 2026 replenishment plan, while keeping it balanced since gaps between categories are small."),
      b("Étapes suivantes : prévision au niveau SKU, mesure OTIF complète et intervalles de confiance dans le tableau de bord.", "Next steps: SKU-level forecasting, full OTIF measurement and confidence intervals in the dashboard."),
    ],
    impl: {
      note: b(
        "Deux notebooks (nettoyage, prévision), trois scripts SQL pour MySQL, le fichier Power BI et un rapport opérationnel PDF.",
        "Two notebooks (cleaning, forecasting), three SQL scripts for MySQL, the Power BI file and a PDF operational report."
      ),
      run: `git clone https://github.com/BrokerRecord/supply_chain_analytics.git
cd supply_chain_analytics
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt statsmodels

jupyter notebook   # 01_data_cleaning → 02_demand_forecasting
# then run sql/01 → 03 on MySQL (update the CSV path in 01_create_tables.sql)
# and open powerBI/Supply_Chain_Dashboard.pbix`,
      files: ["notebooks/01_data_cleaning.ipynb · 02_demand_forecasting.ipynb", "sql/01_create_tables.sql · 02_kpi_queries.sql · 03_supplier_perf.sql", "powerBI/Supply_Chain_Dashboard.pbix", "reports/Operational_Report.pdf"],
    },
  },
  {
    slug: "ema-sens",
    hub: "data-analytics",
    year: "2024",
    title: b("EMA-SENS : application mobile et analyse de données", "EMA-SENS: mobile app & data analysis"),
    kicker: b("Stage Data Analyst appliquée · IMS Bordeaux · R", "Applied Data Analyst internship · IMS Bordeaux · R"),
    summary: b(
      "Du développement à l’analyse : une application mobile React Native / Firebase qui administre des tâches cognitives et des questionnaires et enregistre chaque réponse, puis la chaîne de données et les analyses statistiques sous R qui ont transformé ces enregistrements en résultats.",
      "From development to analysis: a React Native / Firebase mobile app that runs cognitive tasks and questionnaires and logs every response, then the data pipeline and R statistics that turned those logs into results."
    ),
    cover: "ema_inhibition_errors.png",
    stack: ["React Native", "JavaScript", "Firebase", "Excel", "R", "t-tests", "Regression", "PCA"],
    kpis: [
      { v: "2 + 6", l: b("tâches et questionnaires dans l’app", "tasks and questionnaires in the app") },
      { v: "13", l: b("participants, 20–26 ans", "participants, aged 20–26") },
      { v: "2,96 % → 5,5 %", l: b("erreurs d’inhibition (p < 0,001)", "inhibition errors (p < 0.001)") },
      { v: "5,7 / 7", l: b("utilisabilité de l’app (CSUQ)", "app usability (CSUQ)") },
    ],
    problem: b(
      "Le laboratoire IMS (CNRS / Université de Bordeaux) prépare une application d’évaluation écologique (EMA) pour mesurer l’état cognitif au quotidien, sur smartphone. Notre équipe de 3 devait livrer deux choses : une application fiable qui administre les tâches et collecte des données propres, et une première analyse montrant que ces données permettent de répondre aux questions de recherche.",
      "The IMS lab (CNRS / University of Bordeaux) is preparing an Ecological Momentary Assessment (EMA) app to measure cognitive state in daily life, on a smartphone. Our team of 3 had to deliver two things: a reliable app that runs the tasks and collects clean data, and a first analysis showing those data can answer the research questions."
    ),
    questions: [
      b("Peut-on mesurer précisément temps de réponse et erreurs sur un téléphone ?", "Can a phone measure response times and errors precisely?"),
      b("Comment structurer les données pour qu’elles soient directement analysables ?", "How should the data be structured so it is ready to analyse?"),
      b("Le stress, les images alimentaires, la faim, le moment de la journée ou l’IMC influencent-ils la performance ?", "Do stress, food images, hunger, time of day or BMI influence performance?"),
      b("Les participants trouvent-ils l’application utilisable ?", "Do participants find the app usable?"),
    ],
    dataset: {
      source: b("Données produites par notre application : profils et réponses aux questionnaires dans Firebase, résultats essai par essai exportés en fichiers Excel sur le téléphone.", "Data produced by our app: profiles and questionnaire answers in Firebase, trial-by-trial results exported as Excel files on the phone."),
      size: b("13 participants (8 femmes, 5 hommes, 20–26 ans), sessions de 45 min. Par personne : 108 essais de Stroop et 2 tâches Go/NoGo de 3 séries × 72 essais, soit plus de 540 essais horodatés.", "13 participants (8 women, 5 men, aged 20–26), 45-minute sessions. Per person: 108 Stroop trials and 2 Go/NoGo tasks of 3 series × 72 trials, i.e. over 540 time-stamped trials."),
      structure: b("Une ligne par essai (condition, stimulus, réponse, temps de réponse, erreur) ; une ligne par questionnaire et par étape (DEBQ, anxiété EAEE, stress, émotions SAM, faim, IMC, utilisabilité CSUQ).", "One row per trial (condition, stimulus, response, response time, error); one row per questionnaire and step (DEBQ, EAEE anxiety, stress, SAM emotions, hunger, BMI, CSUQ usability)."),
      limits: b(
        "Étude pilote : petit échantillon (puissance limitée), population jeune et étudiante, stress mesuré seulement entre les tâches, certaines images neutres ambiguës, seulement 2 participants en sous-poids.",
        "Pilot study: small sample (limited power), young student population, stress measured only between tasks, some ambiguous neutral images, only 2 underweight participants."
      ),
    },
    method: [
      { t: b("Développement de l’application", "App development"), d: b("Application React Native (JavaScript) intégrant une tâche Food Stroop (4 essais d’entraînement + 108 essais) et deux tâches Go/NoGo (entraînement + 3 séries de 72 essais, 48 Go / 24 NoGo, ordre aléatoire), plus les questionnaires et la vidéo de cohérence cardiaque.", "React Native (JavaScript) app with a Food Stroop task (4 practice + 108 trials) and two Go/NoGo tasks (practice + 3 series of 72 trials, 48 Go / 24 NoGo, random order), plus the questionnaires and the cardiac coherence video.") },
      { t: b("Chronométrage des essais", "Trial timing"), d: b("Séquences codées au milliseconde près : Stroop (croix 800 ms, image 500 ms, mot jusqu’à 2 500 ms, intervalle aléatoire 1 000–1 100 ms) ; Go/NoGo (croix 500 ms, stimulus 750 ms, écran noir 500 ms). Images standardisées 300 × 300 px (base food-pics).", "Sequences coded to the millisecond: Stroop (cross 800 ms, image 500 ms, word up to 2,500 ms, random 1,000–1,100 ms interval); Go/NoGo (cross 500 ms, stimulus 750 ms, 500 ms blank). Standardised 300 × 300 px images (food-pics database).") },
      { t: b("Stockage et export", "Storage and export"), d: b("Profils et questionnaires sauvegardés dans Firebase ; résultats de chaque essai sauvegardés en local puis exportés en Excel, pour ne rien perdre sans réseau.", "Profiles and questionnaires saved to Firebase; each trial saved locally then exported to Excel, so nothing is lost without network.") },
      { t: b("Nettoyage et structuration", "Cleaning and structuring"), d: b("Fusion des exports Firebase et Excel par participant, contrôle des valeurs manquantes, calcul des taux d’erreur, des temps de réponse moyens par condition et des écarts de scores entre étapes.", "Merge Firebase and Excel exports per participant, check for missing values, compute error rates, mean response times per condition and score changes between steps.") },
      { t: b("Analyse statistique sous R", "Statistical analysis in R"), d: b("Normalité par Shapiro-Wilk, tests t appariés au seuil de 5 %, régressions linéaires et quadratiques, ACP entre émotions et taux de bonnes réponses.", "Shapiro-Wilk normality tests, paired t-tests at the 5% level, linear and quadratic regressions, PCA between emotions and correct-response rate.") },
      { t: b("Restitution", "Reporting"), d: b("Graphiques R (boîtes à moustaches, régressions, ACP) et rapport final de 47 pages présenté au laboratoire.", "R charts (box plots, regressions, PCA) and a 47-page final report presented to the lab.") },
    ],
    code: [
      {
        lang: "r",
        title: b("R · test apparié des erreurs d’inhibition (exemple de démarche)", "R · paired test on inhibition errors (approach)"),
        src: `# one row per participant: % inhibition errors in each Go/NoGo task
shapiro.test(errors$gonogo_1 - errors$gonogo_2)   # normality of the differences
t.test(errors$gonogo_1, errors$gonogo_2, paired = TRUE)

# DEBQ score vs % errors in the high-calorie condition
lin  <- lm(errors_hc ~ debq, data = d)
quad <- lm(errors_hc ~ debq + I(debq^2), data = d)
summary(lin); summary(quad)`,
      },
    ],
    visuals: [
      { file: "ema_protocol.png", cap: b("Parcours dans l’application : questionnaires, Stroop, Go/NoGo, cohérence cardiaque (45 min)", "Flow through the app: questionnaires, Stroop, Go/NoGo, cardiac coherence (45 min)") },
      { file: "ema_stroop.png", cap: b("Séquence d’un essai Food Stroop telle que codée dans l’app", "Food Stroop trial sequence as coded in the app") },
      { file: "ema_go_nogo_high.png", cap: b("Séquence Go/NoGo, condition riche en calories", "Go/NoGo sequence, high-calorie condition") },
      { file: "ema_inhibition_errors.png", cap: b("R · Erreurs d’inhibition : 2,96 % (Go/NoGo 1) contre 5,5 % (Go/NoGo 2)", "R · Inhibition errors: 2.96% (Go/NoGo 1) vs 5.5% (Go/NoGo 2)") },
      { file: "ema_rt_gonogo.png", cap: b("R · Temps de réponse : 582 ms contre 599 ms", "R · Response time: 582 ms vs 599 ms") },
      { file: "ema_stress_eaee.png", cap: b("R · Évolution du score de stress EAEE selon l’étape", "R · EAEE stress score across steps") },
      { file: "ema_image_conditions.png", cap: b("R · Erreurs selon la condition d’images (différence non significative)", "R · Errors by image condition (not significant)") },
      { file: "ema_engagement.png", cap: b("R · Engagement selon la tâche et le moment de la journée", "R · Engagement by task and time of day") },
      { file: "ema_pca.png", cap: b("R · ACP : émotions (SAM) et taux de bonnes réponses", "R · PCA: emotions (SAM) and correct-response rate") },
    ],
    findings: [
      b("L’application fonctionne de bout en bout : 13 sessions complètes de 45 minutes, données exploitables sans ressaisie, utilisabilité de 5,7/7 (utilité 5,98, satisfaction 5,92, information 5,57, interface 5,4).", "The app works end to end: 13 complete 45-minute sessions, analysable data with no re-entry, usability 5.7/7 (usefulness 5.98, satisfaction 5.92, information 5.57, interface 5.4)."),
      b("Le chronométrage est assez précis pour retrouver l’effet Stroop classique : les mots incongruents ralentissent la réponse (≈ 890 ms).", "Timing is precise enough to reproduce the classic Stroop effect: incongruent words slow responses (≈ 890 ms)."),
      b("Les erreurs d’inhibition passent de 2,96 % (± 1,03) à 5,5 % (± 1,17) entre la 1re et la 2e tâche Go/NoGo (p = 2,04 × 10⁻⁵), et le temps de réponse de 582 à 599 ms.", "Inhibition errors rise from 2.96% (± 1.03) to 5.5% (± 1.17) between the 1st and 2nd Go/NoGo task (p = 2.04 × 10⁻⁵), and response time from 582 to 599 ms."),
      b("Le stress EAEE baisse nettement après la première tâche Go/NoGo (Δ −0,22) ; le Stroop fait baisser la valence émotionnelle (Δ −0,46) ; il est plus lent l’après-midi (873 contre 789 ms, p = 0,0496).", "EAEE stress drops clearly after the first Go/NoGo task (Δ −0.22); the Stroop lowers emotional valence (Δ −0.46) and is slower in the afternoon (873 vs 789 ms, p = 0.0496)."),
      b("Pas d’effet significatif des images riches en calories ni du score DEBQ sur les erreurs : la régression quadratique s’ajuste (R² = 0,82) mais son erreur résiduelle montre qu’elle décrit mal les données.", "No significant effect of high-calorie images or of DEBQ score on errors: the quadratic regression fits (R² = 0.82) but its residual error shows it describes the data poorly."),
    ],
    recs: [
      b("Côté application : améliorer en priorité l’interface (5,4/7, la note la plus basse) et automatiser l’envoi des résultats vers Firebase pour supprimer l’étape d’export Excel.", "App side: improve the interface first (5.4/7, the lowest score) and send results to Firebase automatically to remove the Excel export step."),
      b("Côté protocole : contrebalancer l’ordre des tâches, car la baisse de performance au 2e Go/NoGo peut venir de la fatigue autant que de l’exercice de respiration.", "Protocol side: counterbalance task order, since the drop on the 2nd Go/NoGo may come from fatigue as much as from the breathing exercise."),
      b("Rendre le Stroop plus exigeant (affichage plus court, plus de mots incongruents) et revoir les images neutres ambiguës.", "Make the Stroop harder (shorter display, more incongruent words) and revise the ambiguous neutral images."),
      b("Mesurer le stress en continu (capteur cardiaque) et agrandir l’échantillon, recruté selon l’IMC, pour gagner en puissance statistique.", "Measure stress continuously (heart-rate sensor) and enlarge the sample, recruited by BMI, to gain statistical power."),
    ],
    impl: {
      note: b(
        "Projet de laboratoire (IMS Bordeaux, CNRS / Université de Bordeaux, avec l’ENSC) mené en équipe de 3 : le code de l’application et les données des participants ne sont pas publics. Application en React Native avec Firebase ; analyses sous R ; rapport final de 47 pages.",
        "Lab project (IMS Bordeaux, CNRS / University of Bordeaux, with ENSC) carried out in a team of 3: the app code and participant data are not public. App built in React Native with Firebase; analyses in R; 47-page final report."
      ),
    },
  },

  /* ───────────────────────── MEDICAL IMAGING ───────────────────────── */
  {
    slug: "mri-denoising",
    hub: "medical-imaging",
    year: "2025",
    title: b("Débruitage d’IRM : BM3D + DnCNN", "MRI denoising: BM3D + DnCNN"),
    kicker: b("Stage ML Engineer, vision par ordinateur · POSTECH", "ML Engineer internship, computer vision · POSTECH"),
    summary: b(
      "Comparaison d’une méthode classique (BM3D), d’un réseau de neurones (DnCNN) et d’une approche hybride pondérée pour réduire le bruit des images IRM, avec une application PyQt5 pour visualiser et exporter les résultats.",
      "Comparison of a classical method (BM3D), a neural network (DnCNN) and a weighted hybrid approach for reducing MRI noise, with a PyQt5 app to view and export results."
    ),
    cover: "denoised_clean_slice_36.png",
    stack: ["Python", "PyTorch", "BM3D", "DnCNN", "PyQt5", "PSNR / SSIM / MAE"],
    kpis: [
      { v: "30,22 dB", l: b("PSNR du modèle hybride", "hybrid model PSNR") },
      { v: "29,72 · 28,31", l: b("dB pour les deux autres méthodes", "dB for the other two methods") },
      { v: "0,8 s vs 12,5 s", l: b("temps de calcul par image", "compute time per image") },
      { v: "26", l: b("semaines de stage", "weeks of internship") },
    ],
    problem: b(
      "Les images IRM sont dégradées par le bruit, ce qui gêne la lecture et les traitements automatiques. La question : une combinaison d’une méthode classique et d’un réseau de neurones fait-elle mieux que chacune seule, à un coût de calcul acceptable ?",
      "MRI images are degraded by noise, which hampers reading and automated processing. The question: does combining a classical method with a neural network beat each one alone, at an acceptable compute cost?"
    ),
    questions: [
      b("Quelle méthode préserve le mieux les structures anatomiques ?", "Which method best preserves anatomical structures?"),
      b("Le gain de qualité justifie-t-il le temps de calcul ?", "Does the quality gain justify the compute time?"),
    ],
    dataset: {
      source: b("Coupes IRM propres auxquelles on ajoute un bruit contrôlé, pour disposer d’une référence.", "Clean MRI slices with controlled added noise, so a ground truth is available."),
      size: b("Jeux d’entraînement et d’évaluation séparés ; plusieurs modèles et niveaux de bruit.", "Separate training and evaluation sets; several noise models and levels."),
      structure: b("Paires image propre / image bruitée, évaluées par PSNR, SSIM et MAE.", "Clean / noisy image pairs, evaluated with PSNR, SSIM and MAE."),
      limits: b("Bruit simulé : les performances sur du bruit réel d’acquisition restent à confirmer.", "Simulated noise: performance on real acquisition noise remains to be confirmed."),
    },
    method: [
      { t: b("BM3D", "BM3D"), d: b("Implémentation et réglage du filtrage collaboratif par blocs.", "Implemented and tuned block-matching collaborative filtering.") },
      { t: b("DnCNN", "DnCNN"), d: b("Réentraînement du réseau sur les données IRM avec PyTorch.", "Retrained the network on MRI data with PyTorch.") },
      { t: b("Hybride pondéré", "Weighted hybrid"), d: b("Combinaison pondérée des deux sorties, comparée sur les mêmes jeux de test.", "Weighted combination of both outputs, compared on the same test sets.") },
      { t: b("Outil", "Tooling"), d: b("Application PyQt5 pour charger, comparer et exporter les résultats ; rapport de 36 pages présenté à l’équipe.", "PyQt5 app to load, compare and export results; 36-page report presented to the team.") },
    ],
    code: [],
    visuals: [
      { file: "comparison.png", cap: b("Image propre et image bruitée", "Clean and noisy MRI") },
      { file: "clean_slice_28_noise_comparison.png", cap: b("Comparaison des modèles de bruit", "Noise model comparison") },
      { file: "denoised_clean_slice_36.png", cap: b("Résultats visuels du débruitage", "Visual denoising results") },
    ],
    findings: [
      b("Le modèle hybride obtient le meilleur PSNR : 30,22 dB contre 29,72 et 28,31 dB.", "The hybrid model has the best PSNR: 30.22 dB vs 29.72 and 28.31 dB."),
      b("Écart de temps de calcul important entre méthodes : 0,8 s contre 12,5 s par image.", "Large compute-time gap between methods: 0.8 s vs 12.5 s per image."),
    ],
    recs: [
      b("Évaluer sur du bruit réel d’acquisition et avec l’avis de radiologues.", "Evaluate on real acquisition noise and with radiologists’ feedback."),
      b("Explorer des architectures plus récentes et l’apprentissage auto-supervisé.", "Explore newer architectures and self-supervised learning."),
    ],
    impl: { note: b("Code réalisé dans le cadre du stage au département de mathématiques de POSTECH ; non public.", "Code written during the internship at POSTECH’s mathematics department; not public.") },
  },

  {
    slug: "mri-reconstruction",
    hub: "medical-imaging",
    year: "2026",
    title: b("Reconstruction IRM accélérée : optimisation vs deep learning", "Accelerated MRI reconstruction: optimisation vs deep learning"),
    kicker: b("Problèmes inverses · PyTorch · fastMRI", "Inverse problems · PyTorch · fastMRI"),
    summary: b(
      "Reconstruire des IRM du genou à partir de 4× moins de données : comparaison rigoureuse d’une méthode d’acquisition compressée (TV-FISTA), d’un U-Net et d’un réseau déplié qui intègre la physique de l’acquisition. Le réseau déplié gagne, avec 2,7× moins de paramètres.",
      "Reconstructing knee MRI from 4× less data: a rigorous comparison of a compressed-sensing method (TV-FISTA), a U-Net and an unrolled network that builds in the acquisition physics. The unrolled network wins, with 2.7× fewer parameters."
    ),
    cover: "mrirecon_comparison_2.jpg",
    github: "https://github.com/BrokerRecord/mri-reconstruction",
    stack: ["Python", "PyTorch", "NumPy", "FFT", "FISTA", "U-Net", "Unrolled network", "pytest"],
    kpis: [
      { v: "31,76 dB", l: b("PSNR du réseau déplié (SSIM 0,721)", "unrolled network PSNR (SSIM 0.721)") },
      { v: "+2,6 dB", l: b("par rapport au zero-filling", "over zero-filling") },
      { v: "2,7×", l: b("moins de paramètres que le U-Net", "fewer parameters than the U-Net") },
      { v: "1 048", l: b("coupes de test (30 volumes)", "test slices (30 volumes)") },
    ],
    problem: b(
      "Un examen IRM est long parce que le scanner mesure l’image ligne par ligne dans l’espace de Fourier (k-space). N’acquérir qu’une ligne sur quatre divise le temps d’examen par 4, mais rend le problème mal posé : une simple FFT inverse produit des artefacts de repliement. La question : quelle approche reconstruit le mieux l’image, une méthode d’optimisation classique, un réseau de neurones générique, ou un réseau qui intègre la physique de l’acquisition ?",
      "An MRI scan is slow because the scanner measures the image line by line in Fourier space (k-space). Acquiring only one line in four cuts scan time by 4, but makes the problem ill-posed: a plain inverse FFT produces aliasing artefacts. The question: which approach reconstructs the image best, a classical optimisation method, a generic neural network, or a network that builds in the acquisition physics?"
    ),
    questions: [
      b("Le deep learning fait-il vraiment mieux qu’une méthode d’acquisition compressée bien réglée ?", "Does deep learning really beat a well-tuned compressed-sensing method?"),
      b("Intégrer le modèle physique y = MFx + ε dans le réseau rend-il l’apprentissage plus efficace ?", "Does building the physical model y = MFx + ε into the network make learning more efficient?"),
      b("Quel compromis entre qualité, nombre de paramètres et temps de calcul ?", "What is the trade-off between quality, parameter count and compute time?"),
    ],
    dataset: {
      source: b("fastMRI (NYU Langone), genou, simple bobine : publication de validation (knee_singlecoil_val, 14,9 Go).", "fastMRI (NYU Langone), single-coil knee: validation release (knee_singlecoil_val, 14.9 GB)."),
      size: b("199 volumes, répartis par patient en 139 entraînement / 30 validation / 30 test ; 1 048 coupes de test.", "199 volumes, split by patient into 139 train / 30 validation / 30 test; 1,048 test slices."),
      structure: b("k-space complexe par coupe (fichiers HDF5) et image de référence 320 × 320 ; masque cartésien aléatoire 4× avec 8 % du centre entièrement échantillonné.", "Complex k-space per slice (HDF5 files) and a 320 × 320 reference image; random 4× Cartesian mask with 8% of the centre fully sampled."),
      limits: b(
        "139 volumes d’entraînement (contre ~970 pour la référence officielle) : scores absolus inférieurs aux baselines publiées. Un seul facteur d’accélération et un seul entraînement par modèle. Les références « fat-suppressed » sont bruitées, ce qui pénalise PSNR et SSIM.",
        "139 training volumes (vs ~970 for the official baseline): absolute scores are below published baselines. One acceleration factor and one training run per model. Fat-suppressed references are noisy, which penalises PSNR and SSIM."
      ),
    },
    method: [
      { t: b("Opérateurs et masques", "Operators and masks"), d: b("FFT 2D centrées et orthonormées, opérateurs direct A = MF et adjoint vérifiés par tests unitaires ; masques cartésiens aléatoires ou équidistants.", "Centred orthonormal 2D FFTs, forward A = MF and adjoint operators checked by unit tests; random or equispaced Cartesian masks.") },
      { t: b("Zero-filling et TV-FISTA", "Zero-filling and TV-FISTA"), d: b("Moindres carrés régularisés par variation totale, résolus par FISTA (pas exact de 1) ; opérateur proximal de la TV calculé par Fast Gradient Projection sur le dual, avec démarrage à chaud. λ choisi sur la validation uniquement.", "Total-variation regularised least squares solved with FISTA (exact step size of 1); TV proximal operator computed by Fast Gradient Projection on the dual, warm-started. λ chosen on validation only.") },
      { t: b("U-Net", "U-Net"), d: b("U-Net de référence fastMRI (4 niveaux, 32 canaux, 7,76 M paramètres) qui apprend à retirer les artefacts de l’image zero-filled, perte L1, 30 époques.", "fastMRI baseline U-Net (4 levels, 32 channels, 7.76M parameters) that learns to remove artefacts from the zero-filled image, L1 loss, 30 epochs.") },
      { t: b("Réseau déplié", "Unrolled network"), d: b("6 cascades qui reproduisent l’algorithme de gradient proximal : un pas de gradient exact sur le terme d’attache aux données, avec un pas appris, puis un petit U-Net sur les canaux réel et imaginaire (2,89 M paramètres), 10 époques.", "6 cascades that mirror the proximal-gradient algorithm: an exact gradient step on the data term, with a learned step size, then a small U-Net on the real and imaginary channels (2.89M parameters), 10 epochs.") },
      { t: b("Protocole d’évaluation", "Evaluation protocol"), d: b("Séparation par volume (aucune fuite de patient), masques de test identiques pour toutes les méthodes, métriques NMSE / PSNR / SSIM par volume selon la convention fastMRI, hyperparamètres choisis sur la validation.", "Split by volume (no patient leakage), identical test masks for every method, NMSE / PSNR / SSIM per volume following the fastMRI convention, hyperparameters chosen on validation.") },
    ],
    code: [
      {
        lang: "python",
        title: b("PyTorch · réseau déplié (models/unrolled.py)", "PyTorch · unrolled network (models/unrolled.py)"),
        src: `def forward(self, masked_kspace, mask):
    """masked_kspace: complex (B, H, W); mask: (B, 1, W) -> complex image (B, H, W)"""
    x = adjoint_op(masked_kspace, mask)                  # zero-filled start
    for k in range(self.num_cascades):
        reg = self.regularisers[k % len(self.regularisers)]
        # exact gradient of 1/2 ||A x - y||^2, with A = M F (the acquisition physics)
        dc_grad = adjoint_op(forward_op(x, mask) - masked_kspace, mask)
        x = x - self.step_sizes[k] * dc_grad - reg(x)    # learned step + learned prior
    return x`,
      },
    ],
    visuals: [
      { file: "mrirecon_comparison_2.jpg", cap: b("Contraste PD : référence, zero-filling, TV-FISTA, U-Net, réseau déplié et cartes d’erreur", "PD contrast: reference, zero-filling, TV-FISTA, U-Net, unrolled network and error maps") },
      { file: "mrirecon_comparison_0.jpg", cap: b("Contraste PD-FS (référence bruitée) : les réseaux retirent le repliement sans reproduire le bruit", "PD-FS contrast (noisy reference): the networks remove aliasing without copying the noise") },
      { file: "mrirecon_comparison_1.jpg", cap: b("Second exemple PD-FS", "Second PD-FS example") },
      { file: "mrirecon_learning_curves.png", cap: b("Courbes d’apprentissage : le réseau déplié dépasse le U-Net dès sa 2e époque", "Learning curves: the unrolled network beats the U-Net from its 2nd epoch") },
      { file: "mrirecon_tv_tuning.png", cap: b("Choix de λ pour TV-FISTA sur la validation (PSNR et SSIM)", "Choosing λ for TV-FISTA on validation (PSNR and SSIM)") },
    ],
    findings: [
      b("Le réseau déplié est le meilleur sur toutes les métriques : PSNR 31,76 dB, SSIM 0,721, NMSE 0,0315, contre 31,27 dB / 0,712 / 0,0335 pour le U-Net.", "The unrolled network is best on every metric: PSNR 31.76 dB, SSIM 0.721, NMSE 0.0315, vs 31.27 dB / 0.712 / 0.0335 for the U-Net."),
      b("Il y parvient avec 2,7× moins de paramètres (2,89 M contre 7,76 M) et 3× moins d’époques, et dépasse le score final du U-Net dès sa deuxième époque : intégrer la physique rend l’apprentissage plus efficace.", "It gets there with 2.7× fewer parameters (2.89M vs 7.76M) and 3× fewer epochs, and beats the U-Net’s final score from its second epoch: building in the physics makes learning more efficient."),
      b("Les deux réseaux gagnent 2,1 à 2,6 dB et environ 0,07 de SSIM sur le zero-filling, et suppriment la plupart des stries de repliement.", "Both networks gain 2.1 to 2.6 dB and about 0.07 SSIM over zero-filling, and remove most of the aliasing streaks."),
      b("TV-FISTA améliore à peine le zero-filling (29,32 contre 29,14 dB) et fait baisser le SSIM : la régularisation constante par morceaux lisse la texture fine de l’os et du cartilage.", "TV-FISTA barely improves on zero-filling (29.32 vs 29.14 dB) and lowers SSIM: piecewise-constant regularisation smooths the fine texture of bone and cartilage."),
      b("Les fortes variances viennent des deux contrastes : jusqu’à +5 dB sur les images PD, 22–25 dB pour toutes les méthodes sur les images PD-FS dont la référence est elle-même bruitée.", "The large variances come from the two contrasts: up to +5 dB on PD images, 22–25 dB for every method on PD-FS images, whose reference is itself noisy."),
    ],
    recs: [
      b("Privilégier les architectures qui intègrent le modèle d’acquisition : meilleure qualité pour moins de paramètres et de données d’entraînement.", "Prefer architectures that build in the acquisition model: better quality with fewer parameters and less training data."),
      b("Confirmer l’écart U-Net / réseau déplié par une comparaison appariée volume par volume (les métriques par volume sont déjà sauvegardées).", "Confirm the U-Net / unrolled gap with a paired per-volume comparison (per-volume metrics are already saved)."),
      b("Tester d’autres facteurs d’accélération (8×), des masques équidistants et la robustesse aux changements de contraste.", "Test other acceleration factors (8×), equispaced masks and robustness to contrast changes."),
      b("Explorer le plug-and-play FISTA avec le réseau entraîné comme débruiteur, et l’estimation d’incertitude.", "Explore plug-and-play FISTA with the trained network as denoiser, and uncertainty estimation."),
    ],
    impl: {
      note: b(
        "Paquet Python installable (src/mrirecon), configurations YAML surchargeables en ligne de commande, entraînement reprenable (--resume), tests pytest (vérification des adjoints, TV, formes, reprise) et un test de bout en bout sur données synthétiques. L’évaluation donne des métriques identiques sur CPU et GPU.",
        "Installable Python package (src/mrirecon), YAML configs that can be overridden from the command line, resumable training (--resume), pytest tests (adjoint checks, TV, shapes, resume) and an end-to-end run on synthetic data. Evaluation gives identical metrics on CPU and GPU."
      ),
      run: `git clone https://github.com/BrokerRecord/mri-reconstruction.git
cd mri-reconstruction
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt && pip install -e .
pytest                                   # ~1 min on synthetic data

# fastMRI knee single-coil val data in data/, then:
python scripts/split_data.py --data-root data/singlecoil_val --out data/splits.json
python scripts/tune_tv.py --config configs/evaluate.yaml --lams 0.001 0.003 0.005 0.01 0.02
python scripts/train.py --config configs/unet.yaml
python scripts/train.py --config configs/unrolled.yaml
python scripts/evaluate.py --config configs/evaluate.yaml`,
      files: ["src/mrirecon/fft.py · masks.py · classical.py", "src/mrirecon/models/unet.py · unrolled.py", "scripts/train.py · evaluate.py · tune_tv.py", "configs/*.yaml", "tests/"],
    },
  },

  /* ───────────────────────── AI & ML ───────────────────────── */
  {
    slug: "titanic-survival",
    hub: "ai",
    year: "2025",
    title: b("Prédiction de survie : Titanic", "Titanic survival prediction"),
    kicker: b("Machine learning · Classification", "Machine learning · Classification"),
    summary: b("Pipeline de classification complet : nettoyage, exploration, ingénierie de variables et comparaison de 5 modèles.", "End-to-end classification pipeline: cleaning, exploration, feature engineering and a comparison of 5 models."),
    cover: "",
    github: "https://github.com/BrokerRecord/titanic-survival-prediction",
    stack: ["Python", "pandas", "scikit-learn", "XGBoost", "LightGBM", "Matplotlib"],
    kpis: [
      { v: "891", l: b("passagers", "passengers") },
      { v: "5", l: b("modèles comparés", "models compared") },
      { v: "≈ 84 %", l: b("exactitude (Gradient Boosting)", "accuracy (Gradient Boosting)") },
    ],
    problem: b("Quels facteurs expliquent la survie des passagers, et peut-on la prédire ?", "Which factors explain passenger survival, and can we predict it?"),
    questions: [],
    dataset: {
      source: b("Jeu de données Titanic (Kaggle).", "Titanic dataset (Kaggle)."),
      size: b("891 passagers, 12 colonnes.", "891 passengers, 12 columns."),
      structure: b("Classe, sexe, âge, famille à bord, tarif, port d’embarquement, survie.", "Class, sex, age, family aboard, fare, port of embarkation, survival."),
      limits: b("Petit jeu de données, valeurs manquantes sur l’âge et la cabine.", "Small dataset, missing values for age and cabin."),
    },
    method: [
      { t: b("Préparation", "Preparation"), d: b("Imputation, encodage, nouvelles variables (taille de la famille, titre).", "Imputation, encoding, new features (family size, title).") },
      { t: b("Modélisation", "Modelling"), d: b("Régression logistique, Random Forest, XGBoost, LightGBM, Gradient Boosting.", "Logistic Regression, Random Forest, XGBoost, LightGBM, Gradient Boosting.") },
    ],
    code: [],
    visuals: [],
    findings: [b("Le sexe et la classe sont les variables les plus explicatives ; Gradient Boosting atteint environ 84 % d’exactitude.", "Sex and class are the most explanatory features; Gradient Boosting reaches about 84% accuracy.")],
    recs: [b("Comparer les modèles par validation croisée et calibrer les probabilités.", "Compare models with cross-validation and calibrate probabilities.")],
    impl: { note: b("Notebooks et modules Python réutilisables.", "Notebooks and reusable Python modules."), run: "git clone https://github.com/BrokerRecord/titanic-survival-prediction.git" },
  },
  {
    slug: "world-happiness",
    hub: "ai",
    year: "2025",
    title: b("Analyse du World Happiness Report", "World Happiness analysis"),
    kicker: b("Data science · Régression", "Data science · Regression"),
    summary: b("Quels facteurs économiques, sociaux et de santé expliquent le bonheur déclaré des pays (2015–2019) ?", "Which economic, social and health factors explain countries’ reported happiness (2015–2019)?"),
    cover: "",
    github: "https://github.com/BrokerRecord/World-Happiness-Analysis",
    stack: ["Python", "pandas", "scikit-learn", "Plotly", "Matplotlib"],
    kpis: [
      { v: "5", l: b("années fusionnées", "years merged") },
      { v: "5", l: b("modèles de régression", "regression models") },
    ],
    problem: b("Comprendre et modéliser les déterminants du score de bonheur.", "Understand and model the drivers of the happiness score."),
    questions: [],
    dataset: {
      source: b("World Happiness Report 2015–2019.", "World Happiness Report 2015–2019."),
      size: b("Environ 150 pays par an.", "About 150 countries per year."),
      structure: b("Score, PIB par habitant, soutien social, espérance de vie en bonne santé, liberté, générosité, corruption.", "Score, GDP per capita, social support, healthy life expectancy, freedom, generosity, corruption."),
      limits: b("Noms de colonnes différents selon les années ; données déclaratives.", "Column names differ between years; self-reported data."),
    },
    method: [
      { t: b("Préparation", "Preparation"), d: b("Fusion et standardisation des fichiers annuels, imputation par la médiane.", "Merge and standardise yearly files, median imputation.") },
      { t: b("Modélisation", "Modelling"), d: b("Linéaire, Ridge, Lasso, Random Forest, Gradient Boosting évalués par R², RMSE, MAE et validation croisée.", "Linear, Ridge, Lasso, Random Forest, Gradient Boosting evaluated with R², RMSE, MAE and cross-validation.") },
    ],
    code: [],
    visuals: [],
    findings: [b("Le PIB, le soutien social et l’espérance de vie en bonne santé sont les facteurs les plus liés au score.", "GDP, social support and healthy life expectancy are the factors most linked to the score.")],
    recs: [b("Ajouter des années récentes et tester des effets fixes par pays.", "Add recent years and test country fixed effects.")],
    impl: { note: b("Notebooks d’exploration et de modélisation.", "Exploration and modelling notebooks."), run: "git clone https://github.com/BrokerRecord/World-Happiness-Analysis.git" },
  },
  {
    slug: "robotics-vision",
    hub: "ai",
    year: "2024",
    title: b("Robotique UR3 et vision par ordinateur", "UR3 robotics and computer vision"),
    kicker: b("Vision · Robotique", "Vision · Robotics"),
    summary: b("Programmation des mouvements d’un bras UR3 et détection d’objets avec YOLOv8 à partir de caméras externes.", "Programming UR3 arm movements and detecting objects with YOLOv8 from external cameras."),
    cover: "robotich_yolov8.png",
    stack: ["Python", "YOLOv8", "OpenCV", "URX", "UR3"],
    kpis: [],
    problem: b("Faire réagir un bras robotique à ce qu’une caméra détecte.", "Make a robotic arm react to what a camera detects."),
    questions: [],
    dataset: {
      source: b("Flux vidéo d’une webcam de PC ou de téléphone.", "Video stream from a PC or phone webcam."),
      size: b("Détection en temps réel, modèle YOLOv8 pré-entraîné.", "Real-time detection, pre-trained YOLOv8 model."),
      structure: b("Boîtes englobantes et classes d’objets.", "Bounding boxes and object classes."),
      limits: b("L’asservissement fiable par coordonnées d’objets n’a pas été achevé.", "Reliable object-coordinate-driven control was not completed."),
    },
    method: [
      { t: b("Contrôle", "Control"), d: b("Commandes movej et movel via Python et URX.", "movej and movel commands via Python and URX.") },
      { t: b("Détection", "Detection"), d: b("YOLOv8 avec OpenCV, testé en même temps que les mouvements du bras.", "YOLOv8 with OpenCV, tested alongside arm motion.") },
    ],
    code: [],
    visuals: [
      { file: "robotich_ur3_photos.png", cap: b("Le bras UR3 en laboratoire", "The UR3 arm in the lab") },
      { file: "robotich_yolov8.png", cap: b("Détection d’objets avec YOLOv8", "YOLOv8 object detection") },
      { file: "robotich_ur3_lab.png", cap: b("Essais de mouvements", "Motion tests") },
    ],
    findings: [b("Mouvements et détection fonctionnent séparément et simultanément ; le lien entre les deux reste à fiabiliser.", "Motion and detection work separately and simultaneously; linking them reliably remains to be done.")],
    recs: [b("Calibrer caméra et robot (transformation repère image → repère robot).", "Calibrate camera and robot (image frame → robot frame transform).")],
    impl: { note: b("Projet individuel documenté en 2024.", "Individual project documented in 2024.") },
  },

  /* ───────────────────────── RESEARCH ───────────────────────── */
  {
    slug: "fourier-series",
    hub: "research",
    year: "2025",
    title: b("Séries de Fourier et FFT", "Fourier series and FFT"),
    kicker: b("Analyse harmonique · Calcul scientifique", "Harmonic analysis · Scientific computing"),
    summary: b("Expériences numériques sur la convergence des séries de Fourier, le phénomène de Gibbs, l’échantillonnage et les spectres FFT.", "Numerical experiments on Fourier series convergence, the Gibbs phenomenon, sampling and FFT spectra."),
    cover: "02_gibbs_overshoot.png",
    github: "https://github.com/BrokerRecord/fourier-series-analysis",
    stack: ["Python", "NumPy", "Matplotlib", "FFT"],
    kpis: [{ v: "≈ 9 %", l: b("dépassement de Gibbs", "Gibbs overshoot") }],
    problem: b("Comment une somme de sinusoïdes approche-t-elle un signal, en particulier quand il est discontinu ?", "How does a sum of sinusoids approximate a signal, especially a discontinuous one?"),
    questions: [],
    dataset: {
      source: b("Signaux générés (dent de scie, signal carré).", "Generated signals (sawtooth, square wave)."),
      size: b("Nombre d’harmoniques et fréquence d’échantillonnage variables.", "Variable number of harmonics and sampling rate."),
      structure: b("Séries temporelles échantillonnées.", "Sampled time series."),
      limits: b("Étude pédagogique et numérique, sans données réelles.", "Teaching and numerical study, no real-world data."),
    },
    method: [
      { t: b("Convergence", "Convergence"), d: b("Somme partielle et décroissance de l’erreur avec le nombre d’harmoniques.", "Partial sums and error decay with the number of harmonics.") },
      { t: b("Gibbs et aliasing", "Gibbs and aliasing"), d: b("Mesure du dépassement près des discontinuités ; effets de l’échantillonnage ; comparaison série / FFT.", "Overshoot near discontinuities; sampling effects; series vs FFT comparison.") },
    ],
    code: [],
    visuals: [
      { file: "01_convergence_sawtooth.png", cap: b("Convergence des séries de Fourier", "Fourier series convergence") },
      { file: "01_error_decay.png", cap: b("Décroissance de l’erreur", "Error decay") },
      { file: "02_gibbs_overshoot.png", cap: b("Dépassement de Gibbs", "Gibbs overshoot") },
      { file: "03_fft_spectrum.png", cap: b("Spectre FFT", "FFT spectrum") },
      { file: "03_fourier_vs_fft.png", cap: b("Séries de Fourier et FFT", "Fourier series vs FFT") },
    ],
    findings: [b("Le dépassement près d’une discontinuité ne disparaît pas quand on ajoute des harmoniques (≈ 9 % du saut) ; il se concentre seulement.", "The overshoot near a discontinuity does not vanish with more harmonics (≈ 9% of the jump); it only narrows.")],
    recs: [b("Utiliser un fenêtrage (Fejér, Lanczos) pour atténuer l’effet de Gibbs.", "Use windowing (Fejér, Lanczos) to reduce the Gibbs effect.")],
    impl: { note: b("Scripts Python reproductibles qui génèrent toutes les figures.", "Reproducible Python scripts that generate every figure."), run: "git clone https://github.com/BrokerRecord/fourier-series-analysis.git" },
  },
  {
    slug: "heat-equation",
    hub: "research",
    year: "2025",
    title: b("Équation de la chaleur", "Heat equation"),
    kicker: b("EDP · Analyse numérique", "PDEs · Numerical analysis"),
    summary: b("Résolution numérique de l’équation de la chaleur 1D, étude de stabilité et de convergence des schémas aux différences finies.", "Numerical solution of the 1D heat equation, stability and convergence study of finite-difference schemes."),
    cover: "analytical_vs_numerical.png",
    github: "https://github.com/BrokerRecord/heat-equation-analysis",
    stack: ["Python", "NumPy", "Matplotlib", "EDP"],
    kpis: [{ v: "r ≤ ½", l: b("condition de stabilité FTCS", "FTCS stability condition") }],
    problem: b("Quel schéma choisir pour résoudre l’équation de la chaleur de façon stable et précise ?", "Which scheme solves the heat equation stably and accurately?"),
    questions: [],
    dataset: {
      source: b("Problème modèle avec solution analytique connue.", "Model problem with a known analytical solution."),
      size: b("Maillages et pas de temps variables.", "Variable meshes and time steps."),
      structure: b("Grille espace-temps.", "Space-time grid."),
      limits: b("Cas 1D avec conditions aux limites simples.", "1D case with simple boundary conditions."),
    },
    method: [
      { t: b("Schémas", "Schemes"), d: b("FTCS explicite et Euler rétrograde implicite.", "Explicit FTCS and implicit backward Euler.") },
      { t: b("Validation", "Validation"), d: b("Comparaison à la solution analytique et étude de convergence.", "Comparison with the analytical solution and convergence study.") },
    ],
    code: [],
    visuals: [
      { file: "analytical_vs_numerical.png", cap: b("Solution analytique et numérique", "Analytical vs numerical solution") },
      { file: "convergence_plot.png", cap: b("Étude de convergence", "Convergence study") },
    ],
    findings: [b("Le schéma explicite diverge dès que r = αΔt/Δx² dépasse ½ ; le schéma implicite reste stable.", "The explicit scheme diverges as soon as r = αΔt/Δx² exceeds ½; the implicit scheme stays stable.")],
    recs: [b("Étendre à Crank-Nicolson et au cas 2D.", "Extend to Crank-Nicolson and the 2D case.")],
    impl: { note: b("Implémentation Python commentée.", "Commented Python implementation."), run: "git clone https://github.com/BrokerRecord/heat-equation-analysis.git" },
  },
  {
    slug: "cognitive-load",
    hub: "research",
    year: "2024",
    title: b("Étude de charge cognitive", "Cognitive load study"),
    kicker: b("React · Expérimentation UX", "React · UX experimentation"),
    summary: b("Application expérimentale qui compare deux interfaces avec des tâches utilisateurs et les questionnaires NASA-TLX et SUS.", "Experimental app comparing two interfaces with user tasks and the NASA-TLX and SUS questionnaires."),
    cover: "interface_a_task.png",
    github: "https://github.com/BrokerRecord/cognitive-load-study",
    stack: ["React", "TypeScript", "Zustand", "NASA-TLX", "SUS"],
    kpis: [],
    problem: b("Outiller une étude comparant la charge cognitive de deux interfaces.", "Build the tooling for a study comparing the cognitive load of two interfaces."),
    questions: [],
    dataset: {
      source: b("Données saisies par les participants dans l’application.", "Data entered by participants in the app."),
      size: b("Résultats de tâches et questionnaires par participant.", "Task results and questionnaires per participant."),
      structure: b("Temps, réussite, scores NASA-TLX et SUS, export des données.", "Time, success, NASA-TLX and SUS scores, data export."),
      limits: b("Projet de développement : aucun résultat d’étude n’est présenté.", "Development project: no study results are claimed."),
    },
    method: [{ t: b("Application", "App"), d: b("React + Zustand pour enregistrer les tâches, recueillir les évaluations et exporter les données.", "React + Zustand to record tasks, collect ratings and export data.") }],
    code: [],
    visuals: [{ file: "interface_a_task.png", cap: b("Interface A : tâche expérimentale", "Interface A: experimental task") }],
    findings: [b("Outil prêt pour une passation, avec export des données.", "Tool ready for a study session, with data export.")],
    recs: [b("Mener l’étude et analyser les scores par tests appariés.", "Run the study and analyse the scores with paired tests.")],
    impl: { note: b("Application React/TypeScript.", "React/TypeScript app."), run: "git clone https://github.com/BrokerRecord/cognitive-load-study.git" },
  },
  {
    slug: "covid19-analysis",
    hub: "data-analytics",
    year: "2025",
    title: b("Analyse des données COVID-19", "COVID-19 data analysis"),
    kicker: b("Python · Séries temporelles", "Python · Time series"),
    summary: b("Pipeline modulaire sur les données Johns Hopkins : classements par pays, taux de croissance, moyennes mobiles et cartes thermiques.", "Modular pipeline on Johns Hopkins data: country rankings, growth rates, moving averages and heatmaps."),
    cover: "",
    github: "https://github.com/BrokerRecord/Covid19_Analysis",
    stack: ["Python", "pandas", "Matplotlib", "Jupyter"],
    kpis: [],
    problem: b("Suivre et comparer l’évolution de l’épidémie entre pays.", "Track and compare the epidemic across countries."),
    questions: [],
    dataset: {
      source: b("JHU CSSE COVID-19.", "JHU CSSE COVID-19."),
      size: b("Séries quotidiennes par pays.", "Daily series per country."),
      structure: b("Cas confirmés et décès cumulés.", "Cumulative confirmed cases and deaths."),
      limits: b("Politiques de dépistage et de déclaration différentes selon les pays.", "Testing and reporting policies differ between countries."),
    },
    method: [{ t: b("Pipeline", "Pipeline"), d: b("Chargement, fusion, taux de croissance quotidiens et hebdomadaires, moyennes mobiles sur 7 jours, visualisations.", "Loading, merging, daily and weekly growth rates, 7-day moving averages, charts.") }],
    code: [],
    visuals: [],
    findings: [b("Les moyennes mobiles sur 7 jours lissent les effets de déclaration du week-end.", "7-day moving averages smooth out weekend reporting effects.")],
    recs: [b("Normaliser par population avant toute comparaison entre pays.", "Normalise by population before comparing countries.")],
    impl: { note: b("Modules Python et notebooks.", "Python modules and notebooks."), run: "git clone https://github.com/BrokerRecord/Covid19_Analysis.git" },
  },
];

export const caseBySlug = (slug: string) => cases.find((c) => c.slug === slug);
export const hubById = (id: string) => hubs.find((h) => h.id === id);
export const caseHref = (c: Case) => `/${c.hub}/${c.slug}/`;

/** Labels for the 7 case-study sections. Business hubs get business wording. */
export const sectionLabels = (business: boolean) =>
  business
    ? [
        b("Problème métier", "Business problem"),
        b("Données", "Dataset"),
        b("Méthodologie", "Methodology"),
        b("Visualisations", "Visualizations"),
        b("Résultats clés", "Key findings"),
        b("Recommandations métier", "Business recommendations"),
        b("Mise en œuvre technique", "Technical implementation"),
      ]
    : [
        b("Problème", "Problem"),
        b("Données", "Data"),
        b("Méthodologie", "Methodology"),
        b("Résultats visuels", "Visual results"),
        b("Résultats clés", "Key findings"),
        b("Pistes et suites", "Takeaways & next steps"),
        b("Mise en œuvre technique", "Technical implementation"),
      ];
