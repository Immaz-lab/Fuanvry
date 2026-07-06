import Reveal from '@/components/ui/Reveal';
import SectionHeading from '@/components/ui/SectionHeading';
import { PROCESS } from '@/lib/data';

export default function Process() {
  return (
    <section className="relative scroll-mt-24 overflow-hidden py-24 md:py-32">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-canvas-soft" />
      <div className="container-page">
        <SectionHeading
          eyebrow="How we work"
          title="From idea to production in four moves"
          description="A transparent, senior-led process that de-risks AI delivery and keeps you in control at every step."
        />

        <div className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {PROCESS.map((step, i) => {
            const Icon = step.icon;
            return (
              <Reveal key={step.no} delay={i * 0.08}>
                <div className="group relative h-full rounded-3xl border border-slate-200/70 bg-white p-7 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
                  <span className="font-display text-5xl font-bold text-brand-100 transition-colors duration-300 group-hover:text-brand-200">
                    {step.no}
                  </span>
                  <span className="mt-4 grid h-11 w-11 place-items-center rounded-xl bg-brand-gradient text-white shadow-glow">
                    <Icon className="h-5 w-5" strokeWidth={1.75} />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-bold text-ink">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
