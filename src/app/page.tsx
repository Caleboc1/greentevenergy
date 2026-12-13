import Link from "next/link";
import Image from "next/image";
import Reveal from "@/components/reveal";
import { Icon } from "@/components/icons";
import { programmeSteps, sectors, site, systems } from "@/lib/content";

const partnershipCard = {
  id: "partners",
  index: "06",
  name: "Partnerships",
  icon: "globe" as const,
  sdgs: ["SDG 8", "SDG 9", "SDG 17"],
  summary:
    "Corporate partners, government institutions, development organisations, foundations and technical providers.",
  delivers: "Different partners. One shared purpose.",
  example: "Work with us to structure and deliver a project.",
};

const cardImages: Record<string, string> = {
  healthcare: "/images/healthcare.jpg",
  agriculture: "/images/agriculture.jpg",
  education: "/images/education.jpg",
  markets: "/images/markets.jpg",
  businesses: "/images/businesses.jpg",
  partners: "/images/finance.jpg",
};

const stats = [
  {
    value: "13",
    label: "health centres powered through EM-ONE",
  },
  {
    value: "05",
    label: "sectors we design for",
  },
  {
    value: "07",
    label: "steps from assessment to performance tracking",
  },
  {
    value: "04",
    label: "system tiers, from 3kVA to 10kVA",
  },
] as const;

const marqueeItems = [
  ...sectors.map((sector) => sector.name),
  "Partnerships",
  ...sectors.map((sector) => sector.name),
] as const;

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden bg-white">
        <Image
          src="/images/emone.jpg"
          alt="EM-ONE health centres powered by clean energy"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-10"
        />
        <div className="container-wide py-14 md:py-20">
          <div className="max-w-4xl rounded-[2rem]  p-8 shadow-sm md:p-12">
            <Reveal>
              <p className="eyebrow flex items-center gap-3 text-moss">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-moss opacity-40" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-moss" />
                </span>
                Abuja, Nigeria · Clean energy for essential services
              </p>
            </Reveal>

            <Reveal delay={80}>
              <h1 className="mt-6 display text-[2.7rem] leading-[0.98] text-ink sm:text-6xl lg:text-[5.4rem]">
                Powering{" "}
                <span className="text-moss">essential services.</span>
                <br />
                Enabling productive economies.
              </h1>
            </Reveal>

            <Reveal delay={140}>
              <p className="mt-7 max-w-xl text-base leading-7 text-muted md:text-lg">
                Clean energy for the sectors that drive sustainable development
                — healthcare, farms, schools, markets and small business hubs.
              </p>
            </Reveal>

            <Reveal delay={200}>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link href="/systems" className="btn btn-primary text-base">
                  Explore our systems
                  <Icon name="arrow" className="h-4 w-4" />
                </Link>
                <Link href="/contact" className="btn btn-ghost text-base">
                  Talk to an engineer
                </Link>
              </div>
            </Reveal>

            <Reveal delay={240}>
              <p className="mt-6 font-display text-xl italic text-moss">
                {site.punchline}
              </p>
            </Reveal>
          </div>
        </div>

        <div className="border-t border-line">
          <div className="container-wide py-6">
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <p className="max-w-xl text-sm leading-6 text-muted">
                Solar hybrid systems, installation, training and after-sales
                support for the institutions and enterprises that keep doing
                what matters.
              </p>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[10px] font-extrabold uppercase tracking-[0.16em] text-muted">
                <span>Hybrid systems</span>
                <span aria-hidden="true">·</span>
                <span>Installation</span>
                <span aria-hidden="true">·</span>
                <span>Training</span>
                <span aria-hidden="true">·</span>
                <span>Support</span>
              </div>
            </div>
          </div>
          <div className="container-wide grid grid-cols-2 gap-y-6 border-t border-line py-6 md:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-4xl leading-none text-moss md:text-5xl">
                  {stat.value}
                </p>
                <p className="mt-2 max-w-[12rem] text-[11px] font-semibold uppercase leading-5 tracking-[0.12em] text-muted">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

     

      <section className="border-b border-line py-16 md:py-20">
        <div className="container-wide grid gap-8 lg:grid-cols-[1.1fr_.9fr] lg:items-center">
          <Reveal>
            <p className="eyebrow text-moss">The challenge</p>
            <h2 className="mt-4 display text-4xl md:text-5xl">
              Without reliable energy, development is constrained.
            </h2>
            <p className="mt-4 max-w-xl text-base leading-7 text-muted">
              Across Nigeria, energy challenges affect healthcare delivery,
              agricultural productivity, education, business, livelihoods and
              economic opportunities. Access to clean, reliable and sustainable
              energy is fundamental to sustainable development.
            </p>
          </Reveal>
          <Reveal delay={100}>
            <div className="relative overflow-hidden border border-ink/15">
              <Image
                src="/images/kenya.jpg"
                alt="Reference imagery for the energy challenge"
                width={1280}
                height={800}
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="h-72 w-full object-cover md:h-96"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/25 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 text-cream">
                <p className="eyebrow text-lime">The challenge</p>
                <p className="mt-1 font-display text-2xl">
                  Power is a development issue.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="sectors" className="scroll-mt-24 py-20 md:py-28">
        <div className="container-wide">
          <div className="grid gap-8 lg:grid-cols-[.9fr_1.1fr] lg:items-end">
            <Reveal>
              <h2 className="mt-4 display text-4xl md:text-6xl">
                Built for the sectors that sustain lives and livelihoods.
              </h2>
            </Reveal>
            <Reveal delay={100}>
              <p className="max-w-xl text-base leading-7 text-muted lg:justify-self-end">
                We focus on essential and productive sectors — the facilities
                and enterprises that sustain lives, livelihoods and economic
                activity. Each one has a different load, a different risk and a
                different reason to power up.
              </p>
            </Reveal>
          </div>

          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {[...sectors, partnershipCard].map((sector, index) => (
              <Reveal key={sector.id} delay={Math.min(index, 5) * 55}>
                <article className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-ink/15 p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                  <Image
                    src={cardImages[sector.id] ?? "/images/finance.jpg"}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 90vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/95 via-ink/70 to-ink/40" />
                                    <div className="relative text-cream [text-shadow:0_1px_12px_rgba(0,0,0,0.35)]">
                                      <div className="flex items-start justify-between gap-4">
                                        <span className="font-mono text-xs font-bold text-cream/80">
                                          {sector.index}
                                        </span>
                                        <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-cream/30">
                                          <Icon name={sector.icon} className="h-5 w-5 text-lime" />
                                        </span>
                                      </div>
                                      <h3 className="mt-10 font-display text-3xl leading-tight font-bold">
                                        {sector.name}
                                      </h3>
                                      <div className="mt-3 flex flex-wrap gap-2">
                                        {sector.sdgs.map((sdg) => (
                                          <span
                                            key={sdg}
                                            className="rounded-full border border-cream/30 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-cream/90"
                                          >
                                            {sdg}
                                          </span>
                                        ))}
                                      </div>
                                      <p className="mt-5 text-sm font-semibold leading-6 text-cream/90">
                                        {sector.summary}
                                      </p>
                                    </div>
                                    <div className="relative mt-8 border-t border-cream/25 pt-4">
                                      <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-cream/70">
                                        What we deliver
                                      </p>
                                      <p className="mt-1 text-sm font-bold leading-6 text-cream">
                                        {sector.delivers}
                                      </p>
                                    </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-6 flex justify-end">
            <Link href="/sectors" className="link-arrow">
              Explore the sectors
              <Icon name="arrow" className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="bg-white">
        <div className="container-wide py-20 md:py-28">
          <div className="grid gap-12 lg:grid-cols-[1.1fr_.9fr] lg:items-start lg:gap-20">
            <Reveal>
              <h2 className="mt-4 display text-4xl md:text-6xl">
                The Productive SDG Energy Access Programme.
              </h2>
              <p className="mt-6 max-w-xl text-base leading-7 text-muted">
                Mobilising partnerships and resources to deliver clean-energy
                solutions across essential services and productive sectors.
                These are more than energy interventions. They are investments
                in people, productivity, environmental sustainability and
                economic development.
              </p>
              <p className="mt-8 max-w-lg font-display text-2xl leading-snug text-ink">
                Clean energy. Productive sectors. Measurable development impact.
              </p>
            </Reveal>

            <Reveal delay={120}>
              <ol className="border-t border-line">
                {programmeSteps.map((step) => (
                  <li
                    key={step.index}
                    className="grid grid-cols-[3rem_1fr] gap-4 border-b border-line py-6"
                  >
                    <span className="font-mono text-xs text-moss">
                      {step.index}
                    </span>
                    <div>
                      <h3 className="font-display text-2xl">{step.name}</h3>
                      <p className="mt-1 text-sm text-muted">{step.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>

          <div className="relative mt-10 overflow-hidden border border-line">
            <Image
              src="/images/kawai.jpg"
              alt="Reference imagery for the programme"
              width={1400}
              height={900}
              className="h-56 w-full object-cover md:h-72"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/25 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5 text-cream">
              <p className="eyebrow text-lime">Programme delivery</p>
              <p className="mt-1 font-display text-2xl">
                Partnerships, projects and measurable outcomes.
              </p>
            </div>
          </div>

          <Reveal className="mt-12 flex flex-col gap-3 border-t border-line pt-6 text-[10px] font-extrabold uppercase tracking-[0.18em] text-muted md:flex-row md:items-center md:justify-between">
            <span>SDG 2 · SDG 3 · SDG 4 · SDG 7 · SDG 8 · SDG 9</span>
            <span>
              Powering the sectors that sustain lives and drive economies.
            </span>
          </Reveal>
        </div>
      </section>

      <section className="bg-paper-2/40 py-20 md:py-28">
        <div className="container-wide">
          <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-center">
            <Reveal>
              <div className="mt-6 flex items-end gap-4">
                <span className="font-display text-[6rem] leading-none text-moss md:text-[8rem]">
                  13
                </span>
                <p className="pb-2 text-[11px] font-extrabold uppercase leading-5 tracking-[0.16em] text-muted">
                  health centres powered
                  <br />
                  through EM-ONE
                </p>
              </div>
              <h2 className="mt-6 display text-4xl md:text-5xl">
                Reliable, renewable power for essential services.
              </h2>
              <p className="mt-5 max-w-xl text-base leading-7 text-muted">
                EM-ONE shows what clean energy can do for health care: a
                practical delivery model that brings reliable power to
                facilities where it matters. It is proof that energy access is
                not a side project — it is part of how development gets done.
              </p>
              <Link href="/projects" className="link-arrow mt-6">
                See the EM-ONE approach
                <Icon name="arrow" className="h-4 w-4" />
              </Link>
            </Reveal>

            <Reveal delay={120}>
              <div className="grid gap-3 sm:grid-cols-3">
                {[
                  "Continuity of care",
                  "Less reliance on diesel",
                  "Credible development impact",
                ].map((item) => (
                  <div
                    key={item}
                    className="border border-ink/15 bg-cream/60 p-4"
                  >
                    <Icon name="check" className="h-5 w-5 text-moss" />
                    <p className="mt-4 text-sm font-semibold leading-5">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
              <div className="mt-3 relative overflow-hidden border border-ink/15">
                <Image
                  src="/images/emone.jpg"
                  alt="EM-ONE health centres powered by clean energy"
                  width={1600}
                  height={1200}
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  className="h-56 w-full object-cover md:h-72"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/25 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 text-cream">
                  <p className="eyebrow text-lime">In the field</p>
                  <p className="mt-1 font-display text-2xl">
                    Designed for the realities of the grid.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container-wide">
          <div className="grid gap-8 lg:grid-cols-[1.1fr_.9fr] lg:items-end">
            <Reveal>
              <h2 className="mt-4 display text-4xl md:text-6xl">
                Hybrid solar, sized to the load.
              </h2>
            </Reveal>
            <Reveal delay={100} className="lg:justify-self-end">
              <div className="max-w-lg">
                <p className="text-base leading-7 text-muted">
                  From a focused home bundle to a facility-grade system, every
                  configuration is built around the appliances you actually run
                  — and the payment plan that fits your cash flow.
                </p>
                <Link href="/systems" className="link-arrow mt-5">
                  Compare all systems
                  <Icon name="arrow" className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>
          </div>

          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {systems.slice(0, 3).map((item, index) => (
              <Reveal key={item.id} delay={index * 70}>
                <div className="flex h-full flex-col border border-ink/15 bg-cream/50 p-6 transition-colors hover:border-moss">
                  <div className="flex items-start justify-between gap-4">
                    <p className="eyebrow text-moss">{item.tier}</p>
                    <span className="font-mono text-xs text-muted">
                      {item.capacity}
                    </span>
                  </div>
                  <h3 className="mt-8 font-display text-5xl leading-none">
                    {item.name}
                  </h3>
                  <p className="mt-2 text-sm text-muted">{item.subtitle}</p>

                  <dl className="mt-6 space-y-2 border-t border-line pt-5 text-sm">
                    <div className="flex justify-between gap-4">
                      <dt className="text-muted">Storage</dt>
                      <dd className="text-right font-semibold">
                        {item.storage}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-muted">Panels</dt>
                      <dd className="text-right font-semibold">{item.panels}</dd>
                    </div>
                  </dl>

                  <div className="mt-auto border-t border-line pt-5">
                    <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-muted">
                      From
                    </p>
                    <p className="mt-1 font-display text-3xl">{item.cash}</p>
                    <p className="mt-2 text-xs leading-5 text-muted">
                      {item.plans}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-6">
            <div className="flex flex-col gap-3 border-t border-line pt-5 text-xs leading-5 text-muted sm:flex-row sm:items-center sm:justify-between">
              <p>
                Final pricing is confirmed after a site assessment. Systems can
                be customized to your specific needs.
              </p>
              <Link href="/systems" className="btn btn-ghost shrink-0 !px-5 !py-3">
                All systems
                <Icon name="arrow" className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-line bg-paper-2/50 py-16 md:py-20">
        <div className="container-wide grid gap-8 lg:grid-cols-[.9fr_1.1fr] lg:items-center">
          <Reveal>
            <h2 className="mt-4 display text-4xl md:text-5xl">
              Different partners. One shared purpose.
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <ul className="grid gap-3 sm:grid-cols-2">
              {[
                "Corporate organisations and ESG partners",
                "Government institutions",
                "International development organisations",
                "Foundations and philanthropic institutions",
                "Financial institutions and impact investors",
                "Renewable energy technology providers",
                "NGOs and other development partners",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 border-b border-ink/10 py-3 text-sm"
                >
                  <Icon name="check" className="mt-1 h-4 w-4 shrink-0 text-moss" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
          <div className="relative mt-10 overflow-hidden border border-ink/15">
            <Image
              src="/images/finance.jpg"
              alt="Reference imagery for partnerships"
              width={1400}
              height={900}
              className="h-56 w-full object-cover md:h-72"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/25 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5 text-cream">
              <p className="eyebrow text-lime">Partnerships</p>
              <p className="mt-1 font-display text-2xl">
                Different partners. One shared purpose.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="container-wide py-20 md:py-24">
          <div className="grid gap-10 lg:grid-cols-[1.2fr_.8fr] lg:items-center">
            <Reveal>
              <p className="eyebrow text-moss">Let&apos;s partner</p>
              <h2 className="mt-4 display text-4xl md:text-6xl">
                Let&apos;s Power What Matters.
              </h2>
              <p className="mt-5 max-w-xl text-muted">
                Join Greentev Energy in expanding clean-energy access across
                essential services and productive sectors. Tell us what you
                need to power, and we will help you find the right system.
              </p>
            </Reveal>
            <Reveal delay={100} className="flex flex-col items-start gap-5 lg:items-end">
              <Link href="/contact" className="btn btn-lime text-lg">
                Talk to us
                <Icon name="arrow" className="h-4 w-4" />
              </Link>
              <div className="flex flex-col gap-2 text-sm text-muted lg:items-end">
                <a
                  href="tel:+2349034745418"
                  className="transition-colors hover:text-moss"
                >
                  {site.phoneDisplay}
                </a>
                <a
                  href="mailto:abdullahianuoluwapo@yahoo.com"
                  className="transition-colors hover:text-moss"
                >
                  abdullahianuoluwapo@yahoo.com
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}