import { ARTICLES } from "@/components/data/insights";

const SITE_URL = "https://cb-studio-one.vercel.app";

export async function GET() {
  const feedItems = ARTICLES.map((article) => {
    const url = `${SITE_URL}/insights/${article.slug}`;
    return `
    <item>
      <title><![CDATA[${article.title}]]></title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <description><![CDATA[${article.excerpt}]]></description>
      <category>${article.category}</category>
      <dc:creator xmlns:dc="http://purl.org/dc/elements/1.1/"><![CDATA[${article.author.name}]]></dc:creator>
    </item>`;
  }).join("\n");

  const rssFeed = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>CB STUDIO — Technical AI Journal &amp; Architecture Insights</title>
    <link>${SITE_URL}/insights</link>
    <description>Technical essays, benchmarks, and architecture teardowns on non-deterministic LLM evaluation, eBPF Linux security, and distributed multi-agent systems.</description>
    <language>en-us</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <atom:link href="${SITE_URL}/feed.xml" rel="self" type="application/rss+xml" />
    ${feedItems}
  </channel>
</rss>`;

  return new Response(rssFeed, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=14400, stale-while-revalidate=86400",
    },
  });
}
