import type { Metadata } from "next";
import Image from "next/image";
import Reveal from "@/components/reveal";

export const metadata: Metadata = {
  title: "About us",
  description:
    "Greentev Energy mobilises partnerships, resources and technical expertise to develop and deliver clean-energy solutions for essential services and productive enterprises.",
};

export default function About() {
  return (
    <section className="bg-white py-20 md:py-28">
      <div className="container-wide max-w-5xl">
        <Reveal>
          <p className="eyebrow text-moss">About Greentev Energy</p>
          <h1 className="mt-4 display text-4xl leading-[1.02] text-ink md:text-6xl">
            We turn partnerships into{" "}
            <span className="text-moss">lasting development impact.</span>
          </h1>
          <div className="mt-8 max-w-3xl space-y-5 text-base leading-7 text-muted md:text-lg">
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
          </div>
          <p className="mt-8 max-w-3xl font-display text-2xl italic leading-snug text-moss md:text-3xl">
            Bridging the gap between energy needs and sustainable development.
          </p>
        </Reveal>

        <section className="mt-16 rounded-3xl border border-line bg-paper-2/40 p-8 md:p-12">
          <Reveal>
            <p className="eyebrow text-moss">Our programme</p>
            <h2 className="mt-4 display text-3xl leading-tight md:text-5xl">
              Productive SDG Energy Access Programme
            </h2>
            <div className="mt-6 max-w-3xl space-y-5 text-base leading-7 text-muted md:text-lg">
              <p>
                Mobilising partnerships and resources to deliver clean-energy
                solutions across essential services and productive sectors.
              </p>
              <p>
                These are more than energy interventions. They are investments
                in people, productivity, environmental sustainability and
                economic development.
              </p>
            </div>
            <p className="mt-8 max-w-3xl font-display text-2xl italic leading-snug text-moss md:text-3xl">
              Clean energy. Productive sectors. Measurable development impact.
            </p>
          </Reveal>
        </section>

        <Reveal delay={100}>
          <div className="relative mt-12 overflow-hidden rounded-3xl border border-line">
            <Image
              src="/images/theory.jpg"
              alt="Reference imagery for Greentev Energy"
              width={1600}
              height={1000}
              className="h-72 w-full object-cover md:h-[560px]"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}