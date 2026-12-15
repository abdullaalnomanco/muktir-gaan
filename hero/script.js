/* Hero behaviour: countdown, stars, parallax, confetti. No dependencies. */
const $=id=>document.getElementById(id);
const bn=n=>String(n).replace(/\d/g,d=>"০১২৩৪৫৬৭৮৯"[d]);
const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
const fine=matchMedia("(hover:hover) and (pointer:fine)").matches;
function toast(m){const t=$("toast");t.textContent=m;t.classList.add("show");clearTimeout(toast.h);toast.h=setTimeout(()=>t.classList.remove("show"),2200)}

/* বিজয় দিবসের গণনা */
let victory=false;
(function(){const n=new Date(),y=n.getFullYear();
  const day=new Date(y,n.getMonth(),n.getDate());
  let t=new Date(y,11,16);if(day>t)t=new Date(y+1,11,16);
  const d=Math.round((t-day)/864e5),yrs=t.getFullYear()-1971;victory=d===0;
  $("countdown").textContent=d===0?"আজ মহান বিজয় দিবস · স্বাধীনতার "+bn(yrs)+" বছর":bn(yrs)+"তম বিজয় দিবসের আর "+bn(d)+" দিন বাকি";})();

/* তারা */
(function(){const g=$("stars"),ns="http://www.w3.org/2000/svg";
  for(let i=0;i<46;i++){const c=document.createElementNS(ns,"circle");
    c.setAttribute("cx",Math.random()*1200);c.setAttribute("cy",Math.random()*210);c.setAttribute("r",(Math.random()*1.6+.5).toFixed(1));
    c.setAttribute("class","star");c.style.animationDelay=(-Math.random()*3)+"s";c.setAttribute("opacity",(Math.random()*.6+.3).toFixed(2));g.append(c)}})();

/* প্যারালাক্স */
const art=$("art");let ticking=false;
if(!reduce){
  if(fine)addEventListener("pointermove",e=>{art.style.setProperty("--px",((e.clientX/innerWidth-.5)*2).toFixed(3));art.style.setProperty("--py",((e.clientY/innerHeight-.5)*2).toFixed(3))},{passive:true});
  addEventListener("scroll",()=>{if(ticking)return;ticking=true;requestAnimationFrame(()=>{art.style.setProperty("--sy",Math.min(scrollY,700));ticking=false})},{passive:true});
}

/* আতশবাজির কাগজ */
const cv=$("fx"),cx=cv.getContext("2d");let parts=[],raf=0;
function fit(){cv.width=innerWidth*devicePixelRatio;cv.height=innerHeight*devicePixelRatio}
function confetti(x,y){if(reduce)return;fit();const C=["#d23a2f","#0f7a54","#f3e8cb","#53d4a0","#ff6b5e","#ffd9a0"];
  for(let i=0;i<120;i++){const a=-Math.PI/2+(Math.random()-.5)*2.4,v=6+Math.random()*9;
    parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,r:Math.random()*6.28,vr:(Math.random()-.5)*.4,w:6+Math.random()*7,h:4+Math.random()*5,c:C[i%C.length],life:1})}
  if(!raf)raf=requestAnimationFrame(tick)}
function tick(){cx.clearRect(0,0,cv.width,cv.height);const k=devicePixelRatio;
  parts=parts.filter(p=>p.life>0&&p.y<innerHeight+30);
  parts.forEach(p=>{p.vy+=.28;p.vx*=.992;p.x+=p.vx;p.y+=p.vy;p.r+=p.vr;p.life-=.008;
    cx.save();cx.globalAlpha=Math.max(p.life,0);cx.translate(p.x*k,p.y*k);cx.rotate(p.r);cx.fillStyle=p.c;cx.fillRect(-p.w*k/2,-p.h*k/2,p.w*k,p.h*k);cx.restore()});
  raf=parts.length?requestAnimationFrame(tick):0;if(!raf)cx.clearRect(0,0,cv.width,cv.height)}
function celebrate(){const r=$("sun").getBoundingClientRect();confetti(r.left+r.width/2,r.top+r.height*.4);toast("জয় বাংলা!")}
$("sun").addEventListener("click",celebrate);
$("sun").addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();celebrate()}});
if(victory)setTimeout(()=>confetti(innerWidth/2,innerHeight*.4),1800);


/* "এলোমেলো একটি গান" বোতাম: নিজের প্লেয়ারের সঙ্গে জুড়ুন */
$("rand").addEventListener("click",()=>{ /* TODO: এখানে আপনার play function ডাকুন */ toast("এখানে আপনার প্লেয়ার জুড়ুন"); });
