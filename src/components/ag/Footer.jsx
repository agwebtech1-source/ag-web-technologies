import { Globe } from "lucide-react";
import BrandLogo from "./BrandLogo";
import { NAV } from "../../data/site";
import { scrollToId } from "../../lib/scroll";

export default function Footer() {
  const links = NAV.filter((item) => item.label !== "Process");

  return (
    <footer className="relative overflow-hidden bg-ag-navy text-slate-300">
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(rgba(18,191,232,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(18,191,232,0.2) 1px, transparent 1px)",
          backgroundSize: "42px 42px",
        }}
        aria-hidden="true"
      />
      <div className="relative mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-3 lg:px-8">
        <div>
          <div className="inline-block rounded-lg bg-white px-3 py-2">
            <BrandLogo className="h-12 w-auto" />
          </div>
          <p className="mt-4 font-bold uppercase tracking-wide text-white">AG Web Technologies</p>
          <p className="mt-1 text-ag-cyan">Build. Grow. Transform.</p>
          <p className="mt-3 max-w-sm text-sm leading-6">
            Smart web & digital technology solutions for modern businesses. Websites, CRM, SEO,
            digital promotion, AI, and custom technology solutions.
          </p>
        </div>
        <nav aria-label="Footer">
          <p className="font-mono text-[11px] tracking-[0.16em] text-ag-cyan">NAVIGATION</p>
          <div className="mt-4 grid gap-2">
            {links.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="hover:text-white"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToId(item.href.slice(1));
                }}
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
        <div>
          <p className="font-mono text-[11px] tracking-[0.16em] text-ag-cyan">CONTACT</p>
          <div className="mt-4 grid gap-2">
            <a href="tel:9115612348" className="hover:text-white">
              9115612348
            </a>
            <a href="mailto:infor@agweb.com" className="hover:text-white">
              infor@agweb.com
            </a>
            <a href="https://agweb.com" className="inline-flex items-center gap-2 hover:text-white">
              <Globe className="h-4 w-4" /> agweb.com
            </a>
            <address className="not-italic">
              7, Above Reliance Smart Bazar,
              <br />
              Tagore Nagar, Kapurthala
            </address>
          </div>
        </div>
      </div>
      <div className="relative border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-4 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <p>© 2026 AG Web Technologies. All Rights Reserved.</p>
          <p className="font-mono text-[11px] tracking-[0.14em]">KAPURTHALA, PUNJAB, INDIA</p>
        </div>
      </div>
    </footer>
  );
}
