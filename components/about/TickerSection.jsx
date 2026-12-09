'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

const lines = [
  { text: "Creative", reverse: false },
  { text: "Design", reverse: true },
  { text: "Motion", reverse: false },
  { text: "Studio", reverse: true },
];

function Ticker({ text, reverse, progress, index }) {
  // Move at most one repeated group while this section crosses the viewport.
  // Both directions stay between -50% and 0%; a positive offset would uncover
  // the left edge, while raw page-scroll pixels can move the whole track away.
  const x = useTransform(progress, [0, 1], reverse ? ['-50%', '0%'] : ['0%', '-50%']);

  return (
    <div className="overflow-hidden" role="group" aria-label={text}>
      <motion.div
        className={`ticker-line ticker-${index} flex w-max whitespace-nowrap text-[clamp(3.5rem,10vw,10rem)] font-semibold leading-[1.1] tracking-[-.06em]`}
        style={{ x }}
        aria-hidden="true"
      >
        {[0, 1].map(copy => (
          <div key={copy} className="flex min-w-[100vw] shrink-0 items-center justify-around gap-12 pr-12">
            <span className="text-solid text-foreground">{text}</span>
            <span className="text-outline">{text}</span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}

export default function TickerSection() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start']
  });

  return (
    <section ref={sectionRef} className="ticker-section relative overflow-hidden bg-surface py-[8vh] text-foreground">
      {lines.map((line, index) => (
        <Ticker
          key={line.text}
          text={line.text}
          reverse={line.reverse}
          progress={scrollYProgress}
          index={index}
        />
      ))}
    </section>
  );
}

