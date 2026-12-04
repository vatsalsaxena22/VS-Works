"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

const navItems = [
  { name: "Home", href: "/" },
  { name: "Work", href: "/works" },
  { name: "Services", href: "/services" },
  { name: "About", href: "/about" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const sidebarRef = useRef<HTMLElement>(null);

  const closeMenu = useCallback(() => {
    setMenuOpen(false);
    menuButtonRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeMenu();
        return;
      }

      if (event.key !== "Tab" || !sidebarRef.current) return;

      const focusable = sidebarRef.current.querySelectorAll<HTMLElement>(
        'a[href]:not([tabindex="-1"]), button:not([disabled]):not([tabindex="-1"])',
      );

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen, closeMenu]);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.07] bg-[#080808]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-19 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
        {/* Brand */}
        <Link
          href="/"
          aria-label="VS Works home"
          onClick={closeMenu}
          className="group flex shrink-0 items-center gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f40009]"
        >
          <Image
            src="/imgs/logo.png"
            alt=""
            width={42}
            height={42}
            priority
            className="rounded-sm object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <span className="text-xl font-extrabold uppercase leading-none tracking-[-0.065em] text-white sm:text-2xl">
            VS Works
          </span>
        </Link>

        {/* Desktop navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-1 md:flex"
        >
          {navItems.map((item) => {
            const active = isActive(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`relative rounded-lg px-4 py-2.5 text-[13px] font-medium transition-colors duration-200 ${
                  active ? "text-white" : "text-zinc-500 hover:text-white"
                }`}
              >
                {item.name}
                {active && (
                  <span className="absolute bottom-0 left-1/2 h-[2px] w-4 -translate-x-1/2 rounded-full bg-[#f40009] shadow-[0_0_10px_rgba(244,0,9,0.6)]" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:block">
          <Link
            href="/contact"
            className="group inline-flex min-h-10 items-center gap-3 rounded-lg bg-[#f40009] px-5 py-2.5 text-[13px] font-semibold text-white transition-all duration-300 hover:bg-[#d90008] hover:shadow-[0_0_25px_rgba(244,0,9,0.2)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f40009]"
          >
            Let's talk
            <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          ref={menuButtonRef}
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
          className="inline-flex size-10 items-center justify-center rounded-lg border border-white/10 text-white transition hover:border-[#f40009]/50 hover:bg-white/[0.04] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white md:hidden"
        >
          {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {/* Mobile navigation */}
      <div
        className={`fixed inset-0 top-19 z-50 md:hidden ${
          menuOpen ? "visible" : "invisible pointer-events-none"
        }`}
      >
        <button
          type="button"
          aria-label="Close navigation menu"
          tabIndex={menuOpen ? 0 : -1}
          onClick={closeMenu}
          className={`absolute inset-0 bg-black/70 backdrop-blur-sm transition-opacity duration-300 ${
            menuOpen ? "opacity-100" : "opacity-0"
          }`}
        />

        <aside
          ref={sidebarRef}
          id="mobile-navigation"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          aria-hidden={!menuOpen}
          inert={!menuOpen}
          className={`absolute right-0 top-0 flex h-[calc(100dvh-76px)] w-full max-w-sm flex-col border-l border-white/10 bg-[#0b0b0b] p-6 shadow-2xl shadow-black/50 transition-transform duration-300 ease-out ${
            menuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between border-b border-white/10 pb-5">
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-zinc-500">
              Navigation
            </span>

            <button
              ref={closeButtonRef}
              type="button"
              aria-label="Close menu"
              tabIndex={menuOpen ? 0 : -1}
              onClick={closeMenu}
              className="flex size-10 items-center justify-center rounded-lg border border-white/10 text-zinc-400 transition hover:border-white/25 hover:text-white focus-visible:outline-2 focus-visible:outline-white"
            >
              <X className="size-5" />
            </button>
          </div>

          <nav
            aria-label="Mobile navigation"
            className="flex flex-1 flex-col pt-5"
          >
            {navItems.map((item, index) => {
              const active = isActive(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  tabIndex={menuOpen ? 0 : -1}
                  onClick={closeMenu}
                  className={`group flex items-center justify-between border-b border-white/[0.07] py-5 text-2xl font-semibold tracking-tight transition-colors ${
                    active ? "text-white" : "text-zinc-500 hover:text-white"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    {active && (
                      <span className="size-1.5 rounded-full bg-[#f40009] shadow-[0_0_10px_#f40009]" />
                    )}
                    {item.name}
                  </span>

                  <span className="text-[11px] font-medium tracking-widest text-zinc-700 transition-colors group-hover:text-[#f40009]">
                    0{index + 1}
                  </span>
                </Link>
              );
            })}
          </nav>

          <div className="border-t border-white/10 pt-6">
            <p className="mb-4 text-xs leading-6 text-zinc-500">
              Have an idea or a project in mind? Let's build something great.
            </p>

            <Link
              href="/contact"
              tabIndex={menuOpen ? 0 : -1}
              onClick={closeMenu}
              className="group flex min-h-12 items-center justify-between rounded-lg bg-[#f40009] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#d90008] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f40009]"
            >
              Start a project
              <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </aside>
      </div>
    </header>
  );
}
