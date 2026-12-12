async (page) => {
 const data=[];
 for(const [width,height] of [[1440,1000],[390,844],[768,900],[320,667]]){
 await page.setViewportSize({width,height}); await page.evaluate(()=>window.scrollTo(0,0)); await page.waitForTimeout(100);
 data.push(await page.evaluate(()=>{const out={width:innerWidth};for(const sel of ['.home-references-heading','.home-references-heading p','.home-project','.home-project-contribution','.home-process-list li','.home-process-list h3','.home-process-list p','.home-agency p','.home-agency .home-text-link','.home-inquiry-content p','.home-inquiry-content .home-button'])out[sel]=[...document.querySelectorAll(sel)].map(e=>{const r=e.getBoundingClientRect();return {top:r.top,bottom:r.bottom,left:r.left,right:r.right};});return out;}));
 await page.evaluate(()=>{const e=document.querySelector('.home-collaboration');window.scrollTo(0,e.getBoundingClientRect().top+scrollY-350)});await page.waitForTimeout(100);await page.screenshot({path:`output/playwright/spacing-b-${width}-last-service.png`});
 }
 return data;
}
