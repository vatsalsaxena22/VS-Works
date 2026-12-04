
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Container from "@/components/layout/Container";
import FadeIn from "@/components/animations/FadeIn";
import { services } from "@/data/services";

export default function ServicesPreview() {
  return (
    <section
      className="border-y border-white/10 bg-[#0d0d0d] py-20 sm:py-28"
      aria-labelledby="services-heading"
    >
      <Container>
        <FadeIn>
          <div className="mb-10 flex flex-col justify-between gap-6 sm:mb-14 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#f40009]">
                Our Services
              </p>

              <h2
                id="services-heading"
                className="mt-4 text-3xl font-bold leading-tight tracking-tight text-white sm:text-5xl"
              >
                Everything your business needs to grow digitally.
              </h2>

              <p className="mt-5 max-w-xl text-sm leading-7 text-zinc-400 sm:text-base">
                Whether you&apos;re starting a business or improving an existing
                one, we provide the technology and support to move you forward.
              </p>
            </div>

            <Link
              href="/services"
              className="group inline-flex w-fit shrink-0 items-center gap-2 text-sm font-semibold text-white transition hover:text-[#f40009]"
            >
              Explore all services
              <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </FadeIn>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map(({ title, description, icon: Icon }, index) => (
            <FadeIn key={title} delay={index * 0.07}>
              <Link
                href="/services#offerings"
                className="group flex h-full min-h-[245px] flex-col rounded-xl border border-white/10 bg-[#141414] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#f40009]/50 hover:bg-[#191919] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f40009]"
              >
                <div className="flex items-center justify-between">
                  <div className="flex size-11 items-center justify-center rounded-lg bg-[#f40009]/10 text-[#f40009] transition group-hover:bg-[#f40009] group-hover:text-white">
                    <Icon size={21} strokeWidth={1.8} />
                  </div>

                  <span className="text-xs font-medium tracking-widest text-zinc-600">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <div className="mt-auto pt-10">
                  <h3 className="text-lg font-semibold text-white">
                    {title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-zinc-400">
                    {description}
                  </p>
                </div>

                <div className="mt-5 flex justify-end">
                  <ArrowUpRight className="size-4 text-zinc-600 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#f40009]" />
                </div>
              </Link>
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  );
}
