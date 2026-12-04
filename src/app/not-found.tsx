
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Radio } from "lucide-react";
import Container from "@/components/layout/Container";

export default function NotFound() {
  return (
    <main
      id="main"
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-[#080606] py-28 text-white"
    >
      {/* Atmospheric background */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_45%,rgba(244,0,9,0.16),transparent_55%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_50%,#080606_100%)]" />
        <div className="absolute inset-0 opacity-[0.12] bg-[url('data:image/svg+xml,%3Csvg viewBox=%270 0 180 180%27 xmlns=%27http://www.w3.org/2000/svg%27%3E%3Cfilter id=%27n%27%3E%3CfeTurbulence type=%27fractalNoise%27 baseFrequency=%27.9%27 numOctaves=%273%27 stitchTiles=%27stitch%27/%3E%3C/filter%3E%3Crect width=%27100%25%27 height=%27100%25%27 filter=%27url(%23n)%27 opacity=%27.5%27/%3E%3C/svg%3E')]" />
      </div>

      {/* Red atmospheric lights */}
      <div className="pointer-events-none absolute -left-40 top-1/4 -z-10 size-96 rounded-full bg-[#f40009]/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 -z-10 size-96 rounded-full bg-[#f40009]/10 blur-[120px]" />

      <Container>
        <div className="relative mx-auto max-w-4xl text-center">

          {/* Status */}
          <div className="inline-flex items-center gap-2 rounded-full border border-[#f40009]/30 bg-[#f40009]/10 px-4 py-2">
            <span className="size-1.5 animate-pulse rounded-full bg-[#f40009] shadow-[0_0_12px_#f40009]" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-red-400">
              Signal lost · Unknown dimension
            </span>
          </div>

          {/* 404 */}
          <div className="relative mt-8">
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <div className="size-64 rounded-full bg-[#f40009]/15 blur-[90px] sm:size-96" />
            </div>

            <h1
              aria-label="404"
              className="relative select-none text-[clamp(8rem,25vw,19rem)] font-black leading-[0.8] tracking-[-0.09em] text-transparent [-webkit-text-stroke:2px_#f40009] drop-shadow-[0_0_25px_rgba(244,0,9,0.45)]"
            >
              404
            </h1>

            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <span className="animate-pulse text-[clamp(8rem,25vw,19rem)] font-black leading-[0.8] tracking-[-0.09em] text-[#f40009]/10 blur-xl">
                404
              </span>
            </div>
          </div>

          {/* Message */}
          <div className="relative mt-12">
            <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#f40009]">
              Welcome to the Upside Down
            </p>

            <h2 className="mt-5 text-3xl font-semibold tracking-tight text-white sm:text-5xl">
              This page has
              <span className="block mt-2 text-[#f40009] [text-shadow:0_0_25px_rgba(244,0,9,0.45)]">
                disappeared.
              </span>
            </h2>

            <p className="mx-auto mt-6 max-w-lg text-sm leading-7 text-zinc-400 sm:text-base">
              Looks like you've crossed into the wrong dimension.
              The page you're looking for is missing, lost, or
              never existed in this world.
            </p>
          </div>

          {/* Actions */}
          <div className="relative mt-10 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/"
              className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#f40009] px-7 py-3 text-sm font-semibold text-white shadow-[0_0_25px_rgba(244,0,9,0.2)] transition hover:bg-[#d90008] hover:shadow-[0_0_35px_rgba(244,0,9,0.4)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f40009]"
            >
              <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" />
              Escape to homepage
            </Link>

            <Link
              href="/works"
              className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/[0.03] px-7 py-3 text-sm font-medium text-white transition hover:border-[#f40009]/50 hover:bg-[#f40009]/5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Explore our work
              <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
          </div>

          {/* Footer signal */}
          <div className="mt-20 flex items-center justify-center gap-3">
            <div className="h-px w-10 bg-white/10" />
            <Radio className="size-3.5 text-[#f40009]/70" />
            <span className="text-[9px] font-medium uppercase tracking-[0.3em] text-zinc-600">
              VS Works · Transmission interrupted
            </span>
            <div className="h-px w-10 bg-white/10" />
          </div>
        </div>
      </Container>
    </main>
  );
}
