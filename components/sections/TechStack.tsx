import Reveal from '@/components/ui/Reveal';
import { TECH } from '@/lib/data';

export default function TechStack() {
  return (
    <section className="py-20">
      <div className="container-page">
        <Reveal className="text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-ink-faint">
            The modern AI stack, mastered
          </p>
        </Reveal>
        <Reveal delay={0.05}>
          <ul className="mx-auto mt-8 flex max-w-4xl flex-wrap items-center justify-center gap-2.5">
            {TECH.map((tech) => (
              <li
                key={tech}
                className="cursor-default rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-ink-soft shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-200 hover:text-brand-700 hover:shadow-soft"
              >
                {tech}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
