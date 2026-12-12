Read-only homepage spacing assessment. Viewports1440×1000,390×844,768×900,320×667. Source unchanged. All gaps refer to DOM line/element boxes, not glyph ink; logo images contain variable intrinsic white space. Normal-flow measurements captured at scroll0; separate arrival.json measures first service at marker scroll position with sticky navigation.

|Measured gap px|1440|390|768|320|
|---|---:|---:|---:|---:|
|Logo image box bottom→work heading group|167.2|108|116|108|
|Work last content→services intro first content|215.2|136|136|136|
|Services intro content→nav|48|32|32|32|
|Nav normal-flow bottom→first inner|300|165|165|165|
|Sticky nav bottom→first H3 at marker arrival|181.6|28.8|28.4|30.5|
|Last service inner→collaboration heading group|296.7|112|152.2|112|
|Collaboration last paragraph→agency group|230.4|144|144|144|
|Agency last link→contact first group|230.4|144|144|144|
|Work heading group→images|48|32|48|32|
|Collaboration heading group→process list|48|32|48|32|

Source causes: styles/home.css:4 generic section padding115.2 desktop/72 narrow; :127 services intro top100/64, bottom48/32. Consecutive section paddings add, yielding215.2/136 work→intro and230.4/144 collaboration→agency and agency→contact. :23 heading margin-bottom48/32 and :35 process list margin-top28 collapse; actual gap48/32, not76/60.

Hero section vs sticky scene height1150/1000 desktop,911.5/844 phone,972/900 tablet,760/700 narrow (:101–119). Difference is sticky scroll travel. At scene release credit-box bottom→reference paragraph top79.6/52/71.6/52; references top padding40/28/40/28 alone is not that entire distance. Credit bottom inset32/24 plus desktop7.6 flex centering account for rest. Large hero action→references gaps296.2/277.5/272.7/201.1 belong mostly inside hero scene, with credits/controls below.

At768, services intro retains two columns until700 (:78), while panels stack at800 (:169). Right intro group has200px width and starts279.6px above H2 because align-items:end (:23). This apparent left void is column alignment and wrapping, not extra top padding. Desktop H2 starts87.5px below supporting group. Mobile H2→support group24px; agency/contact32px (:89). Desktop horizontal gaps115.2px/agency144px are different relationships than stacked mobile vertical gaps.

Desktop service panels (:142) have212px top and56px bottom padding, height1000, centered inner557px. First inner begins300px into panel; H3 another70.6px down because copy centers against taller figure. At actual marker arrival sticky nav ends189px, art starts300px, H3 starts370.6px. Mobile padding164px clears sticky nav ending135.75px; actual nav→H3 gap28.8px. Last desktop service inner480px leaves181.5px below before section end, plus115.2px collaboration top =>296.7px; phone last service bottom40 +collaboration top72 =>112px. Thus global flattening of all padding would disrupt sticky composition.

Detector: `detect --json --scope layout app/page.jsx components/home` returned[]. Source scan cannot evaluate computed CSS rhythm and sticky states. No horizontal document overflow at tested widths. Evidence: measurements.json, extra.json, arrival.json; output/playwright/spacing-b-*.png.
