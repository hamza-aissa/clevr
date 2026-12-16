import Link from 'next/link';
import { EnvelopeSimpleIcon } from '@phosphor-icons/react/dist/ssr/EnvelopeSimple';
import { ChatsCircleIcon } from '@phosphor-icons/react/dist/ssr/ChatsCircle';
import { PencilLineIcon } from '@phosphor-icons/react/dist/ssr/PencilLine';
import styles from './page-cta.module.css';

export default function PageCta({ id = 'page-contact-title', variant = 'conversation', title, body, prompt, href = '/contact', action = 'Parlons de votre projet', secondary, image }) {
  const Icon = variant === 'email' ? EnvelopeSimpleIcon : variant === 'editorial' ? PencilLineIcon : ChatsCircleIcon;
  return <section className={`${styles.section} ${styles[variant]}`} aria-labelledby={id} data-cta-variant={variant}>
    <div className={styles.panel}>
      <div className={styles.copy}>
        {variant !== 'showcase' && variant !== 'outline' && <span className={styles.symbol} aria-hidden="true"><Icon size={32} weight="duotone" /></span>}
        <h2 id={id}>{title}</h2>
        {(body || prompt) && <p>{body ?? prompt}</p>}
        {variant === 'email' && <a className={styles.emailAddress} href="mailto:contact@clevr-agency.com">contact@clevr-agency.com</a>}
        <div className={styles.actions}>
          <Link className={styles.primary} href={href}>{action}<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M4 12h16m-6-6 6 6-6 6" /></svg></Link>
          <a className={styles.secondary} href="#newsletter">S’abonner à la newsletter</a>
          {secondary && <Link className={styles.secondary} href={secondary.href}>{secondary.label}</Link>}
        </div>
      </div>
      {variant === 'showcase' && image && <div className={styles.image}><img src={image.src} alt={image.alt} width="720" height="720" loading="lazy" decoding="async" style={{ objectPosition: image.position }} /></div>}
      {variant === 'conversation' && <div className={styles.conversationNote}><p>Un interlocuteur impliqué,<br />de l’idée à sa réalisation.</p><a href="mailto:contact@clevr-agency.com">Écrire directement par email</a></div>}
    </div>
  </section>;
}
