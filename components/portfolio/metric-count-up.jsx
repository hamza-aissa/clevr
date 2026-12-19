'use client';

import { useEffect, useRef } from 'react';
import { animate, useInView, useReducedMotion } from 'motion/react';

function splitValue(value) {
  const match = value.match(/^([+−-]?)(\d+(?:[.,]\d+)?)(.*)$/);
  if (!match) return null;
  return {
    prefix: match[1],
    target: Number(match[2].replace(',', '.')),
    decimals: match[2].split(/[.,]/)[1]?.length ?? 0,
    suffix: match[3],
  };
}

export default function MetricCountUp({ value, delay = 0 }) {
  const element = useRef(null);
  const visible = useInView(element, { once: true, amount: .6 });
  const reduced = useReducedMotion();

  useEffect(() => {
    const node = element.current;
    const number = splitValue(value);
    if (!number || reduced || document.body.classList.contains('motion-paused')) {
      node.textContent = value;
      return;
    }
    if (reduced === null) return;
    if (!visible) {
      // The page is sent with the real figure; the count restarts from zero only once the script runs.
      node.textContent = `${number.prefix}${(0).toFixed(number.decimals).replace('.', ',')}${number.suffix}`;
      return;
    }
    const formatter = new Intl.NumberFormat('fr-FR', {
      minimumFractionDigits: number.decimals,
      maximumFractionDigits: number.decimals,
      useGrouping: false,
    });
    const controls = animate(0, number.target, {
      duration: 1.2,
      delay,
      ease: 'easeOut',
      onUpdate: latest => {
        const text = `${number.prefix}${formatter.format(latest)}${number.suffix}`;
        if (node.textContent !== text) node.textContent = text;
      },
      onComplete: () => { node.textContent = value; },
    });
    return () => controls.stop();
  }, [visible, reduced, value, delay]);

  return <>
    <span ref={element} dir="ltr" data-count-up data-target={value} aria-hidden="true">{value}</span>
    <span className="sr-only" dir="ltr">{value}</span>
  </>;
}
