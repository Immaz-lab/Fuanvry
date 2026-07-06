import { ArrowUpRight } from 'lucide-react';
import Reveal from '@/components/ui/Reveal';
import SectionHeading from '@/components/ui/SectionHeading';
import { CASE_STUDIES } from '@/lib/data';

export default function Work() {
  return (
    <section id="work" className="scroll-mt-24 py-24 md:py-32">
      <div className="container-page">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            align="left"
            eyebrow="Selected work"
            title="Outcomes we've engineered"
            description="A snapshot of what happens when AI is built into the core of a product."
            className="md:max-w-xl"
          />
          <Reveal>
            <a href="#contact" className="btn-ghost">
              Start a project
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {CASE_STUDIES.map((study, i) => (
            <Reveal key={study.title} delay={i * 0.07}>
              <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200/70 bg-white p-7 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
                <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-brand-gradient opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-20" />
                <span className="w-fit rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">
                  {study.tag}
                </span>
                <h3 className="mt-5 font-display text-xl font-bold leading-snug text-ink">
                  {study.title}
                </h3>
                <p className="mt-3 flex-1 text-[15px] leading-relaxed text-ink-muted">
                  {study.result}
                </p>
                <div className="mt-6 flex items-end justify-between border-t border-slate-100 pt-5">
                  <div>
                    <p className="font-display text-3xl font-bold text-gradient">
                      {study.metric}
                    </p>
                    <p className="text-sm text-ink-muted">{study.metricLabel}</p>
                  </div>
                  <ArrowUpRight className="h-5 w-5 text-ink-faint transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-600" />
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
