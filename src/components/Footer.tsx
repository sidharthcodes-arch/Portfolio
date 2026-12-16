import { ArrowUp } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../data/portfolio';

export function Footer() {
  return (
    <footer className="bg-[#0a0a0a] py-8">
      <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-10">
        <div>
          <p className="font-display flex items-center gap-1.5 text-sm font-semibold text-white">
            <span>{PROFILE.brandName}</span>
            <span
              className="inline-block h-1.5 w-1.5 rounded-full bg-[#d9823b] shadow-[0_0_8px_rgba(217,130,59,0.55)]"
              aria-hidden="true"
            />
          </p>
          <p className="mt-1 text-xs text-neutral-500">
            &copy; {new Date().getFullYear()} {PROFILE.brandName}. Built mobile-first with React
            &amp; Tailwind CSS.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5">
          <nav aria-label="Footer Navigation" className="flex flex-wrap gap-4">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={link.href}
                className="text-xs text-neutral-400 transition-colors hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <a
            href="#home"
            aria-label="Back to top"
            className="shadow-pill inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#151519] text-neutral-300 transition-colors hover:bg-[#1f1f26] hover:text-[#f0a35e]"
          >
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
