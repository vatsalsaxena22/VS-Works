import ServicesHero from "@/components/sections/services/ServicesHero";
import ServicesGrid from "@/components/sections/services/ServicesGrid";
import Approach from "@/components/sections/home/Approach";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore web development, app development, technical support, and technical consultancy for your business.",
  alternates: { canonical: "/services" },
  openGraph: { siteName: "VS Works", title: "Web, App & Technical Services | VS Works", description: "Explore web development, app development, technical support, and technical consultancy for your business.", url: "/services", images: [{ url: "/opengraph-image.jpg", width: 1200, height: 630, alt: "VS Works services" }] },
  twitter: { card: "summary_large_image", title: "Web, App & Technical Services | VS Works", description: "Explore web development, app development, technical support, and technical consultancy for your business." },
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
