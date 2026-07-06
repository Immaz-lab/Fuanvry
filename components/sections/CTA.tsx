import { ArrowRight } from 'lucide-react';
import Reveal from '@/components/ui/Reveal';

export default function CTA() {
  return (
    <section className="pb-4 pt-8">
      <div className="container-page">
        <Reveal>
          <div className="relative overflow-hidden rounded-4xl bg-ink px-8 py-16 text-center sm:px-12 md:py-20">
            <div className="pointer-events-none absolute inset-0 bg-aurora opacity-40" />
            <div className="pointer-events-none absolute -bottom-24 left-1/2 h-64 w-[640px] -translate-x-1/2 rounded-full bg-brand-gradient opacity-30 blur-3xl" />
            <div className="relative mx-auto max-w-2xl">
              <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
                Ready to build something intelligent?
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-lg text-white/70">
                Let&apos;s turn your toughest problem into your biggest advantage.
                Book a call and get a clear plan — no obligation.
              </p>
              <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <a
                  href="#contact"
                  className="btn w-full bg-white text-ink shadow-soft hover:-translate-y-0.5 hover:shadow-lift sm:w-auto"
                >
                  Book a strategy call
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="mailto:hello@funavry.com"
                  className="btn w-full border border-white/20 text-white hover:bg-white/10 sm:w-auto"
                >
                  hello@funavry.com
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
