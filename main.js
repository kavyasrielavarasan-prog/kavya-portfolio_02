// EASY-TO-UPDATE SETTINGS: fill these in when you have them.
const RESUME_URL = "";   // e.g. "resume.pdf"
const GITHUB_URL = "";   // e.g. "https://github.com/your-username"
const PHOTO_URL  = "assets/profile.jpg";   // profile photo
// Add a real "link" and "shot" (screenshot path) to any project below.
const PROJECTS = [
 {t:"PhishGuard",d:"Cybersecurity project for identifying suspicious and phishing-related URLs.",s:"In development",g:["#6d3df0","#3b82f6"],i:"shield"},
 {t:"Earth Information Jukebox",d:"NASA Space Apps Challenge project exploring the conversion of Earth observation visuals into sound for accessibility.",g:["#14b8a6","#3b82f6"],i:"wave"},
 {t:"Student Performance Prediction",d:"Machine learning project.",g:["#ff9f43","#ff6b5b"],i:"chart"},
 {t:"Banknote Authentication",d:"Machine learning classification project.",g:["#10b981","#14b8a6"],i:"tick"},
 {t:"Water IoT Quality Prediction",d:"IoT and machine learning project.",g:["#3b82f6","#14b8a6"],i:"drop"},
 {t:"ReLeaf HydroLedger",d:"Machine learning and frontend development project.",g:["#16a34a","#6d3df0"],i:"leaf"},
 {t:"HomeHive",d:"Software development and hackathon initiative.",g:["#ff6b5b","#6d3df0"],i:"home"}
];
const ICON={shield:'<path d="M32 6l22 8v16c0 14-9 24-22 28C19 54 10 44 10 30V14z"/><path d="M22 32l8 8 14-16"/>',wave:'<path d="M6 32h8l6-18 8 36 8-30 6 12h16"/>',chart:'<path d="M10 54V10M10 54h46"/><path d="M18 44l12-14 10 8 14-20"/>',tick:'<rect x="8" y="16" width="48" height="32" rx="4"/><circle cx="32" cy="32" r="8"/>',drop:'<path d="M32 6C20 22 14 30 14 40a18 18 0 0036 0C50 30 44 22 32 6z"/>',leaf:'<path d="M12 52C12 24 28 10 54 10c0 26-14 42-42 42z"/><path d="M12 52L34 30"/>',home:'<path d="M8 30L32 8l24 22M16 26v28h32V26"/>'};
const list=document.getElementById("plist");
PROJECTS.forEach(p=>{
 const c=document.createElement("article");c.className="card proj rv";
 const art=document.createElement("div");art.className="art";art.style.background=`linear-gradient(135deg,${p.g[0]},${p.g[1]})`;
 art.innerHTML=`<svg viewBox="0 0 64 64" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[p.i]}</svg><i>Screenshot placeholder</i>`;
 if(p.shot){art.innerHTML=`<img src="${p.shot}" alt="${p.t} screenshot" style="width:100%;height:100%;object-fit:cover">`}
 c.appendChild(art);
 if(p.s){const s=document.createElement("span");s.className="status";s.textContent=p.s;c.appendChild(s)}
 const h=document.createElement("h3");h.textContent=p.t;c.appendChild(h);
 const d=document.createElement("p");d.textContent=p.d;c.appendChild(d);
 const l=document.createElement(p.link?"a":"span");l.className="link";
 if(p.link){l.href=p.link;l.target="_blank";l.rel="noopener";l.textContent="View on GitHub →"}else{l.textContent="GitHub link: coming soon"}
 c.appendChild(l);list.appendChild(c);
});
const toast=document.getElementById("toast");
function say(m){toast.textContent=m;toast.classList.add("on");setTimeout(()=>toast.classList.remove("on"),3200)}
document.getElementById("resume").onclick=()=>{
 if(RESUME_URL){const a=document.createElement("a");a.href=RESUME_URL;a.download="Kavya_Sri_Elavarasan_Resume";a.click()}
 else say("Resume file not added yet. Set RESUME_URL in the page code.");
};
const gh=document.getElementById("gh");
if(GITHUB_URL){gh.href=GITHUB_URL;gh.target="_blank";gh.rel="noopener"}else{gh.textContent="GitHub (coming soon)";gh.addEventListener("click",e=>{e.preventDefault();say("GitHub profile link to be added.")})}
if(PHOTO_URL){const im=document.getElementById("pimg");im.src=PHOTO_URL;im.hidden=false;document.getElementById("mono").hidden=true;document.getElementById("phint").hidden=true}
const menu=document.getElementById("menu"),links=document.getElementById("links");
menu.onclick=()=>{const o=links.classList.toggle("open");menu.setAttribute("aria-expanded",o)};
links.addEventListener("click",()=>{links.classList.remove("open");menu.setAttribute("aria-expanded","false")});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll(".rv").forEach(el=>io.observe(el));
