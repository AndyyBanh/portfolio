import type { Metadata } from "next";
import DiscoverMyself from "../components/DiscoverMyself";
import GoalsRoadmap from "../components/GoalsRoadmap";
import { Reveal } from "@/components/ui/reveal";

export const metadata: Metadata = {
  title: "Goals | Andy Banh",
};

export default function GoalsPage() {
  return (
    <div className="font-sans">
      <section className="flex flex-col items-center px-4 sm:px-8 pt-16 pb-10">
        <Reveal className="w-full">
          <DiscoverMyself />
        </Reveal>
      </section>

      <section id="roadmap" className="scroll-mt-16 flex flex-col items-center px-4 sm:px-8 py-10">
        <Reveal className="w-full">
          <GoalsRoadmap />
        </Reveal>
      </section>
    </div>
  );
}
