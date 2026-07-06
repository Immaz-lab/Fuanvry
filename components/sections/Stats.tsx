'use client';

import { useEffect, useRef, useState } from 'react';
import {
  useInView,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from 'framer-motion';
import { STATS } from '@/lib/data';

function Counter({ value, suffix }: { value: string; suffix: string }) {
  const target = parseFloat(value);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const reduce = useReducedMotion();
  const motionValue = useMotionValue(0);
  const spring = useSpring(motionValue, { duration: 1600, bounce: 0 });
  const [display, setDisplay] = useState('0');

  useEffect(() => {
    if (inView) motionValue.set(target);
  }, [inView, target, motionValue]);

  useEffect(() => {
    if (reduce) {
      setDisplay(value);
      return;
    }
    const unsub = spring.on('change', (latest) => {
      setDisplay(Math.round(latest).toString());
    });
    return () => unsub();
  }, [spring, reduce, value]);

  return (
    <span ref={ref} className="font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl">
      {reduce ? value : display}
      <span className="text-gradient">{suffix}</span>
    </span>
  );
}

export default function Stats() {
  return (
    <section className="py-6">
      <div className="container-page">
        <div className="relative overflow-hidden rounded-4xl border border-slate-200/70 bg-white shadow-soft">
          <div className="pointer-events-none absolute inset-0 bg-aurora opacity-70" />
          <div className="relative grid grid-cols-2 divide-x divide-y divide-slate-100 sm:grid-cols-4 sm:divide-y-0">
            {STATS.map((stat) => (
              <div key={stat.label} className="flex flex-col items-center justify-center px-6 py-10 text-center">
                <Counter value={stat.value} suffix={stat.suffix} />
                <p className="mt-2 text-sm font-medium text-ink-muted">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
