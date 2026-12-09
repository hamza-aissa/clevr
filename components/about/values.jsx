import BlurTextScroller from '../ui/blur-text-scroller.jsx';

export default function AgencyValues() {
  return (
    <section className="values w-full overflow-hidden bg-[linear-gradient(180deg,var(--surface)_0%,var(--surface)_50%,var(--surface)_58%,color-mix(in_srgb,var(--surface-accent)_8%,var(--surface))_68%,color-mix(in_srgb,var(--surface-accent)_18%,var(--surface))_76%,color-mix(in_srgb,var(--surface-accent)_32%,var(--surface))_84%,color-mix(in_srgb,var(--surface-accent)_48%,var(--surface))_90%,color-mix(in_srgb,var(--surface-accent)_68%,var(--surface))_95%,color-mix(in_srgb,var(--surface-accent)_85%,var(--surface))_98%,var(--surface-accent)_100%)] text-foreground">
      <BlurTextScroller className="w-full [--blur-scroller-height:100svh] [--blur-wheel-radius:125svh] [mask-image:linear-gradient(180deg,transparent,black_14%,black_86%,transparent)]" />
    </section>
  );
}
