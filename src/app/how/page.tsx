import type { Metadata } from "next";
import PageHero from "@/components/page-hero";
import Reveal from "@/components/reveal";

export const metadata: Metadata = {
  title: "How we work",
  description:
    "From partnerships to measurable impact: how we mobilise, develop, deliver and measure clean-energy projects.",
};

const steps = [
  {
    title: "Mobilise",
    text: "Connect resources and strategic partners.",
  },
  {
    title: "Develop",
    text: "Identify and structure impactful projects.",
  },
  {
    title: "Deliver",
    text: "Coordinate clean-energy implementation.",
  },
  {
    title: "Measure",
    text: "Track outcomes and demonstrate impact.",
  },
];

export default function HowWeWork() {
  return (
    <>
      <PageHero
        eyebrow="Our approach"
        title="How we work"
        intro="From partnerships to measurable impact."
      />

      <section className="py-16 md:py-24">
        <div className="container-wide">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <Reveal key={step.title} delay={index * 60}>
                <div className="h-full border-t-2 border-ink pt-4">
                  <p className="font-mono text-xs text-muted">0{index + 1}</p>
                  <h2 className="mt-4 font-display text-3xl leading-tight">
                    {step.title}
                  </h2>
                  <p className="mt-3 text-sm leading-6 text-muted">{step.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-paper-2/40 py-16 md:py-20">
        <div className="container-wide text-center">
          <Reveal>
            <p className="mx-auto max-w-4xl font-display text-3xl leading-snug text-ink md:text-5xl">
              We connect the right people and resources to make change happen.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}