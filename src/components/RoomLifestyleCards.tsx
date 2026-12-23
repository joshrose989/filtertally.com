import Link from "next/link";
import { LifestylePhoto } from "@/components/LifestylePhoto";
import { ROOM_LIFESTYLE_CARDS } from "@/lib/photos";

export function RoomLifestyleCards() {
  return (
    <section className="section-band">
      <div className="wrap">
        <p className="eyebrow">Shop & size by room</p>
        <h2 className="serif mt-2 max-w-2xl text-3xl tracking-tight md:text-4xl">
          Start with the room, then check the real 5-year cost
        </h2>
        <p className="mt-3 max-w-2xl text-muted">
          Bedrooms, pet-friendly living rooms, and open family spaces need
          different CADR. These guides use the same calculator math as the tool
          above.
        </p>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {ROOM_LIFESTYLE_CARDS.map((card) => (
            <Link
              key={card.href}
              href={card.href}
              className="card lifestyle-card overflow-hidden no-underline"
            >
              <div className="lifestyle-card-photo">
                <LifestylePhoto photo={card.photo} />
              </div>
              <div className="p-5">
                <p className="eyebrow">{card.eyebrow}</p>
                <h3 className="serif mt-2 text-2xl leading-tight">{card.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{card.body}</p>
                <p className="mt-4 text-sm font-bold text-teal">{card.cta}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
