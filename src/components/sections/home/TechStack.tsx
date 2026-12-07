
import Image from "next/image";
import Container from "@/components/layout/Container";
import FadeIn from "@/components/animations/FadeIn";

const stack = [
  { name: "HTML", icon: "html5-original" },
  { name: "CSS", icon: "css-original" },
  { name: "Tailwind CSS", icon: "tailwindcss-original" },
  { name: "JavaScript", icon: "javascript-original" },
  { name: "WordPress", icon: "wordpress-plain" },
  { name: "WooCommerce", icon: "woocommerce-plain" },
  { name: "PHP", icon: "php-original" },
  { name: "MySQL", icon: "mysql-original" },
  { name: "Git", icon: "git-original" },
  { name: "Node.js", icon: "nodejs-original" },
  { name: "React", icon: "react-original" },
  { name: "Express", icon: "express-original" },
  { name: "MongoDB", icon: "mongodb-original" },
  { name: "Vercel", icon: "vercel-original" },
  { name: "TypeScript", icon: "typescript-original" },
  { name: "Next.js", icon: "nextjs-original" },
  { name: "PostgreSQL", icon: "postgresql-plain" },
  { name: "Docker", icon: "docker-plain" },
];

export default function TechStack() {
  return (
    <section
      className="border-y border-white/10 bg-[#0d0d0d] py-20 sm:py-28"
      aria-labelledby="technology-heading"
    >
      <Container>
        <FadeIn>
          <div className="mb-10 max-w-2xl sm:mb-14">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#f40009]">
              Technologies We Use
            </p>

            <h2
              id="technology-heading"
              className="mt-4 text-3xl font-bold leading-tight tracking-tight text-white sm:text-5xl"
            >
              The right tools to build better solutions.
            </h2>

            <p className="mt-5 max-w-xl text-sm leading-7 text-zinc-400 sm:text-base">
              We work with trusted technologies to create websites,
              applications and digital solutions tailored to your business.
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {stack.map((item, index) => (
            <FadeIn key={item.name} delay={index * 0.035}>
              <div className="group flex min-h-[105px] items-center gap-3 rounded-xl border border-white/10 bg-[#141414] px-4 py-5 transition duration-300 hover:border-[#f40009]/40 hover:bg-[#191919] sm:flex-col sm:justify-center sm:gap-3 sm:px-3">
                <Image
                  src={`https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${item.icon.split("-")[0]}/${item.icon}.svg`}
                  alt=""
                  width={32}
                  height={32}
                  loading="lazy"
                  unoptimized
                  className="size-8 shrink-0 object-contain transition duration-300 group-hover:scale-110"
                />

                <span className="text-sm font-medium text-zinc-300 transition group-hover:text-white">
                  {item.name}
                </span>
              </div>
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  );
}
