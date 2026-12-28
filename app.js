{
const $=(s,e=document)=>e.querySelector(s), esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const BLOB={},I=p=>BLOB[p]||(READY?p:BLANK),BLANK='data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==';let READY=false;
const app=$('#app'), KEY='h24builder1', wait=ms=>new Promise(r=>setTimeout(r,ms));
const fresh=()=>({club:'',lang:'de',v:3,step:'club',teams:[],teamsOwn:'',size:'',when:'',base:'',brand:'',wish:'',off:[],token:'',email:'',noMail:0,designs:[],q:{d:'',n:0},list:false,sid:Date.now().toString(36)+Math.random().toString(36).slice(2,7),ev:[],name:'',view:'hello',logos:{},crest:'',ownName:'',ownColor:'',pieces:[],active:null,msgs:[],players:[],pv:0,ideas:null,wishes:[],all:null});
let st=fresh(), cfg={prices:{...PRICES0},tiers:TIERS0.map(t=>({...t})),offer:{}}, undo=[], sel=null, add=null, busy=false, live='', sample=null, db=null, aiReady=null, canSee=false;
const H=window.claude?.h24;
const own8=x=>{if(Number.isInteger(x?.left))st.q={d:today8(),n:Math.max(0,MAX-x.left)}};
const stopped=e=>{if(Number.isInteger(e?.left))own8(e);else st.q.n=Math.max(0,st.q.n-1);const c=e?.code;return c==='rest'?null:c==='day'||c==='month'||c==='off'||c==='talk'?Z().rest.all:c==='long'?Z().rest.long:c==='busy'||c==='slow'?T().busy:c==='images'||c==='picture'?Z().rest.pic:T().fail};
const forEyes=async src=>{const i=new Image();i.src=src;await i.decode();const c=document.createElement('canvas');c.width=i.naturalWidth+40;c.height=i.naturalHeight+40;const x=c.getContext('2d');x.fillStyle='#8d99a3';x.fillRect(0,0,c.width,c.height);x.drawImage(i,20,20);return new Promise(r=>c.toBlob(r,'image/png'))};
try{const s=JSON.parse(localStorage.getItem(KEY));if(s?.v===3&&(CLUBS[s.club]||s.club==='own'||!s.club))st={...fresh(),...s};else if(s?.lang)st.lang=s.lang}catch{}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(st))}catch{}keep();profile()};
const did=o=>{st.ev.push({t:Date.now(),...o});if(st.ev.length>300)st.ev.shift()};
const record=()=>JSON.parse(JSON.stringify({club:st.club,lang:st.lang,name:st.name,teams:who(),base:st.base,brand:st.otherBrand||st.brand,size:st.size,when:st.when,asked:st.q.n,saved:!!st.token,view:st.view,msgs:st.msgs.slice(-200).filter(m=>!(H&&m.list)).map(({r,text,t})=>({r,text,t:t||0})),wishes:st.wishes,pieces:st.pieces,players:st.players,ev:st.ev,own:st.ownName,logos:Object.entries(st.logos).map(([k,l])=>({key:k,name:l.name,crest:st.crest===k}))}));
let kept='',keepT,keeping=false;function keep(now){clearTimeout(keepT);keepT=setTimeout(async()=>{if(keeping)return keep();if(!db||busy||!(st.msgs.length||st.pieces.length))return;const body=record(),j=JSON.stringify(body);if(j===kept)return;keeping=true;try{await db.doc('sessions/'+st.sid).set({...body,at:new Date().toISOString()});kept=j}catch(e){console.warn('keep',e?.code||e)}keeping=false},now?0:2500)}
const logo=k=>LOGOS[k]||st.logos[k], logoSrc=k=>st.logos[k]?.src||I('img/sponsor/'+LOGOS[k].file), crestSrc=c=>c.src||I('img/crest/'+c.crest);
const own=()=>{const c=st.ownColor||'#14304f';return{name:st.ownName||T().yours,town:'',crest:null,color:c,ink:lab(c)[0]>62?'#14181f':'#fff',sponsors:[],own:1}};
const sponsorsNow=()=>[...club().sponsors.filter(k=>!st.off.includes(k)),...Object.keys(st.logos).filter(k=>k!==st.crest&&!st.logos[k].photo)];
const T=()=>S[st.lang], L=o=>o?.[st.lang]??o?.da, club=()=>{const b=CLUBS[st.club]||own(),u=st.logos[st.crest];return u?{...b,crest:st.crest,src:u.src,main:u.main,box:u.box,line:u.line,tiny:0}:b}, kr=n=>n.toLocaleString('da-DK',{minimumFractionDigits:n%1?2:0,maximumFractionDigits:2})+' kr';
const kit=()=>{if(!st.all||st.pieces.length<2)return null;const a=st.pieces.filter(p=>st.all.includes(p.id));return a.length>1?a:st.pieces},G=id=>GARMENTS[id], P=id=>st.pieces.find(p=>p.id===id), act=()=>P(st.active)||st.pieces[0];

const TONE={white:'#ffffff',black:'#111111',red:'#d0112b',yellow:'#ffd800',navy:'#1b2a52',green:'#0f6b4a',royal:'#1652b4',grey:'#b9bdc3',gold:'#b8924a'};
const lab=h=>{const c=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255).map(v=>v>.04045?((v+.055)/1.055)**2.4:v/12.92);const f=t=>t>.008856?Math.cbrt(t):7.787*t+16/116;const x=f((.4124*c[0]+.3576*c[1]+.1805*c[2])/.9505),y=f(.2126*c[0]+.7152*c[1]+.0722*c[2]),z=f((.0193*c[0]+.1192*c[1]+.9505*c[2])/1.089);return[116*y-16,500*(x-y),200*(y-z)]};
const dist=(a,b)=>{const p=lab(a),q=lab(b);return Math.hypot(...p.map((v,i)=>v-q[i]))};
const clash=(a,b)=>dist(a,b)<45||Math.abs(lab(a)[0]-lab(b)[0])<22;
const bg=p=>PHOTO[`${G(p.id).img}-${p.color}-f`].c, best=b=>lab(b)[0]>62?'black':'white';
const asset=(pr)=>{const c=club();if(pr.what==='crest')return c.crest?{...c,src:crestSrc(c)}:null;if(pr.what==='sponsor'&&logo(pr.value))return{...logo(pr.value),src:logoSrc(pr.value)};return null};
function look(pr,b){ // -> {src?,color?,fixed?}
 const a=asset(pr), t=pr.tone||'auto';
 if(!a){const auto=TONE[best(b)],w=TONE[t];const bad=!!w&&!pr.sure&&clash(w,b);return{color:!w||bad?auto:w,fixed:bad}}
 const mains=[a.main].flat(), hit=!pr.sure&&!a.box&&!a.edge&&mains.some(m=>clash(m,b));
 if(TONE[t]&&a.line){return!pr.sure&&clash(TONE[t],b)?{src:a.src,color:TONE[best(b)],fixed:true}:{src:a.src,color:TONE[t]}}
 if(hit)return{src:a.src,color:TONE[best(b)],fixed:true};
 if(a.line&&a===a&&pr.what==='crest'&&a.main!=='#000000')return{src:a.src,color:mains[0]};
 return{src:a.src};
}
const shown=p=>p.prints.map(x=>{const k=look(x,bg(p));return k.fixed?{...x,tone:k.color===TONE.white?'white':'black'}:x}),inView=()=>st.pieces.map(p=>({...p,prints:shown(p)}));
const label=pr=>pr.what==='crest'?T().crest:pr.what==='sponsor'?(logo(pr.value)?(logo(pr.value).name||T().theLogo):pr.value):pr.what==='name'?T().name:pr.what==='number'?T().number:pr.value;
const words=pr=>{const pl=st.players[st.pv];return pr.what==='name'?(pl?.name||'JENSEN').split(' ').slice(-1)[0].toUpperCase():pr.what==='number'?String(pl?.number||'10'):pr.what==='crest'?club().name:String(pr.value||'')};

const Z=()=>T().start, who=()=>[...st.teams.map(i=>Z().o.teams[i]),st.teamsOwn].filter(Boolean).join(', ');
const firstPiece=()=>{const t=st.teams;return st.brand==='Osaka'?'osaka':t.length&&t.every(i=>i===2||i===3)?'luzernjr':t.length&&t.every(i=>i===1)?'sofia':'luzern'};

const sizeOf=(p,id)=>{const o=p.sizes?.[id];if(o!=null)return o;const same=st.pieces.filter(x=>kind(x.id)===kind(id));if(same.some(x=>p.sizes?.[x.id]&&p.sizes[x.id]!=='-'))return'-';if(p.piece&&same.some(x=>x.id===p.piece))return p.piece===id?p.size:'-';return same[0]?.id===id?p.size:'-'};
const setSize=(p,id,v)=>{p.sizes={...p.sizes,[id]:v};if(v!=='-')for(const x of st.pieces)if(x.id!==id&&kind(x.id)===kind(id)&&p.sizes[x.id]==null)p.sizes[x.id]='-'};
const gets=p=>st.pieces.filter(x=>sizeOf(p,x.id)!=='-');
const dupes=()=>{const m={};st.players.forEach(p=>{if(p.number)for(const x of gets(p))if(kind(x.id)==='top')m[x.id+p.number]=(m[x.id+p.number]||0)+1});return p=>p.number&&gets(p).some(x=>m[x.id+p.number]>1)};
const gaps=()=>{const w=new Set(st.pieces.flatMap(p=>p.prints.map(x=>x.what)));return st.players.reduce((n,p)=>n+(!p.name&&w.has('name'))+(!p.number&&w.has('number'))+gets(p).filter(x=>!sizeOf(p,x.id)).length,0)};
const totals=()=>{const n=st.pieces.reduce((s,p)=>s+count(p),0),sub=st.pieces.reduce((s,p)=>s+count(p)*each(p),0),d=pct(n);return{n,sub,d,tot:sub*(1-d/100)}};

const shirts=()=>{const t=st.pieces.filter(x=>G(x.id).spots.number),m=t.filter(x=>G(x.id).cut!=='hoodie');return m.length?m:t};
function dress(){const on=[];for(const x of shirts())for(const w of['name','number']){const want=st.players.some(p=>p[w]&&gets(p).includes(x)),has=x.prints.some(q=>q.what===w);if(want&&!has&&!x.off?.[w]&&!x.prints.some(q=>q.spot===w)){x.prints.push({what:w,value:'',spot:w,tone:'auto',size:'m',auto:1});on.push(x)}else if(!want)x.prints=x.prints.filter(q=>!(q.what===w&&q.auto))}
 if(on.length)note([Z().list.on([...new Set(on)].map(x=>L(G(x.id))+' '+G(x.id).model).join(', '))],1);return on.length}
function wear(n){st.pv=n;const p=st.players[n],w=p?gets(p).filter(x=>shirts().includes(x)):[];if(w.length&&!w.includes(act())){st.active=w[0].id;sel=add=null}const d=dress();repaint(true);if(d&&!busy&&$('.log')){const t=document.createElement('template');t.innerHTML=chat();$('.log').innerHTML=t.content.querySelector('.log').innerHTML;$('.log').scrollTop=1e6}return d}

const MAX=100,WARN=80,today8=()=>new Date().toLocaleDateString('sv',{timeZone:'Europe/Copenhagen'});
const asked=()=>st.q.d===today8()?st.q.n:0, spent=()=>asked()>=MAX, spend=()=>{st.q={d:today8(),n:asked()+1}};

const unit=pr=>+cfg.prices[pr.what==='crest'||pr.what==='sponsor'?'logo':pr.what]||0;
const each=p=>G(p.id).price+p.prints.reduce((s,x)=>s+unit(x),0);
const said=()=>+((/^(?:ca\.? ?)?(\d{1,3})(?: \p{L}+)?$/u.exec(st.size||'')||[])[1]||0); // the number of people named at the start counts until there is a list
const count=p=>p.qty??(st.players.length?st.players.filter(r=>sizeOf(r,p.id)!=='-').length:said());
const auto=n=>cfg.tiers.filter(t=>n>=t.from).reduce((m,t)=>Math.max(m,+t.pct),0);
const pct=n=>Number.isFinite(cfg.offer.pct)?cfg.offer.pct:auto(n);

const snap=()=>{undo.push(JSON.stringify([st.pieces,st.players,st.active]));if(undo.length>40)undo.shift()};
function put(p,pr,notes){
 const g=G(p.id);let s=g.spots[pr.spot];if(!s){pr.spot=Object.keys(g.spots).find(k=>!g.spots[k].brand&&!p.prints.some(x=>x.spot===k))||Object.keys(g.spots).find(k=>!g.spots[k].brand);s=g.spots[pr.spot]}
 if(s.brand){const free=['chest','arm_left','arm_right','belly','leg_left','leg_back','waist_back'].find(k=>g.spots[k]&&!p.prints.some(x=>x.spot===k));
  if(!free){notes.push(T().brandfull(g.brand));return false}
  pr.spot=free;notes.push(T().brandspot(g.brand,L(SPOTS[free])))}
 pr.size=['s','m','l'].includes(pr.size)?pr.size:'m';if(p.off)delete p.off[pr.what];
 if(p.prints.some(x=>x.sure&&x.what===pr.what&&x.value===pr.value&&x.tone===pr.tone))pr.sure=1; // bigger or elsewhere: what they insisted on stays
 p.prints=p.prints.filter(x=>x.spot!==pr.spot);p.prints.push(pr);
 const k=look(pr,bg(p));if(k.fixed)notes.push(T().clash(pr.what==='name'||pr.what==='number'||pr.what==='text'?words(pr):label(pr),L(COLORS[p.color]),k.color===TONE.white?T().white:T().black));
 if(pr.what==='sponsor'&&!logo(pr.value)){if(!H)notes.push(T().temp(pr.value));else if(!busy)notes.push(Z().hunt.name(pr.value))}if(pr.what==='crest'&&!club().crest)notes.push(T().nocrest);
 return true;
}
function piece(id,color,notes){
 const g=G(id);if(!g)return null;let p=P(id);
 if(color&&!g.colors.includes(color)){notes.push(T().nocolor(`${L(g)} ${g.model}`,L(COLORS[color])||color,g.colors.map(c=>L(COLORS[c])).join(', ')));color=null}
 if(!p){p={id,color:color||g.colors[0],prints:[],qty:null};st.pieces.push(p)}
 else if(color&&color!==p.color){p.color=color;const b=bg(p);p.prints.forEach(x=>{delete x.sure;const k=look(x,b);if(k.fixed)notes.push(T().clash(['name','number','text'].includes(x.what)?words(x):label(x),L(COLORS[color]),k.color===TONE.white?T().white:T().black))})}
 return p;
}
const logoKey=v=>{const n=x=>x.toLowerCase().replace(/[^\p{L}\d]/gu,''),q=n(v);return logo(v)?v:q.length<2?v:[...new Set([...Object.keys(st.logos).reverse(),...club().sponsors,...Object.keys(LOGOS)])].find(k=>{const m=n(logo(k)?.name||'');return q.length<3?m===q:m.startsWith(q)})||v};
function clean(a){return{what:['crest','sponsor','text','name','number'].includes(a.what)?a.what:'text',value:a.value==null?'':a.what==='sponsor'?logoKey(String(a.value).slice(0,40)):String(a.value).slice(0,40),spot:String(a.spot||''),tone:a.tone||'auto',size:a.size,...(a.sure===true?{sure:1}:{})}}
function run(actions,on=st.active){
 const notes=[];let choices=null;snap();const moved=st.active!==on,was0=st.active,hit=new Set();let front='';
 const at=id=>{const p=P(id)||(!G(id)&&(P(on)||act()));if(p)hit.add(p.id);return p||(G(id)?(hit.add(id),piece(id,null,notes)):null)};
 for(const a of Array.isArray(actions)?actions:[]){try{
  for(const k of['piece','id','from'])if(a?.[k]==='open')a[k]=P(on)?on:act()?.id||firstPiece();
  if(a.do==='piece'){const had=P(a.id),p=piece(a.id,a.color,notes);if(p){if(had)hit.add(p.id);else front=p.id}}
  else if(a.do==='swap'){const o=P(a.from);if(o&&G(a.to)){const was=o.prints;st.pieces=st.pieces.filter(x=>x!==o);const p=piece(a.to,a.color||(G(a.to).colors.includes(o.color)?o.color:null),notes);p.qty=o.qty;p.off={...p.off,...o.off};was.forEach(x=>put(p,{...x,sure:p.color===o.color?x.sure:undefined},notes));st.players.forEach(r=>{if(r.piece===a.from)r.piece=a.to;if(r.sizes?.[a.from]!=null){r.sizes[a.to]=r.sizes[a.from];delete r.sizes[a.from]}});if(on===a.from)on=p.id;front=p.id}}
  else if(a.do==='drop'){st.pieces=st.pieces.filter(p=>p.id!==a.id);if(st.active===a.id)st.active=st.pieces[0]?.id||null}
  else if(a.do==='print'){for(const p of a.piece==='all'?st.pieces:[at(a.piece)].filter(Boolean)){const c=clean(a);if(a.piece==='all')hit.add(p.id);if(a.piece==='all'&&!G(p.id).spots[c.spot])continue;put(p,c,notes)}}
  else if(a.do==='unprint'){const p=G(a.piece)?P(a.piece):P(on)||act();if(p)hit.add(p.id),keepOff(p,a.spot),p.prints=p.prints.filter(x=>x.spot!==a.spot)}
  else if(a.do==='show'){if(P(a.piece))front=a.piece,st.all=null}
  else if(a.do==='all'){st.all=(Array.isArray(a.pieces)?a.pieces:[]).filter(k=>P(k));sel=add=null}
  else if(a.do==='players'){st.players=(a.rows||[]).slice(0,200).map(r=>({name:String(r.name||''),number:String(r.number||''),size:String(r.size||''),piece:G(r.piece)?r.piece:''}));st.pv=0;if(st.players.length)st.list=true;st.pieces.forEach(p=>p.qty=null);dress()}
  else if(a.do==='list')st.list=true;
  else if(a.do==='qty'){const p=P(a.piece);if(p)p.qty=Math.max(0,Math.round(+a.n)||0)}
  else if(a.do==='ideas')st.ideas=(a.items||[]).slice(0,3).map(i=>({title:String(i.title||''),why:String(i.why||''),pieces:(i.pieces||[]).filter(p=>G(p.id)).slice(0,3)}));
  else if(a.do==='logo'&&a.key==='club'){st.crest=''}
  else if(a.do==='logo'&&a.as==='photo'){if(st.logos[a.key])st.logos[a.key].photo=1;if(st.crest===a.key)st.crest=''}
  else if(a.do==='logo'){const l=st.logos[a.key];if(l){if(a.name)l.name=String(a.name).slice(0,40);if(a.as==='crest')setCrest(a.key);else if(a.as==='sponsor'){if(st.crest===a.key)st.crest='';fill(a.key)}}}
  else if(a.do==='club'&&!CLUBS[st.club]){if(a.name)st.ownName=String(a.name).slice(0,50);if(/^#[0-9a-f]{6}$/i.test(a.color||''))st.ownColor=a.color}
  else if(a.do==='choices')choices=(a.options||[]).slice(0,4).map(String);
  else if(a.do==='wish')notes.push(...wish(a.text,on));
  else if(a.do==='proposal')st.view='proposal';
 }catch(e){console.warn('action',a,e)}}
 if(st.list&&!st.pieces.length)piece(firstPiece(),null,notes);
 st.active=moved&&P(was0)?was0:front||(hit.size&&!hit.has(on)?[...hit][0]:on);
 if(front&&st.all?.length)st.all.push(front);
 if(!act())st.active=null;else if(!P(st.active))st.active=st.pieces[0].id;
 return{notes:[...new Set(notes)],choices};
}
const wish=(text,on)=>{const t=String(text||'').replace(/\s+/g,' ').trim().slice(0,300);if(!t||st.wishes.length>=100||st.wishes.some(w=>w.text===t))return[];st.wishes.push({t:Date.now(),text:t,on:on||'',said:[...st.msgs].reverse().find(m=>m.r==='u')?.text.slice(0,500)||''});return[T().noted(t)]};
const promised=(t,acts,text,on)=>TESTING&&/Claude/.test(t)&&/weiter|notier|sende|videre|noter|pass|forward/i.test(t)&&!(Array.isArray(acts)&&acts.some(a=>a?.do==='wish'&&a.text))?wish(text,on):[];
const say=(r,text,x={})=>{st.msgs.push({r,text,t:Date.now(),...x})};
const note=(ns,hand)=>{if(hand)while(st.msgs.at(-1)?.hand)st.msgs.pop();ns.forEach(n=>say('n',n,hand?{hand:1}:{}))};

const keepOff=(p,spot)=>{const w=p.prints.find(x=>x.spot===spot)?.what;if(w==='name'||w==='number')p.off={...p.off,[w]:1}};

const setCrest=k=>{st.crest=k;const l=st.logos[k],c=(l.colors||[]).find(h=>{const[x,a,b]=lab(h);return Math.hypot(a,b)>22&&x<80});if(!CLUBS[st.club]&&c&&!st.ownColor)st.ownColor=c};
const fill=k=>{const n=x=>String(x).toLowerCase().replace(/[^\p{L}\d]/gu,''),m=n(logo(k).name);let hit=0;if(m.length>1)for(const p of st.pieces)for(const x of p.prints)if(x.what==='sponsor'&&!logo(x.value)){const q=n(x.value);if(q===m||(q.length>3&&m.startsWith(q))||(m.length>3&&q.startsWith(m))){x.value=k;hit++}}return hit};
async function bring(files,spot,own,photo){
 const got=[],n=[];
 for(const f of [...files].slice(0,6)){if(/pdf|postscript|illustrator/.test(f.type)||/\.(pdf|ai|eps|cdr)$/i.test(f.name)){n.push(T().upPdf(f.name));continue}
  if(f.size>12e6){n.push(T().upBad(f.name));continue}
  try{const t=/\.svg$/i.test(f.name)?'image/svg+xml':f.type,l=await Logo.prepare(new Blob([f],{type:t}));const k='up'+(Object.keys(st.logos).length+1);st.logos[k]={...l,name:Logo.name(f.name)};got.push(k);if(l.small)n.push(T().upSmall(st.logos[k].name||T().theLogo));did({upload:k,name:f.name})}catch(e){console.warn('upload',e);n.push(T().upBad(f.name))}}
 if(!got.length){note(n);if(st.view==='welcome'&&n.length)st.view='studio';if(st.view==='hello'&&n.length)st.oops=n[0];return draw()}
 if(own){setCrest(got[0]);note(n);return draw()}
 if(spot){snap();const p=act();for(const k of got){fill(k);put(p,{what:'sponsor',value:k,spot,tone:'auto',size:'m'},n)}note(n);return draw()}
 if(st.view==='hello'||st.view==='home'){if(st.club){if(!club().crest||own)setCrest(got[0])}else{st.club='own';setCrest(got[0]);step()}return draw()}
 if(busy||spent()){note([...n,T().upLater]);return draw()}
 if(photo)return ask(Z().photoSay,got);
 note(n);ask(T().upSay(got.map(k=>st.logos[k].name).filter(Boolean),got.length),got);
}

const design=()=>({n:st.players.length,p:st.pieces.map(p=>({id:p.id,color:p.color,qty:p.qty??null,x:p.prints.map(x=>({spot:x.spot,k:x.what+':'+(x.value||''),n:x.what==='sponsor'?'logo '+(logo(x.value)?.name||x.value):x.what==='text'?`text "${x.value}"`:x.what,tone:x.tone||'auto',size:x.size||'m'}))}))});
function changed(a,z){if(!a)return[];const o=[];
 for(const p of a.p)if(!z.p.some(q=>q.id===p.id))o.push(`${p.id} removed`);
 for(const q of z.p){const p=a.p.find(x=>x.id===q.id);if(!p){o.push(`${q.id} added in ${q.color}`);continue}
  if(p.color!==q.color)o.push(`${q.id}: colour is now ${q.color}, no longer ${p.color}`);if(p.qty!==q.qty)o.push(`${q.id}: number of pieces is now ${q.qty??'open'}`);
  const left=p.x.filter(x=>!q.x.some(y=>y.k===x.k&&y.spot===x.spot));
  for(const y of q.x){const x=p.x.find(x=>x.k===y.k&&x.spot===y.spot),i=x?-1:left.findIndex(x=>x.k===y.k),m=x||left.splice(i,i<0?0:1)[0];
   if(!m){o.push(`${q.id}: ${y.n} added at ${y.spot}`);continue}if(!x)o.push(`${q.id}: ${y.n} moved from ${m.spot} to ${y.spot}`);if(m.tone!==y.tone)o.push(`${q.id}: ${y.n} is now in tone ${y.tone}`);if(m.size!==y.size)o.push(`${q.id}: ${y.n} is now size ${y.size}`)}
  for(const x of left)o.push(`${q.id}: ${x.n} removed from ${x.spot}`)}
 if(a.n!==z.n)o.push(`player list: ${z.n} players now, ${a.n} before`);return o.slice(0,20).map(x=>x.replace(/\s+/g,' ').slice(0,160))}

function parse(full){const i=full.search(/\n?\s*###/);if(i<0)return[full.trim(),null];const t=full.slice(0,i).trim(),j=full.slice(i).replace(/^\s*###\s*/,'').replace(/```(json)?/g,'');const a=j.indexOf('['),b=j.lastIndexOf(']');try{return[t,JSON.parse(j.slice(a,b+1))]}catch{return[t,null]}}
const showLive=t=>{const e=$('#live');if(e){const drawing=/###/.test(t);e.textContent=(drawing?parse(t)[0]:t.replace(/\n?#+\s*$/,''))||'';$('#wait').textContent=drawing?T().drawing:T().think;$('#wait').hidden=!drawing&&!!e.textContent;const l=$('.log');l.scrollTop=1e6}};
async function hunt(a){const as=['crest','sponsors'].includes(a.as)?a.as:'sponsor',name=String(a.name||'').slice(0,40),url=String(a.url||'').slice(0,200),site=url.replace(/^https?:\/\/(www\.)?/i,'').split('/')[0],sid=st.sid;let n=0;
 try{for(const x of(await H.logo({url,name,as})).items){try{const l=await Logo.prepare(new Blob([Uint8Array.from(atob(x.data),c=>c.charCodeAt(0))],{type:x.type}));if(st.sid!==sid)return;const k='up'+(Math.max(0,...Object.keys(st.logos).map(q=>+q.slice(2)||0))+1);st.logos[k]={...l,name:String(as==='sponsors'?x.name||site:name||x.name||site).slice(0,40),site};if(as==='crest')setCrest(k);else fill(k);n++;if(as!=='sponsors')break}catch(e){console.warn('logo',e)}}}catch(e){console.warn('hunt',e?.code||e)}
 if(st.sid!==sid)return;const h=Z().hunt;did({hunt:site,got:n});say('n',!n?h.none(site):as==='sponsors'?h.many(n,site):h.got(name||site,site));if(!busy)draw();else save()}
async function ask(text,logos){
 text=text.trim();if(!text||busy)return;hush();
 const rows=!logos&&Team.isList(text);if(rows){say('u',text,{list:1});if(st.view!=='proposal')st.view='studio';takeRows(rows);const g=gaps();say('a',Z().list.got(rows.length)+(g?' '+Z().list.gaps(g):''),{choices:null});return draw()}
 if(spent()){if(st.view==='welcome')st.view='studio';if(!st.pieces.length){piece(firstPiece(),null,[]);st.active=st.pieces[0].id}if(st.msgs.at(-1)?.text!==Z().rest.now)say('n',Z().rest.now);return draw()}
 const on=st.view==='proposal'||kit()?'':act()?.id||'',hand=[...(st.missed||[]),...changed(st.seen,design())].slice(-20),pr=on&&sel&&act().prints.find(p=>p.spot===sel),picked=pr?`${label(pr)} at ${sel}`:'';st.seen=design();st.missed=[];const heard=()=>{st.missed=changed(st.seen,design())};say('u',text,{...(logos?{logos}:{}),...(on?{on}:{}),...(hand.length?{hand}:{}),...(picked?{picked}:{})});st.view=st.view==='proposal'?'proposal':'studio';busy=true;live='';sel=add=null;draw();
 await aiReady;
 if(!sample){busy=false;say('n',T().noai);(logos||[]).forEach(k=>{if(!CLUBS[st.club]&&!st.crest)setCrest(k)});if(!st.pieces.length){piece(firstPiece(),null,[]);st.active=st.pieces[0].id}return draw()}
 spend();
 const h=[];for(const m of st.msgs.slice(-24)){const role=m.r==='a'?'assistant':'user';let c=m.r==='n'?`(The page changed this by itself: ${m.text})`:m.r==='a'?(m.raw||m.text):m.logos?`${m.text}\n(Uploaded just now: ${m.logos.map(k=>`key ${k}, file name "${st.logos[k]?.name||'says nothing'}"`).join('; ')}. ${canSee?'The picture is attached. Look at it.':'You cannot see the picture; go by the name.'})`:m.text;if(m.picked)c=`(Selected with a click: ${m.picked})\n${c}`;if(m.on)c=`(Open on the screen: ${m.on})\n${c}`;if(m.hand?.length&&m.r==='u')c=`(Changed on the page by hand since your last answer: ${m.hand.join('; ')})\n${c}`;if(h.length&&h[h.length-1].role===role)h[h.length-1].content+='\n'+c;else h.push({role,content:c})}
 if(h[0].role==='assistant')h.unshift({role:'user',content:'(The person has just arrived.)'});
 let screen='';const told=selmaPrompt({...st,pieces:inView(),open:on,who:who()},cfg.prices,{...club(),sponsors:sponsorsNow().filter(k=>!st.logos[k])},logo).replace(/NOW ON THE SCREEN\n[\s\S]*?\n\n(?=HOW YOU ACT\n)/,x=>{screen=x;return''});
 h.at(-1).content=`(Written by the page, not by the person)\n${screen}(End of what the page wrote)\n${h.at(-1).content}`;
 h[0].content=told+'\n\n=== THE CONVERSATION ===\n'+h[0].content;
 try{
  if(H){const r=await H.talk({st:{...st,pieces:inView(),open:on,who:who()},text,pics:logos?await Promise.all(logos.map(k=>forEyes(st.logos[k].src))):[],logos,onText:t=>{live=t;showLive(t)}});own8(r);heard();const[t,acts]=parse(r.text),x=acts?run(acts,on||undefined):{notes:[]};x.notes.push(...promised(t,acts,text,on));say('a',t||'…',{raw:1,choices:x.choices});note(x.notes);st.seen=design();for(const a of(Array.isArray(acts)?acts:[]).filter(a=>a?.do==='fetch').slice(0,3))hunt(a);
  }else{const pics=logos&&canSee?await Promise.all(logos.map(k=>forEyes(st.logos[k].src))):null;const r=await sample(h,{cache:false,...(pics?{images:pics}:{}),modelTier:'default',onText:({text:t})=>{live=t;showLive(t)}});
  heard();const [t,acts]=parse(r.text);const x=acts?run(acts,on||undefined):{notes:[]};x.notes.push(...promised(t,acts,text,on));say('a',t||'…',{raw:r.text,choices:x.choices});note(x.notes);st.seen=design()}
 }catch(e){console.warn(e);if(live&&e?.code!=='refused'&&parse(live)[0])say('a',parse(live)[0]);if(H){const w=stopped(e);if(w)say('n',w)}else say('n',e?.code==='rate_limited'?T().busy:e?.code==='not_granted'?T().noai:T().fail)}
 if(asked()>=WARN&&!spent()&&st.warned!==today8()&&(st.warned=today8()))say('n',Z().rest.soon(MAX-WARN));if(spent())say('n',Z().rest.now);
 busy=false;live='';draw();keep(1);
}

let ctx;const tw=(s,w)=>{ctx??=document.createElement('canvas').getContext('2d');ctx.font=`${w} 100px Archivo`;return Math.max(30,ctx.measureText(s).width)};
function art(pr,b){const k=look(pr,b);if(k.src)return k.color?`<span class="mk" style="background:${esc(k.color)};--m:url('${k.src}')"></span>`:`<img src="${k.src}" alt="">`;const s=words(pr),w=tw(s,750)*1.04;return`<svg viewBox="0 0 ${w} 76" preserveAspectRatio="xMidYMid meet"><text x="${w/2}" y="74" text-anchor="middle" font-family="Archivo" font-weight="750" font-size="100" fill="${esc(k.color)}">${esc(s)}</text></svg>`}
function arm(p,left){const g=G(p.id),c=bg(p),k=CUT[g.cut],u='g'+(armN++),dk=lab(c)[0]<35?'#fff':'#000',o=lab(c)[0]<35?.3:.22;
 return`<svg class="armv" viewBox="0 0 272 ${k.h||480}" aria-hidden="true"${left?' style="transform:scaleX(-1)"':''}><defs><linearGradient id="${u}"><stop offset="0" stop-color="#000" stop-opacity=".2"/><stop offset=".22" stop-color="#000" stop-opacity=".02"/><stop offset=".46" stop-color="#fff" stop-opacity=".16"/><stop offset=".78" stop-color="#000" stop-opacity=".02"/><stop offset="1" stop-color="#000" stop-opacity=".2"/></linearGradient><filter id="${u}b" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="5"/></filter><clipPath id="${u}c"><path d="${k.sleeve}"/></clipPath></defs>
 <g opacity=".32"><path d="${k.body}" fill="${c}"/><path d="${k.body}" fill="url(#${u})" stroke="${dk}" stroke-opacity=".35" stroke-width="1.5"/><path d="${k.top}" fill="${c}"/><path d="${k.top}" fill="#000" fill-opacity=".16" stroke="${dk}" stroke-opacity=".35" stroke-width="1.5"/>${k.hem?`<path d="${k.hem}" fill="none" stroke="${dk}" stroke-opacity=".4" stroke-width="1.3"/>`:''}</g>
 <path d="${k.sleeve}" fill="#101722" opacity=".22" filter="url(#${u}b)" transform="translate(0 5)"/><path d="${k.sleeve}" fill="${c}"/>
 <g clip-path="url(#${u}c)"><path d="${k.sleeve}" fill="url(#${u})"/><g fill="none" filter="url(#${u}b)"><path d="M70 126C78 170 74 210 66 250M196 132C190 176 196 214 206 250" stroke="#000" stroke-opacity=".13" stroke-width="9"/><path d="M92 112C100 160 98 200 92 244" stroke="#fff" stroke-opacity=".12" stroke-width="10"/></g></g>
 <path d="${k.sleeve}" fill="none" stroke="${dk}" stroke-opacity="${o}" stroke-width="1.5"/><path d="${k.cuff}" fill="none" stroke="${dk}" stroke-opacity="${o+.1}" stroke-width="1.3"/></svg>`}
let armN=0;
const at=(p,k)=>{const s=G(p.id).spots[k],q=480/(CUT[G(p.id).cut]?.h||480);return(s.v==='right'||s.v==='left')&&q!==1?{...s,y:s.y*q,h:s.h*q}:s};
const onFront=(p,k)=>{const f=CUT[G(p.id).cut].front[G(p.id).img]||CUT[G(p.id).cut].front.all,r=k==='arm_right';return{x:r?f.x:100-f.x,y:f.y,w:f.w,h:f.h,rot:r?f.rot:-f.rot}};
function view(p,v,live){const g=G(p.id),b=bg(p),ph=PHOTO[`${g.img}-${p.color}-${v==='back'?'b':'f'}`],a=v==='left'||v==='right';
 const prs=p.prints.filter(x=>g.spots[x.spot]?.v===v).map(x=>{const s=at(p,x.spot),z={s:.72,m:1,l:1.25}[x.size]||1;return`<${live?`button type="button" data-in="${x.spot}" aria-label="${esc(label(x))}"`:`span data-in="${x.spot}"`} class="pr ${live&&sel===x.spot?'sel':''}" ${live?`data-pr="${x.spot}"`:''} style="left:${s.x}%;top:${s.y}%;width:${s.w*z}%;height:${s.h*z}%${s.rot?`;rotate:${s.rot}deg`:''}">${art(x,b)}</${live?'button':'span'}>`}).join('');
 const sp=live&&add?.what?Object.entries(g.spots).filter(([,s])=>s.v===v).map(([k])=>[k,at(p,k)]).map(([k,s])=>`<button class="spot ${s.brand?'br':''}" data-spot="${k}" aria-label="${esc(L(SPOTS[k]))}" style="left:${s.x}%;top:${s.y}%;width:${s.w}%;height:${s.h}%${s.rot?`;rotate:${s.rot}deg`:''}"></button>`).join(''):'';
 return`<figure class="v ${a?'arm':''}"><div class="g" data-v="${v}" style="aspect-ratio:${a?'272/'+(CUT[g.cut].h||480):ph.w+'/'+ph.h}">${a?arm(p,v==='left'):`<img class="ph" src="${I(`img/${g.img}-${p.color}-${v==='back'?'b':'f'}.webp`)}" alt="${esc(L(g))}">`}${v==='front'?p.prints.filter(x=>x.spot==='arm_right'||x.spot==='arm_left').map(x=>{const f=onFront(p,x.spot),z={s:.72,m:1,l:1.25}[x.size]||1;return`<span class="pr tiny" data-mini="${x.spot}" style="left:${f.x}%;top:${f.y}%;width:${f.w*z}%;height:${f.h*z}%;rotate:${f.rot}deg">${art(x,b)}</span>`}).join(''):''}${prs}${sp}</div><figcaption>${T()[v]}</figcaption></figure>`}
const views=(p,live)=>{const s=G(p.id).sleeve;return`<div class="views ${s?'':'two'}">${(s?['right','front','left','back']:['front','back']).map(v=>view(p,v,live)).join('')}</div>`};

const kitView=a=>`<div class="views kit" style="--n:${Math.min(a.length,3)}">${a.map(p=>`<button class="kc" data-p="${p.id}"><span class="mini">${view(p,'front')}${view(p,'back')}</span><b>${L(G(p.id))}</b><small>${G(p.id).brand} ${G(p.id).model}, ${kr(each(p))}</small></button>`).join('')}</div>`;
const main=()=>{const a=kit();return a?kitView(a):views(act(),true)};
let ro;function links(){document.querySelectorAll('.views').forEach(V=>{V.querySelector('.links')?.remove();const R=V.getBoundingClientRect(),sx=V.scrollLeft-R.left,sy=V.scrollTop-R.top;let d='';
 V.querySelectorAll('[data-mini]').forEach(m=>{const big=V.querySelector(`.arm [data-in="${m.dataset.mini}"]`);if(!big)return;const g=big.closest('.g').getBoundingClientRect(),a=big.getBoundingClientRect(),b=m.getBoundingClientRect(),r=m.dataset.mini==='arm_right';if(r?g.right>b.left+b.width:g.left<b.right-b.width)return;
  const x1=(r?g.left+g.width*.87:g.right-g.width*.87)+sx,y1=a.top+a.height/2+sy,x2=(r?b.left-3:b.right+3)+sx,y2=b.top+b.height/2+sy;d+=`<path d="M${x1} ${y1}L${x2} ${y2}"/><circle cx="${x1}" cy="${y1}" r="4.5"/><circle cx="${x2}" cy="${y2}" r="4.5"/>`});
 if(d)V.insertAdjacentHTML('beforeend',`<svg class="links" aria-hidden="true" style="width:${V.scrollWidth}px;height:${V.scrollHeight}px">${d}</svg>`)})}
const watchLinks=()=>{ro?.disconnect();ro=new ResizeObserver(()=>links());document.querySelectorAll('.views').forEach(v=>ro.observe(v));links()};

let ending=null;const begun=()=>TESTING&&(st.msgs.length>0||st.pieces.length>0);
const endView=()=>{const e=Z().end;return`<div class="over mailo"><form class="wrap slim" id="ef"><h2>${e.h}</h2><p class="s">${e.s}</p><textarea id="endt" rows="4" maxlength="3000" aria-label="${e.h}" placeholder="${e.ph}"></textarea>${ending.err?`<p class="note" role="status">${e.err}</p>`:''}<div class="acts"><button class="btn k" ${ending.on?'disabled':''}>${e.go}</button><button type="button" class="btn" data-a="endno" ${ending.on?'disabled':''}>${e.no}</button><button type="button" class="btn" data-a="endback" ${ending.on?'disabled':''}>${e.back}</button></div></form></div>`};
async function finish(text){if(!ending||ending.on)return;const typed=text.trim().slice(0,3000);ending={on:1};draw();if($('#endt'))$('#endt').value=typed;
 try{await aiReady;clearTimeout(keepT);while(keeping)await wait(100);if(db)await Promise.race([db.doc('sessions/'+st.sid).set({...record(),ended:true,end:typed,at:new Date().toISOString()}),wait(10000).then(()=>{throw new Error('time')})])}
 catch(e){console.warn('end',e?.code||e);ending={err:1};draw();if($('#endt'))$('#endt').value=typed;return}
 ending=null;A.restart();st.thanks=1;draw();scrollTo(0,0)}
const bar=()=>`<div class="bar"><b>${T().testbar}</b><span class="sp"></span>${st.view==='studio'&&st.pieces.length?`<button data-a="save">${st.token?Z().saved+' ✓':Z().save}</button>`:''}<button data-a="lang">${st.lang==='da'?'Deutsch':'Dansk'}</button>${H&&!H.me()?.admin?'':`<button data-a="admin">${T().admin}</button>`}${begun()?`<button data-a="end" ${busy?'disabled':''}>${Z().end.b}</button>`:`<button data-a="restart">${T().restart}</button>`}</div>`;
const crest=()=>{const c=club();if(!c.crest)return`<button class="bringin" data-a="upcrest"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 16V4M7 9l5-5 5 5M4 16v4h16v-4"/></svg><b>${T().upCrest}</b><span>${T().upHow}</span></button>`;return c.line?`<span class="mk" style="background:${c.ink};-webkit-mask:url('${crestSrc(c)}') center/contain no-repeat;mask:url('${crestSrc(c)}') center/contain no-repeat"></span>`:`<img ${c.tiny?'style="max-height:230px"':''} src="${crestSrc(c)}" alt="${esc(c.name)}">`};
const box=(ph,big)=>`<form class="ask" id="f"><textarea id="q" rows="${big?2:1}" placeholder="${esc(ph)}" aria-label="${T().say}"></textarea><button type="button" class="ic" data-a="up" aria-label="${T().up}" title="${T().up}"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="8.5" cy="9.5" r="1.6"/><path d="m4 18 5.5-5.5 3.5 3.5 3-3 4.5 4.5"/></svg></button>${ear?`<button type="button" class="ic ${ear.on?'on':''}" data-a="mic" aria-pressed="${!!ear.on}" aria-label="${ear.on?T().micStop:T().mic}" title="${ear.on?T().micStop:T().mic}"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg></button>`:''}<button class="go" ${busy?'disabled':''}>${T().send}</button></form>`;
let phi=0;
function welcome(){const t=T(),c=club();return`<main class="wel"><div><button class="lnk" data-a="change">‹ ${Z().change}</button><div class="hi">${esc(t.hi(st.name))}</div><h1>${esc(c.own&&!st.ownName?t.leadOwn:t.lead(c.name))}</h1>${st.otherBrand?`<p class="oops">${esc(Z().nobrand(st.otherBrand))}</p>`:''}<p class="sub">${st.base==='now'&&!c.today?Z().photo:t.sub2}${ear?' '+t.subMic:''} ${t.subUp}</p>${box(t.ph[phi%3],1)}<p class="or">${t.or}</p><div class="routes">${st.base==='now'&&!c.today?`<button data-a="photo">${Z().photoB}</button>`:''}<button data-a="ideas">${t.ideas}</button>${c.today?`<button data-a="today">${t.today}</button>`:''}<button data-a="self">${t.self}</button></div>${c.sponsors.length?`<div class="found"><b>${Z().spH}</b> ${Z().spS}<div class="chips">${c.sponsors.map(k=>`<button data-off="${esc(k)}" aria-pressed="${!st.off.includes(k)}" class="${st.off.includes(k)?'off':''}" aria-label="${esc(logo(k)?.name||k)}">${logo(k)?`<img src="${logoSrc(k)}" alt="">`:esc(k)}</button>`).join('')}</div></div>`:''}${db?`<p class="or" style="margin-top:22px">${t.kept}</p>`:''}</div><div><div class="crestbig">${crest()}</div>${c.crest?`<button class="lnk mid" data-a="upcrest">${Z().crestNew}</button>`:''}</div></main>`}
let seen=9,seenT,sug='';
const told=k=>k==='club'?!!st.club:k==='name'?!!st.name:k==='teams'?st.teams.length||st.teamsOwn:k==='count'?!!st.size:!!st[k];
const val=k=>k==='count'?st.size:st[k], opt=(k,n)=>k==='base'?['now','new'][n]:k==='brand'?['TK','Osaka','advise'][n]:Z().o[k][n];
function step(){const i=ASK.indexOf(st.step);st.step=(st.review?ASK[i+1]:ASK.slice(Math.max(0,i)).find(k=>!told(k)&&!(st.skipped||[]).includes(k)))||'';if(!st.step){st.view=st.ret||'welcome';st.ret='';st.review=0;phi=0;if(!st.pieces.length&&st.view==='welcome'&&st.base==='now'&&club().today)startToday();if(st.wish&&!st.pieces.length)setTimeout(()=>{const q=$('#q');if(q&&!q.value)q.value=st.wish})}}
function pick(k){if(st.club!==k)st={...st,club:k,off:[],crest:'',logos:{},ownName:'',ownColor:''};loadOffer();seen=0;clearInterval(seenT);seenT=setInterval(()=>{seen++;const p=$('#prep');if(p)p.innerHTML=prep();if(seen>4)clearInterval(seenT)},650)}
function prep(){const z=Z(),c=club(),g=z.got;if(!st.club)return'';if(c.own&&!c.crest)return`<div class="crestbig">${crest()}</div><p class="new">${z.new}</p>`;
 const l=[c.crest&&g.crest,g.color,c.own?'':c.sponsors.length?g.sponsors(c.sponsors.length):g.nosp,c.today&&g.today].filter(Boolean);
 return`<div class="crestbig">${crest()}</div><ul class="prep"><li class="t">${esc(z.prep(c.name))}</li>${l.slice(0,seen).map(x=>`<li>${x}</li>`).join('')}</ul>`}
const clubBtns=ks=>ks.map(k=>`<button type="button" data-club="${k}">${esc(CLUBS[k].name)}</button>`).join('');
function hello(){const z=Z(),k=st.step||'club',i=ASK.indexOf(k),o=z.o[k];
 return`<main class="wel"><div><div class="dots" role="img" aria-label="${z.step(i+1,ASK.length)}">${ASK.map((_,n)=>`<i class="${n<=i?'on':''}"></i>`).join('')}</div>${i===0?`${st.thanks?`<p class="oops" role="status">${z.end.thanks}</p>`:''}<div class="hi">${z.hi}</div>`:`<button class="lnk" data-a="stepback">‹ ${z.back}</button>`}<h1>${esc(z.q[k](st.name))}</h1><p class="sub">${z.h[k]}</p>
 ${o||told(k)?`<div class="routes opts">${(o||[]).map((x,n)=>`<button data-o="${n}" aria-pressed="${k==='teams'?st.teams.includes(n):opt(k,n)===val(k)}" class="${(k==='teams'?st.teams.includes(n):opt(k,n)===val(k))?'on':''}">${x}</button>`).join('')}${told(k)?`<button class="fwd" data-a="stepon">${z.next}</button>`:''}</div>`:''}
 ${busy?`<p class="reads">${z.listen} …</p>`:box(z.ph[k],0)}${st.oops?`<p class="oops" role="status">${esc(st.oops)}</p>`:''}
 ${k==='club'?`${TESTING?`<p class="or">${z.end.read}</p>`:''}<div id="sug">${suggest('')}</div><p class="or">${z.been} <button class="lnk in" data-a="been">${z.mailGo}</button></p>${st.been?mailForm(z.beenH):''}`:`<p class="or"><button class="lnk in" data-a="skip">${z.skip}</button> <button class="lnk in" data-a="skipall">${z.all}</button></p>`}</div>
 <div id="prep">${prep()||`<img class="tee" src="${I('img/luzern-navy-f.webp')}" alt="">`}</div></main>`}
const suggest=q=>{const f=Team.find(q,st.lang);return q.trim().length>1?`<div class="routes opts">${clubBtns(f.slice(0,8))}</div>`:`<p class="or">${Z().known}</p><div class="routes opts small">${clubBtns(Team.order(st.lang).map(x=>x[0]).filter(k=>(CLUBS[k].land||'da')===st.lang))}</div>`};
const setBrand=t=>{const b=Team.scan(t).brand;st.brand=b||'TK';if(!b){if(/egal|berat|råd|weiß|ved ikke/i.test(t))st.brand='advise';else st.otherBrand=t.slice(0,30)}};
async function answer(t){t=t.trim();if(!t||busy)return;hush();st.oops='';const k=st.step||'club';did({answer:k,text:t.slice(0,300)});
 const many=t.split(/\s+/).length>5||(k!=='when'&&t.split(/\s+/).length>3&&/[,.]/.test(t));
 if(many)await tell(t);
 else if(k==='club'){const f=Team.find(t,st.lang);if(f.length===1)pick(f[0]);else if(f.length>1){sug=t;draw();const q=$('#q');if(q)q.value=t;$('#sug').innerHTML=suggest(t);return}else{pick('own');st.ownName=t.slice(0,50)}}
 else if(k==='name')st.name=t.replace(/^(ich bin( der| die)?|ich heiße|mein name ist|jeg hedder|jeg er|mit navn er)\s+/i,'').replace(/[.!]$/,'').slice(0,40);
 else if(k==='teams'){const o=Team.scan(t).teams;if(o)st.teams=[...new Set([...st.teams,...o])];else st.teamsOwn=t.slice(0,60)}
 else if(k==='base')st.base=Team.scan(t).base||(/neu|null|forfra|bunden|nyt/i.test(t)?'new':'now');
 else if(k==='brand')setBrand(t);
 else if(k==='count')st.size=t.slice(0,30);else st.when=t.slice(0,40);
 step();draw()}
async function tell(t){busy=true;draw();const o=Team.scan(t);let a={};await aiReady;
 if(H&&sample&&!spent()){spend();try{a=await H.read(t,st.lang);own8(a)}catch(e){console.warn('tell',e?.code||e);own8(e)}}else if(sample&&!spent()){spend();try{const r=(await sample([{role:'user',content:Team.prompt(t,st.lang)}],{cache:false,modelTier:'default'})).text;a=JSON.parse(r.slice(r.indexOf('{'),r.lastIndexOf('}')+1))}catch(e){console.warn('tell',e?.code||e)}}
 busy=false;const x=v=>typeof v==='string'?v.trim():v>0?String(v):'',c=x(a.club),f=c?(CLUBS[c]?[c]:Team.find(c,st.lang)):[];
 if(f.length===1)pick(f[0]);else if(o.club)pick(o.club);else if(c){pick('own');st.ownName=c.slice(0,50)}
 const n=x(a.name)||o.name;if(n)st.name=n.slice(0,40);const g=[a.teams].flat().map(Number).filter(i=>i>=0&&i<7&&Number.isInteger(i)),h=Array.isArray(a.teams)&&g.length?g:o.teams;if(h)st.teams=[...new Set(h)];
 if(x(a.count)||o.count)st.size=(x(a.count)||o.count).slice(0,30);if(a.base==='now'||a.base==='new'||o.base)st.base=['now','new'].includes(a.base)?a.base:o.base;if(x(a.brand)||o.brand)setBrand(x(a.brand)||o.brand);if(x(a.when))st.when=x(a.when).slice(0,40);if(x(a.wish))st.wish=x(a.wish).slice(0,400);
 if(!st.club)st.oops=Z().ph.club+'?'}

const hex=async t=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t)))].slice(0,16).map(b=>b.toString(16).padStart(2,'0')).join('');
const putDoc=async(p,v)=>{if(db)return db.doc(p).set(v);localStorage.setItem(KEY+p,JSON.stringify(v))}, getDoc=async p=>{if(db){const s=await db.doc(p).get();return s.exists?JSON.parse(JSON.stringify(s.data())):null}try{return JSON.parse(localStorage.getItem(KEY+p))}catch{return null}};
const profileBody=()=>({person:{name:st.name,email:st.email,teams:st.teams,teamsOwn:st.teamsOwn,base:st.base,brand:st.brand,size:st.size,when:st.when,lang:st.lang},club:{club:st.club,ownName:st.ownName,ownColor:st.ownColor,crest:st.crest,off:st.off,logos:Object.keys(st.logos)},draft:{pieces:st.pieces,active:st.active,players:st.players,msgs:st.msgs.slice(-60).filter(m=>!(H&&m.list)),wishes:st.wishes,sid:st.sid,at:Date.now()},designs:st.designs.slice(-12),q:st.q});
let profT,profOn=null,profWas='';const logoDone=new Set();
function profile(now){clearTimeout(profT);if(!st.token)return Promise.resolve();const go=async()=>{const k=st.token,b=profileBody(),logos=Object.entries(st.logos);/* taken now: a test that ends in the meantime must not empty it */if(profOn)await profOn;const cmp=JSON.stringify({...b,draft:{...b.draft,at:0}});if(cmp===profWas)return;
  profOn=(async()=>{try{for(const[u,l]of logos){const id=k+'_'+u,v=JSON.stringify(l);if(!logoDone.has(id+l.name)){try{await putDoc('logos/'+id,{j:v});logoDone.add(id+l.name)}catch(e){if(!H)throw e;console.warn('logo',e?.code)}}}await putDoc('people/'+k,{j:JSON.stringify(b),at:new Date().toISOString()});profWas=cmp}catch(e){console.warn('profile',e?.code||e)}})();await profOn;profOn=null};
 if(now)return go();profT=setTimeout(go,1800);return Promise.resolve()}
async function readProfile(k){const d=/^[a-f0-9]{16,40}$/.test(k)?await getDoc('people/'+k):null;if(!d)return null;const b=JSON.parse(d.j);b.pics={};for(const u of b.club.logos||[]){const l=await getDoc('logos/'+k+'_'+u);if(l)b.pics[u]=JSON.parse(l.j)}return b}
async function openProfile(k){const b=await readProfile(k).catch(e=>(console.warn(e),null));history.replaceState(null,'','#');if(!b)return false;const{logos,...c}=b.club;undo=[];sel=add=null;more=false;
 st={...fresh(),...b.person,...c,...b.draft,logos:b.pics,designs:b.designs||[],q:b.q||{d:'',n:0},token:k,step:'',view:'home'};if(!st.logos[st.crest])st.crest='';profWas='';seen=9;loadOffer();draw();return true}
async function mailIt(m){m=m.trim();if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(m)){st.mailErr=Z().mailBad;return draw()}
 if(H){st.mailErr='';const had=st.token,ask=st.view==='hello';try{if(!ask){st.token=H.key();st.email=m;profWas='';await profile(true)}/* first the design, then the mail that says whose it is */const r=await H.mail(m,ask);if(ask){st.mailErr=r.held?Z().beenHeld:Z().beenSent;return draw()}st.askMail=0;did({mail:1});if(r.held)mail={to:m,token:st.token,name:st.name,club:club().name};else note([Z().mailSent(m)])}catch(e){st.token=had;st.mailErr=e?.code==='email'?Z().mailBad:e?.code==='limit'?Z().mailMany:T().fail}return draw()}
 st.mailErr='';const id='mails/'+await hex(m.toLowerCase());let had=null;try{had=(await getDoc(id))?.token}catch{}
 if(st.view==='hello'){if(!had){st.mailErr=Z().beenNo;return draw()}const b=await readProfile(had);if(!b){st.mailErr=Z().beenNo;return draw()}mail={to:m,token:had,name:b.person.name,club:CLUBS[b.club.club]?.name||b.club.ownName||T().yours};return draw()}
 if(had&&had!==st.token){const b=await readProfile(had).catch(()=>null);if(b){st.designs=[...(b.designs||[]),...(b.draft.pieces?.length&&b.draft.sid!==st.sid?[{pieces:b.draft.pieces,players:b.draft.players,at:b.draft.at,club:b.club.club}]:[]),...st.designs]}}
 st.token=had||st.token||[...crypto.getRandomValues(new Uint8Array(16))].map(b=>b.toString(16).padStart(2,'0')).join('');st.email=m;st.askMail=0;profWas='';
 try{await profile(true);await putDoc(id,{token:st.token})}catch(e){console.warn('mail',e?.code||e)}
 did({mail:1});mail={to:m,token:st.token,name:st.name,club:club().name};draw()}
let mail=null;
const mailForm=(h,s)=>`<form class="mf" id="mf" novalidate><b>${h}</b>${s?`<span>${s}</span>`:''}<div><input id="mm" type="email" autocomplete="email" placeholder="${Z().mailPh}" aria-label="${Z().mailPh}" value="${esc(st.email)}"><button class="btn y">${Z().mailGo}</button>${s?`<button type="button" class="btn" data-a="nomail">${Z().mailNo}</button>`:''}</div>${st.mailErr?`<p role="status">${st.mailErr}</p>`:''}</form>`;
function mailView(){const m=Z().mail;return`<div class="over mailo"><div class="wrap slim"><p class="note">${m.test}</p><article class="letter"><dl><dt>${m.from}</dt><dd>Selma, Hockey24</dd><dt>${m.to}</dt><dd>${esc(mail.to)}</dd><dt>${m.sub}</dt><dd><b>${esc(m.subject(mail.club))}</b></dd></dl><p>${esc(m.hello(mail.name))}</p>${m.body.map(x=>`<p>${x}</p>`).join('')}<p><button class="btn y" data-a="openlink">${m.btn}</button></p>${m.after.map(x=>`<p>${x}</p>`).join('')}<p>${m.bye}<br>${m.sign}</p></article><p>${m.try}</p><button class="btn" data-a="nolink">${m.close}</button></div></div>`}
const when8=t=>new Date(t||Date.now()).toLocaleDateString(st.lang==='de'?'de-DE':'da-DK',{day:'numeric',month:'long',year:'numeric',timeZone:'Europe/Copenhagen'});
function home(){const z=Z(),c=club(),info=[who(),st.brand!=='advise'&&st.brand,st.size,st.when].filter(Boolean).join(' · '),j=x=>JSON.stringify([x.pieces,x.players]),draftOpen=st.pieces.length&&!st.designs.some(d=>j(d)===j(st));
 const card=(d,h,b,s)=>`<article class="idea"><div class="mini">${d.pieces.slice(0,3).map(p=>view(p,'front')).join('')}</div><h3>${h}</h3><p>${[when8(d.at),z.pieces(d.pieces.length),d.players?.length&&z.pl(d.players.length)].filter(Boolean).join(' · ')}${s?`<br>${s}`:''}</p>${b}</article>`;
 return`<main class="wel hm"><div class="top"><div><div class="hi">${esc(z.homeHi(st.name))}</div><h1>${z.home}</h1><p class="sub">${esc(c.name)}${info?' · '+esc(info):''} <button class="lnk in" data-a="change">${z.change}</button></p></div><div class="crestbig">${crest()}</div></div><div class="ideas">
 ${draftOpen?card({pieces:st.pieces,players:st.players,at:st.at},z.draft,`<button class="btn k" data-a="goon">${z.on}</button>`):''}${[...st.designs].map((d,i)=>[d,i]).reverse().slice(0,5).map(([d,i])=>card(d,d.ok?z.ok:z.older,`<button class="btn y" data-again="${i}">${z.again}</button>`,z.againS)).join('')}
 <article class="idea"><div class="mini one">${crest()}</div><h3>${z.fresh}</h3><p>${z.freshS}</p><button class="btn" data-a="anew">${z.fresh}</button></article></div></main>`}

const blank=p=>!p.name&&!p.number&&!p.size&&!Object.values(p.sizes||{}).some(v=>v&&v!=='-');
function row(p,i,dup){const l=Z().list,b=blank(p),w=new Set(st.pieces.flatMap(x=>x.prints.map(y=>y.what)));
 return`<tr data-i="${i}" class="${i===st.pv&&st.players.length?'on':''}"><td><input data-f="name" id="ln-${i}" value="${esc(p.name)}" class="${!b&&!p.name&&w.has('name')?'bad':''}" aria-label="${l.name} ${i+1}" autocomplete="off" maxlength="40"></td><td><input data-f="number" id="lo-${i}" inputmode="numeric" maxlength="3" value="${esc(p.number)}" class="${!b&&!p.number&&w.has('number')||dup(p)?'bad':''}" ${dup(p)?`title="${l.dupe}"`:''} aria-label="${l.no} ${i+1}" autocomplete="off"></td>${st.pieces.map(x=>{const v=b?'':sizeOf(p,x.id),o=SIZES(x.id,kidsOnly());return`<td><select data-f="size" data-id="${x.id}" id="ls-${i}-${x.id}" class="${!b&&!v?'bad':''}" aria-label="${l.size} ${L(G(x.id))} ${i+1}"><option value=""></option>${(v&&v!=='-'&&!o.includes(v)?[v,...o]:o).map(q=>`<option ${q===v?'selected':''}>${esc(q)}</option>`).join('')}<option value="-" ${v==='-'?'selected':''}>${l.none}</option></select></td>`}).join('')}<td>${b?'':`<button class="x" data-del="${i}" aria-label="${l.del} ${i+1}">×</button>`}</td></tr>`}
const rowsHtml=()=>{const d=dupes();return[...st.players,{name:'',number:'',size:''}].map((p,i)=>row(p,i,d)).join('')};
const lsum=()=>{const l=Z().list,n=st.players.length;if(!n)return`<span>${l.empty}</span>`;const g=gaps(),t=totals(),d=dupes(),dd=st.players.some(d);return`<span>${l.sum(n,t.n)}</span>${g?`<span class="bad">${l.miss(g)}</span>`:''}${dd?`<span class="bad">${l.dupe}</span>`:''}<strong>${l.total(kr(Math.round(t.tot)),t.d)}</strong>`};
function listing(){const l=Z().list;return`<section class="list" aria-label="${l.h}"><button class="lh" data-a="list" aria-expanded="${!!st.list}"><b>${l.h}</b><span id="lsum">${lsum()}</span><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="${st.list?'m6 9 6 6 6-6':'m6 15 6-6 6 6'}" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>${st.list?`<div class="lb">${pasting?`<p>${l.pasteH}</p><textarea id="pl" rows="5" aria-label="${l.paste}" placeholder="Emma Schulz  7  M"></textarea><div class="acts"><button class="btn k" data-a="take">${l.take}</button><button class="btn" data-a="nopaste">${T().cancel}</button></div>`:`<p class="tip">${l.tip} <button class="lnk in" data-a="paste">${l.paste}</button></p><table class="tb lt"><thead><tr><th>${l.name}</th><th>${l.no}</th>${st.pieces.map(p=>`<th>${st.pieces.length>1?`${L(G(p.id)).split(',')[0]} <small>${G(p.id).model}</small>`:l.size}</th>`).join('')}<th></th></tr></thead><tbody id="rows">${rowsHtml()}</tbody></table>`}</div>`:''}</section>`}
let pasting=false,snapRow=-1;
function takeRows(rows,at){snap();if(!st.pieces.length){piece(firstPiece(),null,[]);st.active=st.pieces[0].id}rows=rows.map(r=>({name:r.name,number:r.number,size:r.size,piece:act()&&kind(act().id)==='top'?act().id:''}));if(at==null||at>=st.players.length)st.players.push(...rows);else st.players.splice(at,1,...rows);st.players=st.players.slice(0,200);st.pieces.forEach(p=>p.qty=null);st.pv=Math.min(at??st.players.length-rows.length,st.players.length-1);st.list=true;pasting=false;dress()}
function repaint(back){const v=$('.stage .views');if(v){const x=v.scrollLeft;v.outerHTML=main();const V=$('.stage .views'),b=back&&V.scrollWidth>V.clientWidth+4&&V.querySelector('.g[data-v="back"]')?.closest('.v');V.scrollLeft=b?b.offsetLeft-(V.clientWidth-b.offsetWidth)/2:x;watchLinks();
  const t=document.createElement('template');t.innerHTML=stage();for(const k of['.tabs','.foot']){const o=$('.stage '+k),n=t.content.querySelector(k);if(o&&n)o.replaceWith(n)}const o=$('.stage .edit'),n=t.content.querySelector('.edit');if(o)n?o.replaceWith(n):o.remove()}const s=$('#lsum');if(s)s.innerHTML=lsum();const d=dupes();document.querySelectorAll('#rows tr').forEach((tr,i)=>{const p=st.players[i]||{name:'',number:''},t=document.createElement('tbody');t.innerHTML=row(p,i,d);const n=t.firstChild;tr.className=n.className;n.querySelectorAll('input,select').forEach(e=>{const o=document.getElementById(e.id);if(o){o.className=e.className;o.title=e.title;if(o!==document.activeElement&&o.value!==e.value)o.value=e.value}});if(!tr.lastChild.firstChild&&n.lastChild.firstChild)tr.lastChild.innerHTML=n.lastChild.innerHTML});save()}

function chat(){const last=st.msgs[st.msgs.length-1],lastA=[...st.msgs].reverse().find(m=>m.r!=='n');
 return`<section class="chat" aria-label="${T().talk}"><div class="log">${st.msgs.map(m=>`<div class="m ${m.r}">${m.logos?`<span class="got">${m.logos.filter(k=>st.logos[k]).map(k=>`<img src="${st.logos[k].src}" alt="${esc(st.logos[k].name)}">`).join('')}</span>`:''}${esc(m.text)}</div>`).join('')}${busy?`<div class="m a" id="live"></div><div class="m t" id="wait">${T().think}</div>`:lastA?.choices?.length?`<div class="ch">${lastA.choices.map(c=>`<button data-say="${esc(c)}">${esc(c)}</button>`).join('')}</div>`:''}</div>${spent()?`<p class="resting">${Z().rest.now}</p>`:box(T().say)}${mailLine()}</section>`}
const mailLine=()=>{const z=Z();if(st.view!=='studio'||st.token)return'';if(st.askMail)return`<form class="ml" id="mf" novalidate><input id="mm" type="email" autocomplete="email" placeholder="${z.mailPh}" aria-label="${z.mailPh}" value="${esc(st.email)}"><button class="btn y">${z.mailGo}</button><button type="button" class="x" data-a="nomail" aria-label="${z.mailNo}" title="${z.mailNo}">×</button>${st.mailErr?`<p role="status">${st.mailErr}</p>`:''}</form>`;
 return !st.noMail&&st.pieces.length&&st.msgs.filter(m=>m.r==='a').length>1?`<p class="ml"><button class="lnk" data-a="save">${z.mailLine}</button><button class="x" data-a="nomail" aria-label="${z.mailNo}" title="${z.mailNo}">×</button></p>`:''};
function editor(p){const t=T(),g=G(p.id);
 if(add&&!add.what)return`<div class="edit"><p>${t.what}</p>${club().crest?`<button class="btn dk" data-w="crest" aria-label="${t.crest}">${club().line?t.crest:`<img src="${crestSrc(club())}" alt=""> ${t.crest}`}</button>`:`<button class="btn" data-w="crest">${t.crest}</button>`}<button class="btn y" data-a="up">${t.up}</button>${sponsorsNow().map(s=>`<button class="btn ${logo(s)?'dk':''}" data-w="sponsor" data-x="${esc(s)}" aria-label="${esc(logo(s)?.name||s)}">${logo(s)?`<img src="${logoSrc(s)}" alt="">`:esc(s)}</button>`).join('')}${g.spots.number?`<button class="btn" data-w="number">${t.number}</button><button class="btn" data-w="name">${t.name}</button>`:''}<input id="own" placeholder="${t.newsp}" aria-label="${t.newsp}"><button class="btn" data-w="sponsor" data-own="1">${t.newsp}</button><button class="btn" data-w="text" data-own="1">${t.text}</button><button class="btn dk" data-a="noadd">${t.cancel}</button></div>`;
 if(add)return`<div class="edit"><p>${t.where}</p><button class="btn dk" data-a="noadd">${t.cancel}</button></div>`;
 const x=p.prints.find(q=>q.spot===sel);if(!x)return'';const a=asset(x),tones=a?(a.line?['original','white','black']:[]):['auto','white','black','red','yellow','navy'];
 return`<div class="edit"><p>${esc(label(x))}, ${L(SPOTS[x.spot])}</p>${tones.map(o=>`<button class="btn ${(x.tone||'auto')===o||(o==='original'&&x.tone==='auto')?'on':''}" data-tone="${o}">${o==='original'||o==='auto'?t.orig:`<span style="display:inline-block;width:18px;height:18px;border-radius:50%;background:${TONE[o]};border:1px solid #888;vertical-align:-3px"></span>`}</button>`).join('')}${['s','m','l'].map(z=>`<button class="btn ${x.size===z?'on':''}" data-size="${z}">${z.toUpperCase()}</button>`).join('')}<button class="btn" data-a="move">${t.move}</button><button class="btn" data-a="del">${t.remove}</button><button class="btn dk" data-a="unsel">${t.done}</button></div>`}
let more=false;
function stage(){const p=act(),all=kit();if(!p)return'<section class="stage"></section>';const g=G(p.id),t=T();
 return`<section class="stage ${st.list?'listing':''}" aria-label="${t.design}"><div class="tabs">${st.pieces.map(x=>`<button class="${x===p&&!all?'on':''}" data-p="${x.id}">${L(G(x.id))}<small>${G(x.id).brand} ${G(x.id).model}</small></button>`).join('')}${st.pieces.length>1?`<button class="${all?'on':''}" data-a="all" aria-pressed="${!!all}">${t.kit}</button>`:''}${more?Object.keys(GARMENTS).filter(k=>!P(k)).map(k=>`<button class="plus" data-new="${k}">${L(G(k))}<small>${G(k).brand} ${G(k).model}, ${kr(G(k).price)}</small></button>`).join(''):''}<button class="plus" data-a="more">${more?t.cancel:'+ '+t.piece}</button></div>
 ${main()}${all?'':editor(p)}${listing()}
 <div class="foot">${all?'':`<div class="sw">${g.colors.map(c=>`<button data-c="${c}" class="${c===p.color?'on':''}" aria-label="${L(COLORS[c])}" title="${L(COLORS[c])}" style="background:${PHOTO[`${g.img}-${c}-f`].c}"></button>`).join('')}</div><button class="btn y" data-a="add">+ ${t.print}<i> ${t.addx}</i></button>`}${undo.length?`<button class="btn" data-a="undo" aria-label="${t.undo}" title="${t.undo}"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 14 4 9l5-5M4 9h10a6 6 0 0 1 0 12h-3"/></svg></button>`:''}<div class="pb">${all?(x=>x.n?`<span>${t.rab(x.n,x.d,kr(Math.round(x.tot)))}</span>`:'')(totals()):`<strong>${kr(each(p))}</strong> ${t.each}<br><span>${t.blank} ${kr(g.price)}${p.prints.length?` + ${p.prints.length} ${st.lang==='de'?(p.prints.length>1?'Drucke':'Druck'):'tryk'} ${kr(each(p)-g.price)}`:''}. ${(x=>x.n?t.rab(x.n,x.d,kr(each(p)*(1-x.d/100))):t.full)(totals())}</span>`}</div><button class="btn k" data-a="see">${t.seeS}</button></div></section>`}
function ideas(){const t=T();return`<div class="over"><div class="wrap"><h2>${t.ideasT}</h2><p class="s">${t.ideasS}</p><div class="ideas">${st.ideas.map((x,i)=>{const ps=build(x);return`<article class="idea"><div class="mini">${ps.map(p=>view(p,'front')+(ps.length===1?view(p,'back'):'')).join('')}</div><h3>${esc(x.title)}</h3><p>${esc(x.why)}</p><button class="btn k" data-idea="${i}">${t.pick}</button></article>`}).join('')}</div><div class="acts"><button class="btn" data-a="noideas">${t.cancel}</button></div></div></div>`}
function build(x){const keep=st.pieces;st.pieces=[];const out=x.pieces.map(q=>{const p=piece(q.id,q.color,[]);(q.prints||[]).forEach(r=>put(p,clean(r),[]));return p});st.pieces=keep;return out}
function proposal(){const t=T(),n=st.pieces.reduce((s,p)=>s+count(p),0),sub=st.pieces.reduce((s,p)=>s+count(p)*each(p),0),d=pct(n),man=Number.isFinite(cfg.offer.pct),tot=sub*(1-d/100),nx=cfg.tiers.find(x=>x.from>n&&+x.pct>auto(n));
 return`<div class="over"><div class="wrap"><button class="btn" data-a="back">${t.backto}</button><h2 style="margin-top:18px">${t.prop}</h2><p class="s">${esc(club().name)}. ${t.propS}</p>${st.pieces.map(p=>`<section class="row"><header><h3>${L(G(p.id))}, ${L(COLORS[p.color])} <small style="font-weight:400">${G(p.id).brand} ${G(p.id).model}</small></h3><label>${t.qty} <input type="number" min="0" inputmode="numeric" data-q="${p.id}" id="q-${p.id}" value="${count(p)||''}"></label></header>${views(p)}<div class="calc">${t.blank} ${kr(G(p.id).price)}${p.prints.map(x=>` + ${esc(label(x))} ${kr(unit(x))}`).join('')} = <b style="color:var(--ink)">${kr(each(p))}</b> ${t.each}</div></section>`).join('')}
 ${st.players.length?`<section class="row"><header><h3>${t.players}</h3><button class="btn" data-a="tolist">${Z().list.open}</button></header><table class="tb"><tr><th>${t.pl[0]}</th><th>${t.pl[1]}</th>${st.pieces.map(p=>`<th>${st.pieces.length>1?`${L(G(p.id)).split(',')[0]} <small>${G(p.id).model}</small>`:t.pl[2]}</th>`).join('')}</tr>${(d=>st.players.map(r=>{const m='<span class="bad">'+t.miss+'</span>';return`<tr><td>${esc(r.name)||m}</td><td>${r.number?(d(r)?`<span class="bad">${t.dupe} ${esc(r.number)}</span>`:esc(r.number)):m}</td>${st.pieces.map(p=>`<td>${esc(sizeOf(r,p.id)).replace(/^-$/,'–')||m}</td>`).join('')}</tr>`}).join(''))(dupes())}</table></section>`:`<p><button class="btn" data-a="tolist">${Z().list.h}</button></p>`}
 <section class="sum" id="sum">${n?`<span>${t.subt}, ${n}</span><span>${kr(sub)}</span><span>${man?t.discMan(d):t.disc(d)}</span><span>−${kr(sub-tot)}</span><span class="big">${t.total}</span><span class="big">${kr(Math.round(tot))}</span><span>${t.perp}</span><span>${kr(Math.round(tot/n))}</span>${!man&&nx?`<span class="w">${t.next(nx.from-n,nx.pct)}</span>`:''}${man&&cfg.offer.note?`<span class="w">${esc(cfg.offer.note)}</span>`:''}`:`<span class="w">${t.zero}</span>`}</section>
 <div class="acts"><button class="btn k" data-a="fake">${t.yes}</button><button class="btn" data-a="fake">${t.board}</button></div><p id="fake" role="status">${st.said||''}</p>${st.said&&!st.token?mailForm(Z().mailH,Z().mailS):''}</div></div>`}
function admin(){const o=cfg.offer,a=T().adm;return`<div class="over"><div class="wrap"><button class="btn" data-a="noadmin">${a.close}</button><h2 style="margin-top:18px">${T().admin}</h2><p class="s">${a.intro} ${db?a.shared:a.local} ${a.examples}</p><div class="adm">
 <section class="row"><h3>${a.print}</h3>${['logo','name','number','text'].map((k,i)=>`<label>${a.kinds[i]}<input type="number" step="0.5" min="0" data-price="${k}" id="pr-${k}" value="${cfg.prices[k]}"></label>`).join('')}</section>
 <section class="row"><h3>${a.auto}</h3>${cfg.tiers.map((x,i)=>`<label>${a.from} <input type="number" min="1" data-from="${i}" id="fr-${i}" value="${x.from}"> ${a.pcs} <input type="number" min="0" max="60" data-pct="${i}" id="pc-${i}" value="${x.pct}"> %</label>`).join('')}</section>
 <section class="row"><h3>${a.special(esc(club().name))}</h3><p style="margin:0 0 8px">${a.how}</p><label>${a.pct}<input type="number" min="0" max="60" step="0.5" id="opct" value="${Number.isFinite(o.pct)?o.pct:''}"></label><label style="display:block">${a.note}<input class="w" id="onote" value="${esc(o.note||'')}" maxlength="140"></label></section></div><p id="admsg" role="status"></p></div></div>`}
let lastStep='';const keepQ=k=>{const s=st.view+st.step,same=s===lastStep;lastStep=s;return same?k:''};
function draw(){
 const f=document.activeElement?.id,keep=$('#q')?.value||'',mm=$('#mm')?.value,sc=$('.over')?.scrollTop,vx=$('.stage .views')?.scrollLeft,ly=$('.lb')?.scrollTop;
 document.documentElement.lang=st.lang;const c=club(),r=document.documentElement.style;r.setProperty('--club',c.color);r.setProperty('--on',c.ink);
 const adm=location.hash==='#priser';
 app.innerHTML=bar()+(st.view==='welcome'?welcome():st.view==='hello'?hello():st.view==='home'?home():`<main class="st ${st.pieces.length?'':'talk'} ${st.list?'lists':''}">${chat()}${stage()}</main>`)+(st.ideas?.length?ideas():'')+(st.view==='proposal'?proposal():'')+(mail?mailView():'')+(ending?endView():'')+(adm?admin():'');
 if(mm&&$('#mm'))$('#mm').value=mm;if($('#q')&&!busy)$('#q').value=keepQ(keep);const l=$('.log');if(l)l.scrollTop=1e6;if(ly&&$('.lb'))$('.lb').scrollTop=ly;if(sc&&$('.over'))$('.over').scrollTop=sc;const vw=$('.stage .views');if(vw)vw.scrollLeft=vx??(vw.scrollWidth-vw.clientWidth)*.28;
 if(f&&document.getElementById(f))document.getElementById(f).focus({preventScroll:true});watchLinks();save();
}
function startToday(){const miss=today();st.view='studio';say('a',L(club().todaySay)||T().today1);const cut=club().today.filter(x=>cutFor(x[0])!==x[0]);if(cut.length&&!miss.length)say('n',kidsOnly()&&cut.some(x=>kind(x[0])==='top')?Z().cutKids:Z().cut);note(miss);if(st.otherBrand)say('n',Z().nobrand(st.otherBrand));if((st.brand==='Osaka'||P('osaka'))&&!(st.teams.length&&st.teams.every(i=>i===0)))say('n',Z().osakaMen)}
const only=(...a)=>st.teams.length>0&&!st.teamsOwn&&st.teams.every(i=>a.includes(i));
const kidsOnly=()=>only(2,3);
const cutFor=id=>kidsOnly()&&['sofia','luzern'].includes(id)?'luzernjr':only(0,2)&&id==='sofia'?'luzern':only(1)&&id==='luzern'?'sofia':only(0,2)&&id==='paulista'?'cairo':id;
function today(){undo=[];snap();const n=[],miss=[],had=new Set();for(const[id0,c,ps]of club().today){const id=cutFor(id0);if(had.has(id))continue;had.add(id);const c2=G(id).colors.includes(c)?c:c==='royal'?'navy':null,p=piece(id,c2,n);if(c2!==c)miss.push(T().nocolor(`${L(G(id))} ${G(id).model}`,L(COLORS[c]),G(id).colors.map(x=>L(COLORS[x])).join(', ')));ps.forEach(([what,value,spot,tone])=>put(p,{what,value,spot,tone:tone||'auto',size:'m'},n))}if(st.brand==='Osaka'){const o=st.pieces.find(p=>kind(p.id)==='top'&&p.id!=='osaka');if(o)run([{do:'swap',from:o.id,to:'osaka',color:o.color},...st.pieces.filter(p=>p!==o&&kind(p.id)==='top').map(p=>({do:'drop',id:p.id}))])}st.active=(st.pieces.find(p=>kind(p.id)==='top')||st.pieces[0]).id;return miss}

const A={
 up(){upFor={};$('#file').click();return 1},upcrest(){upFor={own:1};$('#file').click();return 1},mic(){listen();return 1},
 lang(){st.lang=st.lang==='da'?'de':'da'},restart(){profile(true);st={...fresh(),lang:st.lang};undo=[];sel=add=mail=null;more=pasting=false;seen=9;profWas=''},
 skip(){(st.skipped??=[]).push(st.step);step()},skipall(){st.skipped=[...ASK];st.review=0;if(!st.club)st.club='own';step()},stepback(){const i=ASK.indexOf(st.step);st.step=ASK[Math.max(0,i-1)];st.skipped=[];st.review=1},stepon(){st.review=1;step()},
 change(){st.ret=st.view;st.view='hello';st.step='name';st.skipped=[];st.review=1},
 been(){st.been=!st.been},save(){if(st.token){mail={to:st.email,token:st.token,name:st.name,club:club().name}}else{st.askMail=1;st.list=false;setTimeout(()=>$('.ml #mm')?.focus())}},nomail(){st.noMail=1;st.askMail=0;st.mailErr=''},
 openlink(){const k=mail.token;profile(true).then(()=>{mail=null;openProfile(k)});return 1},nolink(){mail=null},
 end(){ending={};setTimeout(()=>$('#endt')?.focus())},endno(){finish('');return 1},endback(){ending=null},
 goon(){st.view='studio'},anew(){if(st.pieces.length&&!st.designs.some(d=>d.sid===st.sid))st.designs.push({sid:st.sid,pieces:st.pieces,players:st.players,at:st.at||Date.now()});Object.assign(st,{pieces:[],players:[],msgs:[],wishes:[],all:null,active:null,list:false,said:'',view:'welcome',sid:fresh().sid,ev:[],seen:null,missed:[]});undo=[]},
 list(){st.list=!st.list;pasting=false},paste(){pasting=true;setTimeout(()=>$('#pl')?.focus())},nopaste(){pasting=false},take(){const r=Team.parse($('#pl').value);if(r.length)takeRows(r);else{$('#pl').focus();return 1}},
 tolist(){st.view='studio';st.list=true;if(!st.pieces.length){piece(firstPiece(),null,[]);st.active=st.pieces[0].id}},
 admin(){location.hash='priser';return 1},noadmin(){history.replaceState(null,'','#');},
 ideas(){ask(T().askIdeas);return 1},today(){startToday()},photo(){upFor={photo:1};$('#file').click();return 1},
 self(){st.view='studio';snap();const f=firstPiece();if(!P(f))piece(f,null,[]);st.active=f;if(club().crest)put(P(f),{what:'crest',value:'',spot:'heart',tone:'auto',size:'m'},[]);say('a',T().self1)},
 more(){more=!more},all(){st.all=kit()?null:[];sel=add=null;more=false},add(){sel=null;add={}},noadd(){add=null},unsel(){sel=null},see(){st.view='proposal'},back(){st.view='studio'},
 undo(){const s=undo.pop();if(s)[st.pieces,st.players,st.active]=JSON.parse(s);sel=add=null},
 move(){const x=act().prints.find(p=>p.spot===sel);add={...x,from:sel};sel=null},del(){snap();const x=act().prints.find(p=>p.spot===sel);if(x)keepOff(act(),sel),st.gone=[...(st.gone||[]),{piece:act().id,...x}].slice(-5);act().prints=act().prints.filter(p=>p.spot!==sel);sel=null},
 noideas(){st.ideas=null},fake(){st.said=T().test;st.designs=[...st.designs.filter(d=>d.sid!==st.sid),{ok:1,sid:st.sid,at:Date.now(),pieces:JSON.parse(JSON.stringify(st.pieces)),players:JSON.parse(JSON.stringify(st.players))}]}
};
function place(spot){did({place:spot,what:add.what,value:add.value||'',from:add.from||''});snap();const p=act(),n=[],{from,...x}=add;const before=p.prints;if(from)p.prints=p.prints.filter(q=>q.spot!==from);if(!put(p,{tone:'auto',size:'m',value:'',...x,spot},n))p.prints=before;note(n,1);add=null;draw()}
let dragged=0;
app.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;if(Object.keys(d).length&&!(d.pr&&Date.now()-dragged<300))did({click:{...d}});
 if(st.view==='hello')st.oops='';
 if(d.a){if(!A[d.a]())draw();return}
 if(d.club){pick(d.club);step();return draw()}
 if(d.o){const n=+d.o;if(st.step==='teams')st.teams=st.teams.includes(n)?st.teams.filter(x=>x!==n):[...st.teams,n];else{const v=opt(st.step,n);if(st.step==='count')st.size=v;else st[st.step]=v;step()}return draw()}
 if(d.off){st.off=st.off.includes(d.off)?st.off.filter(x=>x!==d.off):[...st.off,d.off];return draw()}
 if(d.del){snap();st.players.splice(+d.del,1);st.pv=Math.max(0,Math.min(st.pv,st.players.length-1));return draw()}
 if(d.again){const x=JSON.parse(JSON.stringify(st.designs[+d.again]));Object.assign(st,{pieces:x.pieces,players:x.players||[],active:x.pieces[0]?.id,view:'studio',list:true,msgs:[],wishes:[],all:null,said:'',sid:fresh().sid,ev:[],seen:null,missed:[]});undo=[];say('a',Z().againSay);return draw()}
 if(d.say)return void ask(d.say);
 if(d.p){st.active=d.p;st.all=null;sel=add=null;return draw()}
 if(d.new){snap();piece(d.new,G(d.new).colors.includes(act()?.color)?act().color:null,[]);if(club().crest&&G(d.new).spots.heart)put(P(d.new),{what:'crest',value:'',spot:'heart',tone:'auto',size:'m'},[]);st.active=d.new;st.all=null;more=false;return draw()}
 if(d.c){snap();const n=[];piece(act().id,d.c,n);note(n,1);return draw()}
 if(d.w){let v=d.x||'';if(d.own){v=$('#own').value.trim();if(!v)return $('#own').focus();if(d.w==='sponsor'){v=logoKey(v)}}add={what:d.w,value:v.slice(0,40)};return draw()}
 if(d.spot)return place(d.spot);
 if(d.pr){if(Date.now()-dragged<300)return;sel=sel===d.pr?null:d.pr;add=null;return draw()}
 if(d.tone||d.size){snap();const p=act(),x=p.prints.find(q=>q.spot===sel),n=[];if(d.tone){x.tone=d.tone;delete x.sure}if(d.size)x.size=d.size;if(d.tone){const k=look(x,bg(p));if(k.fixed){n.push(T().clash(label(x),L(COLORS[p.color]),k.color===TONE.white?T().white:T().black));x.tone='auto'}}note(n,1);return draw()}
 if(d.idea){const x=st.ideas[+d.idea];snap();const now=build(x),had=now.length&&now.every(p=>P(p.id));st.pieces=had?st.pieces.map(p=>{const q=now.find(n=>n.id===p.id);return q?{...q,qty:p.qty}:p}):now;st.active=now[0]?.id;st.ideas=null;return void ask(x.title)}
});
const enter=v=>st.view==='hello'?answer(v):ask(v);
app.addEventListener('submit',e=>{e.preventDefault();if(e.target.id==='ef')return void finish($('#endt').value);if(e.target.id==='mf')return void mailIt($('#mm').value);const q=$('#q'),v=q.value;if(busy)return;if(!v.trim()){if(st.view!=='hello')return;/* an answer tapped, nothing typed: send means go on */if(told(st.step||'club')){st.oops='';A.stepon();return draw()}st.oops=(st.step||'club')==='club'?Z().ph.club+'?':Z().first;draw();return $('#q')?.focus()}q.value='';enter(v)});
app.addEventListener('input',e=>{const i=e.target,f=i.dataset.f;if(i.id==='q'&&st.view==='hello'&&(st.step||'club')==='club'&&i.value.split(/\s+/).length<6){$('#sug').innerHTML=suggest(i.value);return}
 if(!f)return;const n=+i.closest('tr').dataset.i;if(snapRow!==n){snap();snapRow=n}let p=st.players[n];if(!p){p={name:'',number:'',size:'',piece:act()&&kind(act().id)==='top'?act().id:''};st.players.push(p);$('#rows').insertAdjacentHTML('beforeend',row({name:'',number:'',size:''},n+1,()=>false))}
 if(f==='size'){setSize(p,i.dataset.id,i.value);if(i.value&&i.value!=='-'&&P(i.dataset.id))st.active=i.dataset.id}else p[f]=f==='number'?i.value.replace(/\D/g,''):i.value;if(f==='number'&&i.value!==p.number)i.value=p.number;st.pieces.forEach(x=>x.qty=null);if(f==='size'&&!shirts().includes(act())){st.pv=n;sel=add=null;repaint()}else wear(n)});
app.addEventListener('focusin',e=>{const t=e.target.closest?.('#rows tr');if(!t)return;const n=+t.dataset.i;if(!st.players[n]||e.target.dataset.f==='size'&&n===st.pv||e.target.dataset.del)return;snap();if(!wear(n))undo.pop()});
app.addEventListener('keydown',e=>{const f=e.target.dataset?.f;if(!f||e.key!=='Enter')return;e.preventDefault();$(`#ln-${+e.target.closest('tr').dataset.i+1}`)?.focus()});
app.addEventListener('paste',e=>{const f=e.target.dataset?.f,t=e.clipboardData?.getData('text')||'';if(!f||!/[\n\t]/.test(t.trim()))return;const r=Team.parse(t);if(!r.length)return;e.preventDefault();takeRows(r,+e.target.closest('tr').dataset.i);draw()});
app.addEventListener('keydown',e=>{if(e.target.id==='q'&&e.key==='Enter'&&!e.shiftKey){e.preventDefault();$('#f').requestSubmit()}});
const later=(()=>{let t;return f=>{clearTimeout(t);t=setTimeout(f,500)}})();
async function store(path,v){const m=$('#admsg');if(!db){try{localStorage.setItem(KEY+path,JSON.stringify(v))}catch{}if(m)m.textContent=T().adm.saved;return}try{await db.doc(path).set(v);if(m)m.textContent=T().adm.saved}catch(e){console.warn(e);if(m)m.textContent=T().adm.nosave}}
app.addEventListener('change',e=>{const i=e.target,d=i.dataset;
 if(d.q){snap();P(d.q).qty=i.value===''?null:Math.max(0,Math.round(+i.value)||0);draw()}
 else if(d.price||d.from||d.pct){const v=Math.max(0,+i.value||0);if(d.price)cfg.prices[d.price]=v;if(d.from)cfg.tiers[d.from].from=v;if(d.pct)cfg.tiers[d.pct].pct=v;store('config/prices',{prices:{...cfg.prices},tiers:cfg.tiers.map(t=>({...t}))})}
 else if(i.id==='opct'||i.id==='onote'){const v=$('#opct').value;cfg.offer={note:$('#onote').value.trim()};if(v!=='')cfg.offer.pct=Math.min(60,Math.max(0,+v));store('offers/'+(st.club||'own'),cfg.offer)}
});
app.addEventListener('pointerdown',e=>{const b=e.target.closest('button.pr');if(!b)return;const g=b.closest('.g'),x0=e.clientX,y0=e.clientY;let on=false;
 const mv=m=>{const dx=m.clientX-x0,dy=m.clientY-y0;if(!on&&Math.hypot(dx,dy)>8){on=true;b.classList.add('drag')}if(on)b.style.translate=`${dx}px ${dy}px`};
 const up=m=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up);removeEventListener('pointercancel',up);if(!on)return;dragged=Date.now();const p=act();let bestS=null,bd=1e9;
  document.querySelectorAll('.stage .g').forEach(h=>{const r=h.getBoundingClientRect();for(const k of Object.keys(G(p.id).spots)){const s=at(p,k);if(s.v!==h.dataset.v)continue;const q=Math.hypot(m.clientX-(r.left+r.width*s.x/100),m.clientY-(r.top+r.height*s.y/100));if(q<bd){bd=q;bestS=k}}});
  if(bestS===b.dataset.pr||m.type==='pointercancel')return draw();add={...p.prints.find(x=>x.spot===b.dataset.pr),from:b.dataset.pr};place(bestS)};
 addEventListener('pointermove',mv);addEventListener('pointerup',up);addEventListener('pointercancel',up)});
let upFor={};document.body.insertAdjacentHTML('beforeend','<input type="file" id="file" accept="image/*,.svg,.pdf,.ai,.eps" multiple hidden><div id="dropin" hidden></div>');
$('#file').addEventListener('change',e=>{const f=[...e.target.files];e.target.value='';if(f.length)bring(f,null,upFor.own,upFor.photo)});
let over=0;const has=e=>[...(e.dataTransfer?.types||[])].includes('Files');
addEventListener('dragover',e=>{if(!has(e))return;e.preventDefault();const z=$('#dropin'),g=kit()?null:e.target.closest?.('.stage .g');z.textContent=g?T().dropHere:T().drop;z.hidden=false;document.querySelectorAll('.g.aim').forEach(x=>x.classList.remove('aim'));g?.classList.add('aim');clearTimeout(over);over=setTimeout(()=>{z.hidden=true;g?.classList.remove('aim')},180)});
addEventListener('drop',e=>{if(!has(e))return;e.preventDefault();$('#dropin').hidden=true;const g=e.target.closest?.('.stage .g'),f=[...e.dataTransfer.files];let spot=null;if(g&&act()&&!kit()){const r=g.getBoundingClientRect(),p=act();let bd=1e9;for(const k of Object.keys(G(p.id).spots)){const s=at(p,k);if(s.v!==g.dataset.v||s.brand)continue;const q=Math.hypot(e.clientX-(r.left+r.width*s.x/100),e.clientY-(r.top+r.height*s.y/100));if(q<bd){bd=q;spot=k}}}
 bring(f,spot,!!e.target.closest?.('.crestbig')&&!CLUBS[st.club])});
let ear=null,spoken='',guess='',before='';
const showEar=()=>{const q=$('#q');if(q&&ear?.on){q.value=(before+spoken+guess).replace(/^\s+/,'');q.scrollTop=1e6}};
const earState=on=>{if(!ear||ear.on===on)return;ear.on=on;const b=$('[data-a="mic"]');if(b){b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);b.title=on?T().micStop:T().mic;b.setAttribute('aria-label',b.title)}const q=$('#q');if(q)q.placeholder=on?T().hear:T().say};
const hush=()=>{if(ear?.on){earState(false);ear.stop()}};
function listen(){if(!ear||busy)return;if(ear.on){const q=$('#q');return void Promise.resolve(ear.stop()).finally(()=>{showEar();earState(false);const v=q?.value||'';if(v.trim()&&!busy){$('#q').value='';enter(v)}})}
 before=$('#q')?.value||'';if(before)before+=' ';spoken=guess='';did({mic:1});ear.start(st.lang).then(()=>earState(true)).catch(e=>{console.warn('mic',e);earState(false);const c=e?.code||e?.error||'';if(c==='stopped'||c==='dismissed')return;if(c==='unavailable'||c==='not_granted')ear=null;note([T().micNo],1);if(st.view==='welcome')st.view='studio';if(st.view==='hello')st.oops=T().micNo;draw()})}
function hearing(d){d.onPartial(({text})=>{guess=text;showEar()});d.onFinal(({text})=>{spoken+=text;guess='';showEar()});d.onState(({state,reason})=>{if(state==='listening')earState(true);if(state==='idle'&&reason!=='stopped')earState(false)});ear={on:false,start:l=>d.start({language:l}),stop:()=>d.stop()}}
function browserEar(){const R=window.SpeechRecognition||window.webkitSpeechRecognition;if(!R||(window.claude&&!H))return;let r,done;ear={on:false,start:l=>new Promise((ok,no)=>{r=new R();r.lang=l==='de'?'de-DE':'da-DK';r.continuous=r.interimResults=true;r.onstart=()=>ok();r.onerror=e=>no({code:e.error==='not-allowed'?'not_granted':e.error});r.onresult=e=>{spoken=guess='';for(const x of e.results)x.isFinal?spoken+=x[0].transcript:guess+=x[0].transcript;showEar()};r.onend=()=>{done?.();earState(false)};r.start()}),stop:()=>new Promise(z=>{done=z;r?.stop();setTimeout(z,1200)})}}
addEventListener('hashchange',()=>{fromLink();draw()});
setInterval(()=>{const q=$('.wel #q');if(q&&!q.value&&st.view==='welcome'){phi++;q.placeholder=T().ph[phi%3]}},3800);

let off;function loadOffer(){cfg.offer={};off?.();off=null;if(!db){try{cfg.offer=JSON.parse(localStorage.getItem(KEY+'offers/'+(st.club||'own')))||{}}catch{}return}
 off=db.doc('offers/'+(st.club||'own')).onSnapshot(s=>{const v=s.exists?s.data():{};cfg.offer={note:String(v.note||'')};if(Number.isFinite(v.pct))cfg.offer.pct=v.pct;if(location.hash!=='#priser')draw()},()=>{})}
function setCfg(v){if(v?.prices)for(const k in PRICES0)if(Number.isFinite(v.prices[k]))cfg.prices[k]=v.prices[k];if(Array.isArray(v?.tiers))cfg.tiers=v.tiers.map(t=>({from:+t.from||1,pct:+t.pct||0}))}
try{setCfg(JSON.parse(localStorage.getItem(KEY+'config/prices')))}catch{}
for(const p of st.pieces)for(const x of p.prints)if(x.what==='sponsor')x.value=logoKey(x.value); // a logo added since last time takes its place
browserEar();loadOffer();draw();
const fromLink=()=>{const k=location.hash.match(/^#p=([a-f0-9]+)$/)?.[1];if(k)openProfile(k)};
fetch('pics.json').then(r=>r.json()).then(a=>{for(const x of a)BLOB[x.p]=URL.createObjectURL(new Blob([Uint8Array.from(atob(x.b),c=>c.charCodeAt(0))],{type:x.t}))}).catch(e=>console.warn('pictures',e)).finally(()=>{READY=true;if(!busy)draw()});
document.fonts?.ready.then(()=>{if(!busy)draw()});
const use=n=>window.claude?.use?window.claude.use(n).catch(()=>null):Promise.resolve(null);
aiReady=Promise.race([use('sample').then(async s=>{sample=s;try{canSee=!!(await s?.limits?.())?.images}catch{}}),wait(20000)]);
use('dictation').then(d=>{if(d){hearing(d);if(!busy)draw()}});
use('db').then(d=>{if(!d)return void fromLink();db=d;keep();if(['welcome','hello'].includes(st.view)&&!busy)draw();fromLink();db.doc('config/prices').onSnapshot(s=>{if(s.exists)setCfg(s.data());if(location.hash!=='#priser'&&!busy)draw()},()=>{});loadOffer()});
}
