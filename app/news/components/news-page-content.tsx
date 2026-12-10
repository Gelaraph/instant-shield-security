"use client";
import { useMemo } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useSuspenseQuery } from "@tanstack/react-query";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { NEWS_PUBLISHERS, NewsPublisherId } from "@/lib/news/news-sources";
import { newsQueryOptions } from "@/lib/news/news.client";
import { PageHeader, Section, SectionHeader } from "@/components/primitives";
import { NewsStoryCard } from "@/components/home/news-room";

function isNewsPublisherId(value: string): value is NewsPublisherId {
  return NEWS_PUBLISHERS.some((publisher) => publisher.id === value);
}

export default function NewsPageContent() {
  const { data } = useSuspenseQuery(newsQueryOptions());

  const searchParams = useSearchParams();
  const router = useRouter();

  const categories = useMemo(
    () =>
      [...new Set(data.items.map((item) => item.category))].sort((a, b) =>
        a.localeCompare(b),
      ),
    [data.items],
  );

  const sourceParam = searchParams.get("source");
  const categoryParam = searchParams.get("category");
  const pageParam = Number(searchParams.get("page"));

  const activeSource =
    sourceParam && isNewsPublisherId(sourceParam) ? sourceParam : "all";

  const activeCategory =
    categoryParam && categories.includes(categoryParam) ? categoryParam : "all";

  const page = Number.isInteger(pageParam) && pageParam > 0 ? pageParam : 1;

  const filteredItems = useMemo(
    () =>
      data.items.filter(
        (item) =>
          (activeSource === "all" || item.sourceId === activeSource) &&
          (activeCategory === "all" || item.category === activeCategory),
      ),
    [data.items, activeSource, activeCategory],
  );

  const visibleItems = filteredItems.slice(0, page * 6);

  // Update URL search parameters without losing other filters.
  const updateSearchParams = (updates: Record<string, string | null>) => {
    const params = new URLSearchParams(searchParams.toString());

    Object.entries(updates).forEach(([key, value]) => {
      if (value === null) {
        params.delete(key);
      } else {
        params.set(key, value);
      }
    });

    const query = params.toString();

    router.push(query ? `/news?${query}` : "/news", { scroll: false });
  };

  return (
    <>
      <PageHeader
        eyebrow="Newsroom"
        title="News & Updates"
        intro="Short excerpts from publisher feeds, with every full story kept on its original source."
      />

      <Section>
        <div className="container-x">
          <div className="flex flex-col gap-8 border-b border-border pb-8 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeader
              eyebrow="Publisher headlines"
              title="Recent stories"
              intro="Filter by publisher or story topic."
            />

            <div className="grid gap-4 sm:grid-cols-2 lg:min-w-[26rem]">
              {/* Publisher filter */}
              <div className="min-w-0">
                <label className="mb-2 block text-xs font-semibold uppercase text-muted-foreground">
                  Publisher
                </label>

                <Select
                  value={activeSource}
                  onValueChange={(value) => {
                    if (!value) return;

                    if (value === "all" || isNewsPublisherId(value)) {
                      updateSearchParams({
                        source: value === "all" ? null : value,
                        page: null,
                      });
                    }
                  }}
                >
                  <SelectTrigger
                    aria-label="Filter by publisher"
                    className="w-full"
                  >
                    <SelectValue />
                  </SelectTrigger>

                  <SelectContent>
                    <SelectItem value="all">All publishers</SelectItem>

                    {NEWS_PUBLISHERS.map((publisher) => (
                      <SelectItem key={publisher.id} value={publisher.id}>
                        {publisher.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Category filter */}
              <div className="min-w-0">
                <label className="mb-2 block text-xs font-semibold uppercase text-muted-foreground">
                  Category
                </label>

                <Select
                  value={activeCategory}
                  onValueChange={(value) => {
                    if (!value) return;
                    if (value === "all" || categories.includes(value)) {
                      updateSearchParams({
                        category: value === "all" ? null : value,
                        page: null,
                      });
                    }
                  }}
                >
                  <SelectTrigger
                    aria-label="Filter by feed category"
                    className="w-full"
                  >
                    <SelectValue />
                  </SelectTrigger>

                  <SelectContent>
                    <SelectItem value="all">All categories</SelectItem>

                    {categories.map((category) => (
                      <SelectItem key={category} value={category}>
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {data.unavailableSources.length > 0 && (
            <p className="mt-6 text-sm text-muted-foreground" role="status">
              Some publisher feeds are temporarily unavailable:{" "}
              {data.unavailableSources.join(", ")}.
            </p>
          )}

          {visibleItems.length > 0 ? (
            <>
              <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {visibleItems.map((item) => (
                  <NewsStoryCard key={item.id} item={item} />
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                <p className="text-sm text-muted-foreground">
                  Showing {visibleItems.length} of {filteredItems.length}{" "}
                  headlines
                </p>

                {visibleItems.length < filteredItems.length && (
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() =>
                      updateSearchParams({
                        page: String(page + 1),
                      })
                    }
                  >
                    Load more
                  </Button>
                )}
              </div>
            </>
          ) : (
            <div className="mt-10 border-y border-border py-12">
              <p className="text-base font-semibold text-navy">
                {data.items.length === 0
                  ? "Publisher feeds are temporarily unavailable."
                  : "No headlines match these filters."}
              </p>

              <p className="mt-2 text-sm text-slate">
                {data.items.length === 0
                  ? "Try again later or visit a publisher directly."
                  : "Choose another publisher or category to see more stories."}
              </p>
            </div>
          )}
        </div>
      </Section>
    </>
  );
}
