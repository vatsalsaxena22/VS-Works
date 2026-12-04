
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Mail,
  Phone,
} from "lucide-react";

const phoneNumber = "+91XXXXXXXXXX";
const whatsappNumber = "91XXXXXXXXXX";
const email = "hello@vsworks.dev";

const navLinks = [
  { name: "Work", href: "/works" },
  { name: "Services", href: "/services" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/hire" },
];

function WhatsAppIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M20.52 3.48A11.8 11.8 0 0 0 12.12 0C5.58 0 .25 5.33.25 11.88c0 2.1.55 4.15 1.6 5.96L.15 24l6.31-1.65a11.9 11.9 0 0 0 5.66 1.44h.01c6.54 0 11.87-5.33 11.87-11.88 0-3.17-1.23-6.15-3.48-8.43ZM12.13 21.8a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.75.98 1-3.65-.24-.38a9.88 9.88 0 1 1 8.39 4.64Zm5.42-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.46-.89-.8-1.49-1.78-1.67-2.08-.17-.3-.02-.46.13-.61.14-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.3 1.27.49 1.7.62.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.42.25-.7.25-1.3.17-1.42-.07-.13-.27-.2-.57-.35Z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="size-4" aria-hidden="true">
      <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM8.01 18.45H5.04V9h2.97v9.45ZM6.52 7.71a1.72 1.72 0 1 1 0-3.44 1.72 1.72 0 0 1 0 3.44Zm12 10.74h-2.96v-4.6c0-1.1-.02-2.51-1.53-2.51-1.53 0-1.76 1.2-1.76 2.43v4.68H9.31V9h2.84v1.29h.04c.4-.75 1.36-1.53 2.8-1.53 3 0 3.53 1.97 3.53 4.54v5.15Z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="size-4" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r=".8" fill="currentColor" stroke="none" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="size-4" aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.24.77-.54v-2.1c-3.14.68-3.8-1.33-3.8-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 .1.76 2.16 3.38 1.64.1-.72.4-1.2.72-1.48-2.5-.28-5.13-1.25-5.13-5.56 0-1.23.44-2.24 1.16-3.03-.12-.28-.5-1.43.11-2.98 0 0 .95-.3 3.1 1.16a10.8 10.8 0 0 1 5.64 0c2.15-1.46 3.1-1.16 3.1-1.16.61 1.55.23 2.7.11 2.98.72.79 1.16 1.8 1.16 3.03 0 4.32-2.64 5.28-5.15 5.56.41.35.77 1.03.77 2.08v3.08c0 .3.2.65.78.54A11.25 11.25 0 0 0 12 .75Z"
      />
    </svg>
  );
}

const socialLinks = [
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
      <footer className="relative overflow-hidden border-t border-white/8 bg-background">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 md:py-20 lg:px-10">
          <div className="grid gap-14 border-b border-white/8 pb-14 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <Link href="/" className="inline-flex flex-col items-start">
                <Image
                  src="/imgs/logo.png"
                  alt="VS Works"
                  width={120}
                  height={120}
                  className="size-16 rounded object-cover sm:size-20"
                />
                <span className="mt-3 text-[10px] font-medium uppercase tracking-[0.18em] text-zinc-500">
                  Research & Development
                </span>
              </Link>

              <h2 className="mt-8 max-w-xl text-3xl font-semibold leading-tight tracking-[-0.04em] text-white sm:text-4xl md:text-5xl">
                Have a business challenge?{" "}
                <span className="text-zinc-500">Let's solve it.</span>
              </h2>

              <Link
                href="/hire"
                className="group mt-7 inline-flex min-h-12 items-center gap-3 rounded-lg bg-[#f40009] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#d90008] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f40009]"
              >
                Talk through an idea
                <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>

            <div className="grid gap-10 sm:grid-cols-2 lg:justify-items-end">
              <div className="w-full lg:max-w-44">
                <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-500">
                  Explore
                </p>
                <nav aria-label="Footer navigation" className="flex flex-col gap-4">
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="w-fit text-sm text-zinc-400 transition hover:text-white"
                    >
                      {link.name}
                    </Link>
                  ))}
                </nav>
              </div>

              <div className="w-full lg:max-w-52">
                <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-500">
                  Get in touch
                </p>
                <div className="flex flex-col gap-4">
                  <a
                    href={`tel:${phoneNumber}`}
                    className="flex items-center gap-3 text-sm text-zinc-400 transition hover:text-white"
                  >
                    <Phone className="size-4 text-[#f40009]" />
                    {phoneNumber}
                  </a>
                  <a
                    href={`mailto:${email}`}
                    className="flex items-center gap-3 text-sm text-zinc-400 transition hover:text-white"
                  >
                    <Mail className="size-4 text-[#f40009]" />
                    {email}
                  </a>
                  <a
                    href={`https://wa.me/${whatsappNumber}`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-3 text-sm text-zinc-400 transition hover:text-white"
                  >
                    <WhatsAppIcon className="size-4 text-[#f40009]" />
                    Chat on WhatsApp
                  </a>
                </div>

                <div className="mt-8">
                  <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-500">
                    Follow us
                  </p>
                  <div className="flex items-center gap-2">
                    {socialLinks.map(({ name, href, icon: Icon }) => (
                      <a
                        key={name}
                        href={href}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={name}
                        title={name}
                        className="flex size-10 items-center justify-center rounded-lg border border-white/10 text-zinc-400 transition hover:border-[#f40009]/50 hover:bg-[#f40009]/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f40009]"
                      >
                        <Icon className="size-4" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-4 pt-7 text-xs text-zinc-600 sm:flex-row sm:items-center sm:justify-between">
            <p>© {new Date().getFullYear()} VS Works. All rights reserved.</p>
            <p>Web Development · App Development · Technical Consultancy</p>
          </div>
        </div>
      </footer>

      <a
        href={`https://wa.me/${whatsappNumber}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with VS Works on WhatsApp"
        title="Chat on WhatsApp"
        className="fixed bottom-5 right-5 z-50 flex size-14 items-center justify-center rounded-full bg-[#f40009] text-white transition hover:scale-105 hover:bg-[#d90008] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f40009] sm:bottom-7 sm:right-7"
      >
        <WhatsAppIcon className="size-7" />
      </a>
    </>
  );
}
