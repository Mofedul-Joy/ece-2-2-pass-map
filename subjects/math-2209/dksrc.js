// Crops whose dark copy (s/dark/) is the real note colour. In this subject almost every note page is written on a dark page,
// so this is every crop except the few that are white book clips pasted in the note. Add a new light-page crop to LT.
(()=>{const LT=["AX-2016-2a-1.png","AX-2024-1b-1.png","OC-continuity-region-1.png","OC-continuity-eps-1.png","OC-discontinuity-1.png"];
window.DKSRC=[...Object.keys(window.FULL||{}),"BC-2016-8c-4.png","AX-2018-2c-1.png"].filter(f=>!LT.includes(f))})();
