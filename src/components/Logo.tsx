import { useId } from "react";

export function LogoMark({ className = "h-10 w-10 shrink-0" }: { className?: string }) {
  const clipId = `${useId().replace(/:/g, "")}-bowl`;

  return (
    <svg
      className={className}
      viewBox="0 0 128 128"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <clipPath id={clipId}>
          <circle cx="64" cy="64" r="54.2" />
        </clipPath>
      </defs>
      <path
        fill="#135D53"
        d="M108.59 104.15A60 60 0 1 1 49.48 5.78L51.03 11.99A53.6 53.6 0 1 0 103.83 99.87Z"
      />
      <path
        fill="#7FA99B"
        d="M49.48 5.78A60 60 0 0 1 108.59 104.15L103.83 99.87A53.6 53.6 0 0 0 51.03 11.99Z"
      />
      <g clipPath={`url(#${clipId})`}>
        <path
          fill="#0F6E61"
          d="M8.8 83.4C15.6 80.2 23.8 81.2 32.4 86.2 43.2 92.4 53.6 100.6 65.4 105.8 76.2 110.6 87.4 111.8 97.6 107.4 103.4 104.9 107.8 101.2 111.2 97.2 110.4 105.6 105.6 112.6 98.2 116.6 88.6 121.8 76.4 123.2 65.2 120.4 50.6 116.8 38.2 108.2 27.4 99.6 19.6 93.4 13.2 89.2 8.8 88.4 8.2 86.6 8.2 84.8 8.8 83.4Z"
        />
        <path
          fill="none"
          stroke="#F4F8F6"
          strokeWidth="1.85"
          strokeLinecap="round"
          d="M25.6 91.4C36.4 98.4 48.2 105.8 61.2 109.8 71.2 112.8 81.2 111.6 89.6 106.8"
        />
        <path
          fill="#7FA99B"
          d="M9.6 73.6C14.6 67.4 23.6 63.2 33.6 63.4 43.8 63.6 52.6 68.8 61.8 75.2 72 82.2 82.2 89.6 93.2 91.6 101.6 93.1 109.6 90 115.8 83.8 118.4 81.2 119.8 80.8 119.2 83.6 117.4 90 111.8 95.4 104 98.6 93.6 102.8 82.2 100.6 71.8 95 60.8 89.1 51.2 81.6 41.6 76.8 32.8 72.4 24.2 72.2 17 76 12.8 78.2 9.8 81.4 8.2 84.8 7.4 81.4 7.8 76.6 9.6 73.6Z"
        />
        <path fill="#0F6E61" d="M63.4 56.6 72.2 50.6 72.2 78.4 63.4 78.4Z" />
        <path fill="#0F6E61" d="M77.2 47.8 86.2 41.4 86.2 80 77.2 80Z" />
        <path fill="#0F6E61" d="M91.6 36.8 100.8 30 100.8 81.6 91.6 81.6Z" />
      </g>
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
