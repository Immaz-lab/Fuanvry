const CLIENTS = [
  'Northwind',
  'Meridian',
  'Vantage',
  'Aeronix',
  'Lumen Labs',
  'Corebyte',
  'Quantia',
  'Helioform',
];

export default function LogoMarquee() {
  return (
    <section aria-label="Trusted by teams" className="border-y border-slate-100 bg-canvas-soft py-10">
      <div className="container-page">
        <p className="text-center text-sm font-medium text-ink-faint">
          Trusted by product and data teams building what&apos;s next
        </p>
        <div className="mask-fade-x relative mt-6 overflow-hidden">
          <div className="flex w-max animate-marquee items-center gap-14">
            {[...CLIENTS, ...CLIENTS].map((name, i) => (
              <span
                key={`${name}-${i}`}
                className="font-display text-xl font-semibold tracking-tight text-ink-faint transition-colors hover:text-ink-muted"
                aria-hidden={i >= CLIENTS.length}
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
