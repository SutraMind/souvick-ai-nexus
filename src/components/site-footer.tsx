import { ArrowUp } from "lucide-react";
import { Link } from "@tanstack/react-router";

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-5 py-10 font-mono text-xs text-muted-foreground sm:flex-row sm:items-center sm:px-8">
        <p>© {new Date().getFullYear()} Souvick Das. All rights reserved.</p>
        <p>Built with React, TanStack Start &amp; Tailwind CSS.</p>
        <Link
          to="/admin"
          className="transition-colors hover:text-foreground"
        >
          Edit site
        </Link>
        <a
          href="#home"
          aria-label="Back to top"
          className="inline-flex items-center gap-1.5 rounded-md border border-border px-3 py-2 transition-colors hover:border-[var(--accent-blue)] hover:text-foreground"
        >
          <ArrowUp className="size-3.5" aria-hidden="true" />
          Top
        </a>
      </div>
    </footer>
  );
}
