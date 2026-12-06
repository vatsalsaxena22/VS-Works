import Hero from "@/components/sections/home/Hero";
import FeaturedWorks from "@/components/sections/home/FeaturedWorks";
import ServicesGrid from "@/components/sections/services/ServicesGrid";
import TechStack from "@/components/sections/home/TechStack";
import Approach from "@/components/sections/home/Approach";
import CTA from "@/components/sections/home/CTA";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "VS Works | Websites, Apps & Technical Support" },
  description: "Websites, apps and technical expertise that help your business work smarter, serve customers better and grow with confidence.",
  alternates: { canonical: "/" },
  openGraph: { type: "website", siteName: "VS Works", title: "VS Works | Websites, Apps & Technical Support", description: "Websites, apps and technical expertise that help your business work smarter, serve customers better and grow with confidence.", url: "/", images: [{ url: "/opengraph-image.jpg", width: 1200, height: 630, alt: "VS Works — Digital studio for ambitious businesses" }] },
  twitter: { card: "summary_large_image", title: "VS Works | Websites, Apps & Technical Support", description: "Websites, apps and technical expertise that help your business work smarter, serve customers better and grow with confidence.", images: ["/opengraph-image.jpg"] },
};

export default function HomePage() {
  return (
    <main id="main" className="bg-transparent text-foreground">
      <Hero />
      <FeaturedWorks />
      <ServicesGrid />
      <TechStack />
      <Approach />
      <CTA />
    </main>
  );
}
