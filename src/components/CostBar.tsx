import { formatMoney } from "@/lib/format";
import type { CostBreakdown } from "@/lib/types";

const PARTS = [
  { key: "upfront", label: "Upfront", color: "var(--cost-unit)" },
  { key: "filters", label: "5-yr filters", color: "var(--cost-filters)" },
  { key: "power", label: "5-yr electricity", color: "var(--cost-power)" },
] as const;

export function CostBar({ cost }: { cost: CostBreakdown }) {
  const total = Math.max(cost.total5yr, 1);
  const values = {
    upfront: cost.upfront,
    filters: cost.filters5yr,
    power: cost.electricity5yr,
  };

  return (
    <div>
      <div className="mb-2 flex items-center justify-between gap-3 text-xs font-bold text-muted">
        <span>Where the 5-year money goes</span>
        <span className="num">{formatMoney(cost.total5yr)}</span>
      </div>
      <div className="bar" aria-hidden="true">
        {PARTS.map((part) => (
          <span
            key={part.key}
            style={{
              width: `${(values[part.key] / total) * 100}%`,
              background: part.color,
            }}
          />
        ))}
      </div>
      <div className="mt-2.5 grid gap-2 sm:grid-cols-3">
        {PARTS.map((part) => (
          <div
            key={part.key}
            className="flex items-center justify-between gap-2 rounded-xl bg-paper px-2.5 py-1.5 text-xs"
          >
            <span className="flex items-center gap-1.5 font-semibold text-muted">
              <span
                className="inline-block h-2.5 w-2.5 rounded-full"
                style={{ background: part.color }}
              />
              {part.label}
            </span>
            <span className="num font-bold">{formatMoney(values[part.key])}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
