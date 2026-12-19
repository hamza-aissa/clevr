import MediaTile from './media-tile.jsx';
import Rail from '../ui/rail.jsx';
import { justify } from '../../lib/justified-rows.js';
import styles from '../../styles/justified-gallery.module.css';

export default function JustifiedGallery({ items }) {
  return <Rail className={styles.gallery} data-rail-media>{justify(items).map(({ item, ratio, desktop, phone }) => <li key={item.src}
    style={{ '--ratio': ratio, '--share': desktop.share, '--gaps': desktop.gaps, '--share-phone': phone.share, '--gaps-phone': phone.gaps }}>
    <MediaTile item={item} showName={false} showLink={false} sizes={`(max-width: 800px) ${items.length > 1 ? 74 : Math.round(phone.share * 92)}vw, ${Math.round(desktop.share * 88)}vw`} />
  </li>)}</Rail>;
}
