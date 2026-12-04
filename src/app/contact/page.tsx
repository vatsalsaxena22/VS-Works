import ContactHero from "@/components/sections/contact/ContactHero";
import ContactForm from "@/components/sections/contact/ContactForm";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Start a project",
  description:
    "Tell VS Works about your website, app, or technical support needs.",
};

export default function contactPage() {
  return (
    <main id="main" className="bg-transparent text-foreground">
      <ContactHero />
      <ContactForm />
    </main>
  );
}
