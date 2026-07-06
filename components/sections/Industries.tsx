import Reveal from '@/components/ui/Reveal';
import SectionHeading from '@/components/ui/SectionHeading';
import { INDUSTRIES } from '@/lib/data';

export default function Industries() {
  return (
    <section id="industries" className="scroll-mt-24 py-24 md:py-32">
      <div className="container-page">
        <SectionHeading
          eyebrow="Industries"
          title="Deep expertise where AI matters most"
          description="We pair engineering craft with domain fluency, so the systems we build are grounded in how your business actually runs."
        />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES.map((industry, i) => {
            const Icon = industry.icon;
            return (
              <Reveal key={industry.name} delay={i * 0.05}>
                <div className="group flex items-center gap-4 rounded-2xl border border-slate-200/70 bg-white p-5 shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-lift">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600 transition-colors duration-300 group-hover:bg-brand-gradient group-hover:text-white">
                    <Icon className="h-6 w-6" strokeWidth={1.75} />
                  </span>
                  <div>
                    <h3 className="font-display font-bold text-ink">{industry.name}</h3>
                    <p className="text-sm text-ink-muted">{industry.blurb}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
