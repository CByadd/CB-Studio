import type { Metadata } from "next";
import ContactClient from "./ContactClient";

const SITE_URL = "https://cb-studio-one.vercel.app";

export const metadata: Metadata = {
  title: "Contact & Engineering Inquiries — CB STUDIO",
  description:
    "Direct founder-led access for private LLM infrastructure, sovereign RAG architectures, and autonomous multi-agent deployments.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact & Engineering Inquiries — CB STUDIO",
    description:
      "Direct founder-led access for private LLM infrastructure, sovereign RAG architectures, and autonomous multi-agent deployments.",
    url: `${SITE_URL}/contact`,
    siteName: "CB STUDIO",
  },
};

const contactJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ContactPage",
      "@id": `${SITE_URL}/contact#webpage`,
      url: `${SITE_URL}/contact`,
      name: "Contact & Engineering Inquiries — CB STUDIO",
      isPartOf: {
        "@id": `${SITE_URL}/#website`,
      },
      about: {
        "@id": `${SITE_URL}/#organization`,
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${SITE_URL}/contact#breadcrumb`,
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
          name: "Contact",
          item: `${SITE_URL}/contact`,
        },
      ],
    },
  ],
};

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactJsonLd) }}
      />
      <ContactClient />
    </>
  );
}
