import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, type LucideIcon } from "lucide-react";

interface ServiceCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  image: string;
  imageAlt: string;
}

export default function ServiceCard({
  title,
  description,
  icon: Icon,
  image,
  imageAlt,
}: ServiceCardProps) {
  return (
    <Link
      href="/contact#project-form"
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#141414] transition duration-300 hover:-translate-y-1 hover:border-[#f40009]/40 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f40009]"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-[#1c1c1c]">
        <Image
          src={image}
          alt={imageAlt}
          fill
          unoptimized
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition duration-700 group-hover:scale-105"
        />

        <span className="absolute bottom-5 left-6 flex size-11 items-center justify-center rounded-xl border border-white/15 bg-black/80 text-[#ff333b] backdrop-blur-md">
          <Icon className="size-5" aria-hidden="true" />
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <h3 className="text-xl font-semibold tracking-tight text-white">
          {title}
        </h3>

        <p className="mt-3 flex-1 text-sm leading-7 text-zinc-400">
          {description}
        </p>

        <span className="mt-7 inline-flex w-fit items-center gap-2 text-xs font-semibold text-zinc-300 transition group-hover:text-[#f40009]">
          Discuss this service
          <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
        </span>
      </div>
    </Link>
  );
}
