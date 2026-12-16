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
document.querySelectorAll("[data-switch][data-text-after]").forEach(e=>{if(Date.now()>=Date.parse(e.dataset.switch))e.textContent=e.dataset.textAfter});
/* archetype wall: one image, follows scroll; follows the mouse while you're over it */
document.querySelectorAll("[data-awall]").forEach(w=>{
  const rows=[...w.querySelectorAll(".arow")];
  rows.forEach(r=>{const i=new Image();i.src=r.dataset.img;const t=document.createElement("img");t.className="athumb";t.alt="";t.loading="lazy";t.src=r.dataset.img;r.appendChild(t)});
  const im=document.createElement("img");im.className="afollow";im.alt="";w.appendChild(im);
  let cur=null,mouse=false,tx=0,ty=0,x=0,y=0,raf=0;
  const set=r=>{if(r===cur)return;cur=r;rows.forEach(o=>o.classList.toggle("on",o===r));w.classList.toggle("hov",!!r);if(r){im.src=r.dataset.img;im.classList.add("in")}else im.classList.remove("in")};
  const loop=()=>{x+=(tx-x)*.18;y+=(ty-y)*.18;im.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,-50%)`;raf=Math.abs(tx-x)+Math.abs(ty-y)>.5?requestAnimationFrame(loop):0};
  const go=(nx,ny,snap)=>{const hh=(im.offsetHeight||0)/2;if(hh)ny=Math.min(Math.max(ny,hh),w.clientHeight-hh);tx=nx;ty=ny;if(snap){x=nx;y=ny}if(!raf)raf=requestAnimationFrame(loop)};
  const byScroll=()=>{if(mouse)return;const b=w.getBoundingClientRect();if(b.bottom<0||b.top>innerHeight){set(null);return}const mid=innerHeight*.5;let best=null,bd=1e9;rows.forEach(r=>{const c=r.getBoundingClientRect(),d=Math.abs((c.top+c.bottom)/2-mid);if(d<bd){bd=d;best=r}});if(bd>innerHeight*.35){set(null);return}set(best);const c=best.getBoundingClientRect();go(b.width*.5,c.top-b.top+c.height/2,!im.classList.contains("in"))};
  w.addEventListener("pointermove",e=>{if(e.pointerType!=="mouse")return;const b=w.getBoundingClientRect(),first=!mouse;mouse=true;const r=rows.find(o=>{const c=o.getBoundingClientRect();return e.clientY>=c.top&&e.clientY<=c.bottom})||cur;set(r);go(e.clientX-b.left,e.clientY-b.top,first)});
  w.addEventListener("pointerleave",()=>{mouse=false;byScroll()});
  addEventListener("scroll",byScroll,{passive:true});addEventListener("resize",byScroll);byScroll();
});

/* quest cards: pinned deck, each card rises over the last as you scroll */
document.querySelectorAll("[data-qstack]").forEach(sec=>{
  const cards=[...sec.querySelectorAll(".qcard")],N=cards.length,cnt=sec.querySelector(".qcount b");
  const mob=matchMedia("(max-width:820px)"),still=matchMedia("(prefers-reduced-motion:reduce)");
  const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
  let raf=0;
  function draw(){
    raf=0;
    if(mob.matches){cards.forEach(c=>{c.style.transform="";c.style.opacity="";c.style.zIndex="";c.style.clipPath=""});return}
    const r=sec.getBoundingClientRect(),p=Math.min(1,Math.max(0,-r.top/(r.height-innerHeight)));
    const seg=p*(N-1),i=Math.min(N-2,Math.floor(seg)),t=seg-i;
    let f=i+(still.matches?(t>.5?1:0):ease(Math.min(1,Math.max(0,(t-.3)/.55))));
    if(p>=1)f=N-1;
    const Hf=cards[Math.min(N-1,Math.floor(f))].offsetHeight;
    cards.forEach((c,j)=>{
      const d=f-j;c.style.zIndex=j+1;c.style.clipPath="";
      if(d<=-1){c.style.transform="translateY(110vh)";c.style.opacity=0}
      else if(d<0){c.style.transform=`translateY(${(-d*72).toFixed(2)}vh) rotate(${(-d*3).toFixed(2)}deg)`;c.style.opacity=1;c.style.filter=""}
      else{const k=Math.min(d,3);c.style.transform=`translateY(${(-k*22).toFixed(1)}px) scale(${(1-k*.05).toFixed(3)})`;c.style.opacity=d>2.2?0:1;c.style.filter=`brightness(${(1-Math.min(1,d)*.4).toFixed(3)})`;const cut=c.offsetHeight-(Hf+k*22)/(1-k*.05);if(cut>0)c.style.clipPath=`inset(0 0 ${cut.toFixed(1)}px 0)`}
    });
    if(cnt)cnt.textContent=String(Math.round(f)+1).padStart(2,"0");
  }
  const q=()=>{if(!raf)raf=requestAnimationFrame(draw)};
  addEventListener("scroll",q,{passive:true});addEventListener("resize",q);draw();
});

/* home ecosystem worlds (from lab V1) */
(()=>{const S=document.querySelectorAll("[data-w1]");if(!S.length)return;
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const prog=s=>{const r=s.getBoundingClientRect();return clamp(-r.top/(r.height-innerHeight))};
const fns=[];
/* V1 */
S.forEach(sec=>{
  const L=[...sec.querySelectorAll(".w1layer")],B=[...sec.querySelectorAll(".w1rail button")],N=L.length;
  B.forEach((b,i)=>b.addEventListener("click",()=>{const r=sec.getBoundingClientRect();scrollTo({top:scrollY+r.top+(i+.02)/N*(r.height-innerHeight),behavior:"smooth"})}));
  fns.push(()=>{const p=prog(sec),seg=Math.min(N-.0001,p*N),i=Math.floor(seg),t=seg-i;
    L.forEach((l,j)=>{l.classList.toggle("on",j===i);
      if(j===i){l.style.setProperty("--z",(1.12-.12*t).toFixed(4));l.classList.toggle("s1",t>.02);l.classList.toggle("s2",t>.14);
        l.querySelectorAll(".w1list li").forEach((li,k)=>li.classList.toggle("in",t>.26+k*.09))}});
    B.forEach((b,j)=>b.classList.toggle("on",j===i))});
});
let raf=0;const run=()=>{raf=0;fns.forEach(f=>f())};const q=()=>{if(!raf)raf=requestAnimationFrame(run)};
addEventListener("scroll",q,{passive:true});addEventListener("resize",q);run();})();
