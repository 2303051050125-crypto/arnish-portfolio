import { ArrowUp } from 'lucide-react';
import { NAV_LINKS } from '../data/portfolioData';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-neutral-200/80 bg-[#fafafa] py-8 dark:border-[#262626] dark:bg-[#0a0a0a]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
        <p className="font-mono text-xs text-neutral-500 dark:text-neutral-400">
          &copy; 2026 Arnish Saha
        </p>

        <ul className="flex flex-wrap items-center justify-center gap-5">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-xs font-medium text-neutral-500 transition-colors hover:text-[#6366f1] dark:text-neutral-400 dark:hover:text-white"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-neutral-200 bg-white px-3 py-1.5 font-mono text-xs font-medium text-neutral-700 transition-colors hover:border-[#6366f1]/50 hover:text-[#6366f1] dark:border-[#262626] dark:bg-[#141414] dark:text-neutral-300 dark:hover:border-[#6366f1]/50 dark:hover:text-white"
        >
          <span>Top</span>
          <ArrowUp className="h-3.5 w-3.5" />
        </button>
      </div>
    </footer>
  );
}
