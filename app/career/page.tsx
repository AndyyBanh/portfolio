import type { Metadata } from "next";
import CareerSections from "../components/CareerSections";
import { Reveal } from "@/components/ui/reveal";

export const metadata: Metadata = {
  title: "Career | Andy Banh",
};

export default function CareerPage() {
  return (
    <div className="font-sans">
      <section className="min-h-[60vh] px-4 sm:px-8 py-12">
        <Reveal>
          <CareerSections />
        </Reveal>
      </section>
    </div>
  );
}
