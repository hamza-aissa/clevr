'use client';

export default function ProjectVideo({ item, className, controls = true }) {
  return (
    <video className={className} aria-label={item.label ?? item.caption} controls={controls} controlsList="nodownload"
      playsInline poster={item.poster} preload="none"
      style={item.aspectRatio ? { aspectRatio: item.aspectRatio } : undefined}
      onPlay={event => {
        for (const video of document.querySelectorAll('video')) {
          if (video !== event.currentTarget && !video.paused) video.pause();
        }
      }}>
      <source src={item.src} type={item.mimeType ?? 'video/mp4'} />
      {item.fallback ?? 'Votre navigateur ne prend pas en charge la lecture vidéo.'}
    </video>
  );
}
