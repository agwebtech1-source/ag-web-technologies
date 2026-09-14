import { ArrowRight, Phone } from "lucide-react";
import { scrollToId } from "../../lib/scroll";

export default function CTA() {
  return (
    <section className="bg-white py-14 lg:py-16">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <div className="ag-grad relative overflow-hidden rounded-2xl px-6 py-10 text-white sm:px-10 lg:px-14 lg:py-12">
          <div className="pointer-events-none absolute inset-0 opacity-25" aria-hidden="true">
            <svg className="h-full w-full" viewBox="0 0 800 400">
              <circle cx="720" cy="40" r="140" fill="none" stroke="#fff" strokeOpacity="0.35" />
              <circle cx="720" cy="40" r="90" fill="none" stroke="#fff" strokeOpacity="0.25" />
              <circle cx="40" cy="380" r="110" fill="none" stroke="#fff" strokeOpacity="0.2" />
            </svg>
          </div>
          <div className="relative max-w-2xl">
            <h2 className="text-[clamp(1.7rem,3vw,2.4rem)] font-extrabold tracking-[-0.03em]">
              Let's Build Something Better
            </h2>
            <p className="mt-4 font-medium">Have an idea, a business requirement, or a digital challenge?</p>
            <p>Let's talk about it.</p>
            <p className="mt-4 text-sm leading-6 text-white/90">
              Whether you need a website, CRM, SEO, digital promotion, AI promotion, or a custom
              technology solution, AG Web Technologies is ready to help.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <button
                type="button"
                className="inline-flex items-center gap-1 rounded-full bg-white px-5 py-3 text-sm font-semibold text-ag-navy"
                onClick={() => scrollToId("contact")}
              >
                Start a Conversation <ArrowRight className="h-4 w-4" />
              </button>
              <a
                href="tel:9115612348"
                className="inline-flex items-center gap-2 rounded-full border border-white/40 px-5 py-3 text-sm font-semibold text-white"
              >
                <Phone className="h-4 w-4" /> Call 9115612348
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
