import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CalculatorApp } from "@/components/CalculatorApp";
import { calculateRoom, inputFromSquareFeet } from "@/lib/calc";
import { modelTitle, topValuePicks } from "@/lib/catalog";
import { formatCadr, formatMoney, formatNumber } from "@/lib/format";
import { ROOM_SIZES, parseRoomSizeSlug, roomSizeSlug } from "@/lib/guides";

export function generateStaticParams() {
  return ROOM_SIZES.map((size) => ({ slug: roomSizeSlug(size) }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const size = parseRoomSizeSlug(slug);
  if (!size) return { title: "Room size not found" };
  return {
    title: `Air purifier CADR for a ${size} sq ft room`,
    description: `Required smoke CADR, ACH, and top 5-year value ENERGY STAR air purifiers for a ${size} sq ft room.`,
    alternates: { canonical: `/room-size/${slug}` },
  };
}

export default async function RoomSizePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const size = parseRoomSizeSlug(slug);
  if (!size) notFound();

  const input = inputFromSquareFeet(size);
  const room = calculateRoom(input);
  const picks = topValuePicks(room, input, 5);

  return (
    <main>
      <section className="wrap pt-10">
        <p className="eyebrow">Room-size guide</p>
        <h1 className="serif mt-2 max-w-3xl text-4xl tracking-tight">
          Air purifier CADR for a {size} sq ft room
        </h1>
        <p className="mt-3 max-w-2xl text-lg leading-7 text-muted">
          At 8-foot ceilings and the 4.8 ACH allergy benchmark, a {size} sq ft
          room is {formatNumber(room.volumeCuFt)} cubic feet and needs at least{" "}
          {formatCadr(room.requiredSmokeCadr)} of smoke CADR. The calculator
          below is prefilled for that room.
        </p>
        <div className="mt-6 grid gap-3 md:grid-cols-2">
          {picks.map((pick) => (
            <a
              key={pick.model.slug}
              href={`/models/${pick.model.slug}`}
              className="card p-4 no-underline"
            >
              <p className="text-xs font-bold uppercase tracking-wide text-teal">
                {pick.bestValue ? "Best 5-year value" : "Meets target"}
              </p>
              <p className="serif mt-1 text-2xl">{modelTitle(pick.model)}</p>
              <p className="mt-1 text-sm text-muted">
                Smoke {formatCadr(pick.model.smokeCadr)} · 5-year{" "}
                {formatMoney(pick.cost.total5yr)}
              </p>
            </a>
          ))}
        </div>
      </section>
      <CalculatorApp
        headingLevel="h2"
        initialInput={input}
        heading={`Size a purifier for ${size} sq ft.`}
        intro={`This page starts at ${size} square feet, 8-foot ceilings, 4.8 ACH, $0.16/kWh, and 24 hours a day. Change any input and the CADR target and model ranking update immediately.`}
      />
    </main>
  );
}
