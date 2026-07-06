import { Linkedin, Twitter, Github, ArrowUpRight } from 'lucide-react';
import Logo from '@/components/ui/Logo';

const footerLinks = {
  Services: [
    { label: 'Generative AI', href: '#services' },
    { label: 'AI Automation', href: '#services' },
    { label: 'Custom Software', href: '#services' },
    { label: 'Data & ML', href: '#services' },
    { label: 'Cloud & DevOps', href: '#services' },
  ],
  Company: [
    { label: 'Approach', href: '#approach' },
    { label: 'Industries', href: '#industries' },
    { label: 'Work', href: '#work' },
    { label: 'Client stories', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ],
};

const socials = [
  { label: 'LinkedIn', href: '#', icon: Linkedin },
  { label: 'Twitter', href: '#', icon: Twitter },
  { label: 'GitHub', href: '#', icon: Github },
];

export default function Footer() {
  return (
    <footer className="border-t border-slate-200/70 bg-canvas-soft">
      <div className="container-page py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Logo />
            <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-ink-muted">
              Funavry Technologies is an AI-first software company. We design and
              engineer intelligent products that help ambitious teams move faster.
            </p>
            <div className="mt-6 flex gap-2.5">
              {socials.map((s) => {
                const Icon = s.icon;
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    aria-label={s.label}
                    className="grid h-10 w-10 place-items-center rounded-xl border border-slate-200 bg-white text-ink-muted transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-200 hover:text-brand-600"
                  >
                    <Icon className="h-[18px] w-[18px]" />
                  </a>
                );
              })}
            </div>
          </div>

          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading} className="lg:col-span-2">
              <h3 className="text-sm font-semibold text-ink">{heading}</h3>
              <ul className="mt-4 space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-ink-muted transition-colors hover:text-brand-600"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold text-ink">Get in touch</h3>
            <a
              href="mailto:hello@funavry.com"
              className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-brand-600 hover:underline"
            >
              hello@funavry.com
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a href="#contact" className="btn-primary mt-6 w-full">
              Start a project
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-slate-200/70 pt-8 sm:flex-row">
          <p className="text-sm text-ink-faint">
            © {new Date().getFullYear()} Funavry Technologies. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-ink-faint">
            <a href="#" className="transition-colors hover:text-ink-muted">
              Privacy
            </a>
            <a href="#" className="transition-colors hover:text-ink-muted">
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
