import { getT } from '../../lib/i18n.js';
import BrandLogo from '../ui/brand-logo.jsx';

export default function SplashLoader() {
  const t = getT();
  return (
    <>
      <noscript><style>{`.loader { display: none !important; }`}</style></noscript>
      <div aria-live="polite" className="loader fixed inset-0 z-[100] items-center [justify-items:center] [background:var(--surface)] [&.is-done]:[visibility:hidden]">
        <div className="loader-center grid [justify-items:center] gap-[20px] [&_p]:text-foreground [&_p]:text-center [&_p]:max-w-[min(600px,90vw)] [&_p]:text-[clamp(28px,3vw,40px)] [&_p]:leading-[1.3] [&_p]:tracking-[-.03em]">
          <div className="w-[min(82vw,412px)] text-foreground"><BrandLogo animated /></div>
          <p>{t('Nous créons ce qui vous fait avancer.')}</p>
          <div aria-label={t('Chargement')} className="loader-state [background:var(--line-dark)] w-[min(350px,75vw)] h-[5px] overflow-hidden [&_i]:block [&_i]:w-full [&_i]:h-full [&_i]:[background:var(--black)]"><i /></div>
        </div>
      </div>
    </>
  );
}
