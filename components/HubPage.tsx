"use client";
import Link from "next/link";
import { caseBySlug, caseHref, hubById, hubs, sectionLabels, type Case } from "@/lib/cases";
import { useLang } from "@/lib/i18n";
import { num, type Lang } from "@/lib/types";
import { logo } from "@/lib/data";
import { resumePdf } from "@/lib/resume";
import { EMAIL, Page } from "./Site";

const cover = (c: Case) => (c.cover ? `/projects/${c.cover}` : logo(c.slug));

export function CaseCard({ c, lang, big = false }: { c: Case; lang: Lang; big?: boolean }) {
  const fr = lang === "fr";
  return (
    <article className={`case-card${big ? " case-card-big" : ""}`}>
      <Link href={caseHref(c)} className="case-card-img" tabIndex={-1} aria-hidden="true">
        <span className="shot-bar"><i /><i /><i /></span>
        <img src={cover(c)} alt="" loading="lazy" />
      </Link>
      <div className="case-card-body">
        <p className="eyebrow">{c.kicker[lang]} · {c.year}</p>
        <h3><Link href={caseHref(c)}>{c.title[lang]}</Link></h3>
        <p className="muted">{c.summary[lang]}</p>
        {big && c.kpis.length > 0 && (
          <dl className="mini-kpis">{c.kpis.slice(0, 3).map((k) => <div key={k.v}><dt>{num(k.v, lang)}</dt><dd>{k.l[lang]}</dd></div>)}</dl>
        )}
        <div className="chips small-chips">{c.stack.slice(0, big ? 6 : 4).map((s) => <span key={s}>{s}</span>)}</div>
        <div className="card-links">
          <Link href={caseHref(c)}>{fr ? "Lire l’étude de cas" : "Read the case study"} →</Link>
          {c.github && <a href={c.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>}
        </div>
      </div>
    </article>
  );
}

export function HubPage({ id }: { id: string }) {
  const { lang, setLang } = useLang();
  const hub = hubById(id)!;
  const fr = lang === "fr";
  const main = hub.cases.map(caseBySlug).filter((c): c is Case => !!c);
  const related = hub.related.map(caseBySlug).filter((c): c is Case => !!c);
  const isData = hub.id === "data-analytics";

  return (
    <Page lang={lang} setLang={setLang} current={hub.id}>
      <section className="hub-hero">
        <div className="w">
          <nav className="crumbs mono" aria-label="Breadcrumb"><Link href="/">~</Link><span>/</span><span aria-current="page">{hub.id}</span></nav>
          <p className="eyebrow">{hub.tagline[lang]}</p>
          <h1>{hub.title[lang]}</h1>
          <p className="lead">{hub.intro[lang]}</p>
          {isData && (
            <div className="cta">
              <a className="btn btn-primary" href={resumePdf[lang]} download>↓ {fr ? "CV Data Analyst (PDF, FR)" : "Data Analyst resume (PDF, EN)"}</a>
              <Link className="btn" href="/resume/">{fr ? "CV en ligne · FR / EN" : "Resume online · FR / EN"}</Link>
              <a className="btn" href={`mailto:${EMAIL}`}>{fr ? "Me contacter" : "Get in touch"}</a>
            </div>
          )}
          {isData && (
            <div className="pipeline" aria-label={fr ? "Structure de chaque étude de cas" : "Structure of every case study"}>
              {sectionLabels(true).map((l, i) => (
                <span key={l.en}><b className="mono">{String(i + 1).padStart(2, "0")}</b>{l[lang]}</span>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="w hub-cases">
        <div className="section-head">
          <h2>{fr ? "Études de cas" : "Case studies"}</h2>
          <p className="mono muted">{main.length} {fr ? "projets" : "projects"}</p>
        </div>
        <div className={main.length > 1 ? "case-list" : "case-list single"}>
          {main.map((c) => <CaseCard key={c.slug} c={c} lang={lang} big />)}
        </div>
      </section>

      {related.length > 0 && (
        <section className="w hub-related">
          <h2 className="h3">{isData ? (fr ? "Autres analyses de données" : "More data analyses") : (fr ? "Projets liés" : "Related projects")}</h2>
          <div className="grid-3">{related.map((c) => <CaseCard key={c.slug} c={c} lang={lang} />)}</div>
        </section>
      )}

      <section className="w hub-switch">
        <p className="mono muted">{fr ? "// explorer les autres sections" : "// explore other sections"}</p>
        <div className="hub-switch-row">
          {hubs.filter((h) => h.id !== hub.id).map((h) => (
            <Link key={h.id} href={`/${h.id}/`} className="hub-pill"><span className="mono">/{h.id}</span>{h.short[lang]}</Link>
          ))}
        </div>
      </section>
    </Page>
  );
}

export function AllProjects() {
  const { lang, setLang } = useLang();
  const fr = lang === "fr";
  return (
    <Page lang={lang} setLang={setLang}>
      <section className="w hub-hero">
        <nav className="crumbs mono" aria-label="Breadcrumb"><Link href="/">~</Link><span>/</span><span aria-current="page">projects</span></nav>
        <h1>{fr ? "Tous les projets" : "All projects"}</h1>
      </section>
      {hubs.map((h) => {
        const items = [...h.cases, ...(h.id === "data-analytics" ? h.related : [])].map(caseBySlug).filter((c): c is Case => !!c && c.hub === h.id);
        return (
          <section key={h.id} className="w hub-related">
            <div className="section-head"><h2 className="h3">{h.title[lang]}</h2><Link className="mono" href={`/${h.id}/`}>/{h.id} →</Link></div>
            <div className="grid-3">{items.map((c) => <CaseCard key={c.slug} c={c} lang={lang} />)}</div>
          </section>
        );
      })}
    </Page>
  );
}
