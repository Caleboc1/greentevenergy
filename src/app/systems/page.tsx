import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/page-hero";
import Reveal from "@/components/reveal";
import { Icon } from "@/components/icons";
import { systems } from "@/lib/content";

export const metadata: Metadata = {
  title: "Systems",
  description:
    "Hybrid solar inverter systems from 3kVA to 10kVA, with flexible payment plans, warranty-backed components and sizing tailored to your load.",
};

const assurances = [
  {
    icon: "bolt" as const,
    title: "Flexible payment plans",
    text: "Cash and instalment options, with final pricing confirmed after assessment.",
  },
  {
    icon: "sun" as const,
    title: "Tier 1 panels",
    text: "Tier 1 n-type monocrystalline solar panels.",
  },
  {
    icon: "check" as const,
    title: "Warranty-backed",
    text: "Inverter, panel and battery coverage as specified for your system.",
  },
  {
    icon: "grid" as const,
    title: "Built around your load",
    text: "Systems can be customized to suit your specific needs and appliances.",
  },
] as const;

const sizing = [
  {
    index: "01",
    title: "Load assessment",
    text: "We look at the site, the appliances and the hours you need power.",
  },
  {
    index: "02",
    title: "Appliance audit",
    text: "Running loads and future needs shape the inverter, storage and panel count.",
  },
  {
    index: "03",
    title: "Design and quote",
    text: "You get a practical design and clear pricing before any payment.",
  },
  {
    index: "04",
    title: "Install and hand over",
    text: "Deployment, commissioning, training and support after handover.",
  },
] as const;

export default function Systems() {
  return (
    <>
      <PageHero
        eyebrow="02 — Systems"
        title={
          <>
            Hybrid solar, built for <span className="text-moss">real spaces.</span>
          </>
        }
        intro="A 3kVA hybrid inverter system for focused home loads, up through business and facility configurations. Flexible payment plans are available, and systems can be customized to suit your specific needs."
      />

      <section className="border-b border-line py-12">
        <div className="container-wide grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {assurances.map((item, index) => (
            <Reveal key={item.title} delay={index * 60}>
              <div className="flex h-full gap-3 border-t border-ink/15 pt-4">
                <Icon name={item.icon} className="mt-1 h-5 w-5 shrink-0 text-moss" />
                <div>
                  <h2 className="text-sm font-bold">{item.title}</h2>
                  <p className="mt-1 text-xs leading-5 text-muted">{item.text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container-wide">
          <div className="grid gap-8 lg:grid-cols-[.9fr_1.1fr] lg:items-end">
            <Reveal>
              <p className="eyebrow text-moss">Configurations</p>
              <h2 className="mt-4 display text-4xl md:text-6xl">
                Four ways to size the system.
              </h2>
            </Reveal>
            <Reveal delay={100}>
              <p className="max-w-lg text-base leading-7 text-muted lg:justify-self-end">
                Use these as a starting point. The final configuration depends on
                your actual load, and the final price is confirmed after a site
                assessment.
              </p>
            </Reveal>
          </div>

          <div className="mt-12 grid gap-4 lg:grid-cols-2">
            {systems.map((item, index) => (
              <Reveal key={item.id} delay={Math.min(index, 3) * 70}>
                <article className="flex h-full flex-col border border-ink/15 bg-cream/50 p-6 md:p-8">
                  <div className="flex items-start justify-between gap-4">
                    <p className="eyebrow text-moss">{item.tier}</p>
                    <span className="rounded-full border border-ink/15 px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.14em] text-muted">
                      {item.note}
                    </span>
                  </div>

                  <h3 className="mt-8 font-display text-6xl leading-none">
                    {item.name}
                  </h3>
                  <p className="mt-2 text-sm text-muted">{item.subtitle}</p>
                  <p className="mt-1 font-mono text-xs text-muted">
                    {item.capacity}
                  </p>

                  <dl className="mt-6 space-y-3 border-t border-line pt-5 text-sm">
                    <div className="grid grid-cols-[7rem_1fr] gap-4">
                      <dt className="text-muted">Storage</dt>
                      <dd className="font-semibold">{item.storage}</dd>
                    </div>
                    <div className="grid grid-cols-[7rem_1fr] gap-4">
                      <dt className="text-muted">Panels</dt>
                      <dd className="font-semibold">{item.panels}</dd>
                    </div>
                    <div className="grid grid-cols-[7rem_1fr] gap-4">
                      <dt className="text-muted">Appliances</dt>
                      <dd className="font-semibold">{item.appliances}</dd>
                    </div>
                  </dl>

                  <div className="mt-auto grid gap-3 border-t border-line pt-5 sm:grid-cols-2">
                    <div>
                      <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-muted">
                        Cash price
                      </p>
                      <p className="mt-1 font-display text-3xl">{item.cash}</p>
                    </div>
                    <div>
                      <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-muted">
                        Payment plans
                      </p>
                      <p className="mt-1 text-sm font-semibold leading-5">
                        {item.plans}
                      </p>
                    </div>
                  </div>

                  <Link
                    href="/contact"
                    className="mt-6 inline-flex items-center justify-between border-t border-line pt-4 text-sm font-bold"
                  >
                    Enquire about this system
                    <Icon name="arrow-up-right" className="h-4 w-4" />
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-6">
            <p className="text-xs leading-5 text-muted">
              Prices are in Nigerian Naira. Our systems can be customized to suit
              your specific needs, so prices may be adjusted accordingly. Please
              confirm final pricing with us before proceeding with payment.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-line bg-paper-2/40 py-16 md:py-20">
        <div className="container-wide">
          <Reveal>
            <p className="eyebrow text-moss">Compare</p>
            <h2 className="mt-4 display text-4xl md:text-5xl">
              At a glance.
            </h2>
          </Reveal>

          <Reveal delay={80} className="mt-8 overflow-x-auto">
            <table className="w-full min-w-[760px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-ink/20 text-[10px] font-extrabold uppercase tracking-[0.16em] text-muted">
                  <th className="py-3 pr-4">System</th>
                  <th className="py-3 pr-4">Inverter</th>
                  <th className="py-3 pr-4">Storage</th>
                  <th className="py-3 pr-4">Panels</th>
                  <th className="py-3 pr-4">Cash</th>
                  <th className="py-3 pr-4">6 months</th>
                  <th className="py-3">12 months</th>
                </tr>
              </thead>
              <tbody>
                {systems.map((item) => (
                  <tr
                    key={item.id}
                    className="border-b border-ink/10 align-top"
                  >
                    <td className="py-4 pr-4">
                      <p className="font-bold">{item.name}</p>
                      <p className="text-xs text-muted">{item.tier}</p>
                    </td>
                    <td className="py-4 pr-4">{item.capacity}</td>
                    <td className="py-4 pr-4">{item.storage}</td>
                    <td className="py-4 pr-4">{item.panels}</td>
                    <td className="py-4 pr-4 font-semibold">{item.cash}</td>
                    <td className="py-4 pr-4">
                      {item.plans.split("·")[0].replace("6 months:", "").trim()}
                    </td>
                    <td className="py-4">
                      {item.plans.includes("12 months")
                        ? item.plans
                            .split("12 months:")[1]
                            .trim()
                            .replace(/\.$/, "")
                        : "—"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
          <Reveal className="mt-4">
            <p className="text-xs leading-5 text-muted">
              Plan figures are shown as quoted. Final pricing and available
              instalment terms are confirmed at assessment.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container-wide">
          <div className="grid gap-8 lg:grid-cols-[.9fr_1.1fr] lg:items-end">
            <Reveal>
              <p className="eyebrow text-moss">Sizing</p>
              <h2 className="mt-4 display text-4xl md:text-6xl">
                Start with the load.
              </h2>
            </Reveal>
            <Reveal delay={100}>
              <p className="max-w-lg text-base leading-7 text-muted lg:justify-self-end">
                A good quote starts with a clear picture of what you need to run,
                when you need it, and what happens when the grid does not.
              </p>
            </Reveal>
          </div>

          <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {sizing.map((item, index) => (
              <Reveal key={item.title} delay={index * 60}>
                <li className="h-full border-t-2 border-ink pt-4">
                  <p className="font-mono text-xs text-muted">{item.index}</p>
                  <h3 className="mt-4 font-display text-2xl leading-tight">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-muted">{item.text}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-y border-line bg-paper-2/40 py-16">
        <div className="container-wide grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-center">
          <Reveal>
            <p className="eyebrow text-moss">Warranty</p>
            <h2 className="mt-4 display text-4xl md:text-5xl">
              Coverage you can plan around.
            </h2>
            <p className="mt-5 max-w-lg text-base leading-7 text-muted">
              Inverter: 2–5 years manufacturer&apos;s warranty. Solar panel: 15
              years. Battery: 5 years. We specify Tier 1 n-type monocrystalline
              solar panels.
            </p>
          </Reveal>
          <div className="grid gap-3 sm:grid-cols-3">
            {[
              ["Inverter", "2–5 years"],
              ["Solar panel", "15 years"],
              ["Battery", "5 years"],
            ].map(([item, term]) => (
              <div key={item} className="border border-ink/15 bg-cream/60 p-5">
                <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-muted">
                  Warranty
                </p>
                <p className="mt-6 font-display text-3xl leading-none">{term}</p>
                <p className="mt-2 text-sm font-semibold">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink py-20 text-cream md:py-24">
        <div className="container-wide grid gap-10 lg:grid-cols-[1.2fr_.8fr] lg:items-center">
          <Reveal>
            <p className="eyebrow text-lime">Get a quote</p>
            <h2 className="mt-4 display text-4xl md:text-6xl">
              Tell us what you need to run.
            </h2>
            <p className="mt-5 max-w-xl text-cream/65">
              Share your appliances and rough usage, and we will discuss the
              right configuration and payment option for you.
            </p>
          </Reveal>
          <Reveal delay={100} className="flex flex-col items-start gap-4 lg:items-end">
            <Link href="/contact" className="btn btn-lime text-lg">
              Request a quote
              <Icon name="arrow" className="h-4 w-4" />
            </Link>
            <div className="flex flex-col gap-2 text-sm text-cream/60 lg:items-end">
              <span>Abuja, Nigeria</span>
              <a
                href="tel:+2349034745418"
                className="hover:text-cream"
              >
                +234 903 474 5418
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}