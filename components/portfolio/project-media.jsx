import styles from '../../styles/project-detail.module.css';

export default function ProjectMedia({ item }) {
  return (
    <figure className={`${styles.media}${item.type === 'video' ? ` ${styles.video}` : ''}`}>
      {item.type === 'video' ? (
        <video aria-label={item.label} controls playsInline poster={item.poster} preload="none"
          style={item.aspectRatio ? { aspectRatio: item.aspectRatio } : undefined}>
          <source src={item.src} type={item.mimeType} />
          {item.fallback}
        </video>
      ) : (
        <img alt={item.alt ?? item.caption} decoding={item.decoding ?? 'async'} loading={item.loading ?? 'lazy'} src={item.src} />
      )}
      {(item.caption || item.download) && <figcaption>
        {item.caption}
        {item.download && <a download href={item.download.href}>{item.download.label}</a>}
      </figcaption>}
    </figure>
  );
}
