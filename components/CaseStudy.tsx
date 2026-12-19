"use client";
import Link from "next/link";
import { caseBySlug, caseHref, hubById, sectionLabels } from "@/lib/cases";
import { useLang } from "@/lib/i18n";
import { num } from "@/lib/types";
import { CodeBlock, Gallery, Page } from "./Site";

const ids = ["problem", "dataset", "method", "visuals", "findings", "recommendations", "implementation"];

export function CaseStudy({ slug }: { slug: string }) {
  const { lang, setLang } = useLang();
  const c = caseBySlug(slug)!;
  const hub = hubById(c.hub)!;
  const labels = sectionLabels(hub.business);
  const fr = lang === "fr";
  const shots = c.visuals.map((v) => ({ src: `/projects/${v.file}`, cap: v.cap[lang] }));
  const siblings = hub.cases;
  const next = caseBySlug(siblings[(siblings.indexOf(slug) + 1) % siblings.length]);
  const n = (i: number) => String(i + 1).padStart(2, "0");

  return (
    <Page lang={lang} setLang={setLang} current={c.hub}>
      <article className="w case">
        <nav className="crumbs mono" aria-label="Breadcrumb">
          <Link href="/">~</Link><span>/</span><Link href={`/${hub.id}/`}>{hub.id}</Link><span>/</span><span aria-current="page">{c.slug}</span>
        </nav>

        <header className="case-head">
          <p className="eyebrow">{c.kicker[lang]} · {c.year}</p>
          <h1>{c.title[lang]}</h1>
          <p className="case-summary">{c.summary[lang]}</p>
          <div className="chips">{c.stack.map((s) => <span key={s}>{s}</span>)}</div>
          <div className="cta">
            {c.github && <a className="btn btn-primary" href={c.github} target="_blank" rel="noopener noreferrer">{fr ? "Voir le dépôt GitHub" : "View GitHub repository"} ↗</a>}
            <a className="btn" href={`#${ids[3]}`}>{c.visuals.some((v) => v.cap.en.includes("Power BI")) ? (fr ? "Voir les tableaux de bord" : "See the dashboards") : (fr ? "Voir les résultats" : "See the results")} ↓</a>
          </div>
          {c.kpis.length > 0 && (
            <dl className="kpis">
              {c.kpis.map((k) => <div key={k.v + k.l.en}><dt>{num(k.v, lang)}</dt><dd>{k.l[lang]}</dd></div>)}
            </dl>
          )}
        </header>

        <div className="case-body">
          <aside className="toc" aria-label={fr ? "Sommaire" : "Contents"}>
            <p className="mono muted small">{fr ? "// sommaire" : "// contents"}</p>
            <ol>{labels.map((l, i) => <li key={ids[i]}><a href={`#${ids[i]}`}><span className="mono">{n(i)}</span>{l[lang]}</a></li>)}</ol>
          </aside>

          <div className="sections">
            <section id={ids[0]} className="cs">
              <h2><span className="num">{n(0)}</span>{labels[0][lang]}</h2>
              <p className="prose">{c.problem[lang]}</p>
              {c.questions.length > 0 && (
                <ul className="questions">{c.questions.map((q) => <li key={q.en}>{q[lang]}</li>)}</ul>
              )}
            </section>

            <section id={ids[1]} className="cs">
              <h2><span className="num">{n(1)}</span>{labels[1][lang]}</h2>
              <dl className="facts">
                <div><dt>{fr ? "Source" : "Source"}</dt><dd>{c.dataset.source[lang]}</dd></div>
                <div><dt>{fr ? "Volume" : "Size"}</dt><dd>{c.dataset.size[lang]}</dd></div>
                <div><dt>{fr ? "Structure" : "Structure"}</dt><dd>{c.dataset.structure[lang]}</dd></div>
                <div className="limits"><dt>{fr ? "Limites" : "Limitations"}</dt><dd>{c.dataset.limits[lang]}</dd></div>
              </dl>
            </section>

            <section id={ids[2]} className="cs">
              <h2><span className="num">{n(2)}</span>{labels[2][lang]}</h2>
              <ol className="steps">
                {c.method.map((s) => <li key={s.t.en}><h3>{s.t[lang]}</h3><p>{s.d[lang]}</p></li>)}
              </ol>
              {c.code.map((code) => <CodeBlock key={code.title.en} lang={code.lang} title={code.title[lang]} src={code.src} />)}
            </section>

            <section id={ids[3]} className="cs">
              <h2><span className="num">{n(3)}</span>{labels[3][lang]}</h2>
              {shots.length > 0 ? (
                <>
                  <p className="muted small">{fr ? "Cliquez sur une image pour l’agrandir (← → pour naviguer)." : "Click an image to enlarge it (← → to navigate)."}</p>
                  <Gallery items={shots} lead={hub.business} />
                </>
              ) : (
                <p className="muted">{fr ? "Les graphiques sont disponibles dans le dépôt GitHub." : "Charts are available in the GitHub repository."}</p>
              )}
            </section>

            <section id={ids[4]} className="cs">
              <h2><span className="num">{n(4)}</span>{labels[4][lang]}</h2>
              <ul className="findings">{c.findings.map((f) => <li key={f.en}>{f[lang]}</li>)}</ul>
            </section>

            <section id={ids[5]} className="cs">
              <h2><span className="num">{n(5)}</span>{labels[5][lang]}</h2>
              <ol className="recs">{c.recs.map((r) => <li key={r.en}>{r[lang]}</li>)}</ol>
            </section>

            <section id={ids[6]} className="cs">
              <h2><span className="num">{n(6)}</span>{labels[6][lang]}</h2>
              <p className="prose">{c.impl.note[lang]}</p>
              {c.impl.files && (
                <ul className="tree mono">{c.impl.files.map((f) => <li key={f}>{f}</li>)}</ul>
              )}
              {c.impl.run && <CodeBlock lang="bash" title={fr ? "Reproduire le projet" : "Reproduce the project"} src={c.impl.run} />}
              {c.github && <a className="btn btn-primary" href={c.github} target="_blank" rel="noopener noreferrer">GitHub · {c.github.replace("https://github.com/", "")} ↗</a>}
            </section>
          </div>
        </div>

        {next && next.slug !== c.slug && (
          <Link className="next-case" href={caseHref(next)}>
            <span className="mono muted">{fr ? "étude suivante →" : "next case study →"}</span>
            <b>{next.title[lang]}</b>
          </Link>
        )}
      </article>
    </Page>
  );
}
