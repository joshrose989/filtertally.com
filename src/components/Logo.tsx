export function LogoMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
    >
      <rect width="40" height="40" rx="12" fill="#0D7A70" />
      <path
        d="M11 13.5h18M11 20h18M11 26.5h12"
        stroke="#F3F0E8"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M27.2 24.2 30.4 27.4 35.2 21.6"
        stroke="#F6EDD4"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <LogoMark />
      <span className="flex flex-col leading-none">
        <span className="serif text-[1.45rem] tracking-tight">FilterTally</span>
        {compact ? null : (
          <span className="mt-1 hidden text-[0.72rem] font-semibold tracking-wide text-muted lg:inline">
            CADR sizing · 5-year cost
          </span>
        )}
      </span>
    </span>
  );
}
