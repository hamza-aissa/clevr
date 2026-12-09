import BlurTextScroller from '../ui/blur-text-scroller.jsx';

export default function AgencyValues() {
  return (
    <section className="values w-full overflow-hidden bg-[linear-gradient(180deg,var(--black)_0%,#101310_50%,#101310_58%,color-mix(in_srgb,var(--green)_8%,#101310)_68%,color-mix(in_srgb,var(--green)_18%,#101310)_76%,color-mix(in_srgb,var(--green)_32%,#101310)_84%,color-mix(in_srgb,var(--green)_48%,#101310)_90%,color-mix(in_srgb,var(--green)_68%,#101310)_95%,color-mix(in_srgb,var(--green)_85%,#101310)_98%,var(--green)_100%)] text-ink">
      <BlurTextScroller className="w-full [--blur-scroller-height:100svh] [--blur-wheel-radius:125svh] [mask-image:linear-gradient(180deg,transparent,black_14%,black_86%,transparent)]" />
    </section>
  );
}
