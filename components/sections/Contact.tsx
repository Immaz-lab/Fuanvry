'use client';

import { useState, type FormEvent } from 'react';
import { ArrowRight, CheckCircle2, Mail, MapPin, Clock } from 'lucide-react';

const services = [
  'Generative AI / LLM app',
  'AI automation',
  'Custom software',
  'Data & ML engineering',
  'Cloud & DevOps',
  'Not sure yet',
];

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // Front-end only demo submission — wire to your backend / CRM here.
    setSubmitted(true);
  }

  return (
    <section id="contact" className="scroll-mt-24 py-24 md:py-32">
      <div className="container-page">
        <div className="overflow-hidden rounded-4xl border border-slate-200/70 bg-white shadow-lift">
          <div className="grid lg:grid-cols-5">
            {/* Left info panel */}
            <div className="relative overflow-hidden bg-brand-gradient p-8 text-white sm:p-10 lg:col-span-2">
              <div className="pointer-events-none absolute -right-16 -top-16 h-52 w-52 rounded-full bg-white/10 blur-2xl" />
              <div className="relative">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-widest">
                  Let&apos;s build
                </span>
                <h2 className="mt-5 font-display text-3xl font-bold leading-tight sm:text-4xl">
                  Tell us what you want to build
                </h2>
                <p className="mt-4 text-white/85">
                  Book a free 30-minute strategy call. We&apos;ll map the fastest
                  path from idea to a working, intelligent product.
                </p>

                <ul className="mt-10 space-y-5 text-sm">
                  <li className="flex items-center gap-3">
                    <Mail className="h-5 w-5 shrink-0 text-white/80" />
                    <a href="mailto:hello@funavry.com" className="hover:underline">
                      hello@funavry.com
                    </a>
                  </li>
                  <li className="flex items-center gap-3">
                    <Clock className="h-5 w-5 shrink-0 text-white/80" />
                    Replies within one business day
                  </li>
                  <li className="flex items-center gap-3">
                    <MapPin className="h-5 w-5 shrink-0 text-white/80" />
                    Working with teams worldwide
                  </li>
                </ul>
              </div>
            </div>

            {/* Right form */}
            <div className="p-8 sm:p-10 lg:col-span-3">
              {submitted ? (
                <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                  <span className="grid h-16 w-16 place-items-center rounded-full bg-emerald-50 text-emerald-500">
                    <CheckCircle2 className="h-8 w-8" />
                  </span>
                  <h3 className="mt-6 font-display text-2xl font-bold text-ink">
                    Thanks — message received
                  </h3>
                  <p className="mt-2 max-w-sm text-ink-muted">
                    We&apos;ll be in touch within one business day. In the
                    meantime, feel free to email us directly at hello@funavry.com.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="btn-ghost mt-8"
                  >
                    Send another
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="grid gap-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label="Full name" htmlFor="name">
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        autoComplete="name"
                        placeholder="Jane Doe"
                        className="input"
                      />
                    </Field>
                    <Field label="Work email" htmlFor="email">
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        placeholder="jane@company.com"
                        className="input"
                      />
                    </Field>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label="Company" htmlFor="company">
                      <input
                        id="company"
                        name="company"
                        type="text"
                        placeholder="Company Inc."
                        className="input"
                      />
                    </Field>
                    <Field label="What do you need?" htmlFor="service">
                      <select id="service" name="service" className="input" defaultValue="">
                        <option value="" disabled>
                          Select a service
                        </option>
                        {services.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </Field>
                  </div>

                  <Field label="Project details" htmlFor="message">
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      required
                      placeholder="Tell us about your goals, timeline, and what success looks like…"
                      className="input resize-none"
                    />
                  </Field>

                  <button type="submit" className="btn-primary mt-1 w-full sm:w-auto">
                    Send message
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <p className="text-xs text-ink-faint">
                    By submitting, you agree to be contacted about your enquiry.
                    We never share your details.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .input {
          width: 100%;
          border-radius: 0.9rem;
          border: 1px solid rgb(226 232 240);
          background: #fff;
          padding: 0.7rem 0.95rem;
          font-size: 0.925rem;
          color: #0B1120;
          transition: border-color .2s, box-shadow .2s;
        }
        .input::placeholder { color: #94A3B8; }
        .input:focus {
          outline: none;
          border-color: #818CF8;
          box-shadow: 0 0 0 4px rgba(99,102,241,0.12);
        }
      `}</style>
    </section>
  );
}

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <label htmlFor={htmlFor} className="block">
      <span className="mb-1.5 block text-sm font-medium text-ink-soft">{label}</span>
      {children}
    </label>
  );
}
