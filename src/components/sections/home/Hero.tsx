import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import Container from "@/components/layout/Container";
import FadeIn from "@/components/animations/FadeIn";
import ContactForm from "@/components/sections/hire/ContactForm";

const trustPoints = ["Clear pricing", "Direct communication", "Built around your goals"];

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#080808] pb-16 pt-28 sm:pb-20 sm:pt-36 lg:flex lg:min-h-[calc(100svh-5rem)] lg:items-center">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-48 top-0 -z-10 size-[34rem] rounded-full bg-[#f40009]/[0.11] blur-[150px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/4 -z-10 size-[26rem] rounded-full bg-[#f40009]/[0.06] blur-[140px]"
      />

      <Container className="relative">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.82fr] lg:gap-16">
          <div className="max-w-3xl">
            <FadeIn>
              <p className="mb-7 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-zinc-400 sm:text-sm">
                <span className="size-2 rounded-full bg-[#f40009]" />
                Digital studio for ambitious businesses
              </p>
            </FadeIn>

            <FadeIn delay={0.08}>
              <h1 className="text-[clamp(2.7rem,6vw,5rem)] font-bold leading-[0.98] tracking-[-0.065em] text-white">
                Built for your
                <br />
                <span className="text-[#f40009]">business.</span>
              </h1>
            </FadeIn>

            <FadeIn delay={0.16}>
              <p className="mt-7 max-w-xl text-base leading-7 text-zinc-400 sm:text-lg sm:leading-8">
                Websites, apps and technical expertise that help your business
                work smarter, serve customers better and grow with confidence.
              </p>
            </FadeIn>

            <FadeIn delay={0.24}>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/works"
                  className="group inline-flex min-h-12 items-center gap-3 rounded-lg bg-[#f40009] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#d90008] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f40009]"
                >
                  See what we build
                  <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex min-h-12 items-center gap-2 rounded-lg border border-white/15 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-white/35 hover:bg-white/[0.05]"
                >
                  Explore services
                </Link>
              </div>
            </FadeIn>

            <FadeIn delay={0.32}>
              <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3 border-t border-white/10 pt-6 text-xs font-medium text-zinc-400 sm:text-sm">
                {trustPoints.map((point) => (
                  <li key={point} className="inline-flex items-center gap-2">
                    <Check className="size-4 text-[#f40009]" aria-hidden="true" />
                    {point}
                  </li>
                ))}
              </ul>
            </FadeIn>
          </div>

          <FadeIn delay={0.12} className="w-full">
            <ContactForm variant="hero" />
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}
