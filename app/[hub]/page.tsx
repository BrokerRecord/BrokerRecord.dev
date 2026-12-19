import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hubs, hubById } from "@/lib/cases";
import { HubPage } from "@/components/HubPage";

export const dynamicParams = false;
export function generateStaticParams() { return hubs.map((h) => ({ hub: h.id })); }
export async function generateMetadata({ params }: { params: Promise<{ hub: string }> }): Promise<Metadata> {
  const h = hubById((await params).hub);
  return h ? { title: h.title.en, description: h.intro.en, alternates: { canonical: `/${h.id}/` } } : {};
}
export default async function Page({ params }: { params: Promise<{ hub: string }> }) {
  const { hub } = await params;
  if (!hubById(hub)) notFound();
  return <HubPage id={hub} />;
}
