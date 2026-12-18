import MediaTile from './media-tile.jsx';
import { justify } from '../../lib/justified-rows.js';
import styles from '../../styles/justified-gallery.module.css';

export default function JustifiedGallery({ items }) {
  return <ul className={styles.gallery}>{justify(items).map(({ item, ratio, desktop, phone }) => <li key={item.src}
    style={{ '--ratio': ratio, '--share': desktop.share, '--gaps': desktop.gaps, '--share-phone': phone.share, '--gaps-phone': phone.gaps }}>
    <MediaTile item={item} showName={false} showLink={false} sizes={`(max-width: 700px) ${Math.round(phone.share * 92)}vw, ${Math.round(desktop.share * 88)}vw`} />
  </li>)}</ul>;
}
