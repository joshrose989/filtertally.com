import Link from "next/link";
import { Logo } from "@/components/Logo";
import { amazonAffiliateEnabled, SYLVANE_AFFILIATE_ID } from "@/lib/affiliate";
import { ARTICLES } from "@/lib/articles";
import { DATASET } from "@/lib/catalog";
import { GUIDES, ROOM_SIZES, roomSizeSlug } from "@/lib/guides";

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-line bg-[#ebe6db]">
      <div className="wrap grid gap-8 py-12 md:grid-cols-3">
        <div>
          <Logo compact />
          <p className="mt-3 text-sm text-muted">
            Air purifier room sizing & 5-year true cost calculator
          </p>
          <p className="mt-2 text-sm leading-6 text-muted">
            A client-side sizing and ownership-cost tool. CADR, room size, and
            annual kWh come from the EPA {DATASET.name} dataset. Street prices
            and filter costs are estimates.
          </p>
        </div>
        <div>
          <p className="text-sm font-bold">Room-size guides</p>
          <ul className="mt-3 space-y-1.5 text-sm">
            {ROOM_SIZES.map((size) => (
              <li key={size}>
                <Link href={`/room-size/${roomSizeSlug(size)}`}>
                  {size} sq ft air purifier CADR
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-sm font-bold">Guides and articles</p>
          <ul className="mt-3 space-y-1.5 text-sm">
            {ARTICLES.map((article) => (
              <li key={article.slug}>
                <Link href={`/guides/${article.slug}`}>{article.title}</Link>
              </li>
            ))}
            {GUIDES.map((guide) => (
              <li key={guide.slug}>
                <Link href={`/guides/${guide.slug}`}>{guide.title}</Link>
              </li>
            ))}
            <li>
              <Link href="/models">All certified models in this catalog</Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="wrap space-y-2 py-5 text-xs leading-5 text-muted">
          <p>
            Disclaimer: sizing uses standard AHAM/EPA CADR math for informational
            purposes and is not medical advice. Required smoke CADR = (room
            volume in cubic feet × target ACH) / 60. ENERGY STAR certified room
            size equals smoke CADR × 1.55, which corresponds to about 4.8 ACH at
            8-foot ceilings.
          </p>
          <p>
            Source:{" "}
            <a href={DATASET.url} rel="noreferrer">
              {DATASET.name}
            </a>
            , dataset {DATASET.id}, retrieved {DATASET.retrieved}. Dataset last
            updated {DATASET.updated}.{" "}
            {amazonAffiliateEnabled()
              ? "Amazon search links include the FilterTally Associates tag."
              : "Amazon buttons open plain search pages unless an affiliate ID is configured."}{" "}
            {SYLVANE_AFFILIATE_ID
              ? "Sylvane search links include affiliate tracking."
              : "Sylvane buttons open plain search pages unless an affiliate ID is configured."}
          </p>
          {amazonAffiliateEnabled() ? (
            <p>As an Amazon Associate I earn from qualifying purchases.</p>
          ) : null}
        </div>
      </div>
    </footer>
  );
}
