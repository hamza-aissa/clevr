// Flat illustrations for the homepage service panels. Colours come from the
// panel theme through CSS variables (--art-fg, --art-soft, --art-accent, --art-line).
const common = { viewBox: '0 0 600 480', role: 'presentation', 'aria-hidden': true, focusable: false };

function Strategy() {
  return (
    <svg {...common}>
      {/* Three idea cards linked to a target: from the brief to the plan. */}
      <g className="ill-line" fill="none" strokeWidth="3" strokeDasharray="2 10" strokeLinecap="round">
        <path d="M206 120 C 300 120, 320 190, 392 220" />
        <path d="M206 240 C 290 240, 320 240, 380 240" />
        <path d="M206 360 C 300 360, 320 290, 392 262" />
      </g>
      {[96, 216, 336].map((y, i) => (
        <g key={y} transform={`translate(56 ${y - 36})`}>
          <rect className={i === 1 ? 'ill-accent' : 'ill-soft'} width="150" height="72" rx="14" />
          <rect className="ill-fg" x="20" y="22" width={i === 1 ? 92 : 74} height="9" rx="4.5" opacity=".9" />
          <rect className="ill-fg" x="20" y="42" width={i === 2 ? 60 : 104} height="9" rx="4.5" opacity=".45" />
        </g>
      ))}
      <g transform="translate(456 240)">
        <circle className="ill-soft" r="92" />
        <circle className="ill-bg" r="66" />
        <circle className="ill-soft" r="42" />
        <circle className="ill-accent" r="18" />
        <path d="M-6 -4 L 74 -84" fill="none" strokeWidth="6" strokeLinecap="round" style={{ stroke: 'var(--art-fg)' }} />
        <path className="ill-fg" d="M60 -96 L 92 -100 L 86 -68 Z" />
      </g>
    </svg>
  );
}

function Shooting() {
  return (
    <svg {...common}>
      {/* Camera on a tripod, a light beam and the framing corners. */}
      <path className="ill-soft" d="M300 196 L 560 96 L 560 372 Z" opacity=".7" />
      <g className="ill-line" fill="none" strokeWidth="5" strokeLinecap="round">
        <path d="M440 120 h40 v40" /><path d="M528 330 v-6" /><path d="M480 356 h-40 v-40" />
      </g>
      <g transform="translate(96 150)">
        <rect className="ill-fg" x="0" y="20" width="200" height="120" rx="18" />
        <rect className="ill-fg" x="34" y="0" width="62" height="30" rx="8" />
        <circle className="ill-bg" cx="100" cy="80" r="42" />
        <circle className="ill-soft" cx="100" cy="80" r="28" />
        <circle className="ill-fg" cx="100" cy="80" r="12" />
        <path className="ill-fg" d="M200 48 L 236 30 L 236 130 L 200 112 Z" />
        <circle className="ill-accent" cx="168" cy="44" r="9" />
      </g>
      <g className="ill-line" fill="none" strokeWidth="8" strokeLinecap="round">
        <path d="M196 290 L 140 420" /><path d="M196 290 L 196 424" /><path d="M196 290 L 252 420" />
      </g>
      <rect className="ill-fg" x="170" y="282" width="52" height="16" rx="8" />
      <text className="ill-accent" x="118" y="118" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="700" letterSpacing="3">● REC</text>
    </svg>
  );
}

function Editing() {
  const tracks = [
    { y: 220, clips: [[60, 150], [222, 120], [354, 186]], tone: 'ill-accent' },
    { y: 288, clips: [[60, 96], [168, 210], [390, 150]], tone: 'ill-soft' },
  ];
  return (
    <svg {...common}>
      {/* A video editing timeline: preview, clips, audio waveform, playhead. */}
      <rect className="ill-soft" x="150" y="48" width="300" height="140" rx="14" opacity=".8" />
      <path className="ill-fg" d="M282 92 L 330 118 L 282 144 Z" />
      {tracks.map(track => track.clips.map(([x, w]) => (
        <rect key={`${track.y}-${x}`} className={track.tone} x={x} y={track.y} width={w} height="48" rx="10" />
      )))}
      <g className="ill-fg" opacity=".85">
        {Array.from({ length: 40 }, (_, i) => {
          const h = 10 + Math.round(Math.abs(Math.sin(i * 1.7) * 26) + Math.abs(Math.cos(i * .6) * 12));
          return <rect key={i} x={62 + i * 12} y={384 - h / 2} width="6" height={h} rx="3" />;
        })}
      </g>
      <rect className="ill-fg" x="336" y="206" width="4" height="214" rx="2" />
      <path className="ill-fg" d="M326 196 h24 l-12 14 Z" />
    </svg>
  );
}

const illustrations = { strategie: Strategy, tournage: Shooting, montage: Editing };

export default function ServiceIllustration({ id }) {
  const Illustration = illustrations[id];
  return Illustration ? <Illustration /> : null;
}
