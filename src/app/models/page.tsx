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
    <main className="wrap page-hero pb-12">
      <p className="eyebrow">Catalog</p>
      <h1 className="serif mt-2 text-4xl tracking-tight md:text-5xl">
        Certified models in this calculator
      </h1>
      <p className="mt-3 max-w-2xl text-lg leading-7 text-muted">
        {models.length} popular ENERGY STAR certified room air cleaners. CADR,
        certified room size, and annual kWh are from the EPA {DATASET.name}{" "}
        dataset. Prices are estimates.
      </p>
      <div className="mt-8 grid gap-3">
        {models.map((model) => (
          <Link
            key={model.slug}
            href={`/models/${model.slug}`}
            className="card flex flex-col gap-3 p-5 no-underline md:flex-row md:items-center md:justify-between"
          >
            <div>
              <div className="flex flex-wrap gap-2">
                <span className="badge badge-star">ENERGY STAR</span>
                {model.mostEfficient ? (
                  <span className="badge badge-meets">Most Efficient</span>
                ) : null}
              </div>
              <p className="serif mt-2 text-2xl">{modelTitle(model)}</p>
              <p className="text-sm text-muted">
                {model.modelNumber} · certified room {formatNumber(model.roomSizeSqFt)} sq ft
              </p>
            </div>
            <div className="grid grid-cols-3 gap-3 text-sm md:min-w-[22rem]">
              <span className="rounded-2xl bg-paper px-3 py-2">
                <span className="block text-xs font-semibold text-muted">Smoke</span>
                <span className="num font-bold">{formatCadr(model.smokeCadr)}</span>
              </span>
              <span className="rounded-2xl bg-paper px-3 py-2">
                <span className="block text-xs font-semibold text-muted">Energy</span>
                <span className="num font-bold">{formatNumber(model.annualKwh, 0)} kWh/yr</span>
              </span>
              <span className="rounded-2xl bg-paper px-3 py-2">
                <span className="block text-xs font-semibold text-muted">Est. price</span>
                <span className="num font-bold">{formatMoney(model.estimatedStreetPrice)}</span>
              </span>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
