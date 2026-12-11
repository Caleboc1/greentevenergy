import type { Metadata } from "next";
import PageHero from "@/components/page-hero";
import Reveal from "@/components/reveal";
import { Icon } from "@/components/icons";
import ContactForm from "@/components/contact-form";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Anuoluwapo Abdullahi at Greentev Energy for a system quote, a project discussion or a partnership enquiry.",
};

const nextSteps = [
  {
    index: "01",
    title: "We reply",
    text: "We read your enquiry and ask what we need to understand the requirement.",
  },
  {
    index: "02",
    title: "We assess",
    text: "For larger projects, we look at the site, the load and the practical options.",
  },
  {
    index: "03",
    title: "We propose",
    text: "You get a clear configuration, pricing discussion and a sensible next step.",
  },
] as const;

export default function Contact() {
  return (
    <>
      <PageHero
        eyebrow="03 — Contact"
        title={
          <>
            Let&apos;s power what{" "}
            <span className="text-moss">matters.</span>
          </>
        }
        intro="Tell us about the space you need to power, or the partnership you want to build. Anuoluwapo Abdullahi handles enquiries and will reply with a practical next step."
      />

      <section className="py-16 md:py-24">
        <div className="container-wide grid gap-10 lg:grid-cols-[.9fr_1.1fr] lg:gap-16">
          <Reveal>
            <div className="border border-ink/15 bg-cream/50 p-6 md:p-8">
              <p className="eyebrow text-moss">Direct contact</p>
              <p className="mt-6 font-display text-3xl leading-tight">
                Anuoluwapo Abdullahi
              </p>

              <div className="mt-6 space-y-4 text-sm">
                <a
                  href="mailto:abdullahianuoluwapo@yahoo.com"
                  className="flex items-start gap-3 border-t border-line pt-4 transition-colors hover:text-moss"
                >
                  <Icon name="mail" className="mt-1 h-4 w-4 shrink-0" />
                  <span>
                    <span className="block text-[10px] font-extrabold uppercase tracking-[0.16em] text-muted">
                      Email
                    </span>
                    abdullahianuoluwapo@yahoo.com
                  </span>
                </a>
                <a
                  href="tel:+2349034745418"
                  className="flex items-start gap-3 border-t border-line pt-4 transition-colors hover:text-moss"
                >
                  <Icon name="phone" className="mt-1 h-4 w-4 shrink-0" />
                  <span>
                    <span className="block text-[10px] font-extrabold uppercase tracking-[0.16em] text-muted">
                      Phone
                    </span>
                    +234 903 474 5418
                  </span>
                </a>
                <p className="flex items-start gap-3 border-t border-line pt-4">
                  <Icon name="pin" className="mt-1 h-4 w-4 shrink-0" />
                  <span>
                    <span className="block text-[10px] font-extrabold uppercase tracking-[0.16em] text-muted">
                      Address
                    </span>
                    {site.address}
                  </span>
                </p>
              </div>

              <div className="mt-6 border-t border-line pt-6">
                <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-muted">
                  Prefer to talk?
                </p>
                <a
                  href="tel:+2349034745418"
                  className="btn btn-ghost mt-3 w-full"
                >
                  <Icon name="phone" className="h-4 w-4" />
                  Call {site.phoneDisplay}
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <ContactForm />
          </Reveal>
        </div>
      </section>

      <section className="border-t border-line bg-paper-2/40 py-16">
        <div className="container-wide">
          <Reveal>
            <p className="eyebrow text-moss">What happens next</p>
            <h2 className="mt-4 display text-4xl md:text-5xl">
              A clear, low-pressure path.
            </h2>
          </Reveal>

          <ol className="mt-10 grid gap-4 md:grid-cols-3">
            {nextSteps.map((step, index) => (
              <Reveal key={step.title} delay={index * 70}>
                <li className="h-full border-t-2 border-ink pt-4">
                  <p className="font-mono text-xs text-muted">{step.index}</p>
                  <h2 className="mt-4 font-display text-2xl">{step.title}</h2>
                  <p className="mt-3 text-sm leading-6 text-muted">
                    {step.text}
                  </p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}