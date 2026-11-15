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

export const metadata: Metadata = {
  title: "CB STUDIO — Advanced AI & LLM Engineering Studio",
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
  ],
  authors: [{ name: "CB STUDIO" }],
  creator: "CB STUDIO",
  publisher: "CB STUDIO",
  metadataBase: new URL("https://cbstudio.engineering"),
  icons: {
    icon: "/images/cb-emblem.png",
    shortcut: "/images/cb-emblem.png",
    apple: "/images/cb-emblem.png",
  },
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
