import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/page-hero";
import Reveal from "@/components/reveal";
import { Icon } from "@/components/icons";
import { sectors, site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "EM-ONE brings reliable, renewable power to 13 Nigerian health centres. See the delivery model and the sectors the programme is designed for.",
};

const deliveryNotes: Record<string, string> = {
  Assessment:
    "Understand the site, the load and the constraints before anything is designed.",
  Customization:
    "Shape a system around the appliances you actually run.",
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

export default function Projects() {
  return (
    <>
      <PageHero
        eyebrow="03 — Projects"
        title={
          <>
            Beyond access to{" "}
            <span className="text-moss">electricity.</span>
          </>
        }
        intro="We focus on the development outcomes that reliable clean energy makes possible — better health, stronger food systems, improved learning and more productive enterprise."
      />

      <section className="py-16 md:py-24">
        <div className="container-wide grid gap-10 lg:grid-cols-[1.1fr_.9fr] lg:items-center">
          <Reveal>
            <p className="eyebrow text-moss">Flagship project</p>
            <h2 className="mt-4 display text-4xl md:text-5xl">
              EM-ONE: reliable, renewable power for 13 Nigerian health centres.
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-7 text-muted">
              EM-ONE provides reliable, renewable power to 13 Nigerian health
              centres. It is a practical demonstration of how clean energy can
              support essential services — and a model for how partnerships,
              design and delivery come together.
            </p>

            <dl className="mt-8 grid grid-cols-2 gap-4 border-t border-line pt-6">
              <div>
                <dt className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-muted">
                  Health centres
                </dt>
                <dd className="mt-1 font-display text-4xl leading-none">13</dd>
              </div>
              <div>
                <dt className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-muted">
                  Focus
                </dt>
                <dd className="mt-1 text-sm font-semibold leading-6">
                  Essential services and clean energy delivery
                </dd>
              </div>
            </dl>
          </Reveal>

          <Reveal delay={100}>
            <div className="relative overflow-hidden border border-ink/15">
              <Image
                src="/images/emone.jpg"
                alt="EM-ONE health centres powered by clean energy"
                width={1600}
                height={1200}
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="h-80 w-full object-cover md:h-96"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/75 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 text-cream">
                <p className="eyebrow text-lime">EM-ONE</p>
                <p className="mt-1 font-display text-2xl">
                  Power for the places that serve people.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-line bg-paper-2/40 py-16 md:py-20">
        <div className="container-wide">
          <div className="grid gap-8 lg:grid-cols-[.9fr_1.1fr] lg:items-end">
            <Reveal>
              <p className="eyebrow text-moss">What it demonstrates</p>
              <h2 className="mt-4 display text-4xl md:text-5xl">
                More than an installed system.
              </h2>
            </Reveal>
            <Reveal delay={100}>
              <p className="max-w-lg text-base leading-7 text-muted lg:justify-self-end">
                A project succeeds when the power keeps the work going — and when
                the approach can be repeated somewhere else.
              </p>
            </Reveal>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {[
              {
                title: "Essential services stay powered",
                text: "Reliable power supports the daily operations of health centres and the people who depend on them.",
              },
              {
                title: "A practical delivery model",
                text: "Assessment, design, deployment, training, support and tracking reduce risk and build local confidence.",
              },
              {
                title: "A basis for replication",
                text: "The EM-ONE approach can inform other facilities and sectors, with each installation scoped on its own terms.",
              },
            ].map((item, index) => (
              <Reveal key={item.title} delay={index * 70}>
                <div className="h-full border border-ink/15 bg-cream/60 p-6">
                  <p className="font-mono text-xs text-muted">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-8 font-display text-2xl leading-tight">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-muted">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container-wide grid gap-10 lg:grid-cols-[.9fr_1.1fr] lg:items-center">
          <Reveal>
            <p className="eyebrow text-moss">Delivery model</p>
            <h2 className="mt-4 display text-4xl md:text-5xl">
              A clear path from assessment to tracking.
            </h2>
            <p className="mt-5 max-w-lg text-base leading-7 text-muted">
              The same disciplined path applies across project sizes: understand
              the requirement, design the right system, deliver it properly, and
              keep performance visible.
            </p>
          </Reveal>

          <Reveal delay={100}>
            <ol className="grid gap-3 sm:grid-cols-2">
              {[
                "Assessment",
                "Customization",
                "Deployment",
                "Training",
                "Support",
                "Maintenance",
                "Performance tracking",
              ].map((step, index) => (
                <li
                  key={step}
                  className="flex items-start gap-3 border-b border-ink/10 py-3"
                >
                  <span className="font-mono text-xs text-muted">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>
                    <span className="text-sm font-bold">{step}</span>
                    <span className="mt-1 block text-xs leading-5 text-muted">
                      {deliveryNotes[step]}
                    </span>
                  </span>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-line bg-paper-2/40 py-16">
        <div className="container-wide">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_.9fr] lg:items-center">
            <Reveal>
              <p className="eyebrow text-moss">Programme reach</p>
              <h2 className="mt-4 display text-4xl md:text-5xl">
                Five sectors, one delivery standard.
              </h2>
              <p className="mt-5 max-w-xl text-base leading-7 text-muted">
                EM-ONE is a completed project. The other sectors show where the
                programme can apply; each installation is scoped and delivered
                case by case.
              </p>
            </Reveal>

            <Reveal delay={100}>
              <div className="grid gap-3 sm:grid-cols-2">
                {sectors.map((sector) => (
                  <div
                    key={sector.id}
                    className="border border-ink/15 bg-cream/60 p-4"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-display text-xl leading-tight">
                        {sector.name}
                      </h3>
                      <Icon name={sector.icon} className="h-4 w-4 shrink-0 text-moss" />
                    </div>
                    <p className="mt-2 text-xs leading-5 text-muted">
                      {sector.delivers}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container-wide">
          <Reveal>
            <p className="eyebrow text-moss">Impact, in plain terms</p>
            <h2 className="mt-4 display text-4xl md:text-6xl">
              What the work is for.
            </h2>
          </Reveal>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {[
              {
                value: "13",
                label: "health centres in the EM-ONE project",
              },
              {
                value: "05",
                label: "sectors the programme is designed for",
              },
              {
                value: "07",
                label: "delivery steps, from assessment to tracking",
              },
            ].map((item, index) => (
              <Reveal key={item.label} delay={index * 70}>
                <div className="h-full border border-ink/15 bg-cream/50 p-6">
                  <p className="font-display text-6xl leading-none text-moss">
                    {item.value}
                  </p>
                  <p className="mt-4 text-sm font-semibold leading-6">
                    {item.label}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-6">
            <div className="flex flex-col gap-3 border-t border-line pt-5 text-xs leading-5 text-muted sm:flex-row sm:items-center sm:justify-between">
              <p>
                EM-ONE is the completed project reference. Sector coverage
                describes programme reach, not a claim that every listed
                installation is complete.
              </p>
              <Link href="/contact" className="btn btn-ghost shrink-0 !px-5 !py-3">
                Discuss a project
                <Icon name="arrow" className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-ink py-20 text-cream md:py-24">
        <div className="container-wide grid gap-10 lg:grid-cols-[1.2fr_.8fr] lg:items-center">
          <Reveal>
            <p className="eyebrow text-lime">Let&apos;s partner</p>
            <h2 className="mt-4 display text-4xl md:text-6xl">
              Put your next project to work.
            </h2>
            <p className="mt-5 max-w-xl text-cream/65">
              If you have a facility, a programme or a partnership in mind, tell
              us what needs to run. We will help you work out what comes next.
            </p>
          </Reveal>
          <Reveal delay={100} className="flex flex-col items-start gap-4 lg:items-end">
            <Link href="/contact" className="btn btn-lime text-lg">
              Start a conversation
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