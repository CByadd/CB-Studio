import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "@/styles/tokens.css";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CustomCursor from "@/components/motion/CustomCursor";
import ScrollProgress from "@/components/motion/ScrollProgress";
import SmoothScroll from "@/components/motion/SmoothScroll";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const SITE_URL = "https://cb-studio-one.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "CB STUDIO — Advanced AI & LLM Engineering Studio",
    template: "%s | CB STUDIO",
  },
  description:
    "Independent, founder-led AI engineering studio developing sovereign LLM infrastructure, deterministic RAG architectures, multi-agent swarms, and secure digital environments.",
  keywords: [
    "CB STUDIO",
    "AI Engineering",
    "LLM Infrastructure",
    "Enterprise RAG",
    "Multi-Agent Swarms",
    "GPU DevOps",
    "Linux Kernel Security",
    "Sovereign AI",
    "vLLM Optimization",
    "Qdrant Hybrid Search",
  ],
  authors: [{ name: "CB STUDIO", url: SITE_URL }],
  creator: "CB STUDIO",
  publisher: "CB STUDIO",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "CB STUDIO",
    title: "CB STUDIO — Advanced AI & LLM Engineering Studio",
    description:
      "Independent, founder-led AI engineering studio developing sovereign LLM infrastructure, deterministic RAG architectures, multi-agent swarms, and secure digital environments.",
    images: [
      {
        url: "/images/cb-studio-logo.png",
        width: 1024,
        height: 233,
        alt: "CB STUDIO — Advanced AI & LLM Engineering Studio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "CB STUDIO — Advanced AI & LLM Engineering Studio",
    description:
      "Independent, founder-led AI engineering studio developing sovereign LLM infrastructure, deterministic RAG architectures, multi-agent swarms, and secure digital environments.",
    images: ["/images/cb-studio-logo.png"],
    creator: "@cbstudio",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/images/cb-emblem.png", type: "image/png" },
      { url: "/icon.png", type: "image/png" },
    ],
    shortcut: "/images/cb-emblem.png",
    apple: "/images/cb-emblem.png",
  },
};

const rootStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "CB STUDIO",
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        "@id": `${SITE_URL}/#logo`,
        url: `${SITE_URL}/images/cb-studio-logo.png`,
        caption: "CB STUDIO",
      },
      image: `${SITE_URL}/images/cb-studio-logo.png`,
      description:
        "Independent, founder-led AI and technology engineering studio specialized in private LLM infrastructure, deterministic RAG architectures, autonomous agent swarms, and secure enterprise systems.",
      email: "contact@cbstudio.engineering",
      knowsAbout: [
        "Artificial Intelligence",
        "Large Language Models",
        "Retrieval-Augmented Generation (RAG)",
        "Autonomous Multi-Agent Swarms",
        "GPU Cluster Orchestration",
        "Linux Kernel Security & eBPF",
        "High-Concurrency Software Architecture",
        "Interactive 3D & WebGL Spatial Computing",
      ],
      areaServed: "Worldwide",
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "CB STUDIO",
      publisher: {
        "@id": `${SITE_URL}/#organization`,
      },
      inLanguage: "en-US",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${jetbrainsMono.variable} scroll-smooth`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(rootStructuredData) }}
        />
      </head>
      <body className="min-h-screen bg-[var(--bg-page)] text-[var(--text-primary)] font-sans antialiased selection:bg-[var(--accent)] selection:text-[var(--accent-contrast)] flex flex-col relative overflow-x-hidden">
        <SmoothScroll />
        <ScrollProgress />
        <CustomCursor />
        <Navbar />
        <main className="flex-1 w-full relative z-10 flex flex-col">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
