import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/page-hero";
import Reveal from "@/components/reveal";
import { Icon } from "@/components/icons";
import { sectors } from "@/lib/content";

export const metadata: Metadata = {
  title: "Sectors",
  description:
    "Clean energy for healthcare, agriculture, education, markets and small businesses — the sectors that sustain lives and livelihoods.",
};

const sectorImages: Record<string, string> = {
  healthcare: "/images/healthcare.jpg",
  agriculture: "/images/agriculture.jpg",
  education: "/images/education.jpg",
  markets: "/images/markets.jpg",
  businesses: "/images/businesses.jpg",
};

const principles = [
  {
    title: "Design for the actual load",
    text: "A clinic, a farm and a market do not need the same power. We start with what you run, not a catalogue assumption.",
  },
  {
    title: "Plan for the real grid",
    text: "Unreliable hours and backup needs shape the design. Storage and hybrid architecture are part of the solution.",
  },
  {
    title: "Support for the long run",
    text: "Installation is the start. Training, maintenance and performance tracking keep the system working.",
  },
] as const;

export default function Sectors() {
  return (
    <>
      <PageHero
        eyebrow="01 — Sectors"
        title={
          <>
            Five sectors. One <span className="text-moss">energy logic.</span>
          </>
        }
        intro="We focus on the facilities and enterprises that sustain lives, livelihoods and economic activity. Each sector has a different load and risk — but the same goal: reliable power that lets the work continue."
      />

      <section className="border-b border-line py-16">
        <div className="container-wide grid gap-6 md:grid-cols-3">
          {principles.map((item, index) => (
            <Reveal key={item.title} delay={index * 70}>
              <div className="h-full border-t-2 border-ink pt-4">
                <p className="font-mono text-xs text-muted">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h2 className="mt-4 font-display text-2xl leading-tight">
                  {item.title}
                </h2>
                <p className="mt-3 text-sm leading-6 text-muted">{item.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {sectors.map((sector) => (
        <section
          key={sector.id}
          id={sector.id}
          className="scroll-mt-24 border-b border-line py-16 last:border-b-0 md:py-20"
        >
          <div className="container-wide grid gap-8 lg:grid-cols-[.65fr_1.35fr] lg:gap-16">
            <Reveal className="lg:sticky lg:top-28 lg:self-start">
              <p className="font-display text-7xl leading-none text-paper-2 md:text-8xl">
                {sector.index}
              </p>
              <p className="eyebrow text-moss mt-4">
                {sector.sdgs.join(" · ")}
              </p>
              <h2 className="mt-3 display text-4xl md:text-5xl">
                {sector.name}
              </h2>
              <Link href="/contact" className="link-arrow mt-4">
                Discuss a {sector.name.toLowerCase()} project
                <Icon name="arrow" className="h-4 w-4" />
              </Link>
            </Reveal>

            <Reveal delay={80}>
              <p className="max-w-3xl text-lg leading-8">{sector.summary}</p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="border border-ink/15 bg-cream/50 p-5">
                  <p className="eyebrow text-moss">What we deliver</p>
                  <p className="mt-3 text-sm leading-6">{sector.delivers}</p>
                </div>
                <div className="border border-moss/30 bg-moss/5 p-5">
                  <p className="eyebrow">In practice</p>
                  <p className="mt-3 text-sm leading-6">{sector.example}</p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-2">
                <span className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-muted">
                  SDG alignment
                </span>
                {sector.sdgs.map((sdg) => (
                  <span
                    key={sdg}
                    className="rounded-full border border-ink/15 px-3 py-1 text-xs font-bold"
                  >
                    {sdg}
                  </span>
                ))}
              </div>

              <div className="relative mt-8 overflow-hidden border border-ink/15">
                <Image
                  src={sectorImages[sector.id]}
                  alt={`${sector.name} reference imagery`}
                  width={1200}
                  height={800}
                  className="h-56 w-full object-cover md:h-64"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/50 to-transparent" />
              </div>
            </Reveal>
          </div>
        </section>
      ))}

      <section className="bg-forest py-20 text-cream md:py-24">
        <div className="container-wide">
          <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-center">
            <Reveal>
              <p className="eyebrow text-lime">The common thread</p>
              <h2 className="mt-4 display text-4xl md:text-6xl">
                Different loads. Same standard.
              </h2>
              <p className="mt-5 max-w-xl text-cream/65">
                Whether the load is a vaccine fridge, a pump, a classroom or a
                market stall, the job is the same: design it properly, install
                it safely, and support it for the long run.
              </p>
            </Reveal>
            <Reveal delay={100}>
              <ol className="grid gap-4 sm:grid-cols-3">
                {[
                  "Right load",
                  "Resilient power",
                  "Measurable outcome",
                ].map((item, index) => (
                  <li
                    key={item}
                    className="border-t border-cream/20 pt-4"
                  >
                    <p className="font-mono text-xs text-lime">
                      {String(index + 1).padStart(2, "0")}
                    </p>
                    <p className="mt-3 font-display text-2xl">{item}</p>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-24">
        <div className="container-wide grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-center">
          <Reveal>
            <p className="eyebrow text-moss">Start with a conversation</p>
            <h2 className="mt-4 display text-4xl md:text-5xl">
              Not sure which sector fits?
            </h2>
            <p className="mt-5 max-w-lg text-base leading-7 text-muted">
              Tell us what you run and what needs to stay on. We will help you
              work out the right system and the right next step.
            </p>
          </Reveal>
          <Reveal delay={100}>
            <Link href="/contact" className="btn btn-primary text-lg">
              Talk to us
              <Icon name="arrow" className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}