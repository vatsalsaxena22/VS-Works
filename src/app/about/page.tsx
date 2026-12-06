import AboutHero from "@/components/sections/about/AboutHero";
import AboutIntro from "@/components/sections/about/AboutIntro";
import TechStack from "@/components/sections/home/TechStack";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description:
    "Meet VS Works, a digital partner helping businesses with web development, apps, technical support, and consultancy.",
  alternates: { canonical: "/about" },
  openGraph: { siteName: "VS Works", title: "About VS Works | Digital Studio", description: "Meet the digital partner helping businesses build better websites, apps, and products.", url: "/about", images: [{ url: "/opengraph-image.jpg", width: 1200, height: 630, alt: "About VS Works" }] },
  twitter: { card: "summary_large_image", title: "About VS Works | Digital Studio", description: "Meet the digital partner helping businesses build better websites, apps, and products." },
};

export default function AboutPage() {
  return (
    <main id="main" className="bg-transparent text-foreground">
      <AboutHero />
      <AboutIntro />
      <TechStack />
    </main>
  );
}
