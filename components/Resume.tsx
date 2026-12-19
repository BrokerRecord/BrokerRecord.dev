"use client";
import { useLang } from "@/lib/i18n";
import { resume, resumePdf } from "@/lib/resume";
import type { Lang } from "@/lib/types";
import { EMAIL, Page } from "./Site";

function Entries({ items }: { items: (typeof resume)["fr"]["projects"] }) {
  return (
    <>
      {items.map((e) => (
        <div className="r-entry" key={e.title}>
          <p className="r-entry-head"><b>{e.title}</b> <span className="r-when">| {e.when}</span></p>
          <p className="r-sub">{e.sub}</p>
          {e.note && <p className="r-note">{e.note}</p>}
          {e.bullets.length > 0 && <ul>{e.bullets.map((x) => <li key={x}>{x}</li>)}</ul>}
        </div>
      ))}
    </>
  );
}

export function ResumeSheet({ lang }: { lang: Lang }) {
  const r = resume[lang];
  return (
    <article className="r-sheet" lang={lang}>
      <header className="r-head">
        <h1>AWA MBAYE</h1>
        <p className="r-role">{r.role}</p>
        <p>{r.tagline}</p>
        <p>
          {r.location} <span className="print-only">· +33 6 13 43 82 77</span> · <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
        </p>
        <p>
          <a href="https://www.linkedin.com/in/awa-mbaye-4930a328b/">linkedin.com/in/awa-mbaye-4930a328b</a> ·{" "}
          <a href="https://github.com/BrokerRecord">github.com/BrokerRecord</a> · <a href="https://awambaye.com">awambaye.com</a>
        </p>
        <p className="r-status">{r.status}</p>
      </header>
      <h2>{r.h.profile}</h2>
      <p className="r-profile">{r.profile}</p>
      <h2>{r.h.skills}</h2>
      <div className="r-skills">{r.skills.map(([k, v]) => <p key={k}><b>{k}{lang === "fr" ? " :" : ":"}</b> {v}</p>)}</div>
      <h2>{r.h.projects}</h2>
      <Entries items={r.projects} />
      <h2>{r.h.experience}</h2>
      <Entries items={r.experience} />
      <h2>{r.h.education}</h2>
      <Entries items={r.education} />
    </article>
  );
}

export function ResumePage() {
  const { lang, setLang } = useLang();
  const fr = lang === "fr";
  return (
    <Page lang={lang} setLang={setLang} current="resume">
      <section className="w resume-wrap">
        <div className="resume-bar no-print">
          <div>
            <p className="eyebrow mono">{fr ? "// curriculum vitae" : "// resume"}</p>
            <h1>{fr ? "CV Data Analyst" : "Data Analyst resume"}</h1>
            <p className="muted">
              {fr
                ? "Version française affichée. Utilisez le bouton FR / EN en haut de la page pour la version anglaise."
                : "English version shown. Use the FR / EN switch at the top of the page for the French version."}
            </p>
          </div>
          <div className="cta">
            <a className="btn btn-primary" href={resumePdf[lang]} download>↓ PDF · {fr ? "Français" : "English"}</a>
            <a className="btn" href={resumePdf[fr ? "en" : "fr"]} download>↓ PDF · {fr ? "English" : "Français"}</a>
          </div>
        </div>
        <ResumeSheet lang={lang} />
      </section>
    </Page>
  );
}
