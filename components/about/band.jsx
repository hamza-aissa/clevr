import ResponsiveImage from '../ui/responsive-image.jsx';
import styles from './about.module.css';

const portfolio = '/content/portfolio';
const rows = [
  [
    ['Stratégie', `${portfolio}/archigora/reel-ads-poster.jpg`],
    ['Scripts', `${portfolio}/laffa/noknes-laffa-reel-3-poster.jpg`],
    ['Tournage', `${portfolio}/first-step/comment-investir-poster.jpg`],
    ['Photo', `${portfolio}/remember-me/dsc00422.webp`],
  ],
  [
    ['Montage', `${portfolio}/asia/25-ans-intro-poster.jpg`],
    ['Publication', `${portfolio}/darkafe/reel-2-a-la-maison-poster.jpg`],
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
