"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { CostBar } from "@/components/CostBar";
import { RetailerButtons } from "@/components/RetailerButtons";
import {
  ACH_PRESETS,
  DEFAULT_INPUT,
  calculateRoom,
  clamp,
} from "@/lib/calc";
import { DATASET, modelTitle, rankModels } from "@/lib/catalog";
import { formatAch, formatCadr, formatMoney, formatNumber } from "@/lib/format";
import type {
  AchPresetId,
  CalculatorInput,
  MatchFilter,
  RankedModel,
  SortKey,
} from "@/lib/types";

const PRESET_ORDER: AchPresetId[] = ["general", "allergies", "wildfire", "custom"];

export function CalculatorApp({
  initialInput,
  heading,
  intro,
  headingLevel = "h1",
}: {
  initialInput?: Partial<CalculatorInput>;
  heading?: string;
  intro?: string;
  headingLevel?: "h1" | "h2";
}) {
  const [input, setInput] = useState<CalculatorInput>({
    ...DEFAULT_INPUT,
    ...initialInput,
  });
  const [filter, setFilter] = useState<MatchFilter>("meets");
  const [sort, setSort] = useState<SortKey>("fiveYear");
  const [pinned, setPinned] = useState<string[]>([]);
  const [compareOpen, setCompareOpen] = useState(false);

  const room = useMemo(() => calculateRoom(input), [input]);
  const ranked = useMemo(
    () =>
      rankModels(room, input, {
        filter,
        sort,
      }),
    [room, input, filter, sort],
  );
  const compared = useMemo(
    () =>
      pinned
        .map((slug) => ranked.find((row) => row.model.slug === slug) ?? null)
        .filter((row): row is RankedModel => row !== null)
        .concat(
          pinned
            .filter((slug) => !ranked.some((row) => row.model.slug === slug))
            .map((slug) =>
              rankModels(room, input, { filter: "all", sort: "fiveYear" }).find(
                (row) => row.model.slug === slug,
              ),
            )
            .filter((row): row is RankedModel => Boolean(row)),
        ),
    [pinned, ranked, room, input],
  );

  function update<K extends keyof CalculatorInput>(key: K, value: CalculatorInput[K]) {
    setInput((current) => ({ ...current, [key]: value }));
  }

  function togglePin(slug: string) {
    setPinned((current) => {
      if (current.includes(slug)) return current.filter((item) => item !== slug);
      if (current.length >= 3) return current;
      return [...current, slug];
    });
    setCompareOpen(false);
  }

  const presetCopy =
    input.achPreset === "custom"
      ? "Custom target between 2.0 and 8.0 air changes per hour."
      : ACH_PRESETS[input.achPreset].summary;

  return (
    <div className={compared.length > 0 ? "pb-8" : "pb-16"}>
      <section id="calculator" className="wrap pt-10">
        <p className="eyebrow">Room sizing tool</p>
        {headingLevel === "h1" ? (
          <h1 className="serif mt-2 max-w-3xl text-4xl leading-tight tracking-tight md:text-5xl">
            {heading ?? "Find the smoke CADR your room actually needs."}
          </h1>
        ) : (
          <h2 className="serif mt-2 max-w-3xl text-4xl leading-tight tracking-tight md:text-5xl">
            {heading ?? "Find the smoke CADR your room actually needs."}
          </h2>
        )}
        <p className="mt-4 max-w-2xl text-lg leading-7 text-muted">
          {intro ??
            "Enter the room, pick a target air-change rate, and get the minimum smoke CADR from the standard AHAM formula. Then compare ENERGY STAR certified models by 5-year true cost."}
        </p>

        <div className="mt-8 grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="card p-5 md:p-6">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                className={`chip ${input.sizeMode === "dimensions" ? "active" : ""}`}
                aria-pressed={input.sizeMode === "dimensions"}
                onClick={() => update("sizeMode", "dimensions")}
              >
                Length × width
              </button>
              <button
                type="button"
                className={`chip ${input.sizeMode === "area" ? "active" : ""}`}
                aria-pressed={input.sizeMode === "area"}
                onClick={() => update("sizeMode", "area")}
              >
                Square footage
              </button>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              {input.sizeMode === "dimensions" ? (
                <>
                  <NumberField
                    label="Room length (ft)"
                    value={input.lengthFt}
                    min={4}
                    max={80}
                    step={0.5}
                    onChange={(value) => update("lengthFt", value)}
                  />
                  <NumberField
                    label="Room width (ft)"
                    value={input.widthFt}
                    min={4}
                    max={80}
                    step={0.5}
                    onChange={(value) => update("widthFt", value)}
                  />
                </>
              ) : (
                <NumberField
                  label="Square footage"
                  value={input.squareFeet}
                  min={40}
                  max={2000}
                  step={1}
                  onChange={(value) => update("squareFeet", value)}
                />
              )}
              <NumberField
                label="Ceiling height (ft)"
                value={input.heightFt}
                min={7}
                max={16}
                step={0.5}
                onChange={(value) => update("heightFt", value)}
              />
              <NumberField
                label="Electricity ($/kWh)"
                value={input.electricityRate}
                min={0.05}
                max={0.6}
                step={0.01}
                onChange={(value) => update("electricityRate", value)}
              />
              <NumberField
                label="Daily run hours"
                value={input.dailyHours}
                min={1}
                max={24}
                step={1}
                onChange={(value) => update("dailyHours", value)}
              />
            </div>

            <div className="mt-6">
              <p className="text-sm font-bold">Target air changes per hour</p>
              <div className="mt-3 grid gap-2">
                {PRESET_ORDER.map((preset) => {
                  const active = input.achPreset === preset;
                  const label =
                    preset === "custom"
                      ? "Custom slider"
                      : `${ACH_PRESETS[preset].label} (${ACH_PRESETS[preset].ach.toFixed(1)} ACH)`;
                  return (
                    <button
                      key={preset}
                      type="button"
                      className={`rounded-2xl border px-4 py-3 text-left ${
                        active
                          ? "border-teal bg-teal-soft"
                          : "border-line bg-white"
                      }`}
                      aria-pressed={active}
                      onClick={() => update("achPreset", preset)}
                    >
                      <span className="block font-bold">{label}</span>
                      <span className="mt-1 block text-sm text-muted">
                        {preset === "custom"
                          ? "Drag between 2.0 and 8.0 ACH for a room-specific target."
                          : ACH_PRESETS[preset].summary}
                      </span>
                    </button>
                  );
                })}
              </div>
              {input.achPreset === "custom" ? (
                <label className="mt-4 block">
                  <span className="text-sm font-semibold text-muted">
                    Custom ACH: {input.customAch.toFixed(1)}
                  </span>
                  <input
                    className="mt-2 w-full"
                    type="range"
                    min={2}
                    max={8}
                    step={0.1}
                    value={input.customAch}
                    onChange={(event) =>
                      update("customAch", Number(event.target.value))
                    }
                  />
                </label>
              ) : null}
            </div>
          </div>

          <aside className="card flex flex-col p-5 md:p-6">
            <p className="eyebrow">Required minimum</p>
            <p className="serif mt-2 text-5xl tracking-tight" data-testid="required-cadr">
              {formatNumber(room.requiredSmokeCadr, 1)}
              <span className="ml-2 text-2xl text-muted">CFM</span>
            </p>
            <p className="mt-2 text-sm text-muted">Smoke CADR</p>
            <dl className="mt-6 grid grid-cols-2 gap-3 text-sm">
              <Stat label="Floor area" value={`${formatNumber(room.squareFeet, 0)} sq ft`} />
              <Stat label="Room volume" value={`${formatNumber(room.volumeCuFt, 0)} cu ft`} />
              <Stat label="Target ACH" value={formatAch(room.targetAch)} />
              <Stat
                label="ENERGY STAR CADR"
                value={formatCadr(room.energyStarRoomCadr)}
              />
            </dl>
            <div className="mt-6 rounded-2xl bg-paper-2 p-4 text-sm leading-6">
              <p className="font-bold">Formula</p>
              <p className="mt-1 font-mono text-[0.82rem]">
                CADR = (room volume × target ACH) / 60
              </p>
              <p className="mt-2 text-muted">
                {formatNumber(room.volumeCuFt, 0)} × {room.targetAch.toFixed(1)} / 60 ={" "}
                {formatNumber(room.requiredSmokeCadr, 1)} CFM
              </p>
            </div>
            <p className="mt-4 text-sm leading-6 text-muted">
              Match <strong>smoke CADR</strong>, not dust or pollen. Smoke CADR is
              the AHAM rating for fine particles, the same size range as PM2.5
              from smoke, combustion, and many indoor aerosols. {presetCopy}
            </p>
            <p className="mt-3 text-xs leading-5 text-muted">
              ENERGY STAR certified room size uses smoke CADR × 1.55, about 4.8
              ACH at 8 ft ceilings. If your ceiling is taller, or your ACH target
              is higher, trust the volume formula.
            </p>
          </aside>
        </div>
      </section>

      <section id="matcher" className="wrap mt-12">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow">5-year true cost</p>
            <h2 className="serif mt-2 text-3xl tracking-tight">
              Certified models for this room
            </h2>
            <p className="mt-2 max-w-2xl text-muted">
              Specs are from the EPA {DATASET.name} list. Unit prices, filter
              prices, and change intervals are estimates. Electricity scales the
              ENERGY STAR annual kWh figure, which assumes 16 hours/day, to your
              runtime.
            </p>
          </div>
          <p className="text-sm text-muted" data-testid="match-count">
            {ranked.length} model{ranked.length === 1 ? "" : "s"} shown
          </p>
        </div>

        <div className="mt-5 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2">
            {(
              [
                ["meets", "Meets target"],
                ["near", "Include near-match"],
                ["all", "All models"],
              ] as const
            ).map(([value, label]) => (
              <button
                key={value}
                type="button"
                className={`chip ${filter === value ? "active" : ""}`}
                aria-pressed={filter === value}
                onClick={() => setFilter(value)}
              >
                {label}
              </button>
            ))}
          </div>
          <label className="field min-w-56">
            <span>Sort by</span>
            <select
              value={sort}
              onChange={(event) => setSort(event.target.value as SortKey)}
            >
              <option value="fiveYear">Lowest 5-year cost</option>
              <option value="upfront">Lowest upfront cost</option>
              <option value="smoke">Highest smoke CADR</option>
              <option value="efficiency">Highest efficiency (CADR/Watt)</option>
            </select>
          </label>
        </div>

        <div className="mt-5 grid gap-4">
          {ranked.length === 0 ? (
            <div className="card p-6 text-muted">
              No catalog model meets this CADR target. Include near-matches or
              lower the ACH target.
            </div>
          ) : (
            ranked.map((row) => (
              <article key={row.model.slug} className="card p-5" data-testid="model-card">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <FitBadge fit={row.cost.fit} />
                      {row.bestValue ? (
                        <span className="badge badge-best">Best 5-year value</span>
                      ) : null}
                      {row.model.mostEfficient ? (
                        <span className="badge badge-meets">Most Efficient</span>
                      ) : null}
                    </div>
                    <h3 className="serif mt-2 text-2xl">
                      <Link href={`/models/${row.model.slug}`} className="no-underline hover:text-teal">
                        {modelTitle(row.model)}
                      </Link>
                    </h3>
                    <p className="text-sm text-muted">
                      {row.model.modelNumber} · ENERGY STAR ID {row.model.energyStarId}
                    </p>
                  </div>
                  <div className="text-left lg:text-right">
                    <p className="text-sm text-muted">5-year true cost</p>
                    <p className="serif text-3xl" data-testid="five-year-cost">
                      {formatMoney(row.cost.total5yr)}
                    </p>
                  </div>
                </div>

                <div className="stat-grid mt-4">
                  <Stat label="Smoke CADR" value={formatCadr(row.model.smokeCadr)} />
                  <Stat label="Delivered ACH" value={formatAch(row.cost.deliveredAch)} />
                  <Stat
                    label="CADR / Watt"
                    value={
                      row.model.smokeCadrPerWatt
                        ? formatNumber(row.model.smokeCadrPerWatt, 2)
                        : "—"
                    }
                  />
                  <Stat
                    label="Est. street price"
                    value={formatMoney(row.model.estimatedStreetPrice)}
                  />
                </div>

                <div className="mt-4">
                  <CostBar cost={row.cost} />
                </div>

                <div className="mt-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                  <RetailerButtons query={row.model.searchQuery} />
                  <button
                    type="button"
                    className="btn btn-ghost text-sm"
                    onClick={() => togglePin(row.model.slug)}
                    disabled={!pinned.includes(row.model.slug) && pinned.length >= 3}
                  >
                    {pinned.includes(row.model.slug)
                      ? "Remove from compare"
                      : pinned.length >= 3
                        ? "Compare is full"
                        : "Pin to compare"}
                  </button>
                </div>
              </article>
            ))
          )}
        </div>
      </section>

      {compared.length > 0 ? (
        <div className="compare-dock wrap mt-6">
          <div className="card p-4" data-testid="compare-drawer">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
              <p className="font-bold">
                Side-by-side comparison
                <span className="ml-2 text-sm font-semibold text-muted">
                  {compared
                    .map(
                      (row) =>
                        `${modelTitle(row.model)} ${formatMoney(row.cost.total5yr)}`,
                    )
                    .join(" · ")}
                </span>
              </p>
              <div className="flex gap-2">
                <button
                  type="button"
                  className="btn btn-ghost text-sm"
                  onClick={() => setCompareOpen((open) => !open)}
                >
                  {compareOpen ? "Collapse" : "Expand"}
                </button>
                <button
                  type="button"
                  className="btn btn-ghost text-sm"
                  onClick={() => setPinned([])}
                >
                  Clear
                </button>
              </div>
            </div>
            {compareOpen ? (
            <div className="compare-scroll overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead>
                <tr className="border-b border-line text-muted">
                  <th className="py-2 pr-3 font-semibold">Spec</th>
                  {compared.map((row) => (
                    <th key={row.model.slug} className="py-2 pr-3 font-semibold text-ink">
                      {modelTitle(row.model)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <CompareRow label="Smoke CADR" values={compared.map((row) => formatCadr(row.model.smokeCadr))} />
                <CompareRow label="Dust CADR" values={compared.map((row) => formatCadr(row.model.dustCadr))} />
                <CompareRow label="Pollen CADR" values={compared.map((row) => formatCadr(row.model.pollenCadr))} />
                <CompareRow label="Delivered ACH" values={compared.map((row) => formatAch(row.cost.deliveredAch))} />
                <CompareRow label="Fit" values={compared.map((row) => fitLabel(row.cost.fit))} />
                <CompareRow label="Est. unit price" values={compared.map((row) => formatMoney(row.cost.upfront))} />
                <CompareRow label="5-year filters" values={compared.map((row) => formatMoney(row.cost.filters5yr))} />
                <CompareRow label="5-year electricity" values={compared.map((row) => formatMoney(row.cost.electricity5yr))} />
                <CompareRow label="5-year total" values={compared.map((row) => formatMoney(row.cost.total5yr))} />
                <CompareRow
                  label="CADR / Watt"
                  values={compared.map((row) =>
                    row.model.smokeCadrPerWatt
                      ? formatNumber(row.model.smokeCadrPerWatt, 2)
                      : "—",
                  )}
                />
              </tbody>
            </table>
            </div>
            ) : null}
          </div>
        </div>
      ) : null}
    </div>
  );
}

function NumberField({
  label,
  value,
  min,
  max,
  step,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (value: number) => void;
}) {
  const [draft, setDraft] = useState(String(value));

  useEffect(() => {
    setDraft(String(value));
  }, [value]);

  function commit(raw: string) {
    const parsed = Number(raw);
    if (!Number.isFinite(parsed)) {
      setDraft(String(value));
      return;
    }
    const next = clamp(parsed, min, max);
    setDraft(String(next));
    onChange(next);
  }

  return (
    <label className="field">
      <span>{label}</span>
      <input
        type="text"
        inputMode="decimal"
        min={min}
        max={max}
        step={step}
        value={draft}
        onChange={(event) => {
          const raw = event.target.value;
          setDraft(raw);
          if (raw.trim() === "" || raw === "-" || raw === "." || raw.endsWith(".")) {
            return;
          }
          const parsed = Number(raw);
          if (Number.isFinite(parsed) && parsed >= min && parsed <= max) {
            onChange(parsed);
          }
        }}
        onBlur={() => commit(draft)}
      />
    </label>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-paper px-3 py-2">
      <dt className="text-xs font-semibold text-muted">{label}</dt>
      <dd className="mt-1 font-bold">{value}</dd>
    </div>
  );
}

function FitBadge({ fit }: { fit: RankedModel["cost"]["fit"] }) {
  if (fit === "meets") return <span className="badge badge-meets">Meets Target</span>;
  if (fit === "near") return <span className="badge badge-near">Near-match</span>;
  return <span className="badge badge-under">Undersized</span>;
}

function fitLabel(fit: RankedModel["cost"]["fit"]) {
  if (fit === "meets") return "Meets Target";
  if (fit === "near") return "Near-match";
  return "Undersized";
}

function CompareRow({ label, values }: { label: string; values: string[] }) {
  return (
    <tr className="border-b border-line/70">
      <th className="py-2 pr-3 font-semibold text-muted">{label}</th>
      {values.map((value, index) => (
        <td key={`${label}-${index}`} className="py-2 pr-3">
          {value}
        </td>
      ))}
    </tr>
  );
}
