import type { Metadata } from "next";
import Link from "next/link";
import { CalculatorApp } from "@/components/CalculatorApp";
import { HomeHero } from "@/components/HomeHero";
import { LifestylePhoto } from "@/components/LifestylePhoto";
import { RoomLifestyleCards } from "@/components/RoomLifestyleCards";
import { DATASET, MODELS } from "@/lib/catalog";
import { ARTICLES } from "@/lib/articles";
import { GUIDES, ROOM_SIZES, roomSizeSlug } from "@/lib/guides";
import { coverForSlug } from "@/lib/photos";
import { SITE_DESCRIPTION, SITE_TITLE, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: SITE_TITLE,
    url: SITE_URL,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Any",
    description: SITE_DESCRIPTION,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HomeHero />
      <CalculatorApp
        headingLevel="h2"
        compactTop
        heading="CADR & 5-year true cost calculator"
        intro="Enter the room, pick a target air-change rate, and get the minimum smoke CADR from the standard AHAM formula. Then compare ENERGY STAR certified models by 5-year true cost."
      />
      <RoomLifestyleCards />
      <section className="wrap mt-14 grid gap-4 md:grid-cols-3">
        <div className="card p-6">
          <p className="eyebrow">Catalog</p>
          <h2 className="serif mt-2 text-2xl">{MODELS.length} certified models</h2>
          <p className="mt-2 text-sm leading-6 text-muted">
            Smoke, dust, and pollen CADR, certified room size, and annual kWh are
            taken from the EPA {DATASET.name} dataset. Popular models that left
            the current V3.0 list, including some older bestsellers, are omitted
            rather than given unverified ENERGY STAR figures.
          </p>
          <Link href="/models" className="btn btn-secondary mt-4 text-sm">
            Browse the catalog
          </Link>
        </div>
        <div className="card p-6">
          <p className="eyebrow">Room sizes</p>
          <h2 className="serif mt-2 text-2xl">Start from floor area</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {ROOM_SIZES.map((size) => (
              <li key={size}>
                <Link href={`/room-size/${roomSizeSlug(size)}`}>
                  {size} sq ft CADR and 5-year value picks
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="card p-6">
          <p className="eyebrow">Guides</p>
          <h2 className="serif mt-2 text-2xl">Size for the job</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {GUIDES.map((guide) => (
              <li key={guide.slug}>
                <Link href={`/guides/${guide.slug}`}>{guide.title}</Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="wrap mt-12 pb-4">
        <p className="eyebrow">Articles</p>
        <h2 className="serif mt-2 text-3xl tracking-tight md:text-4xl">
          Read the math behind the ratings
        </h2>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {ARTICLES.map((article) => (
            <Link
              key={article.slug}
              href={`/guides/${article.slug}`}
              className="card article-card overflow-hidden no-underline"
            >
              <div className="article-card-photo">
                <LifestylePhoto photo={coverForSlug(article.slug)} />
              </div>
              <div className="p-6">
                <p className="eyebrow">{article.eyebrow}</p>
                <h3 className="serif mt-2 text-2xl leading-tight">{article.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{article.description}</p>
              </div>
            </Link>
          ))}
        </div>
        <Link href="/guides" className="btn btn-secondary mt-5 text-sm">
          Browse all guides
        </Link>
      </section>
    </main>
  );
}
