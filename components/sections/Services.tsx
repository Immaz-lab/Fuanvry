import { ArrowUpRight, Check } from 'lucide-react';
import Reveal from '@/components/ui/Reveal';
import SectionHeading from '@/components/ui/SectionHeading';
import { SERVICES } from '@/lib/data';

export default function Services() {
  return (
    <section id="services" className="scroll-mt-24 py-24 md:py-32">
      <div className="container-page">
        <SectionHeading
          eyebrow="What we do"
          title={
            <>
              Full-stack capabilities,
              <br className="hidden sm:block" /> unified by AI
            </>
          }
          description="From strategy to production, we cover the entire lifecycle of building intelligent software — so you have one accountable partner, not five vendors."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {SERVICES.map((service, i) => {
            const Icon = service.icon;
            return (
              <Reveal
                key={service.title}
                delay={i * 0.06}
                className={service.span ? 'md:col-span-2' : 'md:col-span-1'}
              >
                <article className="group card-interactive h-full">
                  <div className="flex items-start justify-between">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-50 text-brand-600 transition-colors duration-300 group-hover:bg-brand-gradient group-hover:text-white">
                      <Icon className="h-6 w-6" strokeWidth={1.75} />
                    </span>
                    <ArrowUpRight className="h-5 w-5 text-ink-faint transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-600" />
                  </div>

                  <h3 className="mt-6 font-display text-xl font-bold text-ink">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-ink-muted">
                    {service.description}
                  </p>

                  <ul
                    className={`mt-5 gap-x-6 gap-y-2 text-sm text-ink-soft ${
                      service.span ? 'grid sm:grid-cols-3' : 'grid grid-cols-1'
                    }`}
                  >
                    {service.points.map((point) => (
                      <li key={point} className="flex items-center gap-2">
                        <Check className="h-4 w-4 shrink-0 text-brand-500" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
