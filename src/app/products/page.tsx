import type { Metadata } from "next";
import ProductsClient from "./ProductsClient";
import { PRODUCTS } from "@/components/data/products";

const SITE_URL = "https://cb-studio-one.vercel.app";

export const metadata: Metadata = {
  title: "Proprietary AI Platforms & Infrastructure — CB STUDIO",
  description:
    "Explore CB STUDIO's proprietary software systems: CB Knowledge (Enterprise RAG), CB Automate (Workflow Engine), CB ModelOps (GPU Serving), and CB Extract (Document Intelligence).",
  alternates: {
    canonical: "/products",
  },
  openGraph: {
    title: "Proprietary AI Platforms & Infrastructure — CB STUDIO",
    description:
      "Explore CB STUDIO's proprietary software systems: CB Knowledge, CB Automate, CB ModelOps, and CB Extract.",
    url: `${SITE_URL}/products`,
    siteName: "CB STUDIO",
  },
};

const productsJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/products#webpage`,
      url: `${SITE_URL}/products`,
      name: "Proprietary AI Platforms & Infrastructure — CB STUDIO",
      isPartOf: {
        "@id": `${SITE_URL}/#website`,
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${SITE_URL}/products#breadcrumb`,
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
          name: "Products",
          item: `${SITE_URL}/products`,
        },
      ],
    },
    ...PRODUCTS.map((prod) => ({
      "@type": "SoftwareApplication",
      "@id": `${SITE_URL}/products/${prod.id}#software`,
      name: prod.name,
      applicationCategory: prod.category,
      operatingSystem: "Linux, Cloud, Kubernetes",
      description: prod.overview,
      author: {
        "@id": `${SITE_URL}/#organization`,
      },
      offers: {
        "@type": "Offer",
        availability: "https://schema.org/InStock",
      },
    })),
  ],
};

export default function ProductsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productsJsonLd) }}
      />
      <ProductsClient />
    </>
  );
}
