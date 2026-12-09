import { queryOptions } from "@tanstack/react-query";
import type { NewsFeedData } from "./news-sources";

export const newsQueryOptions = () =>
  queryOptions({
    queryKey: ["publisher-news"],
    queryFn: async (): Promise<NewsFeedData> => {
      const response = await fetch("/api/news");

      if (!response.ok) {
        throw new Error("Failed to fetch news");
      }

      return response.json();
    },
    staleTime: 5 * 60 * 1000,
  });
