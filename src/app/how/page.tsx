import type { Metadata } from "next";
import Image from "next/image";
import Reveal from "@/components/reveal";

export const metadata: Metadata = {
  title: "Our Approach",
  description:
    "From partnerships to measurable impact: how we mobilise, develop, deliver and measure clean-energy projects.",
};

const steps = [
  {
    title: "Mobilise",
    text: "Connect resources and strategic partners.",
    image: "/images/mobilise.jpg",
  },
  {
    title: "Develop",
    text: "Identify and structure impactful projects.",
    image: "/images/develop.jpg",
  },
  {
    title: "Deliver",
    text: "Coordinate clean-energy implementation.",
    image: "/images/deliver.jpg",
  },
  {
    title: "Measure",
    text: "Track outcomes and demonstrate impact.",
    image: "/images/measure.jpg",
  },
];

export default function HowWeWork() {
  return (
    <>
      <section className="border-b border-line bg-white py-20 md:py-28">
        <div className="container-wide text-center">
          <h1 className="font-display text-4xl font-bold text-ink md:text-6xl">
            Our Approach
          </h1>
          <p className="mx-auto mt-4 max-w-3xl text-lg font-bold leading-8 text-muted md:text-2xl">
            From partnerships to measurable impact.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container-wide">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <Reveal key={step.title} delay={index * 60}>
                <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white">
                  <div className="relative aspect-video w-full overflow-hidden">
                    <Image
                      src={step.image}
                      alt={step.title}
                      fill
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex-1 p-5">
                    <p className="font-mono text-xs text-muted">0{index + 1}</p>
                    <h2 className="mt-3 font-display text-2xl leading-tight">
                      {step.title}
                    </h2>
                    <p className="mt-2 text-sm leading-6 text-muted">
                      {step.text}
                    </p>
                  </div>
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
