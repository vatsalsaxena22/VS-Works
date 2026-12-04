import ServicesHero from "@/components/sections/services/ServicesHero";
import ServicesGrid from "@/components/sections/services/ServicesGrid";
import Approach from "@/components/sections/home/Approach";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore web development, app development, technical support, and technical consultancy for your business.",
};

export default function ServicesPage() {
  return (
    <main id="main" className="bg-transparent text-foreground">
      <ServicesHero />
      <ServicesGrid />
      <Approach />
    </main>
  );
}
