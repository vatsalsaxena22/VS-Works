import Container from "@/components/layout/Container";

export default function AboutHero() {
  return (
    <section className="relative overflow-hidden pb-16 pt-32 sm:pb-20 sm:pt-40">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_78%_20%,rgba(244,0,9,0.1),transparent_40%),radial-gradient(ellipse_at_20%_10%,rgba(244,0,9,0.055),transparent_42%)]" />
      <Container>
        <div className="relative z-10 max-w-5xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#f40009]">
            About VS Works
          </p>
          <h1 className="mt-6 text-[clamp(3rem,7.2vw,6rem)] font-semibold leading-[1.02] tracking-[-0.06em] text-white">
            Practical technology.
            <span className="text-zinc-500"> Real business results.</span>
          </h1>
          <p className="mt-8 max-w-3xl text-base leading-8 text-zinc-400 sm:text-lg">
            We help business owners turn everyday challenges into better
            digital experiences—with clear advice, thoughtful development, and
            support that sticks around.
          </p>
        </div>
      </Container>
    </section>
  );
}
