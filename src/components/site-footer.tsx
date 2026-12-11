import Link from "next/link";
import { Icon } from "./icons";
import { Logo } from "./logo";

const explore = [
  { href: "/about", label: "About us" },
  { href: "/sectors", label: "Sectors" },
  { href: "/systems", label: "Systems" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

const sectors = [
  { href: "/sectors#healthcare", label: "Healthcare" },
  { href: "/sectors#agriculture", label: "Agriculture" },
  { href: "/sectors#education", label: "Education" },
  { href: "/sectors#markets", label: "Markets & trade" },
  { href: "/sectors#businesses", label: "Small businesses" },
];

export default function SiteFooter() {
  return (
    <footer className="bg-forest text-cream">
      <div className="container-wide py-16 md:py-24">
        <div className="grid gap-12 border-b border-cream/15 pb-14 lg:grid-cols-[1.1fr_.9fr] lg:items-end">
          <div>
            <p className="eyebrow text-lime">Let&apos;s partner</p>
            <h2 className="mt-5 max-w-2xl text-balance font-display text-4xl leading-[1.02] md:text-6xl">
              Let&apos;s power what matters.
            </h2>
            <p className="mt-5 max-w-xl text-base leading-7 text-cream/70">
              Tell us about the space you need to power, or the partnership you
              want to build. We will reply with a practical next step.
            </p>
          </div>

          <div className="flex flex-col items-start gap-5 lg:items-end">
            <Link href="/contact" className="btn btn-lime text-base">
              Start a conversation
              <Icon name="arrow" className="h-4 w-4" />
            </Link>
            <div className="flex flex-col gap-2 text-sm text-cream/70 lg:items-end">
              <a
                href="tel:+2349034745418"
                className="flex items-center gap-2 transition-colors hover:text-cream"
              >
                <Icon name="phone" className="h-4 w-4" />
                +234 903 474 5418
              </a>
              <a
                href="mailto:abdullahianuoluwapo@yahoo.com"
                className="flex items-center gap-2 transition-colors hover:text-cream"
              >
                <Icon name="mail" className="h-4 w-4" />
                abdullahianuoluwapo@yahoo.com
              </a>
            </div>
          </div>
        </div>

        <div className="grid gap-10 py-14 md:grid-cols-[1.4fr_.7fr_.7fr_.9fr]">
          <div>
            <Logo light />
            <p className="mt-5 max-w-xs text-sm leading-6 text-cream/70">
              Clean, reliable energy for essential services and productive
              enterprises. Energy is the means. Development is the goal.
            </p>
            <p className="mt-5 flex items-start gap-2 text-sm text-cream/70">
              <Icon name="pin" className="mt-1 h-4 w-4 shrink-0" />
              5, Kwaji Close, Maitama, FCT, Abuja, Nigeria
            </p>
          </div>

          <nav aria-label="Footer">
            <p className="eyebrow text-lime">Explore</p>
            <ul className="mt-5 space-y-3 text-sm">
              {explore.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-cream/70 transition-colors hover:text-cream"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Sectors">
            <p className="eyebrow text-lime">Sectors</p>
            <ul className="mt-5 space-y-3 text-sm">
              {sectors.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-cream/70 transition-colors hover:text-cream"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="eyebrow text-lime">Contact</p>
            <address className="mt-5 not-italic text-sm leading-6 text-cream/70">
              <span className="block text-cream">Anuoluwapo Abdullahi</span>
              <a
                href="mailto:abdullahianuoluwapo@yahoo.com"
                className="block transition-colors hover:text-cream"
              >
                abdullahianuoluwapo@yahoo.com
              </a>
              <a
                href="tel:+2349034745418"
                className="block transition-colors hover:text-cream"
              >
                +234 903 474 5418
              </a>
            </address>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-cream/15 py-6 text-cream/45 md:flex-row md:items-center md:justify-between">
          <p>© 2026 Greentev Energy. All rights reserved.</p>
          <p>Abuja, Nigeria · Built for impact.</p>
        </div>
      </div>
    </footer>
  );
}