import Link from 'next/link';

export default function Logo({ className = '' }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label="Funavry Technologies home"
      className={`group inline-flex items-center gap-2.5 ${className}`}
    >
      <span className="relative grid h-9 w-9 place-items-center rounded-xl bg-brand-gradient shadow-glow">
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M4 20V5.5C4 4.67 4.67 4 5.5 4H19"
            stroke="white"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M4 12.25H15"
            stroke="white"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <circle cx="18.5" cy="18.5" r="2.2" fill="white" />
        </svg>
      </span>
      <span className="font-display text-lg font-bold tracking-tight text-ink">
        Funavry
        <span className="text-brand-600">.</span>
      </span>
    </Link>
  );
}
