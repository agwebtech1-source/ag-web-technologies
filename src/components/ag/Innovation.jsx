import { ArrowRight } from "lucide-react";
import LogoOrbit from "./LogoOrbit";
import { scrollToId } from "../../lib/scroll";

export default function Innovation() {
  return (
    <section id="innovation" className="relative overflow-hidden bg-ag-navy py-16 text-white lg:py-20">
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "linear-gradient(rgba(18,191,232,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(18,191,232,0.12) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          WebkitMaskImage: "radial-gradient(ellipse at center, black 35%, transparent 75%)",
          maskImage: "radial-gradient(ellipse at center, black 35%, transparent 75%)",
        }}
        aria-hidden="true"
      />
      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 lg:grid-cols-2 lg:px-8">
        <div>
          <p className="font-mono text-[11px] font-semibold tracking-[0.18em] text-ag-cyan">INNOVATION</p>
          <h2 className="mt-3 text-3xl font-extrabold leading-tight tracking-[-0.03em] sm:text-4xl">
            Ready for the <span className="ag-text-grad">Digital Future</span>
          </h2>
          <p className="mt-4 max-w-xl leading-7 text-slate-300">
            From websites and CRM systems to SEO, digital promotion and AI-focused solutions, AG Web
            Technologies helps businesses turn technology into meaningful digital growth.
          </p>
          <button
            type="button"
            className="mt-8 inline-flex items-center gap-1 rounded-full bg-white px-5 py-3 text-sm font-semibold text-ag-navy transition hover:-translate-y-px"
            onClick={() => scrollToId("contact")}
          >
            Start a Conversation <ArrowRight className="h-4 w-4" />
          </button>
        </div>
        <div className="rounded-xl bg-white/95 p-4">
          <LogoOrbit idPrefix="innovation" compact />
        </div>
      </div>
    </section>
  );
}
