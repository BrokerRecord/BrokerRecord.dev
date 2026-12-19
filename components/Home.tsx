"use client";
import { useState } from "react";
import Link from "next/link";
import { caseBySlug, hubs, type Case } from "@/lib/cases";
import { certs, inProgress, skills } from "@/lib/data";
import { useLang } from "@/lib/i18n";
import { b, type L, type Lang } from "@/lib/types";
import { CaseCard } from "./HubPage";
import { resumePdf } from "@/lib/resume";
import { EMAIL, GITHUB, LINKEDIN, Lightbox, Page } from "./Site";

const fmt = (d: string, lang: Lang) => new Intl.DateTimeFormat(lang, { month: "long", year: "numeric" }).format(new Date(d));

/* ── Hero ───────────────────────────────────────────── */
function Hero({ lang }: { lang: Lang }) {
  const fr = lang === "fr";
  return (
    <section className="hero">
      <div className="w hero-grid">
        <div className="hero-copy">
          <p className="available"><span className="status-dot" />{fr ? "Disponible immédiatement · CDI ou CDD" : "Available now · permanent or fixed-term"}</p>
          <p className="eyebrow mono">{fr ? "// ingénieure data · data analyst" : "// data engineer · data analyst"}</p>
          <h1>Awa Mbaye<span className="accent">.</span></h1>
          <p className="hero-subtitle">
            {fr ? <>Je transforme des données brutes en <em>décisions</em> : SQL, Python, Power BI.</> : <>I turn raw data into <em>decisions</em>: SQL, Python, Power BI.</>}
          </p>
          <p className="lead">
            {fr
              ? "Ingénieure diplômée de Bordeaux INP – ENSC (grade master, mention Très Bien). Je construis des modèles de données propres et testés, des tableaux de bord clairs et des analyses statistiques rigoureuses, de la question métier jusqu’à la recommandation."
              : "Engineering graduate from Bordeaux INP – ENSC (master’s level, highest honours). I build clean, tested data models, clear dashboards and rigorous statistical analyses, from the business question to the recommendation."}
          </p>
          <div className="cta">
            <Link className="btn btn-primary" href="/data-analytics/">{fr ? "Portfolio Data Analytics" : "Data Analytics portfolio"} →</Link>
            <Link className="btn" href="/resume/">{fr ? "Voir mon CV" : "View my resume"}</Link>
            <a className="btn" href={resumePdf[lang]} download>↓ PDF {fr ? "FR" : "EN"}</a>
          </div>
          <dl className="hero-stats">
            <div><dt>4</dt><dd>{fr ? "études de cas data" : "data case studies"}</dd></div>
            <div><dt>16</dt><dd>{fr ? "pages Power BI" : "Power BI pages"}</dd></div>
            <div><dt>88</dt><dd>{fr ? "tests de données dbt" : "dbt data tests"}</dd></div>
            <div><dt>2</dt><dd>{fr ? "stages de recherche" : "research internships"}</dd></div>
          </dl>
        </div>

        <div className="hero-visual">
          <div className="portrait"><img src="/profile.png" alt="Awa Mbaye" /></div>
          <figure className="code hero-code" aria-label="profile.ts">
            <figcaption><span className="code-dots" aria-hidden="true"><i /><i /><i /></span><span className="code-title">profile.ts</span></figcaption>
            <pre><code>
              <span className="tk-k">const</span> awa = {"{"}{"\n"}
              {"  "}role: <span className="tk-s">&quot;{fr ? "Data Analyst junior" : "Junior Data Analyst"}&quot;</span>,{"\n"}
              {"  "}based: <span className="tk-s">&quot;Nantes, FR&quot;</span>,{"\n"}
              {"  "}stack: [<span className="tk-s">&quot;SQL&quot;</span>, <span className="tk-s">&quot;Python&quot;</span>, <span className="tk-s">&quot;Power BI&quot;</span>],{"\n"}
              {"  "}languages: [<span className="tk-s">&quot;fr&quot;</span>, <span className="tk-s">&quot;en C1&quot;</span>, <span className="tk-s">&quot;wo&quot;</span>],{"\n"}
              {"  "}openToWork: <span className="tk-k">true</span>,{"\n"}
              {"}"};
            </code></pre>
          </figure>
        </div>
      </div>
    </section>
  );
}

/* ── Sections (hubs) ────────────────────────────────── */
const hubIcon: Record<string, string> = { "data-analytics": "▤", ai: "◇", "medical-imaging": "◉", research: "∑" };
function Hubs({ lang }: { lang: Lang }) {
  const fr = lang === "fr";
  return (
    <section className="w block" id="sections">
      <p className="eyebrow mono">{fr ? "// le portfolio en 4 sections" : "// the portfolio in 4 sections"}</p>
      <h2>{fr ? "Choisissez votre angle" : "Pick your angle"}</h2>
      <p className="sub">{fr ? "Chaque section a son adresse dédiée, pour envoyer directement le bon lien au bon recruteur." : "Each section has its own address, so the right link goes straight to the right recruiter."}</p>
      <div className="hub-grid">
        {hubs.map((h, i) => (
          <Link key={h.id} href={`/${h.id}/`} className={`hub-card${i === 0 ? " hub-card-main" : ""}`}>
            <span className="hub-icon" aria-hidden="true">{hubIcon[h.id]}</span>
            <span className="mono hub-path">awambaye.com/{h.id}</span>
            <h3>{h.title[lang]}</h3>
            <p>{h.intro[lang]}</p>
            <span className="mono hub-meta">{h.cases.length} {h.cases.length > 1 ? (fr ? "projets" : "projects") : (fr ? "projet" : "project")} · {h.tagline[lang]}</span>
            <span className="hub-go" aria-hidden="true">→</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

function Featured({ lang }: { lang: Lang }) {
  const fr = lang === "fr";
  const list = hubs[0].cases.map(caseBySlug).filter((c): c is Case => !!c);
  return (
    <section className="w block">
      <div className="section-head">
        <div>
          <p className="eyebrow mono">{fr ? "// à la une" : "// featured"}</p>
          <h2>{fr ? "Études de cas Data Analytics" : "Data Analytics case studies"}</h2>
        </div>
        <Link className="mono" href="/data-analytics/">/data-analytics →</Link>
      </div>
      <div className="grid-2">{list.map((c) => <CaseCard key={c.slug} c={c} lang={lang} />)}</div>
    </section>
  );
}

/* ── Profile & experience ───────────────────────────── */
const strengths: { icon: string; t: L; d: L }[] = [
  {
    icon: "⌗",
    t: b("Des données brutes au tableau de bord", "From raw data to dashboard"),
    d: b("Nettoyage en pandas ou PySpark, modélisation en étoile avec dbt, requêtes SQL, mesures DAX et rapports Power BI multi-pages.", "Cleaning in pandas or PySpark, star-schema modelling with dbt, SQL queries, DAX measures and multi-page Power BI reports."),
  },
  {
    icon: "σ",
    t: b("Rigueur statistique", "Statistical rigour"),
    d: b("Tests t, régressions, ACP, backtests, WAPE : je mesure ce que j’avance et j’écris noir sur blanc les limites de chaque analyse.", "t-tests, regressions, PCA, backtests, WAPE: I measure what I claim and write down the limits of every analysis."),
  },
  {
    icon: "◎",
    t: b("Parler aux équipes métier", "Speaking the business’s language"),
    d: b("Formée en cognitique, je pars des questions des utilisateurs et je traduis chaque résultat en recommandation concrète.", "Trained in cognitive engineering, I start from users’ questions and turn every result into a concrete recommendation."),
  },
];

type Exp = { kind: "work" | "edu"; dates: L; org: string; place: L; title: L; summary: L; bullets: L[]; metrics: L[]; tags: string[]; href?: string };
const experience: Exp[] = [
  {
    kind: "work",
    dates: b("janv. – juil. 2025 · 26 sem.", "Jan – Jul 2025 · 26 weeks"),
    org: "POSTECH",
    place: b("Pohang, Corée du Sud", "Pohang, South Korea"),
    title: b("Stage de fin d’études · Développement et IA", "Final-year internship · Development & AI"),
    summary: b(
      "Au département de mathématiques, j’ai conçu et évalué des méthodes de débruitage d’images IRM, de l’expérimentation jusqu’à l’outil livré à l’équipe.",
      "In the mathematics department, I designed and evaluated MRI denoising methods, from experiments to a tool delivered to the team."
    ),
    bullets: [
      b("Comparaison de 3 méthodes sur des jeux séparés (PSNR, SSIM, MAE) : 30,22 dB pour le modèle hybride, contre 29,72 et 28,31 dB.", "Compared 3 methods on separate sets (PSNR, SSIM, MAE): 30.22 dB for the hybrid model vs 29.72 and 28.31 dB."),
      b("Mesure des temps de calcul (0,8 s contre 12,5 s par image) pour éclairer le choix de méthode.", "Measured compute time (0.8 s vs 12.5 s per image) to inform the choice of method."),
      b("Application PyQt5 d’export des résultats ; rapport de 36 pages présenté à l’équipe.", "PyQt5 app to export results; 36-page report presented to the team."),
    ],
    metrics: [b("PSNR 30,22 dB", "PSNR 30.22 dB"), b("0,8 s / image", "0.8 s / image")],
    tags: ["Python", "PyTorch", "BM3D", "DnCNN", "PyQt5"],
    href: "/medical-imaging/mri-denoising/",
  },
  {
    kind: "work",
    dates: b("mai – juil. 2024", "May – Jul 2024"),
    org: "IMS Bordeaux · CNRS",
    place: b("Bordeaux, France", "Bordeaux, France"),
    title: b("Stage · Application mobile et analyse de données", "Internship · Mobile app & data analysis"),
    summary: b(
      "En équipe de 3, nous avons construit une application de recherche (projet EMA) puis analysé les données d’une étude pilote sur l’inhibition cognitive.",
      "In a team of 3, we built a research app (EMA project) and analysed the data of a pilot study on cognitive inhibition."
    ),
    bullets: [
      b("Développement en React Native des tâches Stroop et Go/NoGo (chronométrage à la milliseconde) et des questionnaires ; données enregistrées dans Firebase et exportées en Excel.", "Built the Stroop and Go/NoGo tasks (millisecond timing) and the questionnaires in React Native; data saved to Firebase and exported to Excel."),
      b("Nettoyage et structuration des données de 13 participants, statistiques sous R (tests t appariés, régressions, ACP).", "Cleaned and structured data from 13 participants; statistics in R (paired t-tests, regressions, PCA)."),
      b("Écart significatif du taux d’erreur entre les deux tâches : 2,96 % contre 5,5 % (p < 0,001).", "Significant gap in error rate between the two tasks: 2.96% vs 5.5% (p < 0.001)."),
      b("Application jugée utilisable à 5,7/7 par les participants (CSUQ) ; rapport final de 47 pages.", "Participants rated the app 5.7/7 for usability (CSUQ); 47-page final report."),
    ],
    metrics: [b("p < 0,001", "p < 0.001"), b("CSUQ 5,7 / 7", "CSUQ 5.7 / 7")],
    tags: ["React Native", "JavaScript", "Firebase", "R", "Statistiques"],
    href: "/data-analytics/ema-sens/",
  },
];
const education: Exp[] = [
  {
    kind: "edu",
    dates: b("2022 – 2025", "2022 – 2025"),
    org: "ENSC · Bordeaux INP",
    place: b("Talence, France", "Talence, France"),
    title: b("Diplôme d’ingénieure en Cognitique (grade master)", "Engineering degree in Cognitive Science (master’s level)"),
    summary: b("Mention Très Bien (16/20). Probabilités et statistiques, modélisation statistique, analyse de données, IA, génie logiciel, traitement du signal.", "Highest honours (16/20). Probability and statistics, statistical modelling, data analysis, AI, software engineering, signal processing."),
    bullets: [],
    metrics: [b("Très Bien · 16/20", "Highest honours · 16/20")],
    tags: [],
  },
  {
    kind: "edu",
    dates: b("sept. – déc. 2024", "Sep – Dec 2024"),
    org: "POSTECH · Graduate School of AI",
    place: b("Pohang, Corée du Sud", "Pohang, South Korea"),
    title: b("Semestre d’échange en intelligence artificielle", "Exchange semester in artificial intelligence"),
    summary: b("16,4/20. Machine Learning, Deep Learning, statistiques mathématiques, algèbre linéaire, dans un environnement entièrement anglophone.", "16.4/20. Machine Learning, Deep Learning, mathematical statistics, linear algebra, in a fully English-speaking environment."),
    bullets: [],
    metrics: [b("16,4/20", "16.4/20")],
    tags: [],
  },
  {
    kind: "edu",
    dates: b("2020 – 2022", "2020 – 2022"),
    org: "Lycée Saliège",
    place: b("Toulouse, France", "Toulouse, France"),
    title: b("Classes préparatoires scientifiques PCSI / PSI", "Scientific preparatory classes PCSI / PSI"),
    summary: b("1re sur 42 en mathématiques au premier semestre (15,98/20). Des bases solides en raisonnement et en modélisation.", "Ranked 1st of 42 in mathematics in the first semester (15.98/20). Strong foundations in reasoning and modelling."),
    bullets: [],
    metrics: [b("1re / 42 en maths", "1st / 42 in maths")],
    tags: [],
  },
];

function ExpCard({ e, lang }: { e: Exp; lang: Lang }) {
  const fr = lang === "fr";
  const place = e.place[lang], dates = e.dates[lang], metrics = e.metrics.map((m) => m[lang]);
  return (
    <article className={`exp-card exp-${e.kind}`}>
      <div className="exp-top">
        <span className="mono exp-dates">{dates}</span>
        <span className="exp-kind">{e.kind === "work" ? (fr ? "Expérience" : "Experience") : (fr ? "Formation" : "Education")}</span>
      </div>
      <h3>{e.title[lang]}</h3>
      <p className="exp-org"><b>{e.org}</b> · {place}</p>
      <p className="exp-summary">{e.summary[lang]}</p>
      {e.bullets.length > 0 && <ul className="exp-bullets">{e.bullets.map((x) => <li key={x.en}>{x[lang]}</li>)}</ul>}
      <div className="exp-foot">
        <div className="exp-metrics">{metrics.map((m) => <span key={m}>{m}</span>)}</div>
        {e.tags.length > 0 && <div className="chips small-chips">{e.tags.map((t) => <span key={t}>{t === "Statistiques" && !fr ? "Statistics" : t}</span>)}</div>}
        {e.href && <Link className="exp-link" href={e.href}>{fr ? "Voir l’étude de cas" : "See the case study"} →</Link>}
      </div>
    </article>
  );
}

function Profile({ lang }: { lang: Lang }) {
  const fr = lang === "fr";
  return (
    <section className="w block" id="path">
      <p className="eyebrow mono">{fr ? "// à propos" : "// about"}</p>
      <h2>{fr ? "Profil & parcours" : "Profile & background"}</h2>

      <article className="profile-card">
        <div className="profile-text">
          <h3>{fr ? "Une ingénieure data qui part toujours de la question." : "A data engineer who always starts from the question."}</h3>
          {fr ? (
            <>
              <p>Je suis ingénieure diplômée de <b>Bordeaux INP – ENSC</b>, spécialisée dans l’analyse et le traitement des données. Mon métier, c’est de prendre des données désordonnées, de les rendre fiables, puis de les rendre <b>utiles</b> : un modèle SQL testé, un tableau de bord Power BI lisible, une recommandation que l’équipe métier peut appliquer lundi matin.</p>
              <p>Mes stages de recherche, à l’<b>IMS Bordeaux</b> puis à <b>POSTECH</b> en Corée du Sud, m’ont appris l’exigence statistique : choisir le bon test, mesurer avant de conclure, et dire clairement ce que les données ne permettent pas d’affirmer. Ma formation en cognitique m’a appris l’autre moitié du travail : comprendre ce dont les utilisateurs ont réellement besoin.</p>
              <p>Je recherche un poste de <b>Data Analyst</b> (CDI ou CDD), à Nantes ou partout en France. Autorisée à travailler en France, disponible immédiatement.</p>
            </>
          ) : (
            <>
              <p>I am an engineering graduate from <b>Bordeaux INP – ENSC</b>, specialised in data analysis and processing. My job is to take messy data, make it reliable, then make it <b>useful</b>: a tested SQL model, a readable Power BI dashboard, a recommendation the business team can act on Monday morning.</p>
              <p>My research internships, at <b>IMS Bordeaux</b> and then <b>POSTECH</b> in South Korea, taught me statistical discipline: choosing the right test, measuring before concluding, and stating clearly what the data cannot support. My cognitive-engineering degree taught me the other half of the job: understanding what users actually need.</p>
              <p>I am looking for a <b>Data Analyst</b> role (permanent or fixed-term), in Nantes or anywhere in France. Authorised to work in France, available immediately.</p>
            </>
          )}
          <div className="facts-row mono">
            <span>📍 Nantes · {fr ? "mobile en France" : "open to relocation in France"}</span>
            <span>🗣 FR · EN C1 · Wolof · {fr ? "coréen (débutant)" : "Korean (beginner)"}</span>
          </div>
        </div>
        <div className="strengths">
          {strengths.map((s) => (
            <div className="strength" key={s.t.en}>
              <span className="strength-icon" aria-hidden="true">{s.icon}</span>
              <div><h4>{s.t[lang]}</h4><p>{s.d[lang]}</p></div>
            </div>
          ))}
        </div>
      </article>

      <h3 className="sub-title"><span className="mono accent">01</span> {fr ? "Expériences professionnelles" : "Professional experience"}</h3>
      <div className="timeline">{experience.map((e) => <ExpCard key={e.org} e={e} lang={lang} />)}</div>

      <h3 className="sub-title"><span className="mono accent">02</span> {fr ? "Formation" : "Education"}</h3>
      <div className="grid-3">{education.map((e) => <ExpCard key={e.org} e={e} lang={lang} />)}</div>
    </section>
  );
}

/* ── Skills, certifications, contact ───────────────── */
function Skills({ lang }: { lang: Lang }) {
  const fr = lang === "fr";
  return (
    <section className="w block" id="skills">
      <p className="eyebrow mono">{fr ? "// compétences" : "// skills"}</p>
      <h2>{fr ? "Boîte à outils" : "Toolbox"}</h2>
      <div className="skill-groups">
        {skills.map((g) => (
          <div className="skill-group" key={g.en}>
            <h3 className="mono">{g[lang]}</h3>
            <div className="skill-list">
              {g.items.map(([name, ic]) => (
                <span className="skill" key={name}>
                  <span className="skill-ic">{/^[a-z]+$/.test(ic) ? <img src={`/skills/${ic}.svg`} alt="" /> : <i>{ic}</i>}</span>
                  {name.includes(" / ") ? name.split(" / ")[lang === "fr" ? 0 : 1] : name}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Certs({ lang }: { lang: Lang }) {
  const fr = lang === "fr";
  const [z, setZ] = useState<number | null>(null);
  const items = certs.map((c) => ({ src: c.img, cap: `${c.org} · ${c.name}` }));
  return (
    <section className="w block" id="certs">
      <p className="eyebrow mono">{fr ? "// certifications" : "// certifications"}</p>
      <h2>{fr ? "Certifications" : "Certifications"}</h2>
      <p className="sub">
        {fr
          ? `${certs.length} certifications obtenues, dont Data Analysis with Python (freeCodeCamp, environ 300 heures) : SQL, Python et Excel (Coddy), Data Fundamentals (IBM) et machine learning (Kaggle). Cliquez pour agrandir.`
          : `${certs.length} certifications earned, including Data Analysis with Python (freeCodeCamp, about 300 hours): SQL, Python and Excel (Coddy), Data Fundamentals (IBM) and machine learning (Kaggle). Click to enlarge.`}
      </p>
      <div className="cert-grid">
        {certs.map((c, i) => (
          <button key={c.name} className="cert" onClick={() => setZ(i)} aria-label={`${c.name} – ${c.org}`}>
            <img src={c.img} alt="" loading="lazy" />
            <span><b>{c.name}</b><small>{c.org} · {fmt(c.date, lang)}</small></span>
          </button>
        ))}
        {inProgress.map((c) => (
          <div className="cert cert-live" key={c.name}>
            <span className="live mono">{fr ? "en cours" : "in progress"}</span>
            <span><b>{c.name}</b><small>{c.org}</small></span>
          </div>
        ))}
      </div>
      <Lightbox items={items} i={z} set={setZ} />
    </section>
  );
}

function Contact({ lang }: { lang: Lang }) {
  const fr = lang === "fr";
  return (
    <section className="w block contact" id="contact">
      <p className="eyebrow mono">{fr ? "// contact" : "// contact"}</p>
      <h2>{fr ? "Travaillons ensemble" : "Let’s work together"}</h2>
      <p className="sub">{fr ? "Vous recrutez un ou une Data Analyst ? Écrivez-moi, je réponds rapidement." : "Hiring a Data Analyst? Send me a message, I reply quickly."}</p>
      <a className="mail" href={`mailto:${EMAIL}`}>{EMAIL}</a>
      <div className="contact-links">
        <a className="btn btn-primary" href={`mailto:${EMAIL}`}>{fr ? "M’écrire" : "Email me"}</a>
        <a className="btn" href={LINKEDIN} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
        <a className="btn" href={GITHUB} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
        <Link className="btn" href="/resume/">{fr ? "CV (FR / EN)" : "Resume (FR / EN)"}</Link>
      </div>
    </section>
  );
}

export function Home() {
  const { lang, setLang } = useLang();
  return (
    <Page lang={lang} setLang={setLang}>
      <Hero lang={lang} />
      <Hubs lang={lang} />
      <Featured lang={lang} />
      <Profile lang={lang} />
      <Skills lang={lang} />
      <Certs lang={lang} />
      <Contact lang={lang} />
    </Page>
  );
}
