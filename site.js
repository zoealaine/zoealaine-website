{
/* six-week route: pinned photo follows the week nearest the middle of the screen */
const route=document.querySelector("[data-route]");
if(route){
  const rows=[...route.querySelectorAll(".wk li")],pics=[...route.querySelectorAll(".pin img")],cap=route.querySelector(".pin .cap");
  let cur=-1,hover=false;
  const set=i=>{if(i===cur)return;cur=i;rows.forEach((r,j)=>r.classList.toggle("on",j===i));pics.forEach((p,j)=>p.classList.toggle("on",j===i));if(cap)cap.textContent=rows[i].dataset.cap||"";const pa=route.querySelector(".parch");if(pa)pa.textContent=rows[i].dataset.arch||""};
  set(0);
  rows.forEach((r,i)=>{r.addEventListener("mouseenter",()=>{hover=true;set(i)});r.addEventListener("mouseleave",()=>{hover=false});r.addEventListener("focus",()=>set(i))});
  const pick=()=>{if(hover)return;const mid=innerHeight*.45;let b=0,bd=1e9;rows.forEach((r,i)=>{const c=r.getBoundingClientRect();const d=Math.abs((c.top+c.bottom)/2-mid);if(d<bd){bd=d;b=i}});set(b)};
  addEventListener("scroll",pick,{passive:true});addEventListener("resize",pick);
}
/* closing line: words light up as the band scrolls through the screen */
document.querySelectorAll("[data-reveal]").forEach(h=>{
  const words=h.textContent.trim().split(/\s+/);
  h.innerHTML=words.map(w=>`<span class="w">${w.replace(/&/g,"&amp;").replace(/</g,"&lt;")}</span>`).join(" ");
  const ws=[...h.querySelectorAll(".w")];
  const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
  const go=()=>{const r=h.getBoundingClientRect();const p=reduce?1:Math.min(1,Math.max(0,(innerHeight*.9-r.top)/(innerHeight*.55)));const n=Math.round(p*ws.length);ws.forEach((w,i)=>w.classList.toggle("on",i<n))};
  go();addEventListener("scroll",go,{passive:true});addEventListener("resize",go);
});
/* tabs */
document.querySelectorAll("[data-tabs]").forEach(box=>{
  const btns=[...box.querySelectorAll("[role=tab]")],panels=[...box.querySelectorAll("[role=tabpanel]")];
  const show=i=>{btns.forEach((b,j)=>{b.setAttribute("aria-selected",j===i);b.tabIndex=j===i?0:-1});panels.forEach((p,j)=>p.hidden=j!==i)};
  btns.forEach((b,i)=>{b.addEventListener("click",()=>show(i));b.addEventListener("keydown",e=>{if(e.key==="ArrowRight"){show((i+1)%btns.length);btns[(i+1)%btns.length].focus()}if(e.key==="ArrowLeft"){const k=(i-1+btns.length)%btns.length;show(k);btns[k].focus()}})});
  show(0);
});
/* contact form: no backend in the preview */
document.querySelectorAll("form.note").forEach(f=>f.addEventListener("submit",e=>{e.preventDefault();const m=f.querySelector(".sent");if(m)m.hidden=false}));
}
/* parallax photo behind the closing band */
document.querySelectorAll("[data-parallax]").forEach(sec=>{
  const bg=sec.querySelector(".pbg");if(!bg)return;
  if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  let ticking=false;
  const go=()=>{ticking=false;const r=sec.getBoundingClientRect();if(r.bottom<-50||r.top>innerHeight+50)return;
    const p=((innerHeight-r.top)/(innerHeight+r.height))*2-1;
    bg.style.transform=`translate3d(0,${(p*r.height*(parseFloat(sec.dataset.parallax)||0.3)).toFixed(1)}px,0)`};
  const req=()=>{if(!ticking){ticking=true;requestAnimationFrame(go)}};
  go();addEventListener("scroll",req,{passive:true});addEventListener("resize",req);
});
document.querySelectorAll(".wcard").forEach(c=>{c.addEventListener("click",()=>{if(!matchMedia("(hover:hover)").matches)c.classList.toggle("flip")});c.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();c.classList.toggle("flip")}})});
document.querySelectorAll('[data-buy]').forEach(function(b){
  var r=b.querySelector('input[type=range]'),o=b.querySelector('output'),a=b.querySelector('[data-amt]');
  if(r){r.addEventListener('input',function(){var v='$'+r.value;o.textContent=v;a.textContent=v;});}
  var c=b.querySelector('[data-checkout]'),n=b.querySelector('.sent');
  if(c&&n){c.addEventListener('click',function(){n.hidden=false;});}
});
(function(){var bar=document.querySelector('.bar'),t=bar&&bar.querySelector('.menu-t');if(!t)return;
function set(o){var h0=bar.offsetHeight;bar.style.marginBottom='';bar.classList.toggle('open',o);t.setAttribute('aria-expanded',o?'true':'false');if(o){var mb=parseFloat(getComputedStyle(bar).marginBottom)||0;bar.style.marginBottom=(mb-(bar.offsetHeight-h0))+'px';}}
t.addEventListener('click',function(){set(!bar.classList.contains('open'));});
bar.querySelectorAll('.mnav a').forEach(function(a){a.addEventListener('click',function(){set(false);});});
document.addEventListener('keydown',function(e){if(e.key==='Escape')set(false);});
window.addEventListener('resize',function(){if(innerWidth>1020)set(false);});})();
(function(){document.querySelectorAll('.cyc[data-words]').forEach(function(el){var w=el.dataset.words.split(','),i=0;if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;setInterval(function(){el.classList.add('out');setTimeout(function(){i=(i+1)%w.length;el.textContent=w[i];el.classList.remove('out');},350);},2000);});})();
/* testimonial carousel arrows */
document.querySelectorAll("[data-car]").forEach(c=>{const t=c.querySelector(".ttrack"),pv=c.querySelector(".tprev"),nx=c.querySelector(".tnext");
const step=()=>{const b=t.querySelector("blockquote");return b?b.getBoundingClientRect().width+20:300};
const upd=()=>{pv.disabled=t.scrollLeft<4;nx.disabled=t.scrollLeft+t.clientWidth>=t.scrollWidth-4};
pv.addEventListener("click",()=>t.scrollBy({left:-step(),behavior:"smooth"}));nx.addEventListener("click",()=>t.scrollBy({left:step(),behavior:"smooth"}));
t.addEventListener("scroll",upd,{passive:true});addEventListener("resize",upd);upd();});
/* swap checkout link on the price-change date */
document.querySelectorAll("[data-switch][data-after]").forEach(a=>{if(Date.now()>=Date.parse(a.dataset.switch))a.href=a.dataset.after});
/* archetype wall: images pop where you point, auto-play on touch */
document.querySelectorAll("[data-awall]").forEach(w=>{
  const rows=[...w.querySelectorAll(".arow")];
  rows.forEach(r=>{const i=new Image();i.src=r.dataset.img});
  let last=0,lx=-999,ly=-999;
  function pop(src,x,y){const im=document.createElement("img");im.className="apop";im.src=src;im.alt="";im.style.left=x+"px";im.style.top=y+"px";im.style.setProperty("--r",(Math.random()*10-5).toFixed(1)+"deg");w.appendChild(im);requestAnimationFrame(()=>im.classList.add("in"));setTimeout(()=>{im.classList.remove("in");setTimeout(()=>im.remove(),320)},900)}
  function rowAt(y){return rows.find(r=>{const b=r.getBoundingClientRect();return y>=b.top&&y<=b.bottom})}
  w.addEventListener("pointermove",e=>{if(e.pointerType!=="mouse")return;const b=w.getBoundingClientRect(),x=e.clientX-b.left,y=e.clientY-b.top;const r=rowAt(e.clientY);w.classList.toggle("hov",!!r);rows.forEach(o=>o.classList.toggle("on",o===r));const now=Date.now();if(r&&(Math.hypot(x-lx,y-ly)>90||now-last>500)){pop(r.dataset.img,x,y);lx=x;ly=y;last=now}});
  w.addEventListener("pointerleave",()=>{w.classList.remove("hov");rows.forEach(o=>o.classList.remove("on"))});
  if(!matchMedia("(hover:hover)").matches&&!matchMedia("(prefers-reduced-motion:reduce)").matches){let k=0;const io=new IntersectionObserver(es=>{es.forEach(en=>{if(en.isIntersecting&&!w._t){w._t=setInterval(()=>{const r=rows[k++%rows.length],b=w.getBoundingClientRect(),rb=r.getBoundingClientRect();w.classList.add("hov");rows.forEach(o=>o.classList.toggle("on",o===r));pop(r.dataset.img,b.width*(.25+Math.random()*.5),rb.top-b.top+rb.height/2)},1100)}else if(!en.isIntersecting&&w._t){clearInterval(w._t);w._t=null}})},{threshold:.4});io.observe(w)}
});
