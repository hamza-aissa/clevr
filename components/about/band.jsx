import ResponsiveImage from '../ui/responsive-image.jsx';
import styles from './about.module.css';

const portfolio = '/content/portfolio';
const rows = [
  [
    ['Stratégie', `${portfolio}/ishri/reel-c-est-quoi-ishri-vf-poster.jpg`],
    ['Scripts', `${portfolio}/laffa/noknes-laffa-reel-3-poster.jpg`],
    ['Tournage', `${portfolio}/first-step/comment-investir-poster.jpg`],
    ['Photo', `${portfolio}/sg-creations/dsc00481.webp`],
  ],
  [
    ['Montage', `${portfolio}/idium/idium-poster.jpg`],
    ['Publication', `${portfolio}/porto/porto-version-final-poster.jpg`],
    ['Reels', `${portfolio}/laffa/chappati-mahdia-poster.jpg`],
    ['Films de marque', `${portfolio}/remember-me/dsc00365.webp`],
  ],
];

// Decorative strip: what we do, with pictures from our own projects.
export default function AboutBand() {
  return (
    <section className={styles.band} aria-label="Ce que nous faisons">
      <p className="sr-only">Stratégie, scripts, tournage, photo, montage et publication.</p>
      {rows.map((row, index) => <div className={styles.bandRow} data-reverse={index === 1 || undefined} aria-hidden="true" key={index}>
        {[0, 1, 2, 3].map(copy => <div className={styles.bandGroup} key={copy}>
          {row.map(([label, image]) => <span className={styles.bandItem} key={label}>
            <ResponsiveImage src={image} alt="" width={160} height={160} sizes="110px" loading="lazy" decoding="async" />{label}
          </span>)}
        </div>)}
      </div>)}
    </section>
  );
}
