import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CheckCircle2, ChevronRight, Clock, Rss, User } from "lucide-react";
import { ARTICLES, type Article } from "@/components/data/insights";
import GaussianReveal from "@/components/motion/GaussianReveal";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = ARTICLES.find((a) => a.slug === slug);

  if (!article) {
    return {
      title: "Article Not Found — CB STUDIO",
      description: "Requested technical insight article was not found.",
      robots: { index: false },
    };
  }

  const url = `https://cb-studio-one.vercel.app/insights/${article.slug}`;
  const title = `${article.title} — Technical Insight | CB STUDIO`;
  const description = article.excerpt;

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      siteName: "CB STUDIO",
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export default async function ArticleDetailPage({ params }: Props) {
  const { slug } = await params;
  const article = ARTICLES.find((a) => a.slug === slug);

  if (!article) {
    notFound();
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `https://cb-studio-one.vercel.app/insights/${article.slug}#webpage`,
        url: `https://cb-studio-one.vercel.app/insights/${article.slug}`,
        name: article.title,
        description: article.excerpt,
        isPartOf: {
          "@id": "https://cb-studio-one.vercel.app/#website",
        },
        about: {
          "@id": "https://cb-studio-one.vercel.app/#organization",
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `https://cb-studio-one.vercel.app/insights/${article.slug}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://cb-studio-one.vercel.app",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Insights",
            item: "https://cb-studio-one.vercel.app/insights",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: article.title,
            item: `https://cb-studio-one.vercel.app/insights/${article.slug}`,
          },
        ],
      },
      {
        "@type": "TechArticle",
        "@id": `https://cb-studio-one.vercel.app/insights/${article.slug}#article`,
        headline: article.title,
        description: article.excerpt,
        inLanguage: "en-US",
        mainEntityOfPage: `https://cb-studio-one.vercel.app/insights/${article.slug}`,
        author: {
          "@type": "Person",
          name: article.author.name,
          jobTitle: article.author.role,
        },
        publisher: {
          "@id": "https://cb-studio-one.vercel.app/#organization",
        },
        keywords: article.tags.join(", "),
      },
    ],
  };

  return (
    <article className="w-full pt-28 md:pt-36 pb-24 px-6 md:px-12 max-w-[1040px] mx-auto bg-[var(--bg-page)] text-[var(--text-primary)]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Breadcrumb Navigation */}
      <nav aria-label="Breadcrumb" className="mb-8">
        <ol className="flex items-center gap-2 font-mono text-xs text-[var(--text-tertiary)] tracking-wider uppercase">
          <li>
            <Link
              href="/"
              className="hover:text-[var(--accent)] transition-colors"
            >
              INDEX
            </Link>
          </li>
          <ChevronRight className="w-3 h-3 text-[var(--text-tertiary)]" />
          <li>
            <Link
              href="/insights"
              className="hover:text-[var(--accent)] transition-colors"
            >
              INSIGHTS
            </Link>
          </li>
          <ChevronRight className="w-3 h-3 text-[var(--text-tertiary)]" />
          <li className="text-[var(--text-primary)] font-semibold truncate max-w-[200px] md:max-w-none">
            {article.title}
          </li>
        </ol>
      </nav>

      {/* Hero Header */}
      <header className="border-b border-[var(--rule-subtle)] pb-10 mb-12">
        <div className="flex flex-wrap items-center gap-4 font-mono text-xs uppercase tracking-widest text-[var(--text-tertiary)] mb-4">
          <span className="px-2.5 py-0.5 border border-[var(--rule-subtle)] bg-[var(--bg-raised-1)] text-[var(--accent)] font-semibold">
            {article.category}
          </span>
          <span className="flex items-center gap-1.5">
            <Clock className="w-3 h-3 text-[var(--text-tertiary)]" />
            {article.readTime}
          </span>
          <span>// {article.date}</span>
        </div>

        <h1 className="text-3xl md:text-5xl font-display font-medium text-[var(--text-primary)] tracking-tight mb-6 leading-[1.15]">
          {article.title}
        </h1>

        <p className="text-lg md:text-xl text-[var(--text-secondary)] font-normal leading-relaxed mb-6">
          {article.excerpt}
        </p>

        <div className="flex items-center gap-3 pt-4 border-t border-[var(--rule-subtle)] text-xs font-mono text-[var(--text-tertiary)]">
          <User className="w-3.5 h-3.5 text-[var(--accent)]" />
          <span className="text-[var(--text-primary)] font-medium">{article.author.name}</span>
          <span>// {article.author.role}</span>
        </div>
      </header>

      {/* Key Takeaways Callout */}
      <section className="mb-14 p-6 md:p-8 bg-[var(--bg-raised-1)] border border-[var(--rule-subtle)]">
        <div className="font-mono text-xs uppercase tracking-wider text-[var(--accent)] mb-4">
          // ARCHITECTURAL TAKEAWAYS
        </div>
        <div className="space-y-3">
          {article.keyTakeaways.map((takeaway, idx) => (
            <div key={idx} className="flex items-start gap-3">
              <CheckCircle2 className="w-4 h-4 text-[var(--accent)] mt-0.5 shrink-0" />
              <p className="text-sm text-[var(--text-primary)] leading-relaxed">
                {takeaway}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Main Prose Content */}
      <section className="mb-16 space-y-6 text-base md:text-lg text-[var(--text-secondary)] leading-relaxed font-normal">
        {article.content.map((paragraph, idx) => (
          <GaussianReveal key={idx} delay={idx * 0.08}>
            <p className="leading-relaxed">
              {paragraph}
            </p>
          </GaussianReveal>
        ))}
      </section>

      {/* Tags and Metadata */}
      <section className="pt-8 border-t border-[var(--rule-subtle)] mb-16 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-xs uppercase tracking-wider text-[var(--text-tertiary)] mr-2">
            TAGS:
          </span>
          {article.tags.map((tag) => (
            <span
              key={tag}
              className="font-mono text-xs px-2.5 py-1 bg-[var(--bg-raised-1)] border border-[var(--rule-subtle)] text-[var(--text-secondary)]"
            >
              #{tag}
            </span>
          ))}
        </div>

        <Link
          href="/feed.xml"
          className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--text-tertiary)] hover:text-[var(--accent)] transition-colors"
          title="Subscribe to RSS Feed"
        >
          <Rss className="w-3.5 h-3.5 text-[var(--accent)]" />
          <span>RSS FEED</span>
        </Link>
      </section>

      {/* Author Card */}
      <section className="p-6 md:p-8 bg-[var(--bg-raised-1)] border border-[var(--rule-subtle)] mb-16 flex items-start gap-4">
        <div className="w-10 h-10 rounded-full bg-[var(--bg-page)] border border-[var(--rule-subtle)] flex items-center justify-center shrink-0">
          <User className="w-5 h-5 text-[var(--accent)]" />
        </div>
        <div>
          <div className="font-mono text-xs uppercase tracking-wider text-[var(--text-tertiary)] mb-1">
            WRITTEN BY
          </div>
          <div className="text-base font-display font-medium text-[var(--text-primary)]">
            {article.author.name}
          </div>
          <div className="text-xs font-mono text-[var(--text-secondary)] mt-0.5">
            {article.author.role}
          </div>
          <p className="text-xs text-[var(--text-secondary)] mt-3 leading-relaxed">
            Engineered at CB STUDIO. Dedicated to zero-drift foundation model architectures, private infrastructure, and deterministic systems.
          </p>
        </div>
      </section>

      {/* Footer Navigation */}
      <footer className="pt-8 border-t border-[var(--rule-subtle)] flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <div className="font-mono text-xs uppercase tracking-wider text-[var(--text-tertiary)] mb-1">
            // EDITORIAL ARCHIVE
          </div>
          <p className="text-base text-[var(--text-primary)] font-medium">
            Explore more technical insights from the CB STUDIO engineering lab.
          </p>
        </div>
        <div className="flex items-center gap-4">
          <Link
            href="/insights"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider px-5 py-3 border border-[var(--rule-base)] text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-all"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            ALL ARTICLES
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider px-5 py-3 bg-[var(--text-primary)] text-[var(--bg-page)] hover:bg-[var(--accent)] hover:text-[var(--bg-page)] transition-all"
          >
            CONSULT THE AUTHORS
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </footer>
    </article>
  );
}
