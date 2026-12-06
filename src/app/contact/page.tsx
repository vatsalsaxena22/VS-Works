import ContactHero from "@/components/sections/contact/ContactHero";
import ContactForm from "@/components/sections/contact/ContactForm";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Start a project",
  description:
    "Tell VS Works about your website, app, or technical support needs.",
  alternates: { canonical: "/contact" },
  openGraph: { siteName: "VS Works", title: "Start a Project | VS Works", description: "Tell VS Works about your website, app, or technical support needs.", url: "/contact", images: [{ url: "/opengraph-image.jpg", width: 1200, height: 630, alt: "Start a project with VS Works" }] },
  twitter: { card: "summary_large_image", title: "Start a Project | VS Works", description: "Tell VS Works about your website, app, or technical support needs." },
};

export default function contactPage() {
  return (
    <main id="main" className="bg-transparent text-foreground">
      <ContactHero />
      <ContactForm />
    </main>
  );
}
