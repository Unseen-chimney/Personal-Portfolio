import { useEffect, useState } from "react";
import { HiMenuAlt3, HiX } from "react-icons/hi";
import { navLinks, profile } from "../../data/content";

const linkClass =
  "rounded-md px-3 py-2 text-sm text-slate-300 transition-colors hover:text-accent";

export default function Nav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-bg/80 backdrop-blur-md">
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3 sm:px-8"
      >
        <a href="#top" className="font-mono text-sm font-medium text-slate-100">
          praise<span className="text-accent">.</span>ayoola
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} className={linkClass}>
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href={profile.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-3 inline-block rounded-md border border-accent/60 px-3 py-1.5 font-mono text-xs text-accent transition-colors hover:bg-accent/10"
            >
              resume
              <span className="sr-only"> (PDF, opens in a new tab)</span>
            </a>
          </li>
        </ul>

        <button
          type="button"
          className="rounded-md p-2 text-slate-200 md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <HiX size={24} aria-hidden="true" /> : <HiMenuAlt3 size={24} aria-hidden="true" />}
        </button>
      </nav>

      {open && (
        <ul id="mobile-menu" className="border-t border-border/70 px-5 py-3 md:hidden">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} className={`${linkClass} block`} onClick={() => setOpen(false)}>
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href={profile.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-md px-3 py-2 font-mono text-sm text-accent transition-colors hover:text-cyan-300"
              onClick={() => setOpen(false)}
            >
              resume
              <span className="sr-only"> (PDF, opens in a new tab)</span>
            </a>
          </li>
        </ul>
      )}
    </header>
  );
}
