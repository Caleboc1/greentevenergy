export default function PageHero({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: React.ReactNode;
  intro: string;
}) {
  return (
    <section className="relative overflow-hidden border-b border-line">
      <div className="container-wide py-16 md:py-24">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_.8fr] lg:items-end">
          <div>
            <p className="eyebrow text-moss">{eyebrow}</p>
            <h1 className="mt-5 display text-5xl leading-[0.98] md:text-7xl">
              {title}
            </h1>
          </div>
          <div className="lg:pb-2">
            <p className="max-w-lg text-base leading-7 text-muted">{intro}</p>
            <div className="mt-6 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.16em] text-muted">
              <span className="h-px w-10 bg-ink/30" />
              Abuja, Nigeria
            </div>
          </div>
        </div>
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full border border-line/70"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full border border-line/50"
      />
    </section>
  );
}