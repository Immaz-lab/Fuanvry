'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Sparkles, Play, CheckCircle2 } from 'lucide-react';

const trustPoints = ['AI strategy', 'Product build', 'ML engineering', 'Cloud & scale'];

export default function Hero() {
  const reduce = useReducedMotion();

  const container = {
    hidden: {},
    show: {
      transition: { staggerChildren: 0.08, delayChildren: 0.05 },
    },
  };
  const item = {
    hidden: { opacity: 0, y: reduce ? 0 : 24 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
    },
  };

  return (
    <section className="relative overflow-hidden pt-28 md:pt-36">
      {/* Backgrounds */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-aurora" />
      <div className="pointer-events-none absolute inset-0 -z-10 grid-texture mask-fade-b opacity-60" />
      <div className="pointer-events-none absolute -top-24 left-1/2 -z-10 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-brand-gradient opacity-[0.12] blur-3xl" />

      <div className="container-page">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="mx-auto max-w-4xl text-center"
        >
          <motion.div variants={item} className="flex justify-center">
            <span className="eyebrow">
              <Sparkles className="h-3.5 w-3.5" />
              AI-first software company
            </span>
          </motion.div>

          <motion.h1
            variants={item}
            className="mt-6 font-display text-4xl font-bold leading-[1.05] tracking-tight text-ink sm:text-6xl md:text-7xl"
          >
            Intelligent software,
            <br className="hidden sm:block" />{' '}
            <span className="text-gradient">engineered to think.</span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-ink-muted"
          >
            Funavry Technologies builds AI-native products, custom software, and
            machine-learning systems that help ambitious teams work faster,
            decide smarter, and scale further.
          </motion.p>

          <motion.div
            variants={item}
            className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
          >
            <a href="#contact" className="btn-primary w-full sm:w-auto">
              Start your project
              <ArrowRight className="h-4 w-4" />
            </a>
            <a href="#work" className="btn-ghost w-full sm:w-auto">
              <Play className="h-4 w-4" />
              See our work
            </a>
          </motion.div>

          <motion.ul
            variants={item}
            className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-ink-muted"
          >
            {trustPoints.map((p) => (
              <li key={p} className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-brand-500" />
                {p}
              </li>
            ))}
          </motion.ul>
        </motion.div>

        {/* Product mockup */}
        <motion.div
          initial={{ opacity: 0, y: reduce ? 0 : 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto mt-16 max-w-5xl"
        >
          <HeroMockup />
        </motion.div>
      </div>
    </section>
  );
}

function HeroMockup() {
  return (
    <div className="relative">
      <div className="pointer-events-none absolute -inset-x-10 -bottom-8 -top-8 -z-10 rounded-[2.5rem] bg-brand-gradient opacity-20 blur-2xl" />
      <div className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-lift">
        {/* Top bar */}
        <div className="flex items-center gap-2 border-b border-slate-100 bg-canvas-soft px-5 py-3.5">
          <span className="h-3 w-3 rounded-full bg-red-300" />
          <span className="h-3 w-3 rounded-full bg-amber-300" />
          <span className="h-3 w-3 rounded-full bg-emerald-300" />
          <div className="mx-auto flex items-center gap-2 rounded-full bg-white px-4 py-1 text-xs text-ink-faint shadow-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
            funavry.ai / console
          </div>
        </div>

        {/* Body */}
        <div className="grid gap-4 p-5 sm:grid-cols-12 sm:p-7">
          {/* Chat panel */}
          <div className="sm:col-span-7">
            <div className="rounded-2xl border border-slate-100 bg-canvas-soft p-5">
              <div className="mb-4 flex items-center gap-2">
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand-gradient">
                  <Sparkles className="h-4 w-4 text-white" />
                </span>
                <span className="text-sm font-semibold text-ink">
                  Funavry Copilot
                </span>
                <span className="ml-auto inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-medium text-emerald-600">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  Live
                </span>
              </div>

              <div className="space-y-3">
                <div className="ml-auto max-w-[80%] rounded-2xl rounded-tr-sm bg-brand-600 px-4 py-2.5 text-sm text-white">
                  Summarize churn risk for enterprise accounts this quarter.
                </div>
                <div className="max-w-[88%] space-y-2 rounded-2xl rounded-tl-sm border border-slate-100 bg-white px-4 py-3 text-sm text-ink-soft shadow-sm">
                  <p>
                    3 accounts show elevated risk. Usage dropped{' '}
                    <span className="font-semibold text-brand-700">31%</span> and
                    support tickets rose. Recommended plays attached.
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {['Playbook', 'Owner: CS team', 'Confidence 92%'].map((t) => (
                      <span
                        key={t}
                        className="rounded-full bg-brand-50 px-2.5 py-1 text-[11px] font-medium text-brand-700"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Metrics panel */}
          <div className="grid gap-4 sm:col-span-5">
            <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
              <p className="text-xs font-medium uppercase tracking-wider text-ink-faint">
                Automation rate
              </p>
              <p className="mt-1 font-display text-3xl font-bold text-ink">
                70<span className="text-brand-600">%</span>
              </p>
              <div className="mt-3 flex h-16 items-end gap-1.5">
                {[35, 48, 42, 60, 55, 72, 68, 84].map((h, i) => (
                  <span
                    key={i}
                    style={{ height: `${h}%` }}
                    className="flex-1 rounded-t-md bg-brand-gradient opacity-90"
                  />
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
              <p className="text-xs font-medium uppercase tracking-wider text-ink-faint">
                Response time
              </p>
              <p className="mt-1 font-display text-3xl font-bold text-ink">
                &lt;100<span className="text-brand-600">ms</span>
              </p>
              <p className="mt-2 text-xs text-ink-muted">
                Real-time inference at scale
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Floating chip */}
      <div className="absolute -left-4 top-24 hidden animate-float rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-lift lg:block">
        <p className="text-xs font-medium text-ink-faint">Models deployed</p>
        <p className="font-display text-xl font-bold text-ink">340+</p>
      </div>
      <div
        className="absolute -right-4 bottom-16 hidden animate-float rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-lift lg:block"
        style={{ animationDelay: '1.5s' }}
      >
        <p className="text-xs font-medium text-ink-faint">Uptime</p>
        <p className="font-display text-xl font-bold text-ink">99.98%</p>
      </div>
    </div>
  );
}
