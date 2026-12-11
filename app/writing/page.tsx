import type { Metadata } from "next";
import WritingSections from "../components/WritingSections";
import { Reveal } from "@/components/ui/reveal";

export const metadata: Metadata = {
  title: "Writing | Andy Banh",
};

export default function WritingPage() {
  return (
    <div className="font-sans">
      <section className="min-h-[60vh] px-4 sm:px-8 py-12">
        <Reveal>
          <WritingSections />
        </Reveal>
      </section>
    </div>
  );
}
