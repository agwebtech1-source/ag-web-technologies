export default function About() {
  return (
    <section id="about" className="bg-white py-16 lg:py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 lg:grid-cols-2 lg:px-8">
        <div>
          <p className="font-mono text-[11px] font-semibold tracking-[0.18em] text-ag-blue">ABOUT AG</p>
          <h2 className="mt-3 text-[clamp(1.7rem,3.2vw,2.45rem)] font-extrabold leading-tight tracking-[-0.03em] text-ag-navy">
            Technology That Moves
            <span className="block">
              Your Business <span className="ag-text-grad">Forward</span>
            </span>
          </h2>
          <p className="mt-5 text-ag-text">Your business deserves more than just an online presence.</p>
          <p className="mt-3 leading-7 text-ag-text2">
            At AG Web Technologies, we combine modern technology, creative thinking, and practical
            business solutions to help organizations build, manage, promote, and grow digitally.
          </p>
          <p className="mt-3 leading-7 text-ag-text2">
            Whether you are starting a new business, upgrading your existing website, or looking for
            better ways to reach customers, we create solutions designed around your goals.
          </p>
        </div>
        <div className="overflow-hidden rounded-xl border border-ag-border bg-white p-5" aria-hidden="true">
          <p className="font-mono text-[10px] tracking-[0.16em] text-ag-text2">DIGITAL ARCHITECTURE</p>
          <svg viewBox="0 0 480 280" className="mt-4 h-auto w-full">
            <defs>
              <linearGradient id="netGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#0067C5" />
                <stop offset="100%" stopColor="#00B8A9" />
              </linearGradient>
              <pattern id="netGrid" width="24" height="24" patternUnits="userSpaceOnUse">
                <path d="M24 0H0V24" fill="none" stroke="#DCE5EE" strokeWidth="0.6" />
              </pattern>
            </defs>
            <rect width="480" height="280" fill="url(#netGrid)" />
            <g fill="none" stroke="url(#netGrad)" strokeWidth="1.2">
              <path d="M60 210 L140 120 L220 168 L300 72 L400 128" opacity="0.75" />
              <path d="M90 70 L180 110 L250 48 L360 150" opacity="0.4" />
            </g>
            <circle cx="140" cy="120" r="6" fill="#0067C5" />
            <circle cx="220" cy="168" r="6" fill="#12BFE8" />
            <circle cx="300" cy="72" r="6" fill="#00B8A9" />
            <circle cx="180" cy="110" r="4.5" fill="#0067C5" />
            <circle cx="250" cy="48" r="4.5" fill="#12BFE8" />
            <circle cx="400" cy="128" r="5" fill="#00B8A9" />
          </svg>
        </div>
      </div>
    </section>
  );
}
