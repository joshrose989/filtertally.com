import type { Metadata } from "next";
import Link from "next/link";
import { DATASET, MODELS, modelTitle } from "@/lib/catalog";
import { formatCadr, formatMoney, formatNumber } from "@/lib/format";

export const metadata: Metadata = {
  title: "ENERGY STAR air purifier catalog",
  description:
    "Browse certified room air cleaners with smoke CADR, annual energy use, and estimated 5-year ownership cost.",
  alternates: { canonical: "/models" },
};

export default function ModelsPage() {
  const models = [...MODELS].sort((a, b) => b.smokeCadr - a.smokeCadr);

  return (
    <main className="wrap py-10">
      <p className="eyebrow">Catalog</p>
      <h1 className="serif mt-2 text-4xl tracking-tight">
        Certified models in this calculator
      </h1>
      <p className="mt-3 max-w-2xl text-muted">
        {models.length} popular ENERGY STAR certified room air cleaners. CADR,
        certified room size, and annual kWh are from the EPA {DATASET.name}{" "}
        dataset. Prices are estimates.
      </p>
      <div className="mt-8 grid gap-3">
        {models.map((model) => (
          <Link
            key={model.slug}
            href={`/models/${model.slug}`}
            className="card flex flex-col gap-2 p-4 no-underline md:flex-row md:items-center md:justify-between"
          >
            <div>
              <p className="serif text-2xl">{modelTitle(model)}</p>
              <p className="text-sm text-muted">
                {model.modelNumber} · certified room {formatNumber(model.roomSizeSqFt)} sq ft
              </p>
            </div>
            <div className="flex flex-wrap gap-4 text-sm">
              <span>Smoke {formatCadr(model.smokeCadr)}</span>
              <span>{formatNumber(model.annualKwh, 0)} kWh/yr</span>
              <span>Est. {formatMoney(model.estimatedStreetPrice)}</span>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
