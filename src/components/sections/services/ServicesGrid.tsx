
import Container from "@/components/layout/Container";
import { services } from "@/data/services";
import ServiceCard from "./ServiceCard";

export default function ServicesGrid() {
  return (
    <section
      id="offerings"
      className="scroll-mt-28 border-y border-white/10 bg-[#0d0d0d] py-20 sm:py-28"
      aria-labelledby="offerings-heading"
    >
      <Container>
        <div className="mb-10 flex flex-col gap-4 sm:mb-14 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#f40009]">
              Capabilities
            </p>
            <h2
              id="offerings-heading"
              className="mt-4 text-3xl font-bold leading-tight tracking-tight text-white sm:text-5xl"
            >
              Ways we can help
            </h2>
          </div>
          <p className="max-w-lg text-sm leading-6 text-zinc-500">
            Bring a defined brief, a rough sketch, or just the problem you want to solve.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <ServiceCard
              key={service.title}
              number={String(index + 1).padStart(2, "0")}
              {...service}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
