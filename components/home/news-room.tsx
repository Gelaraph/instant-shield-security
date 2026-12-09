"use client";
import { ArrowRight, ExternalLink } from "lucide-react";
import { useSuspenseQuery } from "@tanstack/react-query";
import { NEWS_PUBLISHERS, type NewsItem } from "@/lib/news/news-sources";
import { Section, SectionHeader } from "../primitives";
import Link from "next/link";
import { newsQueryOptions } from "@/lib/news/news.client";

function formatPublishedDate(value: string | null) {
  if (!value) return "Latest";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Latest";
  return new Intl.DateTimeFormat("en-NG", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}

export function NewsStoryCard({ item }: { item: NewsItem }) {
  return (
    <article className="flex h-full min-w-0 flex-col border border-border bg-card p-6 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="text-xs font-semibold uppercase text-gold">
          {item.category}
        </span>
        <time
          className="text-xs font-medium text-muted-foreground"
          dateTime={item.publishedAt ?? undefined}
        >
          {formatPublishedDate(item.publishedAt)}
        </time>
      </div>
      <h3 className="mt-5 text-lg font-bold leading-snug text-navy">
        <Link
          href={item.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="transition-colors! hover:text-gold!"
        >
          {item.title}
        </Link>
      </h3>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-slate">
        {item.summary}
      </p>
      <a
        href={item.sourceUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-6 inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-navy transition-colors! hover:text-gold!"
      >
        Read at {item.sourceName}
        <ExternalLink className="h-4 w-4" aria-hidden="true" />
      </a>
    </article>
  );
}

export function NewsUpdatesSection() {
  const { data } = useSuspenseQuery(newsQueryOptions());
  const items = data.items.slice(0, 3);

  return (
    <Section tone="soft">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeader
            eyebrow="News & Updates"
            title="Security and public-safety headlines"
            intro="Short, attributed excerpts with a direct link to each original report."
          />
          <Link
            href="/news"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-navy hover:text-gold! transition-colors!"
          >
            View all updates
            <ArrowRight className="h-4 w-4 text-gold transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {items.length > 0 ? (
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {items.map((item) => (
              <NewsStoryCard key={item.id} item={item} />
            ))}
          </div>
        ) : (
          <div className="mt-12 border-y border-border py-8">
            <p className="text-sm leading-relaxed text-slate">
              Publisher feeds are temporarily unavailable. Visit the original
              sources directly.
            </p>
            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
              {NEWS_PUBLISHERS.map((publisher) => (
                <a
                  key={publisher.id}
                  href={publisher.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-navy hover:text-gold"
                >
                  {publisher.name}
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </Section>
  );
}
