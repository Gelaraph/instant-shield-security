import { NextResponse } from "next/server";
import { getNewsFeed } from "@/lib/news/news.server";

export async function GET() {
  try {
    const data = await getNewsFeed();

    return NextResponse.json(data);
  } catch (error) {
    console.error("News API error:", error);

    return NextResponse.json(
      { error: "Failed to fetch news" },
      { status: 500 },
    );
  }
}
