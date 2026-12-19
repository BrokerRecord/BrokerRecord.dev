import Link from "next/link";
import { cases, caseBySlug, caseHref } from "@/lib/cases";

// Old URLs (/projects/<slug>/) now live under their section: redirect them.
export const dynamicParams = false;
export function generateStaticParams() { return cases.map((c) => ({ slug: c.slug })); }
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const c = caseBySlug((await params).slug)!;
  const to = caseHref(c);
  return (
    <main className="w redirect">
      <meta httpEquiv="refresh" content={`0; url=${to}`} />
      <link rel="canonical" href={`https://awambaye.com${to}`} />
      <p>This page has moved: <Link href={to}>{to}</Link></p>
    </main>
  );
}
