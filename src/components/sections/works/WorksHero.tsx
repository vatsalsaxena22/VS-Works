
import Image from "next/image";
import Container from "@/components/layout/Container";

export default function WorksHero() {
  return (
    <section className="relative overflow-hidden pb-16 pt-32 sm:pb-20 sm:pt-40">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_78%_20%,rgba(244,0,9,0.1),transparent_42%),radial-gradient(ellipse_at_20%_10%,rgba(244,0,9,0.055),transparent_42%)]" />
      <Container>
        <div className="relative z-10 grid items-center gap-8 lg:grid-cols-[1fr_360px] lg:gap-10">
          <div className="max-w-4xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#f40009]">
              Client Work & Projects
            </p>
            <h1 className="mt-6 text-[clamp(2.75rem,6vw,5.2rem)] font-semibold leading-[1.04] tracking-[-0.06em] text-white">
              Real projects. Real businesses.{" "}
              <span className="text-zinc-500">Built to perform.</span>
            </h1>
            <p className="mt-7 max-w-3xl text-base leading-8 text-zinc-400 sm:text-lg">
              Explore websites, web applications, and digital solutions we've
              developed for real clients and businesses - built to solve
              practical challenges, support growth, and deliver results.
            </p>
          </div>
          <div className="relative hidden aspect-square w-full lg:block">
            <Image
              src="/visuals/works-portfolio.svg"
              alt=""
              fill
              sizes="360px"
              className="object-contain"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
