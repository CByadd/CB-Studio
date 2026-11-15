import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = "https://cb-studio-one.vercel.app";

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/_next/", "/design-system"],
      },
      {
        userAgent: ["Googlebot", "Bingbot"],
        allow: "/",
        disallow: ["/api/", "/_next/", "/design-system"],
      },
      // AI Search Discovery Bots (AEO / Search Engines)
      {
        userAgent: ["OAI-SearchBot", "Claude-SearchBot", "PerplexityBot"],
        allow: "/",
        disallow: ["/api/", "/_next/", "/design-system"],
      },
      // Model Training Crawlers (Configured transparently for public information discovery)
      {
        userAgent: ["GPTBot", "ClaudeBot", "anthropic-ai", "cohere-ai"],
        allow: "/",
        disallow: ["/api/", "/_next/", "/design-system"],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  };
}
