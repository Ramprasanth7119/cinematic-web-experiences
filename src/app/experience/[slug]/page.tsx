import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Viewer from "@/components/Viewer";
import { experiences, getExperience } from "@/data/experiences";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return experiences.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const exp = getExperience(slug);
  if (!exp) return { title: "Not found" };
  return {
    title: `${exp.title} — Cinematic Web Experiences`,
    description: exp.tagline,
  };
}

export default async function ExperiencePage({ params }: Props) {
  const { slug } = await params;
  const exp = getExperience(slug);
  if (!exp) notFound();
  return <Viewer exp={exp} />;
}
