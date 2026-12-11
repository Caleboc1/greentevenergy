"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Icon } from "./icons";
import { Logo } from "./logo";

const links = [
  { href: "/about", label: "About" },
  { href: "/sectors", label: "Sectors" },
  { href: "/systems", label: "Systems" },
  { href: "/projects", label: "Projects" },
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    if (!open) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper/90 backdrop-blur-md">
      <div className="container-wide flex h-[72px] items-center justify-between gap-6">
        <Link
          href="/"
          aria-label="Greentev Energy — home"
          className="shrink-0"
        >
          <Logo />
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main">
          {links.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`relative py-2 text-sm font-semibold transition-colors ${
                  active
                    ? "text-ink"
                    : "text-muted hover:text-ink"
                }`}
              >
                {link.label}
                {active && (
                  <span className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-ink" />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <a
            href="tel:+2349034745418"
            className="flex items-center gap-2 text-sm font-semibold text-muted transition-colors hover:text-ink"
          >
            <Icon name="phone" className="h-4 w-4" />
            +234 903 474 5418
          </a>
          <Link href="/contact" className="btn btn-primary !px-5 !py-3">
            Partner with us
          </Link>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line text-ink lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          <Icon name={open ? "close" : "menu"} className="h-5 w-5" />
        </button>
      </div>

      {open && (
        <div
          id="mobile-menu"
          className="fixed inset-0 z-[60] flex flex-col bg-paper lg:hidden"
        >
          <div className="container-wide flex h-[72px] items-center justify-between">
            <Logo />
            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line text-ink"
              aria-label="Close menu"
              onClick={() => setOpen(false)}
            >
              <Icon name="close" className="h-5 w-5" />
            </button>
          </div>

          <nav
            className="container-wide flex flex-1 flex-col justify-center gap-1 py-8"
            aria-label="Mobile"
          >
            <Link
              href="/"
              className="border-b border-line py-4 font-display text-4xl tracking-tight"
              onClick={() => setOpen(false)}
            >
              Home
            </Link>
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="border-b border-line py-4 font-display text-4xl tracking-tight"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/contact"
              className="py-6 font-display text-4xl tracking-tight text-moss"
              onClick={() => setOpen(false)}
            >
              Contact
            </Link>
          </nav>

          <div className="container-wide border-t border-line py-6">
            <a
              href="tel:+2349034745418"
              className="flex items-center gap-3 text-sm font-semibold"
            >
              <Icon name="phone" className="h-4 w-4" />
              +234 903 474 5418
            </a>
            <a
              href="mailto:abdullahianuoluwapo@yahoo.com"
              className="mt-2 flex items-center gap-3 text-sm font-semibold text-muted"
            >
              <Icon name="mail" className="h-4 w-4" />
              abdullahianuoluwapo@yahoo.com
            </a>
          </div>
        </div>
      )}
    </header>
  );
}