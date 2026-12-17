import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Mail, Phone } from "lucide-react";

const phoneNumber = "+919956304705";
const whatsappNumber = "919956304705";
const email = "vatsalsaxena22@gmail.com";

const navLinks = [
  { name: "Our Works", href: "/works" },
  { name: "Our Services", href: "/services" },
  { name: "About Us", href: "/about" },
  { name: "Contact Us", href: "/contact" },
];

function WhatsAppIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M20.52 3.48A11.8 11.8 0 0 0 12.12 0C5.58 0 .25 5.33.25 11.88c0 2.1.55 4.15 1.6 5.96L.15 24l6.31-1.65a11.9 11.9 0 0 0 5.66 1.44h.01c6.54 0 11.87-5.33 11.87-11.88 0-3.17-1.23-6.15-3.48-8.43ZM12.13 21.8a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.75.98 1-3.65-.24-.38a9.88 9.88 0 1 1 8.39 4.64Zm5.42-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.46-.89-.8-1.49-1.78-1.67-2.08-.17-.3-.02-.46.13-.61.14-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.3 1.27.49 1.7.62.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.42.25-.7.25-1.3.17-1.42-.07-.13-.27-.2-.57-.35Z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="size-4"
      aria-hidden="true"
    >
      <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM8.01 18.45H5.04V9h2.97v9.45ZM6.52 7.71a1.72 1.72 0 1 1 0-3.44 1.72 1.72 0 0 1 0 3.44Zm12 10.74h-2.96v-4.6c0-1.1-.02-2.51-1.53-2.51-1.53 0-1.76 1.2-1.76 2.43v4.68H9.31V9h2.84v1.29h.04c.4-.75 1.36-1.53 2.8-1.53 3 0 3.53 1.97 3.53 4.54v5.15Z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      className="size-4"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r=".8" fill="currentColor" stroke="none" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="size-4"
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.24.77-.54v-2.1c-3.14.68-3.8-1.33-3.8-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 .1.76 2.16 3.38 1.64.1-.72.4-1.2.72-1.48-2.5-.28-5.13-1.25-5.13-5.56 0-1.23.44-2.24 1.16-3.03-.12-.28-.5-1.43.11-2.98 0 0 .95-.3 3.1 1.16a10.8 10.8 0 0 1 5.64 0c2.15-1.46 3.1-1.16 3.1-1.16.61 1.55.23 2.7.11 2.98.72.79 1.16 1.8 1.16 3.03 0 4.32-2.64 5.28-5.15 5.56.41.35.77 1.03.77 2.08v3.08c0 .3.2.65.78.54A11.25 11.25 0 0 0 12 .75Z"
      />
    </svg>
  );
}

export const socialLinks = [
  {
    name: "WhatsApp",
    href: `https://wa.me/${whatsappNumber}`,
    icon: WhatsAppIcon,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/vatsalsaxena/",
    icon: LinkedInIcon,
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/vatsal.saxena/",
    icon: InstagramIcon,
  },
  {
    name: "GitHub",
    href: "https://github.com/vatsalsaxena22",
    icon: GitHubIcon,
  },
];

export default function Footer() {
  return (
    <>
      <footer className="relative isolate overflow-hidden border-t border-white/10 bg-[#080808]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 top-0 -z-10 size-112 rounded-full bg-[#f40009]/[0.07] blur-[130px]"
        />

        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16 lg:px-10 lg:py-20">
          {/* Four columns */}
          <div className="grid grid-cols-1 gap-y-12 lg:grid-cols-4 lg:gap-10">
            {/* 1. Brand & Socials */}
            <div>
              <Link
                href="/"
                aria-label="VS Works home"
                className="group inline-flex flex-col items-start"
              >
                <div className="flex items-center gap-2.5">
                  <Image
                    src="/imgs/logo.png"
                    alt="VS Works"
                    width={120}
                    height={120}
                    className="size-12 rounded-md border border-white/10 object-cover sm:size-14"
                  />
                  <span className="text-2xl font-bold tracking-tight text-white transition sm:text-3xl">
                    VS Works
                  </span>
                </div>
                <span className="mt-2 text-[12px] font-medium uppercase tracking-[0.17em] text-zinc-500 sm:text-[10px]">
                  Research & Development
                </span>
              </Link>

              <p className="mt-5 max-w-xs  leading-6 text-zinc-400 sm:text-sm">
                Building digital experiences and technology that move businesses
                forward.
              </p>

              <div className="mt-6 flex items-center gap-2">
                {socialLinks.map(({ name, href, icon: Icon }) => (
                  <a
                    key={name}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={name}
                    title={name}
                    className="flex size-9 items-center justify-center rounded-lg border border-white/10 text-zinc-400 transition hover:border-[#f40009]/50 hover:bg-[#f40009]/10 hover:text-white"
                  >
                    <Icon />
                  </a>
                ))}
              </div>
            </div>

            {/* 2. Explore */}
            <div className="col-span-2 lg:col-span-1">
              <h3 className="mb-6 text-[12px] font-semibold uppercase tracking-[0.16em] text-white">
                Explore
              </h3>
              <nav
                aria-label="Footer navigation"
                className="flex flex-col gap-4"
              >
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="w-fit text-sm text-zinc-400 transition hover:translate-x-1 hover:text-white"
                  >
                    {link.name}
                  </Link>
                ))}
              </nav>
            </div>

            {/* 3. Get in touch */}
            <div className="col-span-2 lg:col-span-1">
              <h3 className="mb-6 text-[12px] font-semibold uppercase tracking-[0.16em] text-white">
                Get in touch
              </h3>
              <div className="flex flex-col gap-5">
                <a
                  href={`tel:${phoneNumber}`}
                  className="flex items-start gap-2.5  leading-5 text-zinc-400 transition hover:text-white sm:text-sm"
                >
                  <Phone className="mt-0.5 size-4 shrink-0 text-[#f40009]" />
                  <span className="break-all">{phoneNumber}</span>
                </a>
                <a
                  href={`mailto:${email}`}
                  className="flex items-start gap-2.5  leading-5 text-zinc-400 transition hover:text-white sm:text-sm"
                >
                  <Mail className="mt-0.5 size-4 shrink-0 text-[#f40009]" />
                  <span className="break-all">{email}</span>
                </a>
                <a
                  href={`https://wa.me/${whatsappNumber}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2.5  text-zinc-400 transition hover:text-white sm:text-sm"
                >
                  <WhatsAppIcon className="size-4 shrink-0 text-[#f40009]" />
                  Chat on WhatsApp
                </a>
              </div>
            </div>

            {/* 4. CTA */}
            <div className="col-span-2 rounded-2xl border border-white/10 bg-white/2.5 p-5 sm:p-6 lg:col-span-1 lg:border-0 lg:bg-transparent lg:p-0">
              <p className=" font-bold uppercase text-[12px] tracking-[0.16em] text-[#f40009]">
                Have something in mind?
              </p>

              <h3 className="mt-4 text-2xl font-semibold leading-tight tracking-[-0.045em] text-white sm:text-3xl">
                Let's build something great.
              </h3>

              <p className="mt-3 text-sm leading-6 text-zinc-400">
                Tell us about your idea. Let's find the right solution for your
                business.
              </p>

              <Link
                href="/contact"
                className="group mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#f40009] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#d90008] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f40009]"
              >
                Let's discuss
                <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-[12px] leading-5 text-zinc-500 sm:mt-16 sm:flex-row sm:items-center sm:justify-between sm:">
            <p>© {new Date().getFullYear()} VS Works. All rights reserved.</p>
            <p>Designed and Developed by <a href="https://vatsalsaxena22.github.io" target="_blank" rel="noreferrer" className="text-[#f40009] font-bold hover:text-white">Vatsal Saxena</a></p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp */}
      <a
        href={`https://wa.me/${whatsappNumber}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with VS Works on WhatsApp"
        title="Chat on WhatsApp"
        className="fixed bottom-5 right-5 z-50 flex size-13 items-center justify-center rounded-full bg-[#f40009] text-white shadow-[0_0_10px_#000] transition hover:scale-105 hover:bg-[#d90008] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f40009] sm:bottom-7 sm:right-7 sm:size-14"
      >
        <WhatsAppIcon className="size-6 sm:size-7" />
      </a>
    </>
  );
}
