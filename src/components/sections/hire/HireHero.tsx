import Image from "next/image";
import Container from "@/components/layout/Container";

export default function HireHero() {
  return (
    <section className="relative overflow-hidden pb-16 pt-32 sm:pb-20 sm:pt-40">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_78%_20%,rgba(244,0,9,0.1),transparent_42%),radial-gradient(ellipse_at_20%_10%,rgba(244,0,9,0.055),transparent_42%)]" />
      <Container>
        <div className="relative z-10 grid items-center gap-8 lg:grid-cols-[1fr_280px]">
          <div className="max-w-5xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#f40009]">
              Let’s talk business
            </p>
            <h1 className="mt-6 text-[clamp(3rem,7.2vw,6rem)] font-semibold leading-[1.02] tracking-[-0.06em] text-white">
              Tell us what your business needs.
            </h1>
            <p className="mt-8 max-w-3xl text-base leading-8 text-zinc-400 sm:text-lg">
              Tell us about your website, app, or technical challenge. We’ll
              listen, ask the right questions, and help you figure out a
              practical next step.
            </p>
          </div>
          <div className="relative hidden aspect-square w-full lg:block">
            <Image
              src="/visuals/research-orbit.svg"
              alt=""
              fill
              sizes="280px"
              className="object-contain"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
