import { queryOptions } from "@tanstack/react-query";
import { NewsFeedData } from "./news-sources";

export const newsQueryOptions = () =>
  queryOptions({
    queryKey: ["publisher-news"],
    queryFn: async () => {
      const response = await fetch("/api/news");

      if (!response.ok) {
        throw new Error("Failed to fetch news");
      }

      return response.json() as Promise<NewsFeedData>;
    },
    staleTime: 5 * 60 * 1000,
  });
