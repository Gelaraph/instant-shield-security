import { Metadata } from "next";
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";
import { newsServerQueryOptions } from "@/lib/news/news.queries";
import NewsPageContent from "./components/news-page-content";

export const metadata: Metadata = {
  title: "News & Updates | Instant Shield Security Ltd",
  description:
    "Recent security, public-safety and industry headlines from Nigerian publishers, with short attributed excerpts and links to the original reports.",
};

export default async function NewsPage() {
  const queryClient = new QueryClient();

  await queryClient.prefetchQuery(newsServerQueryOptions());

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <NewsPageContent />
    </HydrationBoundary>
  );
}
