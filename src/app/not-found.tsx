import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Terminal } from "lucide-react";
import MagneticButton from "@/components/motion/MagneticButton";

export const metadata: Metadata = {
  title: "404 // Route Non-Existent | CB STUDIO",
  description: "The requested route does not exist in the CB STUDIO architecture archive.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <div className="w-full min-h-[75vh] flex items-center justify-center px-6 md:px-12 py-32 bg-[var(--bg-page)] text-[var(--text-primary)]">
      <div className="max-w-2xl w-full p-8 md:p-12 bg-[var(--bg-raised-1)] border border-[var(--rule-subtle)] relative font-mono text-center">
        {/* Registration Corners */}
        <div className="registration-corner-tl" />
        <div className="registration-corner-tr" />
        <div className="registration-corner-bl" />
        <div className="registration-corner-br" />

        <div className="inline-flex items-center gap-2 px-3 py-1 bg-[var(--bg-raised-2)] border border-[var(--rule-subtle)] text-[11px] text-[var(--accent)] mb-6">
          <Terminal className="w-3.5 h-3.5" />
          <span>HTTP 404 // ROUTE DISCONNECTED</span>
        </div>

        <h1 className="font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight text-[var(--text-primary)] mb-4">
          Address Not Located
        </h1>

        <p className="font-sans text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed mb-8 max-w-lg mx-auto">
          The requested path could not be resolved in our technical index. Verify the URI or return to the verified
          engineering routes below.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 mb-8">
          <MagneticButton href="/" variant="primary" size="md">
            RETURN TO ROOT
          </MagneticButton>
          <MagneticButton href="/capabilities" variant="secondary" size="md" showArrow={false}>
            EXPLORE CAPABILITIES
          </MagneticButton>
        </div>

        <div className="pt-6 border-t border-[var(--rule-subtle)] flex flex-wrap justify-center gap-6 text-xs text-[var(--text-secondary)]">
          <Link href="/about" className="hover:text-[var(--accent)] transition-colors">
            /about
          </Link>
          <Link href="/capabilities" className="hover:text-[var(--accent)] transition-colors">
            /capabilities
          </Link>
          <Link href="/products" className="hover:text-[var(--accent)] transition-colors">
            /products
          </Link>
          <Link href="/projects" className="hover:text-[var(--accent)] transition-colors">
            /projects
          </Link>
          <Link href="/insights" className="hover:text-[var(--accent)] transition-colors">
            /insights
          </Link>
          <Link href="/contact" className="hover:text-[var(--accent)] transition-colors">
            /contact
          </Link>
        </div>
      </div>
    </div>
  );
}
