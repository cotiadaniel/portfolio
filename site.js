// [image, title, second line]. The position in this list is the map number (FID).
const ALL=[["cv08", "Towards Inclusive and Sustainable Education Systems", "Educational facilities in Metro Manila, with J.M. Paala, N.A.K. Resurreccion and R.H. Encarnacion"],
["cv32", "Rinconada Lakes and Wetlands Reserve: Existing Conditions", "Lakes Baao and Bato, Camarines Sur"],
["cv27", "Ecological Metrics", "San Juan and Mandaluyong"],
["cv26", "Layers of the City", "Pansipit River, Batangas"],
["cv18", "Nautical Information", "West Philippine Sea"],
["cv19", "Political Situation + Marine Traffic", "West Philippine Sea"],
["cv20", "Island Profile: Pag-Asa", "Marine habitats"],
["cv23", "Parks in the Greater Manila Area", "Overview by province"],
["cv24", "Site Suitability: Coastal + Island + Slopes", "Topography, settlements, reefs and bathymetry"],
["cv25", "Hydro-Meteorological Risks", "Storm surge, tsunami, flood and liquefaction"],
["cv28", "Planning Metrics", "Hanoi, Vietnam"],
["cv29", "Daytime and Nighttime Populations", "Along the Pasig River"],
["cv21", "Shifting Typhoon Patterns", "Philippines, 1950 to 2018"],
["cv05", "Amenities", "Intramuros, Manila"],
["trains", "Rediscovering NCR’s Historic Trains and Pipelines", "From small and informal building footprints"],
["d3697165", "#SaveSibuyan, but where is Sibuyan?", "Romblon"],
["ins8", "Direction of Urban Growth", "Skypod 3.0 and the slopes of Guadalupe, Cebu City"],
["6f56713a", "Tourism Hotspots", "Estero de Binondo, Manila"],
["2f8716e7", "Building Heights", "Estero de Binondo, Manila"],
["cb45b979", "Places of Work", "Estero de Binondo, Manila"],
["59414bd6", "Activity Concentrations", "Estero de Binondo, Manila"],
["d18b9a5c", "Jeepney Routes", "Estero de Binondo, Manila"],
["497a2cdc", "Places of Leisure", "Estero de Binondo, Manila"],
["bdfb04c6", "Amenities + Services: food, arts and bars", "Manila Bay and NAIA"],
["d5a2f6e3", "Amenities + Services: public, health and education", "Manila Bay and NAIA"],
["f7c67d60", "Base map, Seaside Blvd. to PITX", "Manila Bay"],
["4062b9c6", "UP Diliman", "Quezon City"],
["c6f1a006", "Sibuyan: The Galapagos of Asia", "Elevation"],
["a2daf23e", "Sibuyan", "Contours, 12°23′8″N 122°33′41″E"],
["0ead60af", "Baseco: OpenStreetMap Data", "Manila"],
["a35269d1", "Baseco: Google Open Buildings Data", "Manila"],
["11578840", "River mouth, streets and buildings", "Line study"],
["09cebf21", "River bends, streets and buildings", "Line study"],
["ins7", "Skypod 3.0 and Adjacent Luxury Developments", "Areas in square meters, Guadalupe, Cebu City"],
["ins6", "Skypod 3.0 and Elevation", "Elevation in meters, Guadalupe, Cebu City"],
["ins4", "Land Cover, 2018", "Guadalupe, Cebu City"],
["ins5", "Land Cover, 2023", "Guadalupe, Cebu City"],
["ins3", "Forest and Built-up Area", "Land cover, Metro Cebu"],
["21adeee9", "Downtown Makati: Arts and Recreation", "Makati"],
["4c8d72a1", "Heritage Sites from Old Manila", "Binondo, San Nicolas and Intramuros"],
["1a1fe49b", "Sitio San Roque, 2010 to 2020", "Quezon City"],
["b93f7e57", "Area and Houses Affected by Land Use", "Sitio San Roque, Quezon City"],
["293638a8", "Houses in Sitio San Roque", "Quezon City"],
["67b17e00", "Land Use", "EDSA, North Avenue and Agham Road, Quezon City"],
["59d06786", "Neoliberal Makati? Figure 3", "Gated subdivisions and commercial estates"],
["bf146f1a", "Neoliberal Makati? Figure 1", "Zonal values per barangay"],
["876581e3", "Neoliberal Makati? Figure 2", "Zonal values and Makati Subway"],
["3a8a3beb", "Manila: A Labor Entrepot? 3", "Jeepney routes and services"],
["1f0187e7", "Manila: A Labor Entrepot? 2", "Jeepney routes"],
["e6669ccf", "Manila: A Labor Entrepot?", "Migration infrastructure"],
["675f0b2e", "Structures in UP Diliman", "Quezon City"],
["f0b68872", "Pantabangan-Carranglan Watershed 1999", "Land use"],
["1b9c542e", "Province of Nueva Ecija", "Cities and municipalities"],
["1517848a", "Batangas and Lake Taal", "Relief and roads"],
["25cc9bfd", "Barangay between Pasig and Pateros", "Barangay hall and covered court"],
["1c591e1d", "World Sea Level Anomaly on August 15, 2020", "In mm, with population"],
["4923a186", "Taal Volcano, distance rings", "Batangas"],
["b10c6cfb", "Critical Watersheds", "Cordillera Administrative Region"],
["f7c67d60", "Base map, Seaside Blvd. to PITX", "Manila Bay"],
["4062b9c6", "UP Diliman", "Quezon City"],
["c6f1a006", "Sibuyan: The Galapagos of Asia", "Elevation"],
["a2daf23e", "Sibuyan", "Contours, 12°23′8″N 122°33′41″E"]];
const fid=m=>String(ALL.indexOf(m)+1).padStart(2,"0");
// Map viewer, view switches and the scattered view.
{
const v=document.getElementById("viewer"),pic=v.querySelector("img"),cap=v.querySelector("p");let at=0,from=null;
// Study maps float over the page and step through Study only. Other maps open full screen.
let first=0,count=ALL.length;
const show=i=>{at=first+(i-first+count)%count;const m=ALL[at],t=document.querySelector(`[data-map="${at}"] img`);
 if(t)pic.style.setProperty("--r",t.getAttribute("width")/t.getAttribute("height"));pic.src="img/"+m[0]+".jpg";pic.alt=m[1];cap.textContent=fid(m)+"  "+m[1]+" / "+m[2]};
// Scattered view: each map keeps its own shape, gets a random size and drops into a free spot.
// Works in hundredths of the table's width, so it scales with the window.
const small=matchMedia("(max-width:640px)");
const strew=(r,seed=+(r.dataset.seed||.37))=>{r.dataset.seed=seed;const box=r.querySelector(".table");if(!box||r.dataset.view!="loose")return;
 let q=Math.floor(seed*2147483646)+1;const rnd=()=>(q=q*48271%2147483647)/2147483647;
 const phone=small.matches,top=new Array(101).fill(0),items=[...box.children].filter(x=>!x.hidden);let H=0;
 items.forEach(x=>{const i=x.querySelector("img"),two=i.src.includes("trains"),k=i.getAttribute("height")/i.getAttribute("width");
  const w=two?(phone?96:52):Math.min(phone?88:46,Math.max(phone?36:13,Math.sqrt((phone?2300:640)*(.35+1.5*rnd()**1.6)/k))),h=w*k,lap=!two&&rnd()<.5,cut=lap?w*(.15+rnd()*.2):0;let best;
  for(let c=0;c<30;c++){const X=rnd()*(100-w),Y=Math.max(...top.slice(Math.floor(X+cut),Math.ceil(X+w-cut)+1)),s=Y+rnd()*5;if(!best||s<best.s)best={X,Y,s}}
  const Y=Math.max(0,lap?best.Y-h*(.1+rnd()*.18):best.Y+rnd()*2.5),end=Y+h+(phone?8:2.6);
  for(let c=Math.floor(best.X);c<=Math.ceil(best.X+w)&&c<101;c++)top[c]=Math.max(top[c],end);
  H=Math.max(H,end);x.at=[best.X,Y,w]});
 box.style.aspectRatio="100/"+(H||1);
 items.forEach(x=>Object.assign(x.style,{left:x.at[0]+"%",top:x.at[1]/H*100+"%",width:x.at[2]+"%",zIndex:x.querySelector("[src*=trains]")?2:1}))};
// Calling card window: it floats over the page, which stays usable. Drag its top bar to move it. A press on either card brings the other one to the front.
const win=document.getElementById("card"),bar=win.querySelector(".bar"),icon=document.querySelector(".m-a .card");
let grip=null,opener=icon;
const shut=()=>{win.close();icon.setAttribute("aria-expanded","false")},sides=win.querySelectorAll(".two button");
const openCard=by=>{opener=by;win.querySelectorAll("[data-src]").forEach(i=>i.src=i.dataset.src);win.style.translate="";if(!win.open)win.show();icon.setAttribute("aria-expanded","true")};
icon.setAttribute("aria-expanded","false");
icon.addEventListener("click",e=>{if(e.metaKey||e.ctrlKey||e.shiftKey)return;e.preventDefault();win.open?shut():openCard(icon)});
document.querySelectorAll(".mini [data-side]").forEach(b=>b.addEventListener("click",()=>{sides.forEach((x,i)=>x.classList.toggle("front",i==(b.dataset.side=="jp")));openCard(b)}));
win.addEventListener("click",e=>{if(e.target.closest("[data-shut]")){shut();opener.focus();return}if(e.target.closest(".two button"))sides.forEach(b=>b.classList.toggle("front"))});
document.addEventListener("keydown",e=>{if(e.key=="Escape"&&win.open&&!v.open){shut();opener.focus()}});
bar.addEventListener("pointerdown",e=>{if(e.button||e.target.closest("button"))return;const [x,y]=((win.style.translate||"0 0")+" 0").split(" ").map(parseFloat),r=win.getBoundingClientRect();grip={dx:x-e.clientX,dy:y-e.clientY,l:x-r.left,t:y-r.top,w:r.width};bar.setPointerCapture(e.pointerId)});
bar.addEventListener("pointermove",e=>{if(!grip)return;const keep=(a,lo,hi)=>Math.min(hi,Math.max(lo,a));
 win.style.translate=keep(e.clientX+grip.dx,grip.l-grip.w+90,grip.l+innerWidth-90)+"px "+keep(e.clientY+grip.dy,grip.t,grip.t+innerHeight-44)+"px"});
for(const n of ["pointerup","pointercancel"])bar.addEventListener(n,()=>grip=null);
// Maps gallery: every row lines its pictures up by their tops or by their feet, picked at random on each visit. The row of the train map always goes by its top.
const table=document.querySelector("[data-part=maps] .g-a"),luck=ALL.map(()=>Math.random()<.5);let wide=0;
new ResizeObserver(()=>{if(!table.clientWidth||table.clientWidth==wide)return;wide=table.clientWidth;const shots=[...table.children],rows=new Map();
 shots.forEach(x=>x.classList.remove("foot"));shots.forEach(x=>rows.set(x.offsetTop,[...(rows.get(x.offsetTop)||[]),x]));
 [...rows.values()].forEach((row,i)=>{if(luck[i]&&!row.some(x=>x.classList.contains("wide")))row.forEach(x=>x.classList.add("foot"))})}).observe(table);
small.addEventListener("change",()=>document.querySelectorAll(".views").forEach(r=>strew(r)));
// With a mouse, scattered maps can be dragged. A drag must not open the viewer.
let drag=null,moved=false,layer=1;
document.addEventListener("pointerdown",e=>{moved=false;const x=e.target.closest(".table>div");if(!x||e.pointerType!="mouse"||e.button)return;drag={x,l:x.offsetLeft,t:x.offsetTop,a:e.clientX,b:e.clientY}});
document.addEventListener("pointermove",e=>{if(!drag)return;const dx=e.clientX-drag.a,dy=e.clientY-drag.b;if(!moved&&Math.hypot(dx,dy)<5)return;
 if(!moved){moved=true;drag.x.style.zIndex=++layer}const p=drag.x.parentNode;drag.x.style.left=(drag.l+dx)/p.clientWidth*100+"%";drag.x.style.top=(drag.t+dy)/p.clientHeight*100+"%"});
for(const n of ["pointerup","pointercancel"])document.addEventListener(n,()=>drag=null);
document.addEventListener("dragstart",e=>{if(e.target.closest(".table"))e.preventDefault()});
document.addEventListener("click",e=>{if(moved&&e.target.closest(".table")){e.preventDefault();e.stopPropagation()}moved=false},true);
const press=b=>b.parentNode.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",x==b));
document.addEventListener("click",e=>{
 const b=e.target.closest("[data-map]");if(b){e.preventDefault();from=b;const s=b.closest("[data-part=study]"),n=s?[...s.querySelectorAll("[data-map]")].map(x=>+x.dataset.map):[];
  first=s?Math.min(...n):0;count=s?Math.max(...n)-first+1:ALL.length;v.classList.toggle("float",!!s);show(+b.dataset.map);v.showModal();return}
 const g=e.target.closest(".view button");if(g){const r=g.closest(".views");r.dataset.view=g.dataset.view;press(g);strew(r)}
 const o=e.target.closest(".more");if(o){const x=o.getAttribute("aria-expanded")!="true",a=[...o.previousElementSibling.children].slice(5);a.forEach(d=>d.hidden=!x);o.setAttribute("aria-expanded",x);o.textContent=x?"Show fewer":"Show "+a.length+" more";o.scrollIntoView({block:"nearest"})}
 const n=e.target.closest(".again");if(n)strew(n.closest(".views"),Math.random());
});
v.addEventListener("click",e=>{const a=e.target.dataset.go;if(a=="prev")show(at-1);else if(a=="next")show(at+1);else if(a=="close"||e.target==v)v.close()});
v.addEventListener("keydown",e=>{if(e.key=="ArrowLeft")show(at-1);if(e.key=="ArrowRight")show(at+1)});
v.addEventListener("close",()=>from&&from.isConnected&&from.focus());
// The line under the name enters with one of six short animations, picked at random on every visit (never the last one again).
// A press on the line plays another. When an animation ends, the line is plain text again.
const line=document.querySelector(".roles");
if(line&&!matchMedia("(prefers-reduced-motion:reduce)").matches){
 const text=line.textContent,INK="#000",wait=ms=>new Promise(r=>setTimeout(r,ms));let last="",busy=false;
 try{last=localStorage.getItem("roles")||""}catch{}
 // The line can wrap, so it is cut into words that keep together, and the words into letters.
 const words=()=>{line.textContent="";return text.split(" ").map((t,i)=>{const x=document.createElement("span");x.textContent=t;line.append(i?" ":"",x);return x})};
 const letters=()=>words().flatMap(w=>{const t=[...w.textContent];w.textContent="";return t.map(c=>{const x=document.createElement("span");x.textContent=c;w.append(x);return x})});
 const run=(x,frames,o)=>x.animate(frames,{fill:"both",...o}).finished,ease="cubic-bezier(.7,0,.2,1)";
 const ways={
  async type(){const a=letters();a.forEach(x=>x.style.opacity=0);for(const x of a){x.style.opacity=1;x.classList.add("caret");await wait(x.nextSibling?26:60);x.classList.remove("caret")}a.at(-1).classList.add("caret");await wait(500)},
  async glitch(){words().forEach(x=>{x.dataset.text=x.textContent;x.className="glitch"});await wait(1100)},
  async decode(){const a=letters(),t=a.map(x=>x.textContent),w=a.map(x=>x.getBoundingClientRect().width),marks="/\\+-=<>#x:";a.forEach((x,i)=>{x.style.width=w[i]+"px"});
   for(let n=0;n<=a.length+6;n+=2){a.forEach((x,i)=>{x.textContent=i<n-6?t[i]:marks[Math.floor(Math.random()*marks.length)];x.style.opacity=i<n?1:0});await wait(46)}},
  async bar(){await Promise.all(words().map(async(x,i)=>{x.style.color="transparent";const b=document.createElement("i");x.append(b);await run(b,{transform:["scaleX(0)","scaleX(1)"]},{duration:260,delay:i*70,easing:ease});
   x.style.color="";b.style.transformOrigin="right";await run(b,{transform:["scaleX(1)","scaleX(0)"]},{duration:380,delay:160,easing:ease})}))},
  async stamp(){const a=words();a.forEach(x=>x.style.opacity=0);for(const x of a){Object.assign(x.style,{opacity:1,background:INK,color:"#fff"});await run(x,{transform:["scale(1.14)","none"]},{duration:120,easing:"ease-out"});await wait(120);Object.assign(x.style,{background:"",color:""})}},
  async hop(){await Promise.all(letters().map((x,i)=>run(x,[{transform:"translateY(-1.1em)",opacity:0,easing:"ease-in"},{transform:"none",opacity:1,offset:.5,easing:"ease-out"},{transform:"translateY(-.28em)",offset:.72,easing:"ease-in"},{transform:"none"}],{duration:520,delay:i*20})))}};
 const play=async()=>{if(busy)return;busy=true;const set=Object.keys(ways).filter(k=>k!=last);last=set[Math.floor(Math.random()*set.length)];line.dataset.way=last;
  try{localStorage.setItem("roles",last)}catch{}
  line.style.visibility="";try{await ways[last]()}finally{line.textContent=text;busy=false}};
 line.style.visibility="hidden";
 const seen=new IntersectionObserver(async e=>{if(!e.some(x=>x.isIntersecting))return;seen.disconnect();await Promise.race([document.fonts.ready,wait(1200)]);play()});seen.observe(line);
 line.addEventListener("click",play)}
// Opening cards: the card under the pointer comes to the front. The front is worked out from where the cards rest,
// so moving along the stack goes through them one by one. A press goes to that map in the Maps section.
const deck=document.querySelector(".stack");
if(deck){const cards=[...deck.children],lift=c=>{deck.classList.toggle("up",!!c);cards.forEach(x=>x.classList.toggle("on",x==c))};
 const under=e=>{const b=deck.getBoundingClientRect(),x=e.clientX-b.left,y=e.clientY-b.top;return cards.find(c=>x>=c.offsetLeft&&x<=c.offsetLeft+c.offsetWidth&&y>=c.offsetTop&&y<=c.offsetTop+c.offsetHeight)};
 deck.addEventListener("pointermove",e=>{if(e.pointerType=="mouse")lift(under(e))});deck.addEventListener("pointerleave",()=>lift());
 deck.addEventListener("focusin",e=>{if(e.target.matches(":focus-visible"))lift(e.target.closest("a"))});deck.addEventListener("focusout",()=>lift());
 deck.addEventListener("click",e=>{const c=e.target.closest("a");if(!c||e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();const t=document.querySelector(c.getAttribute("href")),r=t.closest(".views");
  if(r&&r.dataset.view!="gallery")r.querySelector(".view [data-view=gallery]").click();
  const calm=matchMedia("(prefers-reduced-motion:reduce)").matches;t.scrollIntoView({behavior:calm?"auto":"smooth",block:"start"});
  const k=t.matches("button")?t:t.querySelector("a");k.focus({preventScroll:true});
  if(!calm)t.animate([{opacity:1},{opacity:.25},{opacity:1}],{duration:900,delay:700})})}
}
