"use client";
import { Fragment, useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { hubs } from "@/lib/cases";
import type { Lang } from "@/lib/types";

export const EMAIL = "awambayelsed@gmail.com";
export const GITHUB = "https://github.com/BrokerRecord";
export const LINKEDIN = "https://www.linkedin.com/in/awa-mbaye-4930a328b/";

export function Header({ lang, setLang, current }: { lang: Lang; setLang: (l: Lang) => void; current?: string }) {
  const [menu, setMenu] = useState(false);
  const links: [string, string][] = [
    ...hubs.map((h) => [`/${h.id}/`, h.short[lang]] as [string, string]),
    ["/#path", lang === "fr" ? "Parcours" : "About"],
    ["/resume/", "CV"],
    ["/#contact", "Contact"],
  ];
  return (
    <header className="site-header">
      <div className="w">
        <Link className="logo" href="/" aria-label="Awa Mbaye, home">
          <span className="logo-prompt">~/</span>awa-mbaye<span className="logo-caret" aria-hidden="true" />
        </Link>
        <nav className={menu ? "nav-open" : ""} aria-label={lang === "fr" ? "Navigation principale" : "Main navigation"}>
          {links.map(([href, label]) => (
            <Link key={href} href={href} aria-current={current && href === `/${current}/` ? "page" : undefined} onClick={() => setMenu(false)}>
              {label}
            </Link>
          ))}
          <div className="lang" role="group" aria-label="Language / Langue">
            {(["fr", "en"] as Lang[]).map((l) => (
              <button key={l} aria-pressed={lang === l} onClick={() => setLang(l)}>{l.toUpperCase()}</button>
            ))}
          </div>
        </nav>
        <button className="menu-toggle" aria-label={menu ? "Close menu" : "Open menu"} aria-expanded={menu} onClick={() => setMenu(!menu)}>
          {menu ? "✕" : "☰"}
        </button>
      </div>
    </header>
  );
}

export function Footer({ lang }: { lang: Lang }) {
  return (
    <footer className="site-footer">
      <div className="w footer-grid">
        <div>
          <p className="mono muted">© {new Date().getFullYear()} Awa Mbaye · Nantes, France</p>
          <p className="muted small">{lang === "fr" ? "Site statique Next.js + TypeScript." : "Static site built with Next.js + TypeScript."}</p>
        </div>
        <div className="footer-links">
          {hubs.map((h) => <Link key={h.id} href={`/${h.id}/`}>{h.short[lang]}</Link>)}
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <a href={GITHUB} target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href={LINKEDIN} target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </div>
      </div>
    </footer>
  );
}

export function Page({ lang, setLang, current, children }: { lang: Lang; setLang: (l: Lang) => void; current?: string; children: ReactNode }) {
  return (
    <>
      <a className="skip" href="#main">{lang === "fr" ? "Aller au contenu" : "Skip to content"}</a>
      <Header lang={lang} setLang={setLang} current={current} />
      <main id="main">{children}</main>
      <Footer lang={lang} />
    </>
  );
}

/* ── Lightbox + gallery ─────────────────────────────── */
export type LB = { src: string; cap: string };
export function Lightbox({ items, i, set }: { items: LB[]; i: number | null; set: (v: number | null) => void }) {
  useEffect(() => {
    if (i === null) return;
    const n = items.length;
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") set(null);
      if (e.key === "ArrowRight") set((i + 1) % n);
      if (e.key === "ArrowLeft") set((i + n - 1) % n);
    };
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  }, [i, items.length, set]);
  if (i === null) return null;
  const n = items.length, it = items[i];
  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={it.cap} onClick={() => set(null)}>
      <img src={it.src} alt={it.cap} onClick={(e) => e.stopPropagation()} />
      <p>{it.cap} <span className="mono muted">{i + 1}/{n}</span></p>
      <div className="lb-nav" onClick={(e) => e.stopPropagation()}>
        <button aria-label="Previous" onClick={() => set((i + n - 1) % n)}>←</button>
        <button aria-label="Close" onClick={() => set(null)}>esc</button>
        <button aria-label="Next" onClick={() => set((i + 1) % n)}>→</button>
      </div>
    </div>
  );
}

export function Gallery({ items, lead = false }: { items: LB[]; lead?: boolean }) {
  const [z, setZ] = useState<number | null>(null);
  return (
    <>
      <div className={`gallery${lead ? " gallery-lead" : ""}`}>
        {items.map((it, i) => (
          <button key={it.src} className="shot" onClick={() => setZ(i)} aria-label={it.cap}>
            <span className="shot-bar" aria-hidden="true"><i /><i /><i /></span>
            <img src={it.src} alt={it.cap} loading="lazy" />
            <span className="shot-cap">{it.cap}</span>
          </button>
        ))}
      </div>
      <Lightbox items={items} i={z} set={setZ} />
    </>
  );
}

/* ── Code block with a tiny, dependency-free highlighter ── */
const KW: Record<string, string[]> = {
  sql: ["select","from","where","group","by","order","with","as","over","and","or","case","when","then","else","end","join","left","on","desc","asc","rows","unbounded","preceding","limit","not","null","in","sum","count","avg","round","nullif","distinct","row_number","ntile","concat","min","max","lag","use"],
  dax: ["sum","distinctcount","divide","calculate","true","var","return"],
  python: ["from","import","def","return","if","else","elif","for","in","as","None","True","False","with","abs"],
  r: ["function","if","else","for","in","TRUE","FALSE","NULL","library"],
  bash: ["git","cd","cp","docker","compose","pip","python","source","jupyter","exec","echo"],
};
function highlight(src: string, lang: string) {
  const kws = new Set(KW[lang] ?? []);
  const comment = lang === "sql" ? /--.*$/ : /#.*$/;
  return src.split("\n").map((line, li) => {
    const m = line.match(comment);
    const codePart = m ? line.slice(0, m.index) : line;
    const tokens = codePart.split(/(\s+|[(),.=+\-*/<>[\]{}'"`|]+)/);
    return (
      <Fragment key={li}>
        {tokens.map((tok, ti) => {
          const low = lang === "python" || lang === "r" || lang === "bash" ? tok : tok.toLowerCase();
          if (kws.has(low)) return <span key={ti} className="tk-k">{tok}</span>;
          if (/^\d+(\.\d+)?$/.test(tok)) return <span key={ti} className="tk-n">{tok}</span>;
          if (/[({[\]})]/.test(tok)) return <span key={ti} className="tk-p">{tok}</span>;
          return <Fragment key={ti}>{tok}</Fragment>;
        })}
        {m && <span className="tk-c">{m[0]}</span>}
        {"\n"}
      </Fragment>
    );
  });
}

export function CodeBlock({ lang, title, src }: { lang: string; title: string; src: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <figure className="code">
      <figcaption>
        <span className="code-dots" aria-hidden="true"><i /><i /><i /></span>
        <span className="code-title">{title}</span>
        <span className="code-lang">{lang}</span>
        <button
          className="code-copy"
          onClick={() => {
            navigator.clipboard?.writeText(src).then(() => { setCopied(true); setTimeout(() => setCopied(false), 1500); }).catch(() => {});
          }}
        >
          {copied ? "copied ✓" : "copy"}
        </button>
      </figcaption>
      <pre><code>{highlight(src, lang)}</code></pre>
    </figure>
  );
}
