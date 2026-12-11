import { withBasePath } from '../../lib/paths.js';
export default function BrandPanel({ brand, className, as: Element = 'div' }) {
  return (
    <Element className={className} style={{ '--brand-background': brand.background }}>
      {brand.logo ? (
        <img
          alt={brand.logo.alt}
          className="partner-logo [.brand-panel_img&]:block [.brand-panel_img&]:w-full [.brand-panel_img&]:h-full [.brand-panel_img&]:max-w-[100%] [.brand-panel_img&]:max-h-[100%] [.brand-panel_img&]:object-contain [.brand-panel_img&]:[object-position:center] [.brand-panel_img&]:rounded-0 [.brand-panel_img&]:p-[0]"
          decoding="async"
          loading="lazy"
          src={withBasePath(brand.logo.src)}
        />
      ) : (
        <div aria-label={brand.placeholder.label} className="brand-placeholder flex flex-col items-center justify-center text-center text-[color:#17342e] w-full h-full gap-[14px] [&_small]:text-[9px] [&_small]:tracking-[.18em] [&_small]:text-[color:#68766d] [&_small]:mt-[10px]" role="img">
          <span aria-hidden="true" className="brand-placeholder-monogram text-[clamp(54px,7vw,108px)] font-semibold tracking-[-.08em] leading-[1] mobile:text-[70px]">{brand.placeholder.monogram}</span>
          <span className="brand-placeholder-name text-[clamp(16px,1.8vw,26px)] font-medium leading-[1.2] tracking-[-.035em]">{brand.placeholder.name}</span>
          <small>{brand.placeholder.note}</small>
        </div>
      )}
    </Element>
  );
}
