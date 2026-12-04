
import Link from "next/link";
import {
  ArrowUpRight,
  MessageSquare,
  ClipboardList,
  Code2,
  Rocket,
} from "lucide-react";
import Container from "@/components/layout/Container";
import FadeIn from "@/components/animations/FadeIn";

const process = [
  {
    number: "01",
    title: "Understand",
    description:
      "We learn about your business, your goals and the challenges you want to solve.",
    icon: MessageSquare,
  },
  {
    number: "02",
    title: "Plan",
    description:
      "We create a clear plan, recommend the right solutions and define the project scope.",
    icon: ClipboardList,
  },
  {
    number: "03",
    title: "Build",
    description:
      "Our team turns the plan into reality with thoughtful design and reliable development.",
    icon: Code2,
  },
  {
    number: "04",
    title: "Deliver",
    description:
      "We launch your solution, test everything and provide support when you need it.",
    icon: Rocket,
  },
];

export default function ProcessPreview() {
  return (
    <section
      className="bg-[#080808] py-20 sm:py-28"
      aria-labelledby="process-heading"
    >
      <Container>
        <FadeIn>
          <div className="mb-10 flex flex-col justify-between gap-6 sm:mb-14 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#f40009]">
                How We Work
              </p>

              <h2
                id="process-heading"
                className="mt-4 text-3xl font-bold leading-tight tracking-tight text-white sm:text-5xl"
              >
                From your idea to the finished product.
              </h2>

              <p className="mt-5 max-w-xl text-sm leading-7 text-zinc-400 sm:text-base">
                A straightforward process that keeps you informed,
                involved and confident at every step.
              </p>
            </div>

            <Link
              href="/services#process"
              className="group inline-flex w-fit shrink-0 items-center gap-2 text-sm font-semibold text-white transition hover:text-[#f40009]"
            >
              Learn about our process
              <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </FadeIn>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {process.map(({ number, title, description, icon: Icon }, index) => (
            <FadeIn key={number} delay={index * 0.07}>
              <div className="group h-full rounded-xl border border-white/10 bg-[#141414] p-6 transition duration-300 hover:border-[#f40009]/40 hover:bg-[#191919]">
                <div className="flex items-center justify-between">
                  <div className="flex size-11 items-center justify-center rounded-lg bg-[#f40009]/10 text-[#f40009]">
                    <Icon size={21} strokeWidth={1.8} />
                  </div>

                  <span className="text-xs font-medium tracking-widest text-zinc-600">
                    {number}
                  </span>
                </div>

                <h3 className="mt-9 text-xl font-semibold text-white">
                  {title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-zinc-400">
                  {description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  );
}
