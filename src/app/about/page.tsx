import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/page-hero";
import Reveal from "@/components/reveal";
import { Icon } from "@/components/icons";
import { implementationSteps, programmeSteps, site, warranty } from "@/lib/content";

export const metadata: Metadata = {
  title: "About us",
  description:
    "Greentev Energy turns partnerships into lasting development impact, delivering clean-energy solutions for essential services and productive enterprises.",
};

const principles = [
  {
    label: "Mission",
    text: "To advance access to clean, reliable and sustainable energy for essential services and productive enterprises.",
  },
  {
    label: "Vision",
    text: "A future where power enables health, food, learning and enterprise across Africa.",
  },
  {
    label: "Approach",
    text: "Partner with the right people, design for real loads, and prove impact through measurement.",
  },
] as const;

const implementationNotes: Record<string, string> = {
  Assessment:
    "Understand the site, the load and the constraints before anything is designed.",
  Customization:
    "Shape a system around the appliances you actually run, not a generic template.",
  Deployment:
    "Install, commission and hand over with the people who will use it.",
  Training:
    "Build local confidence and competence so the system is cared for properly.",
  Support:
    "After-sales support for the life of the system, not just the installation day.",
  Maintenance:
    "Scheduled care that protects performance and protects the investment.",
  "Performance tracking":
    "Measure and demonstrate outcomes, so impact is visible and actionable.",
} as const;

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="Who we are"
        title={
          <>
            From theory to <span className="text-moss">reality.</span>
          </>
        }
        intro="We turn partnerships into lasting development impact. Greentev Energy mobilises the resources, relationships and technical expertise to develop and deliver clean-energy solutions where they matter."
      />

      <section className="py-20 md:py-28">
        <div className="container-wide grid gap-10 lg:grid-cols-[1.1fr_.9fr] lg:gap-20">
          <Reveal>
            <p className="eyebrow text-moss">Our story</p>
            <h2 className="mt-4 display text-4xl md:text-5xl">
              Energy access, treated as development — not a side project.
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <div className="space-y-5 text-base leading-7 text-muted">
              <p>
                Greentev Energy mobilises partnerships, resources and technical
                expertise to develop and deliver clean-energy solutions for
                essential services and productive enterprises.
              </p>
              <p>
                Through collaboration with corporates, governments, development
                institutions, foundations, financial institutions and technical
                partners, we help translate energy access opportunities into
                practical development outcomes.
              </p>
              <p>
                We are built for the long run: the right system, installed
                properly, supported after handover and measured on the outcomes
                that matter.
              </p>
            </div>
          </Reveal>
        </div>

        <div className="mt-12">
          <div className="relative overflow-hidden border border-ink/15">
            <Image
              src="/images/theory.jpg"
              alt="Reference imagery for our story"
              width={1600}
              height={1000}
              className="h-72 w-full object-cover md:h-96"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5 text-cream">
              <p className="eyebrow text-lime">From theory to reality</p>
              <p className="mt-1 font-display text-2xl">
                Partnerships turned into delivered projects.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-paper-2/40 py-16">
        <div className="container-wide grid gap-4 md:grid-cols-3">
          {principles.map((item, index) => (
            <Reveal key={item.label} delay={index * 70}>
              <div className="h-full border border-ink/15 bg-cream/60 p-6">
                <p className="eyebrow text-moss">{item.label}</p>
                <p className="mt-4 text-sm leading-6">{item.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-forest py-20 text-cream md:py-28">
        <div className="container-wide">
          <div className="grid gap-12 lg:grid-cols-[1.1fr_.9fr] lg:items-start lg:gap-20">
            <Reveal>
              <p className="eyebrow text-lime">The programme</p>
              <h2 className="mt-4 display text-4xl md:text-6xl">
                Productive SDG Energy Access Programme.
              </h2>
              <p className="mt-6 max-w-xl text-base leading-7 text-cream/70">
                Mobilising partnerships and resources to deliver clean-energy
                solutions across essential services and productive sectors.
                These are more than energy interventions. They are investments
                in people, productivity, environmental sustainability and
                economic development.
              </p>
              <p className="mt-8 max-w-lg font-display text-2xl leading-snug text-cream">
                Clean energy. Productive sectors. Measurable development impact.
              </p>
            </Reveal>

            <Reveal delay={120}>
              <ol className="border-t border-cream/15">
                {programmeSteps.map((step) => (
                  <li
                    key={step.index}
                    className="grid grid-cols-[3rem_1fr] gap-4 border-b border-cream/15 py-6"
                  >
                    <span className="font-mono text-xs text-lime">
                      {step.index}
                    </span>
                    <div>
                      <h3 className="font-display text-2xl">{step.name}</h3>
                      <p className="mt-1 text-sm text-cream/65">{step.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-paper-2/40 py-16 md:py-20">
        <div className="container-wide">
          <div className="grid gap-8 lg:grid-cols-[.9fr_1.1fr] lg:items-end">
            <Reveal>
              <p className="eyebrow text-moss">How we work</p>
              <h2 className="mt-4 display text-4xl md:text-5xl">
                From partnership to proof.
              </h2>
            </Reveal>
            <Reveal delay={100}>
              <p className="max-w-lg text-base leading-7 text-muted lg:justify-self-end">
                Mobilise, develop, deliver and measure — four moves that turn a
                shared purpose into a working system.
              </p>
            </Reveal>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                image: "/images/mobilise.jpg",
                label: "Mobilise",
                text: "Connect resources and strategic partners.",
              },
              {
                image: "/images/develop.jpg",
                label: "Develop",
                text: "Identify and structure impactful projects.",
              },
              {
                image: "/images/deliver.jpg",
                label: "Deliver",
                text: "Coordinate clean-energy implementation.",
              },
              {
                image: "/images/measure.jpg",
                label: "Measure",
                text: "Track outcomes and demonstrate impact.",
              },
            ].map((item, index) => (
              <Reveal key={item.label} delay={index * 60}>
                <div className="group relative overflow-hidden border border-ink/15">
                  <Image
                    src={item.image}
                    alt={`${item.label} at Greentev Energy`}
                    width={1000}
                    height={750}
                    className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-4 text-cream">
                    <p className="font-mono text-[10px] text-lime">
                      {String(index + 1).padStart(2, "0")}
                    </p>
                    <h3 className="mt-1 font-display text-2xl">{item.label}</h3>
                    <p className="mt-1 text-xs leading-5 text-cream/75">
                      {item.text}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container-wide">
          <div className="grid gap-8 lg:grid-cols-[.9fr_1.1fr] lg:items-end">
            <Reveal>
              <p className="eyebrow text-moss">Implementation</p>
              <h2 className="mt-4 display text-4xl md:text-6xl">
                From assessment to performance tracking.
              </h2>
            </Reveal>
            <Reveal delay={100}>
              <p className="max-w-lg text-base leading-7 text-muted lg:justify-self-end">
                A clear delivery path reduces risk, builds local confidence and
                makes sure the system keeps performing after the handover.
              </p>
            </Reveal>
          </div>

          <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {implementationSteps.map((step, index) => (
              <Reveal key={step} delay={Math.min(index, 7) * 45}>
                <li className="flex h-full flex-col border border-ink/15 bg-cream/50 p-5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-muted">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <Icon name="bolt" className="h-4 w-4 text-moss" />
                  </div>
                  <h3 className="mt-10 font-display text-2xl leading-tight">
                    {step}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-muted">
                    {implementationNotes[step]}
                  </p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-y border-line bg-paper-2/40 py-16">
        <div className="container-wide grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-center">
          <Reveal>
            <p className="eyebrow text-moss">Assurance</p>
            <h2 className="mt-4 display text-4xl md:text-5xl">
              Warranty-backed, built on quality components.
            </h2>
            <p className="mt-5 max-w-lg text-base leading-7 text-muted">
              We specify Tier 1 n-type monocrystalline solar panels and
              warranty-backed components, then confirm the coverage that applies
              to your system before installation.
            </p>
          </Reveal>

          <div className="grid gap-3 sm:grid-cols-3">
            {warranty.map((item) => (
              <div
                key={item.item}
                className="border border-ink/15 bg-cream/60 p-5"
              >
                <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-muted">
                  Warranty
                </p>
                <p className="mt-6 font-display text-3xl leading-none">
                  {item.term}
                </p>
                <p className="mt-2 text-sm font-semibold">{item.item}</p>
                <p className="mt-1 text-xs leading-5 text-muted">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container-wide grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-center">
          <Reveal>
            <p className="eyebrow text-moss">Partners</p>
            <h2 className="mt-4 display text-4xl md:text-5xl">
              Different partners. One shared purpose.
            </h2>
            <p className="mt-5 max-w-lg text-base leading-7 text-muted">
              We work with corporates and ESG partners, government institutions,
              international development organisations, foundations, financial
              institutions, technology providers and NGOs.
            </p>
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
        </div>
      </section>

      <section className="bg-ink py-20 text-cream md:py-24">
        <div className="container-wide grid gap-10 lg:grid-cols-[1.2fr_.8fr] lg:items-center">
          <Reveal>
            <p className="eyebrow text-lime">Let&apos;s talk</p>
            <h2 className="mt-4 display text-4xl md:text-6xl">
              Start with a conversation.
            </h2>
            <p className="mt-5 max-w-xl text-cream/65">
              Tell us what you need to power. We will help you work out what
              should come next.
            </p>
          </Reveal>
          <Reveal delay={100} className="flex flex-col items-start gap-4 lg:items-end">
            <Link href="/contact" className="btn btn-lime text-lg">
              Contact us
              <Icon name="arrow" className="h-4 w-4" />
            </Link>
            <div className="flex flex-col gap-2 text-sm text-cream/60 lg:items-end">
              <span>{site.phoneDisplay}</span>
              <a
                href="mailto:abdullahianuoluwapo@yahoo.com"
                className="hover:text-cream"
              >
                abdullahianuoluwapo@yahoo.com
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}