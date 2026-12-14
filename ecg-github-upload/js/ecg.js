const ADMIN_PASS="adminisnarmi"; // <- admin password
const PROVIDER="Narmi"; // <- game provider name shown on the site
const KEY="ecg_lab_results";
const TEST_IMG=id=>`images/test/${id}.png`; // your own test images: images/test/<ID>.png
const SECTIONS=[
{id:1,name:"Heart Block",icon:"💔",c:"#e0455f",bg:"#ffeef1",t:["SAB","ARR","AV1","AV2I","AV2II","CHB","RBBB","LBBB","LAFB","LPFB"]},
{id:2,name:"Electrolyte Abnormalities",icon:"⚡",c:"#0f9d94",bg:"#e0f6f3",t:["HYPERK","HYPOK","HYPERCA","HYPOCA","HYPERMG"]},
{id:3,name:"Chamber Enlargement",icon:"🫀",c:"#7c4ddb",bg:"#f0eaff",t:["LVH","RVH","RAE","LAE","BAE"]}];
const T={
SAB:{n:"SA Block",k:/sa block|sinoatrial|sinus exit/,m:"sa",h:"Sinus rhythm that suddenly drops one whole beat (P, QRS and T all missing). The pause is an exact multiple of the normal P–P gap."},
ARR:{n:"Sinus arrest",k:/arrest|pause/,m:"arrest",h:"The sinus node stops firing: a long flat pause with no P wave, and the pause is NOT a neat multiple of the normal P–P gap."},
AV1:{n:"First-Degree AV Block",k:/first|1st/,p:{pc:.03},h:"Every P is followed by a QRS, but the PR interval is long (over 0.20 s / 5 small boxes): a long flat shelf before each QRS."},
AV2II:{n:"Second-Degree AV Block – Mobitz Type II",k:/mobitz (type )?(ii|2)|type ii|type 2/,m:"drop",h:"PR interval is constant, then suddenly a P wave appears with no QRS after it (a dropped beat) without warning."},
AV2I:{n:"Second-Degree AV Block – Mobitz Type I",k:/mobitz|wenckebach|type i|second/,m:"wenck",h:"The PR interval gets longer with every beat until one P wave is not followed by a QRS, then the cycle repeats (Wenckebach)."},
CHB:{n:"Complete Heart Block",k:/complete|third|3rd|chb|dissociation/,m:"chb",p:{w:2},h:"P waves and wide, slow QRS complexes march independently (AV dissociation); the atria and ventricles are not connected."},
RBBB:{n:"RBBB (Right Bundle Branch Block)",k:/rbbb|right bundle/,p:{w:2.2,q:-3,r:26,r2:34,s:-12,ta:-9},h:"Wide QRS with an M-shaped 'rabbit ears' rSR' pattern, a wide terminal S and an inverted T wave."},
LBBB:{n:"LBBB (Left Bundle Branch Block)",k:/lbbb|left bundle/,p:{w:2.4,q:0,r:46,s:-6,ta:-14},h:"Very wide, broad R wave with no small initial Q, and the T wave points opposite to the QRS."},
LAFB:{n:"LAFB (Left Anterior Fascicular Block)",k:/lafb|anterior fasc/,p:{q:-6,r:10,s:-38,ta:6,w:1.1},h:"Left axis deviation: a tiny r followed by a deep S wave (rS pattern) with a normal-width QRS."},
LPFB:{n:"LPFB (Left Posterior Fascicular Block)",k:/lpfb|posterior fasc/,p:{q:-12,r:48,s:-3,ta:6},h:"Right axis deviation: small deep q then a tall R (qR pattern) with a normal-width QRS."},
HYPERK:{n:"Hyperkalemia",k:/hyperk|high pot/,p:{pa:2,pw:.05,r:36,w:1.4,ta:38,tc:.58,tw:.035},h:"Tall, narrow, tented (peaked) T waves with a flattened P wave and a widening QRS."},
HYPOK:{n:"Hypokalemia",k:/hypok|low pot/,p:{ta:3,u:9,st:-8},h:"Flat T wave, ST depression and a prominent U wave after the T."},
HYPERCA:{n:"Hypercalcemia",k:/hyperca|high calc/,p:{tc:.47,tw:.045},h:"Short QT interval: the T wave starts almost immediately after the QRS (no ST segment)."},
HYPOCA:{n:"Hypocalcemia",k:/hypoca|low calc/,p:{tc:.8,ta:10},h:"Long, flat ST segment that stretches the QT interval; the T wave comes late."},
HYPERMG:{n:"Hypermagnesemia",k:/magnes|hypermg/,p:{pc:.06,pw:.04,w:1.6,ta:6},h:"Prolonged PR interval, widened QRS and a low T wave."},
LVH:{n:"LVH (Left Ventricular Hypertrophy)",k:/lvh|left vent/,p:{r:64,s:-26,q:-6,st:-8,ta:-11,tc:.6},h:"Very tall R and deep S waves (high voltage) with ST depression and T inversion (strain)."},
RVH:{n:"RVH (Right Ventricular Hypertrophy)",k:/rvh|right vent/,p:{r:50,s:-3,q:-2,ta:-8,st:-5},h:"Dominant tall R wave with almost no S wave, plus right-sided strain (T inversion)."},
RAE:{n:"RAE (Right Atrial Enlargement)",k:/rae|right atri/,p:{hm:[[-.015,.018,34],[.04,.022,11]]},h:"Tall, peaked P wave (P pulmonale), taller than 2.5 mm."},
LAE:{n:"LAE (Left Atrial Enlargement)",k:/lae|left atri/,p:{hm:[[-.05,.024,15],[.048,.03,18]]},h:"Broad, notched (double-humped) P wave (P mitrale), wider than 0.12 s."},
BAE:{n:"BAE (Biatrial Enlargement)",k:/bae|biatrial/,p:{hm:[[-.052,.02,32],[.055,.034,21]]},h:"P wave that is both tall and broad with a notch: the features of RAE and LAE together."}};
const D={pa:8,pc:.15,pw:.035,q:-5,r:40,s:-10,w:1,st:0,ta:11,tc:.64,tw:.06,u:0,r2:0,pb:0};
const g=(x,c,w,a)=>a*Math.exp(-(((x-c)/w)**2)/2);
function beat(t,p){const c=.36,w=p.w;let y=p.hm&&p.pa?p.hm.reduce((s,[o,w,a])=>s+g(t,p.pc+o,w,a),0):g(t,p.pc,p.pw,p.pa);
y+=g(t,c-.03*w,.007*w,p.q)+g(t,c,.01*w,p.r)+g(t,c+.035*w,.01*w,p.r2)+g(t,c+.035*w+(p.r2?.03*w:0),.009*w,p.s);
return y+g(t,(c+p.tc)/2,.07,p.st)+g(t,p.tc,p.tw,p.ta)+g(t,p.tc+.1,.03,p.u)}
const PONLY={q:0,r:0,s:0,ta:0,st:0,r2:0,u:0};
const cache={};
function path(id){if(cache[id])return cache[id];const t=T[id],p={...D,...t.p},W=800,L=W/4.4;
const f=x=>{if(t.m=="chb"){let v=0;for(let k=0;k<12;k++)v+=g(x,k*.55*L+.1*L,.03*L,8);const q=(x-Math.floor(x/(1.3*L))*1.3*L)/L;return q<1?v+beat(q,{...p,pa:0}):v}
if(t.m=="arrest"&&x>=3*L)x=x<3.65*L?2.5*L:x-.65*L;const i=Math.floor(x/L),tt=x/L-i;
if(t.m=="sa"||t.m=="arrest")return i==2?0:beat(tt,p);
if(t.m=="drop")return i==2?beat(tt,{...p,...PONLY}):beat(tt,p);
if(t.m=="wenck"){const a=[.17,.1,.03,null][i%4];return a==null?beat(tt,{...p,...PONLY,pc:.15}):beat(tt,{...p,pc:a})}
return beat(tt,p)};
let d="";for(let x=0;x<=W;x+=2)d+=(x?"L":"M")+x+" "+Math.max(4,Math.min(116,78-f(x)*.9)).toFixed(1);return cache[id]=d}
const GR='<defs><pattern id="g" width="10" height="10" patternUnits="userSpaceOnUse"><path d="M10 0H0V10" fill="none" stroke="#f8c9d0" stroke-width=".6"/></pattern><pattern id="G" width="50" height="50" patternUnits="userSpaceOnUse"><path d="M50 0H0V50" fill="none" stroke="#f19aa8"/></pattern></defs><rect width="800" height="120" fill="#fffafa"/><rect width="800" height="120" fill="url(#g)"/><rect width="800" height="120" fill="url(#G)"/>';
const ticks=id=>T[id].m=="sa"||T[id].m=="arrest"?[0,1,2,3,4].map(k=>`<path d="M${((k+.15)*800/4.4).toFixed(1)} 94v14" stroke="#2563eb" stroke-width="2.5"/>`).join(""):"";
function svg(id,i=0,n=1){const w=800/n;return `<svg viewBox="${i*w} 0 ${w} 120">${GR}<path d="${path(id)}" fill="none" stroke="#0b4d3a" stroke-width="2.2" stroke-linejoin="round"/>${ticks(id)}</svg>`}
const load=()=>JSON.parse(localStorage.getItem(KEY)||"[]");
function save(r){const a=load(),i=a.findIndex(x=>x.id==r.id);i<0?a.push(r):a[i]=r;localStorage.setItem(KEY,JSON.stringify(a));if(typeof cloudSave==="function")cloudSave(r)}
