export const NEWS_PUBLISHERS = [
  {
    id: "punch",
    name: "Punch",
    feedUrl: "https://rss.punchng.com/v1/category/latest_news",
    websiteUrl: "https://punchng.com/",
    allowedHosts: ["punchng.com"],
  },
  {
    id: "premium-times",
    name: "Premium Times",
    feedUrl: "https://www.premiumtimesng.com/feed/",
    websiteUrl: "https://www.premiumtimesng.com/",
    allowedHosts: ["premiumtimesng.com"],
  },
  {
    id: "channels",
    name: "Channels Television",
    feedUrl: "https://www.channelstv.com/feed/",
    websiteUrl: "https://www.channelstv.com/",
    allowedHosts: ["channelstv.com"],
  },
  {
    id: "nema",
    name: "National Emergency Management Agency",
    feedUrl: "https://nema.gov.ng/feed/",
    websiteUrl: "https://nema.gov.ng/",
    allowedHosts: ["nema.gov.ng"],
  },
  {
    id: "nscdc",
    name: "Nigeria Security and Civil Defence Corps",
    feedUrl: "https://nscdc.gov.ng/feed/",
    websiteUrl: "https://nscdc.gov.ng/",
    allowedHosts: ["nscdc.gov.ng"],
  },
] as const;

export type NewsPublisherId = (typeof NEWS_PUBLISHERS)[number]["id"];

export type NewsItem = {
  id: string;
  title: string;
  summary: string;
  sourceId: NewsPublisherId;
  sourceName: string;
  sourceUrl: string;
  category: string;
  publishedAt: string | null;
};

export type NewsFeedData = {
  items: NewsItem[];
  unavailableSources: string[];
  updatedAt: string;
};
