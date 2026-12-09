export default function PageCta({ prompt, href, title, action }) {
  return (
    <section className="page-cta relative z-[2] min-h-[78svh] grid [align-content:center] text-foreground [background:linear-gradient(180deg,var(--surface-accent),var(--surface))] py-[12vh] px-[7vw] mobile:min-h-[65svh] mobile:py-[10vh] mobile:px-[6vw] [&>p]:mb-[38px] [&>p]:text-[18px]">

      {/* Fade upward into AgencyValues */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-full"
        style={{
          height: 'clamp(160px, 24vh, 320px)',
          background: `linear-gradient(
            to top,
            var(--surface-accent) 0%,
            color-mix(in srgb, var(--surface-accent) 55%, transparent) 45%,
            transparent 100%
          )`
        }}
      />

      <p>{prompt}</p>

      <a
        className="mega-cta flex justify-between items-end gap-[40px] mobile:block [&>span]:max-w-[1100px] [&>span]:text-[clamp(65px,9.4vw,150px)] [&>span]:font-semibold [&>span]:leading-[.84] [&>span]:tracking-[-.075em] mobile:[&>span]:text-[15vw] mobile:[&>span]:block [&_i]:[flex:none] [&_i]:mb-[8px] [&_i]:rounded-[999px] [&_i]:[background:var(--black)] [&_i]:text-ink [&_i]:text-[12px] [&_i]:not-italic [&_i]:py-[15px] [&_i]:px-[20px] mobile:[&_i]:inline-block mobile:[&_i]:mt-[35px]"
        href={href}
      >
        <span>{title}</span>
        <i>{action}</i>
      </a>
    </section>
  );
}
