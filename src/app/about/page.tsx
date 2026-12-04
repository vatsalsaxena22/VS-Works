import AboutHero from "@/components/sections/about/AboutHero";
import AboutIntro from "@/components/sections/about/AboutIntro";
import Ecosystem from "@/components/sections/about/Ecosystem";
import TechStack from "@/components/sections/home/TechStack";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About VS Works",
  description:
    "Meet VS Works, a digital partner helping businesses with web development, apps, technical support, and consultancy.",
};

export default function AboutPage() {
  return (
    <main id="main" className="bg-transparent text-foreground">
      <AboutHero />
      <AboutIntro />
      <TechStack />
      <Ecosystem />
    </main>
  );
}
