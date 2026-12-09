import "server-only";
import { NewsFeedData } from "./news-sources";
import { loadNewsFeed } from "./news.functions";


export async function getNewsFeed(): Promise<NewsFeedData> {
  return loadNewsFeed();
}
