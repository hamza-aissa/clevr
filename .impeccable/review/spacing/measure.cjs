async (page) => {
  const measurements=[];
  for (const [width,height] of [[1440,1000],[390,844],[768,900],[320,667]]) {
    await page.setViewportSize({width,height});
    await page.evaluate(()=>window.scrollTo(0,0));
    await page.waitForTimeout(350);
    const data=await page.evaluate(()=>{
      const selectors=['.home-hero','.home-hero-scene','.home-hero h1','.home-hero-content > p','.home-hero-actions','.home-hero-credit','.home-references','.home-logo-marquee','.home-logo-list img','.home-work','.home-work .home-section-heading','.home-work h2','.home-work .home-section-heading > div','.home-project-grid','.home-services','.home-services-intro','.home-services-intro h2','.home-services-intro > div','.home-service-navigation','.home-service-marker','.home-service-panel','.home-service-inner','.home-service-copy','.home-service-copy h3','.home-service-benefit','.home-service-description','.home-service-deliverables','.home-service-cta','.home-service-figure','.home-collaboration','.home-collaboration .home-section-heading','.home-collaboration h2','.home-collaboration .home-section-heading > p','.home-process-list','.home-agency','.home-agency-grid','.home-agency h2','.home-agency-grid > div','.home-inquiry','.home-inquiry-content','.home-inquiry h2','.home-inquiry-content > div'];
      const output={viewport:[innerWidth,innerHeight],scrollHeight:document.documentElement.scrollHeight,scrollWidth:document.documentElement.scrollWidth,elements:{}};
      for(const sel of selectors) output.elements[sel]=[...document.querySelectorAll(sel)].map(el=>{const r=el.getBoundingClientRect(),s=getComputedStyle(el); return {top:r.top+scrollY,bottom:r.bottom+scrollY,left:r.left,right:r.right,width:r.width,height:r.height,paddingTop:s.paddingTop,paddingBottom:s.paddingBottom,marginTop:s.marginTop,marginBottom:s.marginBottom,gap:s.gap,position:s.position,stickyTop:s.top,text:el.textContent.trim().slice(0,65)};});
      return output;
    });
    measurements.push(data);
    await page.screenshot({path:`output/playwright/spacing-b-${width}-hero.png`});
    for(const [name,selector,offset] of [['references','.home-references',300],['work-services','.home-services',450],['services-first','.home-service-marker',100],['collab-agency','.home-agency',400],['agency-contact','.home-inquiry',400]]){
      await page.evaluate(({selector,offset})=>window.scrollTo(0,document.querySelector(selector).getBoundingClientRect().top+scrollY-offset),{selector,offset});
      await page.waitForTimeout(150);
      await page.screenshot({path:`output/playwright/spacing-b-${width}-${name}.png`});
    }
  }
  return measurements;
}
