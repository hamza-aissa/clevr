import { withBasePath } from '../../lib/paths.js';
export default function ProjectMedia({ item }) {
  return (
    <figure className={item.type === 'video' ? "real-media real-video min-w-0 [&_video]:block [&_video]:w-full [&_video]:h-auto [&_video]:max-h-[650px] [&_video]:aspect-[9/16] [&_video]:object-contain [&_video]:[background:#0b0d0c] [&_video]:rounded-[10px] narrow:[&_video]:max-h-[70svh] [&>img]:block [&>img]:w-full [&>img]:h-auto [&>img]:max-h-none [&>img]:aspect-[auto] [&>img]:object-contain [&>img]:[background:#f1f2ec] [&>img]:rounded-[10px] [&_figcaption]:text-[12px] [&_figcaption]:leading-[1.5] [&_figcaption]:mt-[12px] [&_figcaption]:text-[color:#50594f] [&_figcaption_a]:block [&_figcaption_a]:mt-[8px] [&_figcaption_a]:text-[11px] [&_figcaption_a]:[text-decoration:underline] [&_figcaption_a]:[text-underline-offset:3px] [&:only-child]:col-[1/-1] [&:only-child]:max-w-[480px] [&:only-child]:w-full [&:only-child]:m-[auto]" : "real-media min-w-0 [&_video]:block [&_video]:w-full [&_video]:h-auto [&_video]:max-h-[650px] [&_video]:aspect-[9/16] [&_video]:object-contain [&_video]:[background:#0b0d0c] [&_video]:rounded-[10px] narrow:[&_video]:max-h-[70svh] [&>img]:block [&>img]:w-full [&>img]:h-auto [&>img]:max-h-none [&>img]:aspect-[auto] [&>img]:object-contain [&>img]:[background:#f1f2ec] [&>img]:rounded-[10px] [&_figcaption]:text-[12px] [&_figcaption]:leading-[1.5] [&_figcaption]:mt-[12px] [&_figcaption]:text-[color:#50594f] [&_figcaption_a]:block [&_figcaption_a]:mt-[8px] [&_figcaption_a]:text-[11px] [&_figcaption_a]:[text-decoration:underline] [&_figcaption_a]:[text-underline-offset:3px] [&:only-child]:col-[1/-1] [&:only-child]:max-w-[480px] [&:only-child]:w-full [&:only-child]:m-[auto]"}>
      {item.type === 'video' ? (
        <video
          aria-label={item.label}
          controls
          playsInline
          poster={withBasePath(item.poster)}
          preload="none"
          style={item.aspectRatio ? { aspectRatio: item.aspectRatio } : undefined}
        >
          <source src={withBasePath(item.src)} type={item.mimeType} />
          {item.fallback}
        </video>
      ) : (
        <img alt={item.alt} decoding={item.decoding} loading={item.loading} src={withBasePath(item.src)} />
      )}
      <figcaption>
        {item.caption}
        {item.download && <a download href={withBasePath(item.download.href)}>{item.download.label}</a>}
      </figcaption>
    </figure>
  );
}
