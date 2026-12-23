import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticlePage } from "@/components/ArticlePage";
import { CalculatorApp } from "@/components/CalculatorApp";
import { GuideCover } from "@/components/GuideCover";
import { inputFromSquareFeet } from "@/lib/calc";
import { ARTICLES, getArticle } from "@/lib/articles";
import { GUIDES, getGuide } from "@/lib/guides";

export function generateStaticParams() {
  return [
    ...GUIDES.map((guide) => ({ slug: guide.slug })),
    ...ARTICLES.map((article) => ({ slug: article.slug })),
  ];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (article) {
    return {
      title: article.title,
      description: article.description,
      alternates: { canonical: `/guides/${article.slug}` },
      openGraph: {
        title: article.title,
        description: article.description,
        type: "article",
        url: `/guides/${article.slug}`,
      },
    };
  }
  const guide = getGuide(slug);
  if (!guide) return { title: "Guide not found" };
  return {
    title: guide.title,
    description: guide.description,
    alternates: { canonical: `/guides/${guide.slug}` },
  };
}

export default async function GuidePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (article) {
    return <ArticlePage article={article} />;
  }

  const guide = getGuide(slug);
  if (!guide) notFound();

  const input = inputFromSquareFeet(guide.squareFeet, {
    achPreset: guide.achPreset,
    customAch: guide.customAch ?? 4.8,
    dailyHours: guide.dailyHours,
  });

  return (
    <main>
      <section className="wrap page-hero">
        <GuideCover slug={guide.slug} />
        <p className="eyebrow mt-6">{guide.eyebrow}</p>
        <h1 className="serif mt-2 max-w-3xl text-4xl tracking-tight md:text-5xl">{guide.title}</h1>
        <p className="mt-3 max-w-2xl text-lg leading-7 text-muted">{guide.description}</p>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {guide.sections.map((section) => (
            <article key={section.heading} className="card p-5">
              <h2 className="serif text-2xl leading-tight">{section.heading}</h2>
              <p className="mt-2 text-sm leading-6 text-muted">{section.body}</p>
            </article>
          ))}
        </div>
      </section>
      <CalculatorApp
        headingLevel="h2"
        initialInput={input}
        heading={guide.title}
        intro="The calculator is preset for this guide. Adjust room size, ACH, electricity rate, or runtime and the required CADR updates immediately."
      />
    </main>
  );
}
