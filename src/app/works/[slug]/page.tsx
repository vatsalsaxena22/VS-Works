import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ArrowUpRight, ExternalLink } from "lucide-react";
import Container from "@/components/layout/Container";
import { projects } from "@/data/projects";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) return { title: "Project not found" };

  return {
    title: project.title,
    description: project.description,
    alternates: { canonical: `/works/${project.slug}` },
    openGraph: {
      type: "website",
      siteName: "VS Works",
      title: `${project.title} | VS Works`,
      description: project.description,
      url: `/works/${project.slug}`,
      images: [
        {
          url: "/opengraph-image.jpg",
          width: 1200,
          height: 630,
          alt: `${project.title} — VS Works`,
        },
        { url: project.image, alt: project.imageAlt },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} | VS Works`,
      description: project.description,
      images: ["/opengraph-image.jpg"],
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) notFound();

  return (
    <main id="main" className="bg-transparent text-foreground">
      <section className="relative overflow-hidden py-10 sm:py-12 lg:py-14">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_78%_20%,rgba(244,0,9,0.07),transparent_42%)]" />

        <Container>
          <Link
            href="/works"
            className="group relative inline-flex items-center gap-2 text-sm text-zinc-500 transition hover:text-white"
          >
            <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" />
            All projects
          </Link>

          <div className="relative mt-12 grid items-start gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
            {/* Project preview */}
            <div className="space-y-5 lg:sticky lg:top-32">
              <div className="relative aspect-16/7.75 overflow-hidden rounded border border-white/10 bg-[#141414]">
                <a
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Image
                    src={project.image}
                    alt={project.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    unoptimized
                    priority
                    className="object-cover object-top transition-transform duration-700 hover:scale-[1.02]"
                  />
                </a>
              </div>

              <div className="flex items-center justify-between border-t border-white/10 pt-5">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.18em] text-zinc-600">
                    Project type
                  </p>
                  <p className="mt-2 text-sm font-medium text-white">
                    {project.category}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] uppercase tracking-[0.18em] text-zinc-600">
                    Completed
                  </p>
                  <p className="mt-2 text-sm font-medium text-white">
                    {project.year}
                  </p>
                </div>
              </div>
            </div>

            {/* Project information */}
            <div className="lg:sticky lg:top-32">
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full border border-[#f40009]/30 bg-[#f40009]/10 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#ff454c]">
                  {project.category}
                </span>
                <span className="text-xs text-zinc-500">{project.year}</span>
              </div>

              <h1 className="mt-7 text-[clamp(2.8rem,5.5vw,5rem)] font-semibold leading-[1.04] tracking-[-0.06em] text-white">
                {project.title}
              </h1>

              <p className="mt-6 max-w-xl text-base leading-8 text-zinc-400 sm:text-lg">
                {project.description}
              </p>

              <div className="mt-10 border-t border-white/10 pt-8">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#f40009]">
                  Project overview
                </p>
                <h2 className="mt-4 text-xl font-semibold text-white">
                  About the project
                </h2>
                <p className="mt-4 text-sm leading-8 text-zinc-400 sm:text-base">
                  {project.overview}
                </p>
              </div>

              <div className="mt-10 border-t border-white/10 pt-8">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-500">
                  Technologies used
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.stack.map((item) => (
                    <span
                      key={item}
                      className="rounded-lg border border-white/10 bg-white/3 px-3 py-2 text-xs text-zinc-300"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-5">
                <a
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-12 items-center gap-3 rounded-lg bg-[#f40009] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#d90008] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f40009]"
                >
                  Visit live website
                  <ExternalLink className="size-4 transition-transform group-hover:translate-x-0.5" />
                </a>
                <span className="text-xs text-zinc-600">
                  Live client project
                </span>
              </div>
            </div>
          </div>

          {/* Contact CTA */}
          <div className="mt-24 flex flex-col justify-between gap-6 border-t border-white/10 pt-10 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-xl font-semibold text-white sm:text-2xl">
                Have a similar project in mind?
              </h2>
              <p className="mt-2 text-sm text-zinc-500">
                Let's discuss how we can bring your ideas to life.
              </p>
            </div>

            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-white transition hover:text-[#f40009]"
            >
              Start a project
              <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
          </div>
        </Container>
      </section>
    </main>
  );
}
