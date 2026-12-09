const phrases = [
  "Stratégie",
  "Créativité",
  "Innovation",
  "Technologie",
  "Expérience",
  "Idées audacieuses",
  "Design porteur de sens",
  "Expériences numériques",
  "Impact concret",
];
export default function BlurTextScroller({
  items = phrases,
  duration = items.length * 0.75,
  className = ''
}) {
  if (items.length === 0) return null;

  // The reference moves for two thirds of each step, then holds for one third.
  // Supply timing stops as data so the CSS animation supports any item count.
  const timingStops = items.flatMap((_, step) => {
    const movement = Array.from({ length: 17 }, (_, sample) => {
      const position = sample / 16;
      const eased = position * position * (3 - 2 * position);
      const progress = (step + eased) / items.length;
      const time = ((step + position * (2 / 3)) / items.length) * 100;
      return `${progress} ${time}%`;
    });

    return [...movement, `${(step + 1) / items.length} ${((step + 1) / items.length) * 100}%`];
  });

  // Extra rows above and below the visible arc make the loop reset seamless.
  // They repeat the supplied phrases without adding accessible duplicate text.
  const rows = Array.from({ length: items.length + 12 }, (_, index) => {
    const position = index - 6;
    const itemIndex = ((position % items.length) + items.length) % items.length;
    return { position, text: items[itemIndex] };
  });

  return (
    <div
      className={`blur-text-scroller relative flex h-[var(--blur-scroller-height,5.7em)] items-center justify-center overflow-hidden text-[clamp(2rem,7vw,7rem)] font-bold leading-none tracking-[-.025em] ${className}`}
      style={{
        '--duration': `${duration}s`,
        '--blur-step-duration': `${duration / items.length}s`,
        '--blur-item-count': items.length,
        '--blur-wheel-easing': `linear(${timingStops.join(', ')})`
      }}
      data-static={items.length === 1 ? 'true' : undefined}
      role="group"
      aria-label={items.join(', ')}
    >
      <div
        className="relative grid h-full w-max max-w-full grid-cols-[1.85em_max-content_.75em]"
        aria-hidden="true"
      >
        {/* Overlapping invisible copies size the wheel to its widest phrase.
            This keeps the whole animation centered without a wide empty panel. */}
        {items.map((item, index) => (
          <span key={`${item}-${index}`} className="invisible col-start-2 row-start-1 whitespace-nowrap">
            {item}
          </span>
        ))}
        <span className="blur-scroller-arrow absolute left-[.75em] top-1/2 font-semibold">→</span>
        <div className="absolute inset-y-0 left-[1.85em] right-[.75em]">
          {rows.map(({ position, text }) => (
            <span
              key={position}
              className="blur-word absolute left-0 top-1/2 flex h-[1em] w-full items-center whitespace-nowrap text-left"
              style={{ '--blur-row-index': position }}
              data-current={position === 0 ? 'true' : undefined}
            >
              <span className="blur-word-label">{text}</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
