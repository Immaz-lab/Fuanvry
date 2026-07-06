import { ArrowRight } from 'lucide-react';
import Reveal from '@/components/ui/Reveal';
import { APPROACH } from '@/lib/data';

export default function Approach() {
  return (
    <section id="approach" className="scroll-mt-24 py-24 md:py-32">
      <div className="container-page">
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
          {/* Left: sticky heading */}
          <div className="lg:sticky lg:top-28 lg:h-fit">
            <Reveal>
              <span className="eyebrow">Why AI-first</span>
              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl md:text-[2.75rem] md:leading-[1.1]">
                A different kind of software partner
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-ink-muted">
                Most agencies treat AI as a feature. We treat it as the
                foundation. That single shift changes how we design, what we
                build, and the results you get.
              </p>
              <a href="#contact" className="btn-primary mt-8">
                Talk to an engineer
                <ArrowRight className="h-4 w-4" />
              </a>

              <div className="mt-10 rounded-3xl border border-slate-200/70 bg-canvas-soft p-6">
                <p className="font-display text-lg font-semibold text-ink">
                  “We measure success in outcomes shipped — not hours billed.”
                </p>
                <p className="mt-3 text-sm text-ink-muted">
                  The Funavry engineering principle
                </p>
              </div>
            </Reveal>
          </div>

          {/* Right: list */}
          <div className="space-y-4">
            {APPROACH.map((item, i) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={i * 0.06}>
                  <div className="group flex gap-5 rounded-3xl border border-slate-200/70 bg-white p-6 shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-lift">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-brand-50 text-brand-600 transition-colors duration-300 group-hover:bg-brand-gradient group-hover:text-white">
                      <Icon className="h-6 w-6" strokeWidth={1.75} />
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-bold text-ink">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-[15px] leading-relaxed text-ink-muted">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
