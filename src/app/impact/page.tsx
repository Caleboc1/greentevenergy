import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/page-hero";
import Reveal from "@/components/reveal";

export const metadata: Metadata = {
  title: "Our impact",
  description:
    "Beyond access to electricity: better healthcare, stronger food systems, improved learning, more productive businesses and stronger livelihoods.",
};

export default function Impact() {
  return (
    <>
      <PageHero
        eyebrow="Our impact"
        title="Beyond access to electricity."
        intro="Better healthcare. Stronger food systems. Improved learning environments. More productive businesses. Stronger livelihoods."
      />

      <section className="pb-16 md:pb-24">
        <div className="container-wide max-w-4xl">
          <Reveal>
            <p className="text-base leading-7 text-muted md:text-lg">
              We focus on the development outcomes that reliable clean energy
              makes possible.
            </p>
          </Reveal>

          <Reveal delay={100}>
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {[
                { src: "/images/galadimawa.jpg", alt: "Galadimawa Public Health Centre" },
                { src: "/images/galadimawa-2.jpg", alt: "Galadimawa Public Health Centre" },
                { src: "/images/godspower-farma.jpg", alt: "Godspower Farma, Lagos" },
                { src: "/images/godspower-farma-2.jpg", alt: "Godspower Farma, Lagos" },
              ].map((image) => (
                <div
                  key={image.src}
                  className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-line"
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(min-width: 640px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={100} className="mt-10 text-center">
            <p className="mx-auto max-w-4xl font-display text-2xl leading-snug text-ink md:text-4xl">
              It&apos;s not just about powering facilities. It&apos;s about
              empowering lives and economies.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
