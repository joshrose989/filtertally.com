"use client";

import { useEffect, useMemo, useState } from "react";
import { CostBar } from "@/components/CostBar";
import { RetailerButtons } from "@/components/RetailerButtons";
import { DEFAULT_INPUT, calculateCost, calculateRoom } from "@/lib/calc";
import { formatAch, formatMoney, formatNumber } from "@/lib/format";
import type { AirCleaner } from "@/lib/types";

const ROOM_POINTS = [150, 200, 300, 400, 500, 600, 800];

export function ModelCostPanel({ model }: { model: AirCleaner }) {
  const [squareFeet, setSquareFeet] = useState(300);
  const [rate, setRate] = useState(DEFAULT_INPUT.electricityRate);
  const [hours, setHours] = useState(DEFAULT_INPUT.dailyHours);

  const room = useMemo(
    () =>
      calculateRoom({
        ...DEFAULT_INPUT,
        sizeMode: "area",
        squareFeet,
        achPreset: "allergies",
      }),
    [squareFeet],
  );
  const cost = useMemo(
    () => calculateCost(model, room, rate, hours),
    [model, room, rate, hours],
  );

  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <div className="card card-elevated p-5 md:p-6">
        <p className="eyebrow">5-year cost for a sample room</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          <DraftField
            label="Room size (sq ft)"
            value={squareFeet}
            min={80}
            max={1200}
            onChange={setSquareFeet}
          />
          <DraftField
            label="$/kWh"
            value={rate}
            min={0.05}
            max={0.6}
            onChange={setRate}
          />
          <DraftField
            label="Hours/day"
            value={hours}
            min={1}
            max={24}
            onChange={setHours}
          />
        </div>
        <p className="mt-4 text-sm leading-6 text-muted">
          Assumes 8 ft ceilings and the 4.8 ACH allergy benchmark. Required smoke
          CADR for this room: {formatNumber(room.requiredSmokeCadr, 0)} CFM.
          Delivered ACH: {formatAch(cost.deliveredAch)}.
        </p>
        <p className="serif num mt-4 text-4xl md:text-5xl">{formatMoney(cost.total5yr)}</p>
        <p className="text-sm text-muted">Estimated 5-year true cost</p>
        <div className="mt-4">
          <CostBar cost={cost} />
        </div>
        <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
          <div className="rounded-2xl bg-paper px-3 py-2">
            <dt className="text-muted">Upfront estimate</dt>
            <dd className="num font-bold">{formatMoney(cost.upfront)}</dd>
          </div>
          <div className="rounded-2xl bg-paper px-3 py-2">
            <dt className="text-muted">5-year filters</dt>
            <dd className="num font-bold">{formatMoney(cost.filters5yr)}</dd>
          </div>
          <div className="rounded-2xl bg-paper px-3 py-2">
            <dt className="text-muted">5-year electricity</dt>
            <dd className="num font-bold">{formatMoney(cost.electricity5yr)}</dd>
          </div>
          <div className="rounded-2xl bg-paper px-3 py-2">
            <dt className="text-muted">Filter replacements</dt>
            <dd className="num font-bold">{cost.filterReplacements}</dd>
          </div>
        </dl>
        <div className="mt-5">
          <RetailerButtons query={model.searchQuery} />
        </div>
      </div>

      <div className="card p-5 md:p-6">
        <p className="eyebrow">Room-size ACH chart</p>
        <p className="mt-2 text-sm leading-6 text-muted">
          Delivered air changes per hour at 8 ft ceilings, using this model’s
          ENERGY STAR smoke CADR.
        </p>
        <div className="mt-4 space-y-3">
          {ROOM_POINTS.map((size) => {
            const volume = size * 8;
            const ach = (model.smokeCadr * 60) / volume;
            const width = Math.min(100, (ach / 8) * 100);
            return (
              <div key={size}>
                <div className="mb-1 flex justify-between text-sm">
                  <span>{size} sq ft</span>
                  <span className="num font-bold">{formatAch(ach)}</span>
                </div>
                <div className="meter">
                  <span style={{ width: `${width}%` }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function DraftField({
  label,
  value,
  min,
  max,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  onChange: (value: number) => void;
}) {
  const [draft, setDraft] = useState(String(value));

  useEffect(() => {
    setDraft(String(value));
  }, [value]);

  return (
    <label className="field">
      <span>{label}</span>
      <input
        type="text"
        inputMode="decimal"
        value={draft}
        onChange={(event) => {
          const raw = event.target.value;
          setDraft(raw);
          if (raw.trim() === "" || raw.endsWith(".")) return;
          const parsed = Number(raw);
          if (Number.isFinite(parsed) && parsed >= min && parsed <= max) {
            onChange(parsed);
          }
        }}
        onBlur={() => {
          const parsed = Number(draft);
          const next = Number.isFinite(parsed)
            ? Math.min(max, Math.max(min, parsed))
            : value;
          setDraft(String(next));
          onChange(next);
        }}
      />
    </label>
  );
}
