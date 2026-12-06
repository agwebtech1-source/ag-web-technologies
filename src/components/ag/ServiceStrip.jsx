import { STRIP } from "../../data/site";
import ServiceIcon from "./ServiceIcon";
import { scrollToId } from "../../lib/scroll";

export default function ServiceStrip() {
  return (
    <section aria-label="Service navigation" className="border-y border-ag-border bg-white">
      <div className="mx-auto grid max-w-6xl grid-cols-2 overflow-x-auto sm:grid-cols-3 lg:grid-cols-6">
        {STRIP.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => scrollToId(item.id)}
            className="flex min-w-0 items-center gap-2.5 border-ag-border px-3 py-3.5 text-left transition hover:bg-ag-soft sm:px-4 sm:border-r last:border-r-0"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-ag-soft text-ag-blue">
              <ServiceIcon name={item.icon} className="h-4 w-4" />
            </span>
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-ag-navy">
              {item.label}
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
