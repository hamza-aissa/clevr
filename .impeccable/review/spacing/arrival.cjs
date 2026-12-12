async (page) => {
 const results=[];
 for(const [width,height] of [[1440,1000],[390,844],[768,900],[320,667]]) {
 await page.setViewportSize({width,height});await page.evaluate(()=>window.scrollTo(0,0));await page.waitForTimeout(100);
 const marker=await page.locator('.home-service-marker').first().evaluate(e=>e.getBoundingClientRect().top+scrollY);
 await page.evaluate(y=>window.scrollTo(0,y),marker);await page.waitForTimeout(200);
 results.push(await page.evaluate(()=>{const rect=s=>{const r=document.querySelector(s).getBoundingClientRect();return {top:r.top,bottom:r.bottom,height:r.height}};return {width:innerWidth,scrollY,nav:rect('.home-service-navigation'),panel:rect('.home-service-panel'),inner:rect('.home-service-inner'),h3:rect('.home-service-copy h3'),art:rect('.home-service-art')};}));
 await page.screenshot({path:`output/playwright/spacing-b-${width}-service-at-marker.png`});
 }
 return results;
}
