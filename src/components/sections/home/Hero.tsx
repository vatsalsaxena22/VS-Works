
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import Container from "@/components/layout/Container";
import FadeIn from "@/components/animations/FadeIn";
import ContactForm from "@/components/sections/contact/ContactForm";

const trustPoints = ["Clear pricing", "Direct communication", "Built around your goals"];

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#080808] pb-16 pt-24 sm:pb-20 sm:pt-32 lg:flex lg:min-h-[calc(100svh-5rem)] lg:items-center lg:py-30">
      <div aria-hidden="true" className="pointer-events-none absolute -left-40 top-0 -z-10 size-112 rounded-full bg-[#f40009]/12 blur-[130px] sm:size-136" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 top-1/3 -z-10 size-96 rounded-full bg-[#f40009]/[0.07] blur-[130px]" />

      <Container className="relative">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.82fr] lg:gap-16">

          <div className="max-w-3xl">
            <FadeIn>
              <p className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/4 px-3.5 py-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-zinc-300 sm:mb-8 sm:text-xs">
                <span className="size-2 rounded-full bg-[#f40009] shadow-[0_0_12px_#f40009]" />
                Digital studio for ambitious businesses
              </p>
            </FadeIn>

            <FadeIn delay={0.08}>
              <h1 className="max-w-2xl text-[clamp(3.5rem,13vw,5rem)] font-bold leading-[0.94] tracking-[-0.075em] text-white sm:text-6xl sm:leading-[0.98] lg:text-[clamp(4rem,6vw,5.5rem)]">
                Built for your
                <br />
                <span className="text-[#f40009]">business.</span>
              </h1>
            </FadeIn>

            <FadeIn delay={0.16}>
              <p className="mt-6 max-w-lg text-[15px] leading-7 text-zinc-400 sm:mt-7 sm:text-lg sm:leading-8">
                Websites, apps and technical expertise that help your business
                work smarter, serve customers better and grow with confidence.
              </p>
            </FadeIn>

            <FadeIn delay={0.24}>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
                <Link
                  href="/works"
                  className="group inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-xl bg-[#f40009] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#d90008] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f40009] sm:w-auto"
                >
                  See what we build
                  <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-xl border border-white/15 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-white/35 hover:bg-white/5 sm:w-auto"
                >
                  Explore services
                </Link>
              </div>
            </FadeIn>

            <FadeIn delay={0.32}>
              <ul className="mt-8 grid grid-cols-1 gap-3 border-t border-white/10 pt-6 text-xs font-medium text-zinc-400 min-[400px]:grid-cols-2 sm:flex sm:flex-wrap sm:gap-x-6">
                {trustPoints.map((point) => (
                  <li key={point} className="inline-flex items-center gap-2">
                    <Check className="size-4 shrink-0 text-[#f40009]" aria-hidden="true" />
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
