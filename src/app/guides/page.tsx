import type { Metadata } from "next";
import Link from "next/link";
import { LifestylePhoto } from "@/components/LifestylePhoto";
import { ARTICLES } from "@/lib/articles";
import { GUIDES, ROOM_SIZES, roomSizeSlug } from "@/lib/guides";
import { coverForSlug } from "@/lib/photos";

export const metadata: Metadata = {
  title: "Air purifier CADR guides and 5-year cost articles",
  description:
    "Editorial guides on ACH room sizing, 5-year air purifier ownership cost, and ENERGY STAR model comparisons.",
  alternates: { canonical: "/guides" },
};

export default function GuidesIndexPage() {
  return (
    <main className="wrap page-hero pb-12">
      <p className="eyebrow">Guides</p>
      <h1 className="serif mt-2 text-4xl tracking-tight md:text-5xl">
        CADR, ACH, and 5-year cost guides
      </h1>
      <p className="mt-3 max-w-2xl text-lg leading-7 text-muted">
        These articles use the same ENERGY STAR catalog and calculator math as
        the rest of the site. Prices remain estimates.
      </p>

      <section className="mt-8 grid gap-4 md:grid-cols-2">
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
              <h2 className="serif mt-2 text-2xl leading-tight md:text-3xl">{article.title}</h2>
              <p className="mt-2 text-sm leading-6 text-muted">{article.description}</p>
            </div>
          </Link>
        ))}
      </section>

      <section className="mt-10 grid gap-4 md:grid-cols-2">
        <div className="card p-6">
          <h2 className="serif text-2xl">Use-case calculators</h2>
          <ul className="mt-4 grid gap-3">
            {GUIDES.map((guide) => (
              <li key={guide.slug}>
                <Link
                  href={`/guides/${guide.slug}`}
                  className="guide-mini-card no-underline"
                >
                  <span className="guide-mini-photo">
                    <LifestylePhoto photo={coverForSlug(guide.slug)} />
                  </span>
                  <span className="font-bold">{guide.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="card p-6">
          <h2 className="serif text-2xl">Room-size pages</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {ROOM_SIZES.map((size) => (
              <li key={size}>
                <Link href={`/room-size/${roomSizeSlug(size)}`}>
                  {size} sq ft CADR guide
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
