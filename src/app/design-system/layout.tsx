import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Design System Specification // Internal Archive | CB STUDIO",
  description: "Internal design system and token specification archive for CB STUDIO.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function DesignSystemLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
