import BrandLogo from "./BrandLogo";

export default function LogoOrbit({ size = "min(100%, 26rem)", compact = false, idPrefix = "hero" }) {
  const r = compact ? 132 : 150;
  const dash = compact ? "70 760" : "92 850";
  const gradId = `${idPrefix}-orbitGrad`;

  return (
    <div className="relative mx-auto w-full max-w-[26rem]" style={{ width: size }}>
      <div className="relative w-full" style={{ paddingBottom: "100%" }}>
        <div className="orbit-system absolute left-0 right-0 top-0 bottom-0" aria-hidden="true">
          <svg viewBox="0 0 400 400" className="h-full w-full">
            <defs>
              <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#0067C5" stopOpacity="0" />
                <stop offset="35%" stopColor="#12BFE8" />
                <stop offset="100%" stopColor="#00B8A9" />
              </linearGradient>
            </defs>
            <circle cx="200" cy="200" r={r + 28} fill="none" stroke="#12BFE8" strokeOpacity="0.12" />
            <circle cx="200" cy="200" r={r} fill="none" stroke="#00B8A9" strokeOpacity="0.16" />
            <circle cx="200" cy="200" r={r - 32} fill="none" stroke="#0067C5" strokeOpacity="0.1" />
            <circle cx="86" cy="148" r="3" fill="#0067C5" opacity="0.7" />
            <circle cx="318" cy="128" r="2.4" fill="#12BFE8" opacity="0.8" />
            <circle cx="304" cy="278" r="3" fill="#00B8A9" opacity="0.7" />
            <circle cx="112" cy="286" r="2.2" fill="#12BFE8" opacity="0.65" />
            <g className="orbit-arc">
              <circle
                cx="200"
                cy="200"
                r={r}
                fill="none"
                stroke={`url(#${gradId})`}
                strokeWidth="2.75"
                strokeLinecap="round"
                strokeDasharray={dash}
              />
            </g>
          </svg>
        </div>
        <div className="absolute left-[22%] right-[22%] top-[22%] bottom-[22%] z-[2] flex items-center justify-center">
          <BrandLogo className="h-auto w-[88%]" priority />
        </div>
      </div>
    </div>
  );
}
