import Link from "next/link";
import { CoverageArticle } from "@/components/articles/CoverageArticle";
import { HiddenCostArticle } from "@/components/articles/HiddenCostArticle";
import { ValuePicksArticle } from "@/components/articles/ValuePicksArticle";
import { ARTICLES, type ArticleMeta } from "@/lib/articles";

export function ArticlePage({ article }: { article: ArticleMeta }) {
  return (
    <main className="article wrap py-10">
      <p className="eyebrow">{article.eyebrow}</p>
      <h1 className="serif mt-2 text-4xl tracking-tight md:text-5xl">
        {article.title}
      </h1>
      <p className="mt-4 text-lg leading-7 text-muted">{article.description}</p>
      <p className="mt-3 text-sm text-muted">
        Numbers below are calculated from the bundled ENERGY STAR V3.0 catalog.
        Street prices and filter costs are estimates.
      </p>
      {article.slug === "why-1500-sq-ft-coverage-is-misleading" ? (
        <CoverageArticle />
      ) : null}
      {article.slug === "hidden-cost-of-cheap-air-purifiers" ? (
        <HiddenCostArticle />
      ) : null}
      {article.slug === "300-sq-ft-five-year-value" ? <ValuePicksArticle /> : null}
      <aside className="card mt-10 p-5">
        <p className="eyebrow">Keep reading</p>
        <ul className="mt-3 space-y-2 text-sm">
          {ARTICLES.filter((item) => item.slug !== article.slug).map((item) => (
            <li key={item.slug}>
              <Link href={`/guides/${item.slug}`}>{item.title}</Link>
            </li>
          ))}
          <li>
            <Link href="/#calculator">Open the CADR and 5-year cost calculator</Link>
          </li>
        </ul>
      </aside>
    </main>
  );
}
