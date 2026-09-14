import { ArrowRight } from "lucide-react";
import { SERVICES } from "../../data/site";
import ServiceIcon from "./ServiceIcon";
import { scrollToId } from "../../lib/scroll";

export default function Services() {
  return (
    <section id="services" className="bg-ag-soft py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <p className="font-mono text-[11px] font-semibold tracking-[0.18em] text-ag-blue">WHAT WE DO</p>
        <h2 className="mt-3 max-w-xl text-[clamp(1.7rem,3.2vw,2.45rem)] font-extrabold leading-tight tracking-[-0.03em] text-ag-navy">
          Technology Solutions Built Around Your <span className="ag-text-grad">Business</span>
        </h2>
        <p className="mt-4 max-w-2xl text-ag-text2">
          A complete range of digital services designed to build, manage, and grow your business online.
        </p>
        <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {SERVICES.map((service) => (
            <article
              id={service.id}
              key={service.id}
              className="group flex h-full scroll-mt-24 flex-col rounded-xl border border-ag-border bg-white p-5 transition hover:-translate-y-1 hover:border-ag-cyan hover:shadow-card"
            >
              <div className="mb-4 h-0.5 w-10 rounded-full bg-ag-border transition group-hover:bg-gradient-to-r group-hover:from-ag-blue group-hover:to-ag-teal" />
              <div className="mb-4 flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-ag-soft text-ag-blue transition group-hover:bg-gradient-to-br group-hover:from-ag-blue group-hover:via-ag-cyan group-hover:to-ag-teal group-hover:text-white">
                  <ServiceIcon name={service.icon} />
                </span>
                <span className="font-mono text-xs font-semibold text-ag-text2">{service.num}</span>
              </div>
              <h3 className="text-lg font-bold text-ag-navy">{service.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-6 text-ag-text2">{service.description}</p>
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {service.tags.map((tag) => (
                  <li
                    key={tag}
                    className="font-mono text-[10px] tracking-wide text-ag-text2 rounded-full border border-ag-border px-2 py-1"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-ag-blue"
                onClick={() => scrollToId("contact")}
              >
                Learn more <ArrowRight className="h-4 w-4" />
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
