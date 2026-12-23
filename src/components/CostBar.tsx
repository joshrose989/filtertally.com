import { formatMoney } from "@/lib/format";
import type { CostBreakdown } from "@/lib/types";

export function CostBar({ cost }: { cost: CostBreakdown }) {
  const total = Math.max(cost.total5yr, 1);
  const parts = [
    { key: "upfront", label: "Unit", value: cost.upfront, color: "#0f6b62" },
    { key: "filters", label: "Filters", value: cost.filters5yr, color: "#c4a15a" },
    { key: "power", label: "Electricity", value: cost.electricity5yr, color: "#7d8ea3" },
  ];

  return (
    <div>
      <div className="bar" aria-hidden="true">
        {parts.map((part) => (
          <span
            key={part.key}
            style={{
              width: `${(part.value / total) * 100}%`,
              background: part.color,
            }}
          />
        ))}
      </div>
      <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-xs text-muted">
        {parts.map((part) => (
          <span key={part.key}>
            <span
              className="mr-1 inline-block h-2 w-2 rounded-full"
              style={{ background: part.color }}
            />
            {part.label} {formatMoney(part.value)}
          </span>
        ))}
      </div>
    </div>
  );
}
