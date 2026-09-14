import { STEPS } from "../../data/site";

export default function Process() {
  return (
    <section id="process" className="bg-ag-soft py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <p className="font-mono text-[11px] font-semibold tracking-[0.18em] text-ag-blue">HOW WE WORK</p>
        <h2 className="mt-3 text-[clamp(1.7rem,3.2vw,2.45rem)] font-extrabold leading-tight tracking-[-0.03em] text-ag-navy">
          From Idea to <span className="ag-text-grad">Digital Growth</span>
        </h2>
        <p className="mt-4 max-w-2xl text-ag-text2">
          A clear, structured process that turns your idea into measurable digital growth.
        </p>

        <ol className="relative mt-12 grid gap-8 md:grid-cols-5 md:gap-4">
          <span
            className="ag-grad absolute left-[1.125rem] top-4 bottom-4 w-0.5 md:left-[10%] md:right-[10%] md:top-[1.125rem] md:h-0.5 md:w-auto md:bottom-auto"
            aria-hidden="true"
          />
          {STEPS.map((step) => (
            <li key={step.num} className="relative pl-12 md:pl-0 md:pt-12">
              <span className="ag-grad absolute left-0 top-0 flex h-9 w-9 items-center justify-center rounded-full font-mono text-[11px] font-semibold text-white md:left-1/2 md:top-0 md:-translate-x-1/2">
                {step.num}
              </span>
              <h3 className="font-bold text-ag-navy md:text-center">{step.title}</h3>
              <p className="mt-2 text-sm leading-6 text-ag-text2 md:text-center">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
