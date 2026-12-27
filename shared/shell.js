// Draws the sidebar. Works from the home page and from subjects/<dir>/.
(()=>{
  // Dark is the default. The choice is saved in this browser and used on every page.
  const H=document.documentElement,saved=()=>{try{return localStorage.getItem("ece22-theme")}catch(e){return null}};
  H.dataset.theme=saved()==="light"?"light":"dark";
  const root=new URL("..",document.currentScript.src).href, here=location.href.split(/[?#]/)[0].replace(/index\.html$/,"");
  const link=(href,b,s)=>`<a href="${href}"${href===here?' aria-current="page"':""}><span>${b}${s?`<small>${s}</small>`:""}</span></a>`;
  // Opened from disk, a folder link shows a file list, so name the file there.
  const file=location.protocol==="file:"?"index.html":"";
  const theme=`<button type="button" class="theme"><svg class="sun" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/></svg><svg class="moon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/></svg><span></span></button>`;
  const nav=document.createElement("nav");nav.className="shell";nav.id="shell";nav.setAttribute("aria-label","Subjects");
  const cur=SUBJECTS.find(s=>here.includes("/subjects/"+s.dir+"/"));
  nav.innerHTML=`<a class="brand" href="${root+file}">ECE 2-2 Pass Map</a>${theme}<h2>Subjects</h2>`+
    SUBJECTS.map(s=>`<a href="${root}subjects/${s.dir}/${file}"${s===cur?' aria-current="page"':""}><span>${s.name}<small>${s.code}</small></span></a>`).join("")+
    `<h2>More</h2>`+link(root+file+"#video","Video walkthrough","11 min")+link(root+file+"#how","How to use it")+link(root+"papers/2025/ece-2k23-term-final-2025.pdf","2025 question papers","PDF, all 5 subjects")+link("https://github.com/Mofedul-Joy/ece-2-2-pass-map","Source code","GitHub");
  const shade=document.createElement("div");shade.className="shell-shade";
  const bar=document.createElement("div");bar.className="shell-bar";
  bar.innerHTML=`<button aria-expanded="false" aria-controls="shell"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg>Subjects</button><span>${cur?cur.name:"ECE 2-2 Pass Map"}</span>${theme}`;
  document.body.prepend(bar,nav,shade);
  if(!document.querySelector('link[rel=icon]')){const i=document.createElement("link");i.rel="icon";i.href="data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><circle cx="16" cy="16" r="14" fill="none" stroke="#2f9e5b" stroke-width="3"/><circle cx="16" cy="16" r="7" fill="#2f9e5b"/></svg>');document.head.append(i)}
  const paint=()=>document.querySelectorAll(".theme span").forEach(x=>x.textContent=H.dataset.theme==="dark"?"Light mode":"Dark mode");
  const flip=t=>{H.dataset.theme=t;paint()};paint();
  document.querySelectorAll(".theme").forEach(b=>b.onclick=()=>{const t=H.dataset.theme==="dark"?"light":"dark";flip(t);try{localStorage.setItem("ece22-theme",t)}catch(e){}});
  addEventListener("storage",e=>{if(e.key==="ece22-theme")flip(e.newValue==="light"?"light":"dark")});
  const btn=bar.querySelector("button"),set=o=>{nav.classList.toggle("open",o);btn.setAttribute("aria-expanded",o);if(o)nav.querySelector("a").focus();else btn.focus()};
  btn.onclick=()=>set(!nav.classList.contains("open"));shade.onclick=()=>set(false);
  nav.addEventListener("click",e=>{if(e.target.closest("a"))nav.classList.remove("open")});
  addEventListener("keydown",e=>{if(e.key==="Escape"&&nav.classList.contains("open"))set(false)});
})();
