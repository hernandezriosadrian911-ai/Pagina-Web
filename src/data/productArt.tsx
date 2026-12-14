interface ArtProps {
  tint: string;
  className?: string;
}

function Box({ tint }: ArtProps) {
  return (
    <svg viewBox="0 0 200 160" className="h-full w-full" aria-hidden="true">
      <rect x="55" y="35" width="90" height="95" rx="8" fill={tint} opacity="0.14" />
      <rect x="55" y="35" width="90" height="95" rx="8" fill="none" stroke={tint} strokeWidth="3" />
      <rect x="55" y="60" width="90" height="26" fill={tint} opacity="0.55" />
      <rect x="70" y="98" width="60" height="6" rx="3" fill={tint} opacity="0.7" />
      <rect x="78" y="112" width="44" height="6" rx="3" fill={tint} opacity="0.4" />
      <circle cx="100" cy="73" r="7" fill="#fff" opacity="0.9" />
    </svg>
  );
}

function Tablet({ tint }: ArtProps) {
  return (
    <svg viewBox="0 0 200 160" className="h-full w-full" aria-hidden="true">
      <ellipse cx="100" cy="105" rx="52" ry="14" fill={tint} opacity="0.15" />
      <rect x="68" y="30" width="64" height="76" rx="12" fill={tint} opacity="0.25" />
      <rect x="68" y="30" width="64" height="76" rx="12" fill="none" stroke={tint} strokeWidth="3" />
      <rect x="78" y="42" width="44" height="5" rx="2.5" fill={tint} opacity="0.8" />
      <rect x="78" y="54" width="44" height="5" rx="2.5" fill={tint} opacity="0.5" />
      <rect x="86" y="76" width="28" height="18" rx="4" fill="#fff" opacity="0.85" />
      <circle cx="100" cy="120" r="12" fill={tint} opacity="0.8" />
      <circle cx="128" cy="120" r="12" fill={tint} opacity="0.55" />
      <circle cx="72" cy="120" r="12" fill={tint} opacity="0.65" />
    </svg>
  );
}

function Capsule({ tint }: ArtProps) {
  return (
    <svg viewBox="0 0 200 160" className="h-full w-full" aria-hidden="true">
      <ellipse cx="100" cy="118" rx="56" ry="12" fill={tint} opacity="0.12" />
      <g transform="rotate(-35 100 80)">
        <rect x="76" y="52" width="48" height="56" rx="24" fill={tint} opacity="0.85" />
        <path d="M76 76 a24 24 0 0 1 24-24 h0 v24 z" fill="#fff" opacity="0.9" />
        <rect x="76" y="52" width="48" height="56" rx="24" fill="none" stroke={tint} strokeWidth="2" opacity="0.5" />
      </g>
      <circle cx="52" cy="46" r="6" fill={tint} opacity="0.4" />
      <circle cx="150" cy="40" r="8" fill={tint} opacity="0.3" />
      <circle cx="152" cy="108" r="5" fill={tint} opacity="0.5" />
    </svg>
  );
}

function Bottle({ tint }: ArtProps) {
  return (
    <svg viewBox="0 0 200 160" className="h-full w-full" aria-hidden="true">
      <ellipse cx="100" cy="132" rx="46" ry="10" fill={tint} opacity="0.12" />
      <rect x="86" y="26" width="28" height="14" rx="3" fill={tint} opacity="0.9" />
      <path d="M80 40 h40 v14 a30 30 0 0 1 12 24 v40 a12 12 0 0 1-12 12 h-40 a12 12 0 0 1-12-12 v-40 a30 30 0 0 1 12-24 z" fill={tint} opacity="0.3" />
      <path d="M80 40 h40 v14 a30 30 0 0 1 12 24 v40 a12 12 0 0 1-12 12 h-40 a12 12 0 0 1-12-12 v-40 a30 30 0 0 1 12-24 z" fill="none" stroke={tint} strokeWidth="3" />
      <rect x="72" y="88" width="56" height="26" rx="4" fill="#fff" opacity="0.9" />
      <rect x="80" y="96" width="40" height="4" rx="2" fill={tint} />
      <rect x="80" y="104" width="28" height="4" rx="2" fill={tint} opacity="0.5" />
    </svg>
  );
}

function Kit({ tint }: ArtProps) {
  return (
    <svg viewBox="0 0 200 160" className="h-full w-full" aria-hidden="true">
      <rect x="42" y="46" width="116" height="76" rx="12" fill={tint} opacity="0.22" />
      <rect x="42" y="46" width="116" height="76" rx="12" fill="none" stroke={tint} strokeWidth="3" />
      <rect x="42" y="66" width="116" height="8" fill={tint} opacity="0.6" />
      <rect x="88" y="36" width="24" height="12" rx="4" fill={tint} opacity="0.7" />
      <rect x="94" y="82" width="12" height="28" rx="3" fill={tint} />
      <rect x="86" y="90" width="28" height="12" rx="3" fill={tint} />
    </svg>
  );
}

function Gel({ tint }: ArtProps) {
  return (
    <svg viewBox="0 0 200 160" className="h-full w-full" aria-hidden="true">
      <ellipse cx="100" cy="134" rx="40" ry="9" fill={tint} opacity="0.12" />
      <path d="M88 30 h24 v10 l8 10 v66 a10 10 0 0 1-10 10 h-20 a10 10 0 0 1-10-10 v-66 l8-10 z" fill={tint} opacity="0.3" />
      <path d="M88 30 h24 v10 l8 10 v66 a10 10 0 0 1-10 10 h-20 a10 10 0 0 1-10-10 v-66 l8-10 z" fill="none" stroke={tint} strokeWidth="3" />
      <rect x="86" y="82" width="28" height="26" rx="3" fill="#fff" opacity="0.9" />
      <rect x="91" y="89" width="18" height="4" rx="2" fill={tint} />
      <circle cx="100" cy="20" r="5" fill={tint} opacity="0.5" />
    </svg>
  );
}

function Soap({ tint }: ArtProps) {
  return (
    <svg viewBox="0 0 200 160" className="h-full w-full" aria-hidden="true">
      <ellipse cx="100" cy="126" rx="52" ry="11" fill={tint} opacity="0.12" />
      <rect x="58" y="52" width="84" height="58" rx="26" fill={tint} opacity="0.28" />
      <rect x="58" y="52" width="84" height="58" rx="26" fill="none" stroke={tint} strokeWidth="3" />
      <circle cx="86" cy="81" r="9" fill="#fff" opacity="0.85" />
      <circle cx="108" cy="88" r="6" fill="#fff" opacity="0.6" />
      <circle cx="114" cy="72" r="4" fill="#fff" opacity="0.7" />
      <path d="M66 40 q10-12 22-6" fill="none" stroke={tint} strokeWidth="3" strokeLinecap="round" opacity="0.5" />
    </svg>
  );
}

function Sachet({ tint }: ArtProps) {
  return (
    <svg viewBox="0 0 200 160" className="h-full w-full" aria-hidden="true">
      <path d="M70 40 h60 l10 12 v70 a8 8 0 0 1-8 8 h-64 a8 8 0 0 1-8-8 v-70 z" fill={tint} opacity="0.25" />
      <path d="M70 40 h60 l10 12 v70 a8 8 0 0 1-8 8 h-64 a8 8 0 0 1-8-8 v-70 z" fill="none" stroke={tint} strokeWidth="3" />
      <path d="M62 52 h76" stroke={tint} strokeWidth="3" opacity="0.6" />
      <rect x="76" y="76" width="48" height="24" rx="4" fill="#fff" opacity="0.9" />
      <rect x="82" y="84" width="36" height="4" rx="2" fill={tint} />
      <rect x="82" y="92" width="24" height="4" rx="2" fill={tint} opacity="0.5" />
    </svg>
  );
}

const artMap: Record<string, (p: ArtProps) => JSX.Element> = {
  box: Box,
  tablet: Tablet,
  capsule: Capsule,
  bottle: Bottle,
  kit: Kit,
  gel: Gel,
  soap: Soap,
  sachet: Sachet,
};

export function ProductArt({ kind, tint, className }: { kind: string; tint: string; className?: string }) {
  const Art = artMap[kind] ?? Box;
  return (
    <div className={className}>
      <Art tint={tint} />
    </div>
  );
}
