import type { Metadata } from "next";
import InsightsClient from "./InsightsClient";
import { ARTICLES } from "@/components/data/insights";

const SITE_URL = "https://cb-studio-one.vercel.app";

export const metadata: Metadata = {
  title: "AI Technical Journal & Architecture Research — CB STUDIO",
  description:
    "Technical essays, benchmarks, and architecture retrospectives on non-deterministic LLM evaluation, eBPF Linux kernel hardening, and resilient multi-agent swarms.",
  alternates: {
    canonical: "/insights",
  },
  openGraph: {
    title: "AI Technical Journal & Architecture Research — CB STUDIO",
    description:
      "Technical essays, benchmarks, and architecture retrospectives on non-deterministic LLM evaluation, eBPF Linux kernel hardening, and resilient multi-agent swarms.",
    url: `${SITE_URL}/insights`,
    siteName: "CB STUDIO",
  },
};

const insightsJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Blog",
      "@id": `${SITE_URL}/insights#blog`,
      url: `${SITE_URL}/insights`,
      name: "CB STUDIO Technical Journal",
      description:
        "Deep technical notes on non-deterministic AI evaluation, eBPF Linux kernel hardening, distributed event streaming, and resilient state machine design for sovereign AI systems.",
      publisher: {
        "@id": `${SITE_URL}/#organization`,
      },
      blogPost: ARTICLES.map((a) => ({
        "@type": "BlogPosting",
        headline: a.title,
        description: a.excerpt,
        url: `${SITE_URL}/insights/${a.slug}`,
        datePublished: a.date,
        author: {
          "@type": "Person",
          name: a.author.name,
        },
      })),
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${SITE_URL}/insights#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: SITE_URL,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Insights",
          item: `${SITE_URL}/insights`,
        },
      ],
    },
  ],
};

export default function InsightsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(insightsJsonLd) }}
      />
      <InsightsClient />
    </>
  );
}
