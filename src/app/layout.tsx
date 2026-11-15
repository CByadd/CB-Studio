import type { Metadata } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CustomCursor from "@/components/motion/CustomCursor";
import ScrollProgress from "@/components/motion/ScrollProgress";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "CB STUDIO — Advanced Technology & Engineering",
  description:
    "Independent, founder-led technology engineering studio developing intelligent systems, advanced software, AI infrastructure, secure digital environments and immersive experiences. DESIGN. DEVELOP. SECURE. DEPLOY.",
  keywords: [
    "CB STUDIO",
    "Technology Engineering",
    "AI & LLM Engineering",
    "Cloud Architecture",
    "DevOps",
    "Cybersecurity",
    "Software Engineering",
    "Interactive 3D",
    "Infrastructure Security",
  ],
  authors: [{ name: "CB STUDIO" }],
  creator: "CB STUDIO",
  publisher: "CB STUDIO",
  metadataBase: new URL("https://cbstudio.engineering"),
  openGraph: {
    title: "CB STUDIO — Advanced Technology & Engineering",
    description:
      "Independent technology engineering studio developing intelligent systems, advanced software, AI infrastructure, and secure digital environments.",
    url: "https://cbstudio.engineering",
    siteName: "CB STUDIO",
    images: [
      {
        url: "/images/cb-studio-logo-original.png",
        width: 1024,
        height: 576,
        alt: "CB STUDIO — Advanced Technology & Engineering",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "CB STUDIO — Advanced Technology & Engineering",
    description: "DESIGN. DEVELOP. SECURE. DEPLOY.",
    images: ["/images/cb-studio-logo-original.png"],
  },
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
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} scroll-smooth dark`}
    >
      <body className="min-h-screen bg-[#090909] text-[#F4F4F4] font-sans antialiased selection:bg-[#E53935] selection:text-white flex flex-col relative overflow-x-hidden">
        <ScrollProgress />
        <CustomCursor />
        <Navbar />
        <main className="flex-1 w-full relative z-10 flex flex-col">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
