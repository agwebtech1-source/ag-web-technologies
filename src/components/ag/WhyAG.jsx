import { PRINCIPLES } from "../../data/site";

export default function WhyAG() {
  return (
    <section id="why-ag" className="bg-white py-16 lg:py-20">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 lg:grid-cols-2 lg:px-8">
        <div>
          <p className="font-mono text-[11px] font-semibold tracking-[0.18em] text-ag-blue">WHY AG</p>
          <h2 className="mt-3 text-[clamp(1.7rem,3.2vw,2.45rem)] font-extrabold leading-tight tracking-[-0.03em] text-ag-navy">
            Technology With a Business Mindset
          </h2>
          <p className="mt-4 text-ag-text2">We don't build technology just for the sake of technology.</p>
          <ol className="mt-8 divide-y divide-ag-border border-y border-ag-border">
            {PRINCIPLES.map((item) => (
              <li key={item.num} className="grid grid-cols-[3rem_1fr] gap-3 py-4">
                <span className="ag-text-grad font-mono text-sm font-semibold">{item.num}</span>
                <div>
                  <h3 className="font-bold text-ag-navy">{item.title}</h3>
                  <p className="mt-1 text-sm text-ag-text2">{item.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <aside className="relative overflow-hidden rounded-xl bg-ag-navy p-8 text-white lg:min-h-[28rem]">
          <div className="pointer-events-none absolute inset-0 opacity-40" aria-hidden="true">
            <svg className="h-full w-full" viewBox="0 0 400 400">
              <circle cx="320" cy="80" r="120" fill="none" stroke="#12BFE8" strokeOpacity="0.25" />
              <circle cx="320" cy="80" r="80" fill="none" stroke="#00B8A9" strokeOpacity="0.2" />
              <circle cx="40" cy="360" r="90" fill="none" stroke="#12BFE8" strokeOpacity="0.15" />
            </svg>
          </div>
          <p className="relative font-mono text-[11px] tracking-[0.18em] text-ag-cyan">THE AG APPROACH</p>
          <p className="relative mt-6 max-w-xs text-2xl font-bold leading-snug">
            Practical technology, real business outcomes.
          </p>
        </aside>
      </div>
    </section>
  );
}
