'use client';

import { useEffect } from 'react';
import { cubicBezier, useAnimate, useReducedMotion } from 'motion/react';

const phrases = [
  'Stratégie',
  'Créativité',
  'Innovation',
  'Technologie',
  'Expérience',
  'Idées audacieuses',
  'Design porteur de sens',
  'Expériences numériques',
  'Impact concret'
];

const arrowTimes = [0, 0.06667, 0.4, 0.73333, 1];
const arrowOffsets = [0, 0, 0.263158, 0, 0];
const arrowEase = cubicBezier(0.42, 0, 0.58, 1);

// Preserve the former CSS linear() curve: 16 smoothstep samples over the
// first two thirds of each interval, followed by a stationary final third.
function wheelProgress(phase) {
  const sample = Math.min(phase * 24, 16);
  const start = Math.floor(sample);
  const end = Math.min(start + 1, 16);
  const smooth = value => value * value * (3 - 2 * value);
  const from = smooth(start / 16);
  return from + (smooth(end / 16) - from) * (sample - start);
}

// The word and pointer share this nudge. Sampling it with wheel progress lets
// Motion animate their transforms directly rather than update inherited CSS vars.
function arrowNudge(phase) {
  const end = arrowTimes.findIndex(time => time >= phase);
  if (end <= 0) return 0;
  const progress = (phase - arrowTimes[end - 1]) / (arrowTimes[end] - arrowTimes[end - 1]);
  return arrowOffsets[end - 1] + (arrowOffsets[end] - arrowOffsets[end - 1]) * arrowEase(progress);
}

export default function BlurTextScroller({
  items = phrases,
  duration = items.length * 0.75,
  className = ''
}) {
  const [scope, animate] = useAnimate();
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    // CSS provides the initial frame and accessible reduced-motion fallback.
    // Wait for the preference to resolve before starting browser animations.
    if (items.length < 2 || shouldReduceMotion !== false) return;

    // Include every original wheel easing knot plus the arrow's turning points.
    // Keyframes are prepared once; there are no per-frame React state updates.
    const phases = [...new Set([
      ...Array.from({ length: 25 }, (_, index) => index / 24),
      ...arrowTimes
    ])].sort((a, b) => a - b);
    const frames = items.flatMap((_, step) => phases.map(phase => ({
      time: (step + phase) / items.length,
      progress: step + wheelProgress(phase),
      nudge: arrowNudge(phase)
    })));
    const transition = { at: 0, duration, ease: 'linear', times: frames.map(frame => frame.time) };
    const sequence = [];

    scope.current.querySelectorAll('.blur-word').forEach((word, index) => {
      const position = index - 6;
      const transforms = [];
      const filters = [];
      const opacities = [];
      const nudges = [];

      frames.forEach(frame => {
        const offset = position - frame.progress;
        const distance = Math.abs(offset);
        const focus = Math.max(0, Math.min(1, (1 - distance) * 2));

        transforms.push(`translateY(-50%) rotate(${offset * 7.5}deg)`);
        filters.push(`blur(${Math.min(distance, 6) * 0.0526316}em)`);
        opacities.push(Math.max(0.5, 1 - distance * 0.5));
        nudges.push(`translateX(${frame.nudge * focus}em)`);
      });

      // Direct DOM properties allow Motion to use native browser animations
      // where supported. The pivot remains responsive CSS in animations.css.
      sequence.push([word, { transform: transforms, filter: filters, opacity: opacities }, transition]);
      sequence.push([word.querySelector('.blur-word-label'), { transform: nudges }, transition]);
    });

    // Keep the arrow's original cubic-bezier easing rather than approximate it.
    sequence.push([
      scope.current.querySelector('.blur-scroller-arrow'),
      { transform: items.flatMap(() => arrowOffsets.map(offset => `translateY(-50%) translateX(${offset}em)`)) },
      {
        at: 0,
        duration,
        ease: [0.42, 0, 0.58, 1],
        times: items.flatMap((_, step) => arrowTimes.map(time => (step + time) / items.length))
      }
    ]);

    // One timeline keeps every row, label, and arrow synchronized through loops.
    const playback = animate(sequence, { repeat: Infinity });
    let wasPaused;
    const syncPause = () => {
      const paused = document.body.classList.contains('motion-paused');
      if (paused === wasPaused) return;
      wasPaused = paused;
      if (paused) playback.pause();
      else playback.play();
    };
    const observer = new MutationObserver(syncPause);
    observer.observe(document.body, { attributes: true, attributeFilter: ['class'] });
    syncPause();

    // Cancel on prop/preference changes as well as unmount, restoring CSS defaults.
    return () => {
      observer.disconnect();
      playback.cancel();
    };
  }, [animate, duration, items, scope, shouldReduceMotion]);

  if (items.length === 0) return null;

  // Repeated rows make the first and last frames visually identical at the seam.
  const rows = Array.from({ length: items.length + 12 }, (_, index) => {
    const position = index - 6;
    const itemIndex = ((position % items.length) + items.length) % items.length;
    return { position, text: items[itemIndex] };
  });

  return (
    <div
      ref={scope}
      className={`blur-text-scroller relative flex h-[var(--blur-scroller-height,5.7em)] items-center justify-center overflow-hidden text-[clamp(2rem,7vw,7rem)] font-bold leading-none tracking-[-.025em] ${className}`}
      data-static={items.length === 1 || shouldReduceMotion ? 'true' : undefined}
      role="group"
      aria-label={items.join(', ')}
    >
      <div
        className="relative grid h-full w-max max-w-full grid-cols-[1.85em_max-content_.75em]"
        aria-hidden="true"
      >
        {/* Intrinsic sizing preserves the widest phrase and centered alignment. */}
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
