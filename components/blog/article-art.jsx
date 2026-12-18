// Ten drawings in one hand: flat shapes and round 6 px strokes, three tones only.
// M: main colour, A: accent, S: soft shape, G: the background showing through.
const M = 'currentColor';
const A = 'var(--art-accent)';
const S = 'var(--art-soft)';
const G = 'var(--art-ground)';
const line = { fill: 'none', stroke: M, strokeWidth: 6, strokeLinecap: 'round', strokeLinejoin: 'round' };

const drawings = {
  // Publications that all lead to one objective.
  objectif: <>
    <circle cx="282" cy="130" r="96" fill={S} />
    <g {...line}>
      <path d="M112 53C178 53 196 100 248 119M98 130H248M112 207C178 207 196 160 248 141" stroke={A} strokeWidth="5" />
      <circle cx="282" cy="130" r="64" />
      <rect x="44" y="29" width="68" height="48" rx="11" /><rect x="44" y="183" width="68" height="48" rx="11" />
    </g>
    <circle cx="282" cy="130" r="30" fill={A} /><circle cx="282" cy="130" r="10" fill={G} />
    <rect x="27" y="104" width="71" height="52" rx="12" fill={M} /><path d="M56 118v24l20-12z" fill={G} />
  </>,
  // A shop, and the pin that leads to it.
  boutique: <>
    <circle cx="184" cy="134" r="104" fill={S} />
    <g {...line}><path d="M100 116V222H268V116M62 222H338" /><rect x="120" y="146" width="56" height="42" rx="6" /></g>
    <rect x="196" y="146" width="48" height="76" rx="7" fill={A} /><circle cx="232" cy="186" r="4" fill={G} />
    <path d="M104 52H264L286 104H82Z" fill={M} />
    <path d="M82 104a25.5 22 0 0 0 51 0zM184 104a25.5 22 0 0 0 51 0z" fill={M} /><path d="M133 104a25.5 22 0 0 0 51 0zM235 104a25.5 22 0 0 0 51 0z" fill={A} />
    <path d="M322 26c-21 0-36 16-36 36 0 26 36 58 36 58s36-32 36-58c0-20-15-36-36-36Z" fill={A} /><circle cx="322" cy="62" r="13" fill={G} />
  </>,
  // What a video brings, beyond its views.
  mesure: <>
    <rect x="58" y="48" width="270" height="172" rx="22" fill={S} />
    <rect x="58" y="48" width="270" height="172" rx="22" {...line} />
    <rect x="92" y="160" width="30" height="34" rx="6" fill={M} /><rect x="138" y="136" width="30" height="58" rx="6" fill={M} /><rect x="184" y="148" width="30" height="46" rx="6" fill={M} /><rect x="230" y="112" width="30" height="82" rx="6" fill={M} />
    <path d="M94 128 152 102 200 116 262 76" {...line} stroke={A} />
    <circle cx="328" cy="58" r="38" fill={A} /><path d="M317 40v36l29-18z" fill={G} />
  </>,
  // An unclear question, then a precise request.
  conversation: <>
    <path d="M74 34H222a26 26 0 0 1 26 26v58a26 26 0 0 1-26 26H112l-34 30v-30h-4a26 26 0 0 1-26-26V60a26 26 0 0 1 26-26Z" fill={S} />
    <path d="M74 34H222a26 26 0 0 1 26 26v58a26 26 0 0 1-26 26H112l-34 30v-30h-4a26 26 0 0 1-26-26V60a26 26 0 0 1 26-26Z" {...line} />
    <path d="M84 72H206M84 102H150" {...line} stroke={A} />
    <path d="M206 112H326a26 26 0 0 1 26 26v44a26 26 0 0 1-26 26h-4v30l-34-30H206a26 26 0 0 1-26-26V138a26 26 0 0 1 26-26Z" fill={M} stroke={G} strokeWidth="8" paintOrder="stroke" />
    <path d="m236 160 22 22 40-42" {...line} stroke={A} strokeWidth="11" />
  </>,
  // A rhythm that can be kept.
  calendrier: <>
    <rect x="84" y="46" width="232" height="184" rx="22" fill={S} />
    <path d="M106 46H294a22 22 0 0 1 22 22V96H84V68a22 22 0 0 1 22-22Z" fill={M} />
    <rect x="84" y="46" width="232" height="184" rx="22" {...line} />
    <path d="M142 28V62M258 28V62" {...line} stroke={A} strokeWidth="10" />
    {[0, 1, 2].flatMap(row => [0, 1, 2, 3, 4].map(column => {
      const key = row * 5 + column;
      return <rect key={key} x={108 + column * 39} y={114 + row * 36} width="28" height="24" rx="6" fill={[1, 5, 8, 12].includes(key) ? A : [3, 10].includes(key) ? M : 'none'} stroke={[1, 5, 8, 12, 3, 10].includes(key) ? 'none' : M} strokeOpacity=".35" strokeWidth="3" />;
    }))}
  </>,
  // Where the offer meets the need.
  valeur: <>
    <circle cx="154" cy="130" r="92" fill={S} />
    <path d="M200 50.3A92 92 0 0 1 200 209.700A92 92 0 0 1 200 50.3Z" fill={A} />
    <circle cx="154" cy="130" r="92" {...line} /><circle cx="246" cy="130" r="92" {...line} />
    <path d="m178 130 16 17 29-32" fill="none" stroke={G} strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
    <g {...line} strokeWidth="5"><path d="M92 112H126M84 132H126M92 152H126" /><path d="M308 112H274M316 132H274M308 152H274" /></g>
  </>,
  // The founder in the viewfinder.
  fondateur: <>
    <circle cx="200" cy="130" r="98" fill={S} />
    <path d="M124 214c0-42 32-66 76-66s76 24 76 66Z" fill={M} /><circle cx="200" cy="98" r="38" fill={M} />
    <path d="m200 150-14 14 14 34 14-34z" fill={A} />
    <path d="M76 78V50a18 18 0 0 1 18-18h30M276 32h30a18 18 0 0 1 18 18v28M324 182v28a18 18 0 0 1-18 18h-30M124 228H94a18 18 0 0 1-18-18v-28" {...line} />
    <circle cx="290" cy="66" r="10" fill={A} />
  </>,
  // From the first discovery to the contact.
  parcours: <>
    <path d="M52 200C122 200 106 66 178 66S236 200 298 200C334 200 346 160 348 112" fill="none" stroke={S} strokeWidth="44" strokeLinecap="round" />
    <path d="M52 200C122 200 106 66 178 66S236 200 298 200C334 200 346 160 348 124" {...line} strokeDasharray="1 15" strokeWidth="7" />
    <circle cx="52" cy="200" r="17" fill={M} /><circle cx="178" cy="66" r="21" fill={A} /><circle cx="178" cy="66" r="7" fill={G} />
    <circle cx="298" cy="200" r="21" fill={A} /><circle cx="298" cy="200" r="7" fill={G} />
    <circle cx="348" cy="82" r="36" fill={M} /><path d="m333 83 11 11 20-22" fill="none" stroke={A} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
  </>,
  // One video, several formats.
  declinaison: <>
    <rect x="34" y="74" width="152" height="112" rx="20" fill={M} /><path d="M94 104v52l44-26z" fill={A} />
    <path d="M186 130H262M204 130C236 130 218 56 262 56M204 130C236 130 218 204 262 204" {...line} stroke={A} strokeWidth="5" />
    <rect x="276" y="16" width="48" height="80" rx="11" fill={S} /><rect x="276" y="16" width="48" height="80" rx="11" {...line} />
    <rect x="276" y="108" width="50" height="46" rx="10" fill={S} /><rect x="276" y="108" width="50" height="46" rx="10" {...line} />
    <rect x="276" y="168" width="92" height="66" rx="11" fill={S} /><rect x="276" y="168" width="92" height="66" rx="11" {...line} />
    <path d="M294 192H348M294 210H330" {...line} stroke={A} strokeWidth="5" /><circle cx="301" cy="131" r="8" fill={A} /><path d="M293 46v20l16-10z" fill={A} />
  </>,
  // The page that gathers everything before shooting.
  brief: <>
    <rect x="96" y="42" width="172" height="196" rx="20" fill={S} /><rect x="96" y="42" width="172" height="196" rx="20" {...line} />
    <rect x="146" y="24" width="72" height="36" rx="12" fill={M} />
    {[94, 138, 182].map(y => <g key={y}><rect x="122" y={y - 12} width="24" height="24" rx="7" fill={A} /><path d={`M164 ${y}H${y === 138 ? 222 : 238}`} {...line} /></g>)}
    <path d="m128 94 5 5 8-10M128 138l5 5 8-10" fill="none" stroke={G} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    <g transform="rotate(38 300 150)"><rect x="284" y="66" width="32" height="112" rx="5" fill={M} stroke={G} strokeWidth="8" paintOrder="stroke" /><path d="M284 178h32l-16 34z" fill={A} /><rect x="284" y="60" width="32" height="20" rx="6" fill={A} /></g>
  </>,
  // Default drawing for a new article.
  video: <>
    <rect x="70" y="46" width="260" height="168" rx="26" fill={S} /><rect x="70" y="46" width="260" height="168" rx="26" {...line} />
    <circle cx="200" cy="122" r="44" fill={A} /><path d="M187 100v44l37-22z" fill={G} /><path d="M102 188H298" {...line} strokeOpacity=".35" /><path d="M102 188H176" {...line} />
  </>,
};

export default function ArticleArt({ name }) {
  return <svg viewBox="0 0 400 260" aria-hidden="true" focusable="false">{drawings[name] ?? drawings.video}</svg>;
}
