import { indiaStates, indiaViewBox } from '../data/indiaMap';

// Mysore (Karnataka) marker position inside the 612 x 696 map viewBox
const MYSORE = { x: 172, y: 576 };

export default function IndiaTerritoryMap({ className = '' }) {
  return (
    <div
      className={`relative flex h-full w-full items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_30%_20%,#ffffff_0%,#EAF3FF_45%,#D6E7FA_100%)] ${className}`}
      role="img"
      aria-label="Map of India with the Cadell Healthcare head office marked at Mysore, Karnataka"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.35] [background-image:radial-gradient(circle_at_center,rgba(30,90,168,0.35)_1px,transparent_1.2px)] [background-size:22px_22px]"
      />

      <div className="relative h-[94%]" style={{ aspectRatio: '612 / 696' }}>
        <svg viewBox={indiaViewBox} className="h-full w-full overflow-visible" aria-hidden="true">
          <defs>
            <linearGradient id="ka-fill" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#2F7DE1" />
              <stop offset="100%" stopColor="#0B3D91" />
            </linearGradient>
            <linearGradient id="state-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#DCEAFB" />
            </linearGradient>
            <filter id="map-shadow" x="-10%" y="-10%" width="120%" height="125%">
              <feDropShadow dx="0" dy="10" stdDeviation="9" floodColor="#0B2A4A" floodOpacity="0.22" />
            </filter>
            <filter id="ka-glow" x="-30%" y="-30%" width="160%" height="160%">
              <feDropShadow dx="0" dy="0" stdDeviation="6" floodColor="#2F7DE1" floodOpacity="0.55" />
            </filter>
          </defs>

          <g filter="url(#map-shadow)">
            {indiaStates
              .filter((s) => s.id !== 'ka')
              .map((s) => (
                <path key={s.id} d={s.path} fill="url(#state-fill)" stroke="#8FB4E3" strokeWidth="0.9" strokeLinejoin="round" />
              ))}
          </g>

          {indiaStates
            .filter((s) => s.id === 'ka')
            .map((s) => (
              <path key={s.id} d={s.path} fill="url(#ka-fill)" stroke="#FFFFFF" strokeWidth="1.4" strokeLinejoin="round" filter="url(#ka-glow)" />
            ))}

          {/* pulsing location rings */}
          <g transform={`translate(${MYSORE.x} ${MYSORE.y})`}>
            <circle r="10" fill="none" stroke="#22D3EE" strokeWidth="2.5">
              <animate attributeName="r" values="8;38" dur="2.4s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.9;0" dur="2.4s" repeatCount="indefinite" />
            </circle>
            <circle r="10" fill="none" stroke="#22D3EE" strokeWidth="2.5">
              <animate attributeName="r" values="8;38" dur="2.4s" begin="1.2s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.9;0" dur="2.4s" begin="1.2s" repeatCount="indefinite" />
            </circle>
            <ellipse cx="0" cy="0" rx="11" ry="4.5" fill="#06193a" opacity="0.35" />
            {/* pin */}
            <g transform="translate(0 0)">
              <path
                d="M0 0 C-4 -9 -17 -20 -17 -34 A17 17 0 1 1 17 -34 C17 -20 4 -9 0 0 Z"
                fill="#E11D2E"
                stroke="#FFFFFF"
                strokeWidth="2.4"
                strokeLinejoin="round"
              />
              <circle cx="0" cy="-34" r="7" fill="#FFFFFF" />
            </g>
          </g>
        </svg>

        {/* label chip */}
        <div
          className="absolute flex items-center gap-2 rounded-2xl border border-white/80 bg-white/95 px-3 py-2 shadow-[0_12px_30px_rgba(11,42,74,0.22)] backdrop-blur"
          style={{ left: `calc(${(MYSORE.x / 612) * 100}% + 34px)`, top: `${((MYSORE.y - 38) / 696) * 100}%` }}
        >
          <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#E11D2E] shadow-[0_0_0_4px_rgba(225,29,46,0.18)]" />
          <div className="leading-tight">
            <div className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-500">Head Office</div>
            <div className="whitespace-nowrap text-[13px] font-semibold text-[#0B2A4A]">Mysore, Karnataka</div>
          </div>
        </div>
      </div>
    </div>
  );
}
