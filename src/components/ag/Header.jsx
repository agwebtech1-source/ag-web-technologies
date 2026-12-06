import { useEffect, useState } from "react";
import { ArrowRight, LogIn, Menu, X } from "lucide-react";
import BrandLogo from "./BrandLogo";
import { NAV } from "../../data/site";
import { scrollToId } from "../../lib/scroll";

const LOGIN_URL = "https://42a30cb7.arthglo-reports.pages.dev/ArthgloUat#2026";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const go = (href) => {
    setOpen(false);
    scrollToId(href.slice(1));
  };

  return (
    <header
      className={`sticky top-0 z-50 border-b bg-white ${
        scrolled ? "border-ag-border shadow-sm" : "border-transparent"
      }`}
    >
      <div className="mx-auto flex h-[4.5rem] w-full max-w-6xl items-center justify-between gap-4 px-5 xl:px-8">
        <a href="#home" className="shrink-0" onClick={(e) => { e.preventDefault(); go("#home"); }} aria-label="AG Web Technologies home">
          <BrandLogo className="h-11 w-auto max-w-[10.5rem] sm:h-12" priority />
        </a>

        <nav className="hidden items-center gap-7 xl:flex" aria-label="Primary">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                go(item.href);
              }}
              className="text-sm font-medium text-ag-text hover:text-ag-blue"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={LOGIN_URL}
            className="inline-flex items-center gap-1 rounded-full border border-ag-border px-3 py-2 text-sm font-semibold text-ag-navy transition hover:-translate-y-px hover:border-ag-cyan sm:px-4"
          >
            <LogIn className="h-4 w-4" />
            Login
          </a>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              go("#contact");
            }}
            className="ag-grad hidden items-center gap-1 rounded-full px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-px hover:shadow-md xl:inline-flex"
          >
            Let's Talk <ArrowRight className="h-4 w-4" />
          </a>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-ag-border bg-ag-navy text-white xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open ? (
        <div id="mobile-nav" className="border-t border-ag-border bg-white xl:hidden">
          <nav className="mx-auto flex max-w-6xl flex-col px-5 py-3" aria-label="Mobile">
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="py-3 text-base font-medium text-ag-text"
                onClick={(e) => {
                  e.preventDefault();
                  go(item.href);
                }}
              >
                {item.label}
              </a>
            ))}
            <a
              href={LOGIN_URL}
              className="mt-2 inline-flex items-center justify-center gap-1 rounded-full border border-ag-border px-4 py-3 text-sm font-semibold text-ag-navy"
            >
              <LogIn className="h-4 w-4" />
              Login
            </a>
            <a
              href="#contact"
              className="ag-grad mt-2 mb-3 inline-flex items-center justify-center gap-1 rounded-full px-4 py-3 text-sm font-semibold text-white"
              onClick={(e) => {
                e.preventDefault();
                go("#contact");
              }}
            >
              Let's Talk <ArrowRight className="h-4 w-4" />
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
