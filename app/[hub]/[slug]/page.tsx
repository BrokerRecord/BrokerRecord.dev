import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { cases, caseBySlug } from "@/lib/cases";
import { CaseStudy } from "@/components/CaseStudy";

export const dynamicParams = false;
export function generateStaticParams() { return cases.map((c) => ({ hub: c.hub, slug: c.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const c = caseBySlug((await params).slug);
  return c
    ? { title: c.title.en, description: c.summary.en, alternates: { canonical: `/${c.hub}/${c.slug}/` },
        openGraph: { title: c.title.en, description: c.summary.en, images: c.cover ? [`/projects/${c.cover}`] : undefined } }
    : {};
}
export default async function Page({ params }: { params: Promise<{ hub: string; slug: string }> }) {
  const { hub, slug } = await params;
  const c = caseBySlug(slug);
  if (!c || c.hub !== hub) notFound();
  return <CaseStudy slug={slug} />;
}
