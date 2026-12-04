import WorksHero from "@/components/sections/works/WorksHero";
import WorksGrid from "@/components/sections/works/WorksGrid";
import type { Metadata } from "next";
import CTA from "@/components/sections/home/CTA";

export const metadata: Metadata = {
  title: "Selected work",
  description:
    "Explore websites, apps, and digital products built by VS Works.",
};

export default function WorksPage() {
  return (
    <main id="main" className="bg-transparent text-foreground">
      <WorksHero />
      <WorksGrid />
      <CTA />
    </main>
  );
}
