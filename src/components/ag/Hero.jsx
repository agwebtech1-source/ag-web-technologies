import { ArrowRight } from "lucide-react";
import LogoOrbit from "./LogoOrbit";
import { scrollToId } from "../../lib/scroll";

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_85%_20%,rgba(18,191,232,0.12),transparent_55%),radial-gradient(ellipse_at_10%_90%,rgba(0,184,169,0.08),transparent_50%)]" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 py-14 lg:grid-cols-2 lg:gap-12 lg:px-8 lg:py-16">
        <div>
          <p className="font-mono text-[11px] font-semibold tracking-[0.18em] text-ag-blue">
            DIGITAL TECHNOLOGY • WEB • AI
          </p>
          <h1 className="mt-4 text-4xl font-extrabold leading-[1.05] tracking-[-0.04em] text-ag-navy sm:text-5xl lg:text-7xl">
            Build. Grow.
            <span className="ag-text-grad block">Transform.</span>
          </h1>
          <p className="mt-5 max-w-xl text-[1.05rem] font-medium leading-snug text-ag-text sm:text-lg">
            Smart Web & Digital Technology Solutions for Modern Businesses
          </p>
          <p className="mt-4 max-w-xl text-[15px] leading-7 text-ag-text2">
            We help businesses build a stronger digital presence through websites, CRM systems, SEO,
            digital promotion, AI-focused marketing, and technology-driven solutions.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button
              type="button"
              className="ag-grad inline-flex items-center gap-1 rounded-full px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-px hover:shadow-md"
              onClick={() => scrollToId("contact")}
            >
              Get Started <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              className="inline-flex items-center rounded-full border border-ag-border bg-white px-5 py-3 text-sm font-semibold text-ag-text transition hover:border-ag-cyan"
              onClick={() => scrollToId("services")}
            >
              Explore Services
            </button>
          </div>
        </div>
        <div className="min-w-0">
          <LogoOrbit idPrefix="hero" />
        </div>
      </div>
    </section>
  );
}
