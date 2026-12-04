import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface ProjectCardProps {
  title: string;
  description: string;
  category: string;
  year: string;
  slug: string;
  image: string;
  imageAlt: string;
}

export default function ProjectCard({
  title,
  description,
  category,
  year,
  slug,
  image,
  imageAlt,
}: ProjectCardProps) {
  return (
    <Link
      href={`/works/${slug}`}
      aria-label={`View the ${title} case study`}
      className="group block h-full overflow-hidden rounded-2xl border border-white/10 bg-[#141414] transition duration-300 hover:-translate-y-1 hover:border-[#f40009]/40 hover:bg-[#191919] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f40009]"
    >
      <div className="relative aspect-16/8 overflow-hidden bg-[#111111]">
        <Image
          src={image}
          alt={imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          unoptimized
          className="object-cover transition duration-700 ease-out group-hover:scale-[1.025]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
        <div className="absolute left-5 top-5">
          <span className="rounded-full border border-white/15 bg-black/50 px-3.5 py-1.5 text-[10px] font-medium uppercase tracking-[0.2em] text-zinc-200 backdrop-blur-md">
            {category}
          </span>
        </div>
      </div>

      <div className="p-6 sm:p-8">
        <div className="flex items-center justify-between gap-4 text-xs text-zinc-500">
          <span>{year}</span>
          <span className="inline-flex items-center gap-2 transition-colors group-hover:text-[#f40009]">
            View case study
            <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>

        <div className="mt-5">
          <h3 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            {title}
          </h3>
          <p className="mt-3 max-w-xl text-sm leading-7 text-zinc-400 sm:text-base">
            {description}
          </p>
        </div>
      </div>
    </Link>
  );
}
