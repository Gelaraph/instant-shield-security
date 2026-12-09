import {
  NEWS_PUBLISHERS,
  type NewsFeedData,
  type NewsItem,
} from "./news-sources";

const MAX_FEED_BYTES = 750_000;
const FEED_CACHE_MS = 5 * 60 * 1000;
const RELEVANT_HEADLINE =
  /security|police|defen[cs]e|military|army|navy|air force|terror|kidnap|abduct|crime|insurg|weapon|gunmen|armed|attack|civil defence|nscdc|nema|emergency|rescue|safety|fire|flood|disaster|road crash|ambulance|cyber|equipment|procurement|protective|uniform|parachute|helmet|body armour|body armor/i;
const PUBLIC_SAFETY_HEADLINE =
  /nema|emergency|rescue|safety|fire|flood|disaster|road crash|ambulance/i;
const EQUIPMENT_HEADLINE =
  /equipment|technology|cyber|procurement|uniform|parachute|helmet|body armour|body armor|protective/i;

let cachedFeed: { expiresAt: number; data: NewsFeedData } | undefined;

function readTag(xml: string, name: string) {
  const escapedName = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const match = xml.match(
    new RegExp(
      `<${escapedName}\\b[^>]*>([\\s\\S]*?)<\\/${escapedName}\\s*>`,
      "i",
    ),
  );
  return match?.[1] ?? "";
}

function decodeEntities(value: string) {
  const named: Record<string, string> = {
    amp: "&",
    apos: "'",
    gt: ">",
    lt: "<",
    nbsp: " ",
    quot: '"',
  };

  return value.replace(
    /&(#x[\da-f]+|#\d+|amp|apos|gt|lt|nbsp|quot);/gi,
    (entity) => {
      const body = entity.slice(1, -1);
      if (body.startsWith("#x") || body.startsWith("#X")) {
        const codePoint = Number.parseInt(body.slice(2), 16);
        return Number.isInteger(codePoint) &&
          codePoint >= 0 &&
          codePoint <= 0x10ffff
          ? String.fromCodePoint(codePoint)
          : "";
      }
      if (body.startsWith("#")) {
        const codePoint = Number.parseInt(body.slice(1), 10);
        return Number.isInteger(codePoint) &&
          codePoint >= 0 &&
          codePoint <= 0x10ffff
          ? String.fromCodePoint(codePoint)
          : "";
      }
      return named[body.toLowerCase()] ?? "";
    },
  );
}

function cleanText(value: string) {
  return decodeEntities(
    value
      .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
      .replace(/<script\b[^>]*>[\s\S]*?<\/script\s*>/gi, " ")
      .replace(/<style\b[^>]*>[\s\S]*?<\/style\s*>/gi, " ")
      .replace(/<[^>]*>/g, " "),
  )
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function publisherLink(rawLink: string, allowedHosts: readonly string[]) {
  const cleanLink = cleanText(rawLink);
  try {
    const url = new URL(cleanLink);
    const isPublisherHost = allowedHosts.some(
      (host) => url.hostname === host || url.hostname.endsWith(`.${host}`),
    );
    return url.protocol === "https:" && isPublisherHost ? url.toString() : null;
  } catch {
    return null;
  }
}

function categoryForHeadline(
  title: string,
  summary: string,
  sourceName: string,
) {
  const text = `${title} ${summary} ${sourceName}`;
  if (PUBLIC_SAFETY_HEADLINE.test(text)) return "Public safety";
  if (EQUIPMENT_HEADLINE.test(text)) return "Equipment & technology";
  return "Security & defence";
}

function parseFeed(
  xml: string,
  source: (typeof NEWS_PUBLISHERS)[number],
): NewsItem[] {
  const entries = xml.match(/<item\b[^>]*>[\s\S]*?<\/item\s*>/gi) ?? [];

  return entries.flatMap((entry, index) => {
    const title = cleanText(readTag(entry, "title"));
    const link = publisherLink(readTag(entry, "link"), source.allowedHosts);
    if (!title || !link) return [];

    const description = cleanText(readTag(entry, "description"));
    const encodedContent = cleanText(readTag(entry, "content:encoded"));
    const summaryText = description || encodedContent;
    const summary =
      summaryText.length > 240
        ? `${summaryText.slice(0, 237).trimEnd()}…`
        : summaryText;
    const rawDate = cleanText(
      readTag(entry, "pubDate") || readTag(entry, "published"),
    );
    const timestamp = Date.parse(rawDate);
    const publishedAt = Number.isNaN(timestamp)
      ? null
      : new Date(timestamp).toISOString();
    const headlineText = `${title} ${summaryText} ${source.name}`;
    if (!RELEVANT_HEADLINE.test(headlineText)) return [];
    if (publishedAt && Date.parse(publishedAt) > Date.now()) return [];
    const category = categoryForHeadline(title, summaryText, source.name);

    return [
      {
        id: `${source.id}-${index}-${link}`,
        title: title.slice(0, 180),
        summary: summary || "Open the publisher’s original story for details.",
        sourceId: source.id,
        sourceName: source.name,
        sourceUrl: link,
        category: category.slice(0, 64),
        publishedAt,
      },
    ];
  });
}

async function fetchPublisherFeed(source: (typeof NEWS_PUBLISHERS)[number]) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 6500);

  try {
    const response = await fetch(source.feedUrl, {
      headers: {
        Accept: "application/rss+xml, application/xml, text/xml;q=0.9",
      },
      signal: controller.signal,
    });
    const contentLength = Number(response.headers.get("content-length") ?? 0);
    if (!response.ok || contentLength > MAX_FEED_BYTES) {
      return { sourceName: source.name, items: [], unavailable: true };
    }

    const xml = await response.text();
    if (xml.length > MAX_FEED_BYTES || !/<item\b/i.test(xml)) {
      return { sourceName: source.name, items: [], unavailable: true };
    }
    return {
      sourceName: source.name,
      items: parseFeed(xml, source),
      unavailable: false,
    };
  } catch {
    return { sourceName: source.name, items: [], unavailable: true };
  } finally {
    clearTimeout(timeout);
  }
}

export async function loadNewsFeed(): Promise<NewsFeedData> {
  if (cachedFeed && cachedFeed.expiresAt > Date.now()) return cachedFeed.data;

  const results = await Promise.all(NEWS_PUBLISHERS.map(fetchPublisherFeed));
  const items = results
    .flatMap((result) => result.items)
    .sort((left, right) => {
      const leftTime = left.publishedAt ? Date.parse(left.publishedAt) : 0;
      const rightTime = right.publishedAt ? Date.parse(right.publishedAt) : 0;
      return rightTime - leftTime;
    })
    .slice(0, 30);

  const data: NewsFeedData = {
    items,
    unavailableSources: results
      .filter((result) => result.unavailable)
      .map((result) => result.sourceName),
    updatedAt: new Date().toISOString(),
  };
  cachedFeed = {
    expiresAt: Date.now() + (items.length ? FEED_CACHE_MS : 60_000),
    data,
  };
  return data;
}
