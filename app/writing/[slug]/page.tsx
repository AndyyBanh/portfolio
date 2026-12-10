import type { ComponentType } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AboutEssay from "../../components/AboutEssay";
import CompetencyAssessment from "../../components/CompetencyAssessment";
import EQReflection from "../../components/EQReflection";
import LearningStyle from "../../components/LearningStyle";
import ValuesClarification from "../../components/ValuesClarification";
import VisionEssay from "../../components/VisionEssay";
import WritingDisclaimer from "../../components/WritingDisclaimer";
import { writing } from "../../data/writing";
import { Reveal } from "@/components/ui/reveal";

type Props = { params: Promise<{ slug: string }> };

const bodies: Record<string, ComponentType> = {
  "out-of-reach": AboutEssay,
  "dependable-by-design": VisionEssay,
  "competency-assessment": CompetencyAssessment,
  values: ValuesClarification,
  "eq-reflection": EQReflection,
  "learning-style": LearningStyle,
};

export function generateStaticParams() {
  return writing.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = writing.find((w) => w.slug === slug);
  if (!item) return {};
  return {
    title: `${item.title} | Andy Banh`,
    description: item.description,
  };
}

export default async function WritingPiecePage({ params }: Props) {
  const { slug } = await params;
  const Body = bodies[slug];
  if (!Body || !writing.some((w) => w.slug === slug)) notFound();

  return (
    <div className="font-sans">
      <section className="px-4 sm:px-8 py-12">
        <Reveal>
          <Body />
        </Reveal>
        <WritingDisclaimer />
      </section>
    </div>
  );
}
