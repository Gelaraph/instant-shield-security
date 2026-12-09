import { queryOptions } from "@tanstack/react-query";
import { getNewsFeed } from "./news.server";

export const newsServerQueryOptions = () =>
  queryOptions({
    queryKey: ["publisher-news"],
    queryFn: getNewsFeed,
    staleTime: 5 * 60 * 1000,
  });
