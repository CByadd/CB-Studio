import type { Metadata } from "next";
import ProjectsClient from "./ProjectsClient";
import { PROJECTS } from "@/components/data/projects";

const SITE_URL = "https://cb-studio-one.vercel.app";

export const metadata: Metadata = {
  title: "Engineering Portfolio & System Retrospectives — CB STUDIO",
  description:
    "Explore authentic engineering case studies and technical architectures delivered by CB STUDIO: high-throughput RAG systems, Kubernetes zero-trust mesh, spatial WebGL twins, and multi-agent swarms.",
  alternates: {
    canonical: "/projects",
  },
  openGraph: {
    title: "Engineering Portfolio & System Retrospectives — CB STUDIO",
    description:
      "Explore authentic engineering case studies and technical architectures delivered by CB STUDIO.",
    url: `${SITE_URL}/projects`,
    siteName: "CB STUDIO",
  },
};

const projectsJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/projects#webpage`,
      url: `${SITE_URL}/projects`,
      name: "Engineering Portfolio & System Retrospectives — CB STUDIO",
      isPartOf: {
        "@id": `${SITE_URL}/#website`,
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${SITE_URL}/projects#breadcrumb`,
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
          name: "Projects",
          item: `${SITE_URL}/projects`,
        },
      ],
    },
    ...PROJECTS.map((proj) => ({
      "@type": "CreativeWork",
      "@id": `${SITE_URL}/projects/${proj.id}#work`,
      name: proj.title,
      headline: proj.subtitle,
      description: proj.problem,
      creator: {
        "@id": `${SITE_URL}/#organization`,
      },
      keywords: proj.technologies.join(", "),
      datePublished: `${proj.year}-01-01`,
    })),
  ],
};

export default function ProjectsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(projectsJsonLd) }}
      />
      <ProjectsClient />
    </>
  );
}
