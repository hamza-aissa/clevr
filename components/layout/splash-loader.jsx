export default function SplashLoader() {
  return (
    <>
    <noscript><style>{`.loader { display: none !important; }`}</style></noscript>
    <div aria-live="polite" className="loader fixed top-0 right-0 bottom-0 left-0 z-[100] items-center [justify-items:center] [background:var(--surface)] [&.is-done]:[visibility:hidden]">
      <div className="loader-center grid [justify-items:center] gap-[20px] [&_p]:text-foreground [&_p]:text-center [&_p]:max-w-[min(600px,90vw)] [&_p]:text-[clamp(28px,3vw,40px)] [&_p]:leading-[1.3] [&_p]:tracking-[-.03em]">
        <div aria-hidden="true" className="loader-mark [align-items:baseline] text-[clamp(5rem,32vw,27rem)] font-black tracking-[-.095em] leading-[.85] whitespace-nowrap relative block w-[min(82vw,_412px)] h-auto aspect-[412_/_116] [container-type:inline-size] text-foreground font-sans overflow-visible">
          <div className="loader-word absolute z-[1] left-[2.18%] top-[50%] flex [align-items:baseline] whitespace-nowrap font-sans text-[30.7cqw] font-black leading-[1] tracking-[-0.025em] [-webkit-font-smoothing:antialiased] [text-rendering:geometricPrecision]">
            <span className="loader-letter inline-block [.loader-word_&]:inline-block">C</span>
            <span className="loader-letter inline-block [.loader-word_&]:inline-block">l</span>
            <span className="loader-letter inline-block [.loader-word_&]:inline-block">e</span>
            <span className="loader-letter inline-block [.loader-word_&]:inline-block">v</span>
            <span className="loader-letter inline-block [.loader-word_&]:inline-block">r</span>
          </div>

          <span className="loader-capsule absolute z-0 left-[94.417%] top-[75.862%] w-[7.039%] h-[25%] rounded-[4.37cqw] [background:#274b39]" />
        </div>

        <p>Nous créons ce qui vous fait avancer.</p>

        <div aria-label="Chargement" className="loader-state [background:var(--line-dark)] w-[min(350px,75vw)] h-[5px] overflow-hidden [&_i]:block [&_i]:w-full [&_i]:h-full [&_i]:[background:var(--black)]">
          <i />
        </div>
      </div>
    </div>
    </>
  );
}

