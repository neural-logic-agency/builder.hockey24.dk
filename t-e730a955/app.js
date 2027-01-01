{
const $=(s,e=document)=>e.querySelector(s), esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const BLOB={},I=p=>BLOB[p]||(READY?p:BLANK),BLANK='data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==';let READY=false;
const app=$('#app'), KEY='h24builder1', wait=ms=>new Promise(r=>setTimeout(r,ms));
const WAS='h24was',ways=()=>{try{const k=localStorage.getItem(WAS+'k')||'',v=JSON.parse(localStorage.getItem(WAS)||'null');return(Array.isArray(v)?v:k?[{k,s:v&&typeof v==='object'?v:null}]:[]).filter(w=>w&&typeof w.k==='string'&&/^[a-f0-9]{8,80}$/.test(w.k))}catch{return[]}},
 wayPut=a=>{localStorage.removeItem(WAS+'k');if(a.length)localStorage.setItem(WAS,JSON.stringify(a));else localStorage.removeItem(WAS)},
 wayAdd=(k,s,blank,at,u)=>{const a=[blank?{k,e:1,l:s.lang,at}:{k,s,at,...(u?{u:1}:{})},...ways().filter(w=>w.k!==k)].slice(0,4);for(const n of[4,1,0])try{return wayPut(a.map((w,i)=>i<n||!w.s?w:{k:w.k,at:w.at}))}catch(e){}};
let elsewhere=false,atMem=null,aged=false,started=false,lastJ=null;
const AT='h24at',atAll=()=>{try{const v=JSON.parse(localStorage.getItem(AT)||'null');return v&&typeof v==='object'?v:null}catch{return null}},atOf=k=>{if(atMem&&atMem.k===k)return atMem.at;const v=atAll();return v&&v.k===k?+v.at||0:0},atPut=(k,at)=>{atMem={k,at:+at||0};if(elsewhere)return;try{localStorage.setItem(AT,JSON.stringify({k,at:+at||0}))}catch{}};
const fresh=()=>({club:'',lang:'de',v:3,step:'club',teams:[],teamsOwn:'',size:'',when:'',base:'',brand:'',wish:'',off:[],token:'',email:'',noMail:0,designs:[],q:{d:'',n:0},list:false,sid:Date.now().toString(36)+Math.random().toString(36).slice(2,7),ln:Math.random().toString(36).slice(2,10),ev:[],name:'',view:'hello',logos:{},crest:'',ownName:'',ownColor:'',pieces:[],active:null,msgs:[],players:[],pv:0,ideas:null,wishes:[],all:null,font:'archivo',facts:{}});
let st=fresh(), cfg={prices:Shelf.NOPRICES(),offer:{}}, undo=[], sel=null, add=null, busy=false, live='', sample=null, db=null, aiReady=null, canSee=false;
const H=window.claude?.h24;
started=!H;if(H)TESTING=false;const phase=()=>{const v=H?H.me()?.testing===true:true;if(v===TESTING)return false;TESTING=v;return true};
const way=()=>H?ways().find(w=>w.k!==H.key()):null; // the way back that the bar offers: the newest one that leads somewhere else than where this browser is
let shop={shelf:{},may:false,at:0};
const colorsOf=id=>shop.may?Shelf.colors(shop,id):Shelf.drawn(id), sells=id=>!shop.may||colorsOf(id).length>0, left=p=>shop.may&&!colorsOf(p.id).includes(p.color);
const sizesOf=p=>{const z=Shelf.sizes(shop,p.id,p.color);return z.length?z:Shelf.usual(p.id).map(size=>({size,ok:true}))}, cutName=id=>L(Shelf.CUTS[Shelf.CUT[id]]);
async function stock(){try{const v=H?await H.shelf():await fetch('shelf.test.json').then(r=>r.ok?r.json():null);if(v&&v.shelf&&typeof v.shelf==='object')shop={shelf:v.may?v.shelf:{},may:!!v.may,at:+v.at||0}}catch(e){console.warn('shelf',e?.code||e)}Q.key=Q.asked='';if(!busy)priced(true)}
const own8=x=>{if(Number.isInteger(x?.left))st.q={d:today8(),n:Math.max(0,MAX-x.left)}};
const stopped=e=>{if(Number.isInteger(e?.left))own8(e);else st.q.n=Math.max(0,st.q.n-1);const c=e?.code;return c==='rest'?null:c==='day'||c==='month'||c==='off'||c==='talk'?Z().rest.all:c==='long'?Z().rest.long:c==='busy'||c==='slow'?T().busy:c==='images'||c==='picture'?Z().rest.pic:T().fail};
const forEyes=async src=>{const i=new Image();i.src=src;await i.decode();const c=document.createElement('canvas');c.width=i.naturalWidth+40;c.height=i.naturalHeight+40;const x=c.getContext('2d');x.fillStyle='#8d99a3';x.fillRect(0,0,c.width,c.height);x.drawImage(i,20,20);return new Promise(r=>c.toBlob(r,'image/png'))};
try{lastJ=localStorage.getItem(KEY);const s=JSON.parse(lastJ);if(s?.v===3&&typeof(s.club??'')==='string')st={...fresh(),...s};else if(s?.lang)st.lang=s.lang}catch{}
const strange=k=>!!k&&((!!st.bk&&st.bk!==k)||(!!st.token&&st.token!==k));let foreign=!!H&&strange(H.key());
const nokey=!!H&&!!H.born?.()&&!st.bk&&!st.token&&!!(st.pieces.length||st.msgs.length);
const hashOf=t=>{let a=0xdeadbeef^t.length,b=0x41c6ce57;for(let i=0;i<t.length;i++){const c=t.charCodeAt(i);a=Math.imul(a^c,2654435761);b=Math.imul(b^c,1597334677)}a=Math.imul(a^(a>>>16),2246822507)^Math.imul(b^(b>>>13),3266489909);b=Math.imul(b^(b>>>16),2246822507)^Math.imul(a^(a>>>13),3266489909);return(4294967296*(2097151&b)+(a>>>0)).toString(36)},sig=s=>hashOf(JSON.stringify([s.pieces,s.players]));
const baseOf=(s,k)=>'at0' in s?+s.at0||0:atOf(k);
const LOST='h24lost',lostAdd=s=>{if(!(s?.pieces?.length||s?.msgs?.length))return;let a=[];try{a=JSON.parse(localStorage.getItem(LOST)||'[]')}catch{}
 try{const top=Array.isArray(a)?a[0]?.s:null;if(top&&top.ln&&top.ln===s.ln&&c0Of(top)===c0Of(s))return}catch{}/* round 3 (5): a step that is taken again (the letter's link, the way back) puts the same design there once: the newest entry with the same line and the same content is not written a second time */
 for(const n of[4,2,1])try{return localStorage.setItem(LOST,JSON.stringify([{at:Date.now(),s},...(Array.isArray(a)?a:[])].slice(0,n)))}catch{}};
const here=()=>!document.hidden&&document.hasFocus(),typed=()=>[...document.querySelectorAll('input,textarea')].some(n=>!['file','checkbox','radio','hidden','button','submit','color','range'].includes(n.type)&&n.value!==n.defaultValue),
 fresher=()=>{if(!aged||!here())return;if(busy||typed()||(tk()?dirty(st):JSON.stringify(st)!==lastJ)){aged=false;
  try{const cur=localStorage.getItem(KEY);try{const o=JSON.parse(cur),w=JSON.parse(lastJ);if(tk()&&o&&w&&'at0' in o&&o.token===st.token&&(o.bk||'')===(H?.key?.()||'')&&c0Of(o)===c0Of(w))for(const f of['at0','c0','tried','l0'])if(f in o)st[f]=o[f];else delete st[f]}catch{}lastJ=cur}catch{}
  if(!busy)save();return}location.reload()};
const stash=()=>{if(!started||elsewhere||foreign)return;if(aged)return void fresher();try{const cur=localStorage.getItem(KEY);if(cur!=null&&cur!==lastJ&&!here()){aged=true;return}/* written by another tab since this one last looked: this tab is the older one, unless the person is working in it right now */if(H){const k=H.key();if(k)st.bk=k}const j=JSON.stringify(st);localStorage.setItem(KEY,j);lastJ=j}catch{}};
const save=()=>{stash();keep();profile()};
const did=o=>{st.ev.push({t:Date.now(),...o});if(st.ev.length>300)st.ev.shift()};
const record=()=>JSON.parse(JSON.stringify({club:st.club,lang:st.lang,name:st.name,teams:who(),base:st.base,brand:st.otherBrand||st.brand,size:st.size,when:st.when,asked:st.q.n,saved:!!st.token,view:st.view,msgs:st.msgs.slice(-200).filter(m=>!(H&&m.list)).map(({r,text,t,nn})=>({r,text,t:t||0,...(nn?{nn:1}:{})})),wishes:st.wishes,pieces:st.pieces,players:st.players,ev:st.ev,own:st.ownName,logos:Object.entries(st.logos).map(([k,l])=>({key:k,name:l.name,crest:st.crest===k}))}));
let kept='',keepT,keeping=false;function keep(now){clearTimeout(keepT);keepT=setTimeout(async()=>{if(keeping)return keep();if(!db||!TESTING/* sixth review, point 9: the notice that we read along stands only with the test wording, so a visit is recorded only then */||busy||!(st.msgs.length||st.pieces.length))return;const body=record(),j=JSON.stringify(body);if(j===kept)return;keeping=true;try{await db.doc('sessions/'+st.sid).set({...body,at:new Date().toISOString()});kept=j}catch(e){console.warn('keep',e?.code||e)}keeping=false},now?0:2500)}
const logo=k=>LOGOS[k]||st.logos[k], ghost=pr=>pr?.what==='sponsor'&&/^up\d{1,9}$/.test(String(pr.value||''))&&!logo(pr.value), logoSrc=k=>st.logos[k]?.src||I('img/sponsor/'+LOGOS[k].file), crestSrc=c=>c.src||I('img/crest/'+c.crest);
/* Clubs are not in this page. Our server hands out the club somebody with a valid link names (client.js: /api/clubs, /api/club), one at a time, and the
   page keeps it only while it is open. Without our server (the page's own tests) they come from a file the tests put beside the page. */
const pxOf=l=>l?{...(l.vec?{vec:1}:l.ow?{ow:l.ow,oh:l.oh}:{}),...(l.colors?.length?{colors:l.colors}:{}),...(l.rim?{rim:l.rim}:{})}:{};
const picBlob=x=>new Blob([Uint8Array.from(atob(x.data),c=>c.charCodeAt(0))],{type:x.type});
async function takeClub(c){const{crest,sponsors,off,mine,state,...o}=c,club={...o,crest:null,sponsors:[],sure:state||{},mineOff:off||[],mineLogos:[]};
 const ready=async(x,p)=>{if(!x?.data)return null;try{if(!x.raw){BLOB[p]=URL.createObjectURL(picBlob(x));let m=null;try{m=await Logo.prepare(picBlob(x))}catch{}return{...x,_m:m}}const l=await Logo.prepare(picBlob(x));BLOB[p]=l.src;return{...l,_m:l}}catch(e){console.warn('club picture',e);return null}};
 const cr=await ready(crest,'img/crest/'+c.key);if(cr){club.crest=c.key;club.cm=pxOf(cr._m);club.main=cr.main;for(const k of['box','line','tiny'])if(cr[k])club[k]=1;if(!club.color)club.color=(cr.colors||[]).find(h=>{const[x,a,b]=lab(h);return Math.hypot(a,b)>22&&x<80})||''}
 if(!club.color)club.color='#14304f';if(!club.ink)club.ink=lab(club.color)[0]>62?'#14181f':'#fff';
 for(const s of sponsors||[]){if(s.pic){const l=await ready({...s.pic,raw:s.raw},'img/sponsor/'+s.key);if(!l)continue;LOGOS[s.key]={name:s.name,file:s.key,main:l.main||s.main||['#111111'],...(l.box||s.box?{box:1}:{}),...(l.line||s.line?{line:1}:{}),...(s.edge?{edge:1}:{}),...pxOf(l._m)}}club.sponsors.push(s.key)}
 for(const x of mine||[])try{club.mineLogos.push({as:x.as,name:x.name,l:await Logo.prepare(picBlob(x))})}catch(e){console.warn('club picture',e)}
 CLUBS[c.key]=club;return c.key}
let fixed=null;const fixture=()=>fixed||(fixed=(async()=>{try{const r=await fetch('clubs.test.json');if(r.ok)for(const c of Object.values((await r.json()).clubs))await takeClub(c)}catch(e){console.warn('clubs',e)}})());
let findWhy='';
const clubFind=async q=>{q=String(q||'').trim();findWhy='';if(q.length<2)return[];if(H){try{return(await H.clubs(q,st.lang)).clubs||[]}catch(e){console.warn('clubs',e?.code||e);findWhy=e?.code||'fail';return[]}}
 await fixture();let k=q.length<60?Team.find(q,st.lang):[];if(!k.length&&q.split(/\s+/).length>2){const s=Team.scan(q).club;if(s)k=[s]}return k.slice(0,8).map(k=>({key:k,name:CLUBS[k].name,town:CLUBS[k].town}))};
const stale=new Set();let fixing=Promise.resolve();
const clubLoad=async k=>{if(!k||k==='own')return false;if(CLUBS[k]&&!stale.has(k))return true;if(!H){await fixture();return!!CLUBS[k]}await fixing;try{await takeClub(await H.club(k));stale.delete(k);return true}catch(e){console.warn('club',e?.code||e);return!!CLUBS[k]}};
const fixClub=(kind,o)=>{if(!H?.fix||!CLUBS[st.club])return;const k=st.club;stale.add(k);fixing=fixing.then(()=>H.fix({club:k,kind,...o})).catch(e=>console.warn('fix',e?.code||e))};
const origP={},keepOrig=(k,blob,name)=>{if(!H?.original)return;if(blob.size>3145728){say('n',T().upBig(Logo.name(name)||T().theLogo));return}origP[k]=H.original(blob,name).then(r=>{if(st.logos[k]){st.logos[k].orig=r.sha;save()}return r.sha}).catch(e=>{console.warn('original',e?.code||e);say('n',ORIG_NO[st.lang==='da'?'da':'de'](Logo.name(name)||T().theLogo));draw();return''})};
const ORIG_NO={de:n=>`Die Originaldatei von ${n} konnten wir nicht speichern. Im Entwurf bleibt das Logo so, wie du es siehst. Für den Druck brauchen wir die Datei später noch einmal.`,da:n=>`Vi kunne ikke gemme originalfilen til ${n}. Logoet bliver i designet, som du ser det. Til trykket skal vi have filen en gang til senere.`};
const origOf=k=>Promise.resolve(st.logos[k]?.orig||origP[k]||'');
const own=()=>{const c=st.ownColor||'#14304f';return{name:st.ownName||T().yours,town:'',crest:null,color:c,ink:lab(c)[0]>62?'#14181f':'#fff',sponsors:[],own:1}};
const sponsorsNow=()=>[...club().sponsors.filter(k=>!st.off.includes(k)),...Object.keys(st.logos).filter(k=>k!==st.crest&&!st.logos[k].photo)];
const T=()=>S[st.lang], L=o=>o?.[st.lang]??o?.da, club=()=>{const b=CLUBS[st.club]||own(),u=st.logos[st.crest];return u?{...b,crest:st.crest,src:u.src,main:u.main,box:u.box,line:u.line,tiny:0}:b}, kr=n=>n.toLocaleString('da-DK',{minimumFractionDigits:n%1?2:0,maximumFractionDigits:2})+' kr';
const kit=()=>{if(!st.all||st.pieces.length<2)return null;const a=st.pieces.filter(p=>st.all.includes(p.id));return a.length>1?a:st.pieces},G=id=>GARMENTS[id], P=id=>st.pieces.find(p=>p.id===id), act=()=>P(st.active)||st.pieces[0];

const TONE={white:'#ffffff',black:'#111111',red:'#d0112b',yellow:'#ffd800',navy:'#1b2a52',green:'#0f6b4a',royal:'#1652b4',grey:'#b9bdc3',gold:'#b8924a'};
const toneOf=t=>TONE[t]||(/^#[0-9a-f]{6}$/.test(t||'')?t:'');
const lab=h=>{const c=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255).map(v=>v>.04045?((v+.055)/1.055)**2.4:v/12.92);const f=t=>t>.008856?Math.cbrt(t):7.787*t+16/116;const x=f((.4124*c[0]+.3576*c[1]+.1805*c[2])/.9505),y=f(.2126*c[0]+.7152*c[1]+.0722*c[2]),z=f((.0193*c[0]+.1192*c[1]+.9505*c[2])/1.089);return[116*y-16,500*(x-y),200*(y-z)]};
const dist=(a,b)=>{const p=lab(a),q=lab(b);return Math.hypot(...p.map((v,i)=>v-q[i]))};
const clash=(a,b)=>dist(a,b)<45||Math.abs(lab(a)[0]-lab(b)[0])<22;
const bg=p=>(PHOTO[`${G(p.id).img}-${p.color}-f`]||PHOTO[`${G(p.id).img}-${Shelf.drawn(p.id)[0]}-f`]||{c:'#ffffff'}).c, best=b=>lab(b)[0]>62?'black':'white';
const asset=(pr)=>{const c=club();if(pr.what==='crest')return c.crest?{...c,...(st.logos[st.crest]?pxOf(st.logos[st.crest]):c.cm||{}),src:crestSrc(c)}:null;if(pr.what==='sponsor'&&logo(pr.value))return{...logo(pr.value),src:logoSrc(pr.value)};return null};
function look(pr,b){ // -> {src?,color?,fixed?,lost?}
 const a=asset(pr), t=pr.tone||'auto';
 if(!a){const auto=TONE[best(b)],w=toneOf(t);const bad=!!w&&!pr.sure&&clash(w,b);return{color:!w||bad?auto:w,fixed:bad}}
 const mains=[a.main].flat(),bad=mains.filter(m=>clash(m,b)),rest=mains.length-bad.length,white=dist(b,'#ffffff')<40,isW=m=>dist(m,'#ffffff')<40;
 const fine=white&&rest>0&&bad.every(isW),part=!white&&rest>0&&bad.length>0&&!bad.includes(mains[0])&&!a.box&&!a.edge, hit=!pr.sure&&!a.box&&!a.edge&&bad.length>0&&!fine&&!part;
 if(toneOf(t)&&a.line){return!pr.sure&&clash(toneOf(t),b)?{src:a.src,color:TONE[best(b)],fixed:true}:{src:a.src,color:toneOf(t)}}
 if(hit)return{src:a.src,color:TONE[best(b)],fixed:true};
 if(a.line&&a===a&&pr.what==='crest'&&a.main!=='#000000')return{src:a.src,color:mains[0]};
 const cs=a.colors||[],rim=a.rim&&cs.some(c=>dist(c,a.rim)>=62)?[a.rim]:[],lost=!pr.sure&&!white&&((part&&bad[0])||(cs.length+rim.length>1&&[...rim,...cs].find(c=>dist(c,b)<32)));
 return{src:a.src,...(lost?{lost}:{})};
}
const shown=p=>p.prints.map(x=>{const k=look(x,bg(p));return k.fixed?{...x,tone:k.color===TONE.white?'white':'black'}:x}),inView=()=>st.pieces.map(p=>({...p,prints:shown(p)}));
const label=pr=>pr.what==='crest'?T().crest:pr.what==='sponsor'?(logo(pr.value)?(logo(pr.value).name||T().theLogo):ghost(pr)?T().theLogo:pr.value):pr.what==='name'?T().name:pr.what==='number'?T().number:pr.what==='initials'?T().initials:pr.value;
const ini=n=>{const w=String(n||'').trim().split(/\s+/).filter(Boolean);return((w[0]?.[0]||'')+(w.length>1?w.at(-1)[0]:'')).toUpperCase()};
let anon=false;const words=pr=>{if(anon&&['initials','name','number'].includes(pr.what))return pr.what==='initials'?'AB':pr.what==='number'?'10':st.lang==='da'?'NAVN':'NAME';const pl=st.players[st.pv];return pr.what==='initials'?ini(pl?.name)||'MJ':pr.what==='name'?(pl?.name||'JENSEN').split(' ').slice(-1)[0].toUpperCase():pr.what==='number'?String(pl?.number||'10'):pr.what==='crest'?club().name:ghost(pr)?'':String(pr.value||'')};

const Z=()=>T().start, who=()=>[...st.teams.map(i=>Z().o.teams[i]),st.teamsOwn].filter(Boolean).join(', ');
const firstPiece=()=>{const t=st.teams,w=st.brand==='Osaka'?'osaka':t.length&&t.every(i=>i===2||i===3)?'luzernjr':t.length&&t.every(i=>i===1)?'sofia':'luzern';return sells(w)?w:Object.keys(GARMENTS).find(k=>kind(k)==='top'&&sells(k))||w};

const sizeOf=(p,id)=>{const o=p.sizes?.[id];if(o!=null)return o;const same=st.pieces.filter(x=>group(x.id)===group(id));if(same.some(x=>p.sizes?.[x.id]&&p.sizes[x.id]!=='-'))return'-';if(p.piece&&same.some(x=>x.id===p.piece))return p.piece===id?p.size:'-';return same[0]?.id===id?p.size:'-'};
const setSize=(p,id,v)=>{p.sizes={...p.sizes,[id]:v};if(v!=='-')for(const x of st.pieces)if(x.id!==id&&group(x.id)===group(id)&&p.sizes[x.id]==null)p.sizes[x.id]='-'};
const gets=p=>st.pieces.filter(x=>sizeOf(p,x.id)!=='-');
const dupes=()=>{const m={};st.players.forEach(p=>{if(p.number)for(const x of gets(p))if(kind(x.id)==='top')m[x.id+p.number]=(m[x.id+p.number]||0)+1});return p=>p.number&&gets(p).some(x=>m[x.id+p.number]>1)};
const gaps=()=>{const w=new Set(st.pieces.flatMap(p=>p.prints.map(x=>x.what)));return st.players.reduce((n,p)=>n+(!p.name&&(w.has('name')||w.has('initials')))+(!p.number&&w.has('number'))+gets(p).filter(x=>!sizeOf(p,x.id)).length,0)};

const shirts=()=>{const t=st.pieces.filter(x=>G(x.id).spots.number),m=t.filter(x=>kind(x.id)!=='warm');return m.length?m:t};
function dress(){const on=[];for(const x of shirts())for(const w of['name','number']){const want=st.players.some(p=>p[w]&&gets(p).includes(x)),has=x.prints.some(q=>q.what===w);if(want&&!has&&!x.off?.[w]&&!x.prints.some(q=>q.spot===w)){x.prints.push({what:w,value:'',spot:w,tone:'auto',size:'m',auto:1});on.push(x)}else if(!want)x.prints=x.prints.filter(q=>!(q.what===w&&q.auto))}
 if(on.length)note([Z().list.on([...new Set(on)].map(x=>L(G(x.id))+' '+G(x.id).model).join(', '))],1);return on.length}
function wear(n){st.pv=n;const p=st.players[n],w=p?gets(p).filter(x=>shirts().includes(x)):[];if(w.length&&!w.includes(act())){st.active=w[0].id;sel=add=null}const d=dress();repaint(true);if(d&&!busy&&$('.log')){const t=document.createElement('template');t.innerHTML=chat();$('.log').innerHTML=t.content.querySelector('.log').innerHTML;$('.log').scrollTop=1e6}return d}

const MAX=100,WARN=80,today8=()=>new Date().toLocaleDateString('sv',{timeZone:'Europe/Copenhagen'});
const asked=()=>st.q.d===today8()?st.q.n:0, spent=()=>asked()>=MAX, spend=()=>{st.q={d:today8(),n:asked()+1}};

/* prices: the server works them out (POST /api/price) from the design and the number of each size, never from a name, and the page shows
   only what it answered. Without our server (the page's own tests) the same shared rules (shelf.js) reckon here. */
const said=()=>+((/^(?:ca\.? ?)?(\d{1,3})(?: \p{L}+)?$/u.exec(st.size||'')||[])[1]||0); // the number of people named at the start counts until there is a list
const count=p=>Math.max(0,Math.round(+(p.qty??(st.players.length?st.players.filter(r=>sizeOf(r,p.id)!=='-').length:said())))||0); // always a number: it is written into the page
const forCheck=x=>{if(x.what!=='crest'&&x.what!=='sponsor')return{};const a=asset(x);if(!a)return{};const o=x.what==='crest'?st.logos[st.crest]?.orig:st.logos[x.value]?.orig;return{spot:x.spot,size:['s','m','l'].includes(x.size)?x.size:'m',...(a.vec?{vec:true}:a.ow?{px:[a.ow,a.oh]}:{}),...(/^[a-f0-9]{64}$/.test(o||'')?{orig:o}:{})}};
const checkOf=(p,x)=>{const a=asset(x);if(!a||!(a.vec||a.ow))return null;const c=Check.print(p.id,p.color,{spot:x.spot,size:x.size||'m',...(a.vec?{vec:1}:{px:[a.ow,a.oh]})});return c&&{...c,has:a.ow}};
const fontId=()=>FONTS[st.font]?st.font:'archivo',fontOf=()=>FONTS[fontId()];
const order=()=>({club:CLUBS[st.club]?st.club:'own',font:fontId(),pieces:st.pieces.slice(0,8).map(p=>{const n=count(p),sizes={};if(st.players.length&&p.qty==null)for(const r of st.players){const z=sizeOf(r,p.id),k=Shelf.family(z)?Shelf.norm(z):'?';if(z&&z!=='-')sizes[k]=(sizes[k]||0)+1}return{id:p.id,color:p.color,prints:p.prints.slice(0,14).map(x=>({what:x.what,...forCheck(x)})),sizes,open:Math.max(0,n-Object.values(sizes).reduce((a,b)=>a+b,0))}})});
const Q={key:'',val:null,asked:'',t:0,n:0};
function quote(){const o=order(),k=JSON.stringify([o,shop.at,shop.may,cfg,FONTS_OK]);if(k===Q.key)return Q.val;
 if(!H){Q.key=k;return Q.val=Shelf.quote({...o,shelf:shop.shelf,may:shop.may,prints:cfg.prices,offer:cfg.offer.pct})}
 if(Q.asked!==k){Q.asked=k;clearTimeout(Q.t);const n=++Q.n;Q.t=setTimeout(async()=>{let v=null;try{v=await H.price(o)}catch(e){console.warn('price',e?.code||e)}if(n!==Q.n)return;Q.key=k;Q.val=v;priced()},Q.val?250:0)}
 return Q.val&&{...Q.val,old:1}}
const lineOf=(q,id)=>q?.lines?.find(l=>l.id===id), r2=n=>Math.round(n*100)/100;
const tag=(l,v)=>v==null?'':l.from?T().from(kr(v)):kr(v), nameOf=id=>`${L(G(id))} ${G(id).model}`;
const fromTag=k=>{const z=colorsOf(k).flatMap(c=>Shelf.sizes(shop,k,c)),v=Shelf.from(shop,k);return v==null?'':new Set(z.map(x=>x.price)).size>1?T().from(kr(v)):kr(v)};
const whys=q=>{if(!q||q.can_order)return[];const w=T().why,of=k=>q.lines.filter(l=>l.faults.some(x=>x.kind===k)),sz=k=>of(k).map(l=>`${nameOf(l.id)} ${l.faults.filter(x=>x.kind===k).map(x=>x.size).join(', ')}`).join('; ');
 return q.why.map(c=>c==='soldout'||c==='size'?w[c](sz(c)):c==='gone'?w.gone(of('gone').map(l=>nameOf(l.id)).join(', ')):c==='color'?w.color(of('color').map(l=>`${nameOf(l.id)}, ${L(COLORS[l.color])}`).join('; ')):c==='logo'?q.lines.flatMap(l=>l.faults.filter(x=>x.kind==='logo').map(x=>{const pr=P(l.id)?.prints.find(y=>y.spot===x.spot);return w.logo(pr?label(pr):T().theLogo,nameOf(l.id),x)})).join(' '):w[c]).filter(Boolean)};

const snap=()=>{undo.push(JSON.stringify([st.pieces,st.players,st.active]));if(undo.length>40)undo.shift()};
function put(p,pr,notes){
 const g=G(p.id);
 if(pr.what==='initials'){pr.value='';if(!SMALL.includes(pr.spot)||!g.spots[pr.spot]&&!Measure.no(p.id,pr.spot)){const k=SMALL.find(k=>g.spots[k]&&!g.spots[k].brand&&!p.prints.some(x=>x.spot===k));if(!k){notes.push(T().iniNo(nameOf(p.id)));return false}if(pr.spot)notes.push(T().iniAt(L(SPOTS[k])));pr.spot=k}}
 if(pr.noink){const i=pr.noink,o=p.prints.find(x=>x.what===pr.what&&x.value===pr.value);delete pr.noink;if(o){pr.tone=o.tone||'auto';if(o.ink)pr.ink=o.ink}notes.push(i.near?T().ink.near(Ink.name(i),Ink.name(i.near)):T().ink.none(Ink.name(i)))}
 let s=g.spots[pr.spot];const why=!s&&Measure.no(p.id,pr.spot);
 if(why){const free=['heart','arm_left','arm_right','low_back','neck'].find(k=>g.spots[k]&&!g.spots[k].brand&&!p.prints.some(x=>x.spot===k));
  if(!free){notes.push(T().nofull[why]);return false}
  pr.spot=free;s=g.spots[free];notes.push(T().noplace[why](L(SPOTS[free])))}
 if(!s){pr.spot=Object.keys(g.spots).find(k=>!g.spots[k].brand&&!p.prints.some(x=>x.spot===k))||Object.keys(g.spots).find(k=>!g.spots[k].brand);s=g.spots[pr.spot]}
 if(s.brand){const free=['chest','arm_left','arm_right','belly','leg_left','leg_back','waist_back'].find(k=>g.spots[k]&&!p.prints.some(x=>x.spot===k));
  if(!free){notes.push(T().brandfull(g.brand));return false}
  pr.spot=free;notes.push(T().brandspot(g.brand,L(SPOTS[free])))}
 pr.size=['s','m','l'].includes(pr.size)?pr.size:'m';if(p.off)delete p.off[pr.what];
 if(p.prints.some(x=>x.sure&&x.what===pr.what&&x.value===pr.value&&x.tone===pr.tone))pr.sure=1; // bigger or elsewhere: what they insisted on stays
 {const o=p.prints.find(x=>x.what===pr.what&&x.value===pr.value);if(pr.what==='text'&&pr.arc==null&&o?.arc)pr.arc=1;if(pr.what!=='text'||!pr.arc)delete pr.arc;if(!pr.ink&&o?.ink&&o.tone===pr.tone)pr.ink=o.ink;if(pr.ink&&Ink.read(Ink.name(pr.ink))?.hex!==pr.tone)delete pr.ink}
 const o0=p.prints.find(x=>x.what===pr.what&&x.value===pr.value),was={lost:!!o0&&!!look(o0,bg(p)).lost,small:!!o0&&checkOf(p,o0)?.level==='small'};
 p.prints=p.prints.filter(x=>x.spot!==pr.spot);p.prints.push(pr);
 const k=look(pr,bg(p));if(k.fixed)notes.push(T().clash(pr.what==='text'?words(pr):label(pr),L(COLORS[p.color]),k.color===TONE.white?T().white:T().black));
 if(k.lost&&!was.lost)notes.push(T().lost(label(pr),L(COLORS[p.color])));{const c=checkOf(p,pr);if(c?.level==='small'&&!was.small)notes.push(T().chk.note(label(pr),c))}
 if(pr.what==='sponsor'&&!logo(pr.value)){if(!H)notes.push(T().temp(pr.value));else if(!busy)notes.push(Z().hunt.name(pr.value))}if(pr.what==='crest'&&!club().crest)notes.push(T().nocrest);
 return true;
}
function piece(id,color,notes){
 const g=G(id);if(!g)return null;let p=P(id);const cs=colorsOf(id);
 if(color&&cs.length&&!cs.includes(color)){notes.push(T().nocolor(`${L(g)} ${g.model}`,L(COLORS[color])||color,cs.map(c=>L(COLORS[c])).join(', ')));color=null}
 if(!p){p={id,color:cs.includes(color)?color:cs[0]||(Shelf.drawn(id).includes(color)?color:Shelf.drawn(id)[0]),prints:[],qty:null};st.pieces.push(p);if(!cs.length)notes.push(T().goneG(`${L(g)} ${g.model}`))}
 else if(color&&color!==p.color&&Shelf.drawn(id).includes(color)){p.color=color;const b=bg(p);p.prints.forEach(x=>{delete x.sure;const k=look(x,b);if(k.fixed)notes.push(T().clash(x.what==='text'?words(x):label(x),L(COLORS[color]),k.color===TONE.white?T().white:T().black));if(k.lost)notes.push(T().lost(label(x),L(COLORS[color])))})}
 return p;
}
const logoKey=v=>{const n=x=>x.toLowerCase().replace(/[^\p{L}\d]/gu,''),q=n(v);return logo(v)?v:q.length<2?v:[...new Set([...Object.keys(st.logos).reverse(),...club().sponsors,...Object.keys(LOGOS)])].find(k=>{const m=n(logo(k)?.name||'');return q.length<3?m===q:m.startsWith(q)})||v};
const SMALL=['low_left','low_right','heart','arm_left','arm_right','leg_left'];
function clean(a){const what=['crest','sponsor','text','name','number','initials'].includes(a.what)?a.what:'text',t=a.tone,ink=typeof t==='string'&&!TONE[t]&&t!=='auto'&&t!=='original'?Ink.read(t):null;
 return{what,value:what==='initials'||a.value==null?'':a.what==='sponsor'?logoKey(String(a.value).slice(0,40)):String(a.value).slice(0,40),spot:String(a.spot||''),tone:ink?ink.hex||'auto':t||'auto',...(ink?ink.hex?{ink:{sys:ink.sys,code:ink.code}}:{noink:ink}:{}),size:a.size,...(a.sure===true?{sure:1}:{}),...(what==='text'&&a.arc!=null?{arc:a.arc===true||a.arc===1?1:0}:{})}}
function run(actions,on=st.active){
 const notes=[];let choices=null;snap();const moved=st.active!==on,was0=st.active,hit=new Set();let front='';
 const at=id=>{const p=P(id)||(!G(id)&&(P(on)||act()));if(p)hit.add(p.id);return p||(G(id)?(hit.add(id),piece(id,null,notes)):null)};
 for(const a of Array.isArray(actions)?actions:[]){try{
  for(const k of['piece','id','from'])if(a?.[k]==='open')a[k]=P(on)?on:act()?.id||firstPiece();
  if(a.do==='piece'){const had=P(a.id),p=piece(a.id,a.color,notes);if(p){if(had)hit.add(p.id);else front=p.id}}
  else if(a.do==='swap'){const o=P(a.from);if(o&&G(a.to)){const was=o.prints;st.pieces=st.pieces.filter(x=>x!==o);const p=piece(a.to,a.color||(colorsOf(a.to).includes(o.color)?o.color:null),notes);p.qty=o.qty;p.off={...p.off,...o.off};was.forEach(x=>put(p,{...x,sure:p.color===o.color?x.sure:undefined},notes));st.players.forEach(r=>{if(r.piece===a.from)r.piece=a.to;if(r.sizes?.[a.from]!=null){r.sizes[a.to]=r.sizes[a.from];delete r.sizes[a.from]}});if(on===a.from)on=p.id;front=p.id}}
  else if(a.do==='drop'){st.pieces=st.pieces.filter(p=>p.id!==a.id);if(st.active===a.id)st.active=st.pieces[0]?.id||null}
  else if(a.do==='print'){for(const p of a.piece==='all'?st.pieces:[at(a.piece)].filter(Boolean)){const c=clean(a);if(a.piece==='all')hit.add(p.id);if(a.piece==='all'&&!G(p.id).spots[c.spot])continue;put(p,c,notes)}}
  else if(a.do==='unprint'){const p=G(a.piece)?P(a.piece):P(on)||act();if(p)hit.add(p.id),keepOff(p,a.spot),p.prints=p.prints.filter(x=>x.spot!==a.spot)}
  else if(a.do==='show'){if(P(a.piece))front=a.piece,st.all=null}
  else if(a.do==='all'){st.all=(Array.isArray(a.pieces)?a.pieces:[]).filter(k=>P(k));sel=add=null}
  else if(a.do==='players'){st.players=(a.rows||[]).slice(0,200).map(r=>({name:String(r.name||''),number:String(r.number||''),size:String(r.size||''),piece:G(r.piece)?r.piece:''}));st.pv=0;if(st.players.length)st.list=true;st.pieces.forEach(p=>p.qty=null);dress()}
  else if(a.do==='list')st.list=true;
  else if(a.do==='qty'){const p=P(a.piece);if(p)p.qty=Math.max(0,Math.round(+a.n)||0)}
  else if(a.do==='ideas')st.ideas=(a.items||[]).slice(0,3).map(i=>({title:String(i.title||''),why:String(i.why||''),pieces:(i.pieces||[]).filter(p=>G(p.id)&&sells(p.id)).slice(0,3)}));
  else if(a.do==='logo'&&a.key==='club'){st.crest=''}
  else if(a.do==='logo'&&a.as==='photo'){if(st.logos[a.key])st.logos[a.key].photo=1;if(st.crest===a.key)st.crest=''}
  else if(a.do==='logo'&&a.as==='wrong'){if(st.logos[a.key]?.ask)unlogo(a.key)}
  else if(a.do==='logo'){const l=st.logos[a.key];if(l){if(a.name)l.name=String(a.name).slice(0,40);if(a.as==='crest')setCrest(a.key);else if(a.as==='sponsor'){delete l.ask;if(st.crest===a.key)st.crest='';fill(a.key);asSponsor(a.key)}}}
  else if(a.do==='club'&&!CLUBS[st.club]){if(a.name)st.ownName=String(a.name).slice(0,50);if(/^#[0-9a-f]{6}$/i.test(a.color||''))st.ownColor=a.color}
  else if(a.do==='choices')choices=(a.options||[]).slice(0,4).map(String);
  else if(a.do==='wish')notes.push(...wish(a.text,on));
  else if(a.do==='font'){if(FONTS[a.id]){st.font=a.id;fontLoad()}}
  else if(a.do==='fact'){const k=['logo_ok','model','pays','h24'].includes(a.key)?a.key:'',v=String(a.value??'').replace(/\s+/g,' ').trim().slice(0,80);if(k&&v)st.facts={...st.facts,[k]:v}}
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

const unlogo=k=>{const l=st.logos[k];if(!l)return;for(const p of st.pieces)for(const x of p.prints)if(x.what==='sponsor'&&x.value===k){x.value=l.name;x.tone='auto'}if(st.crest===k)st.crest='';delete st.logos[k];st.msgs.forEach(m=>{if(m.confirm===k)delete m.confirm});undo=[]};
const keepOff=(p,spot)=>{const w=p.prints.find(x=>x.spot===spot)?.what;if(w==='name'||w==='number')p.off={...p.off,[w]:1}};

const upNew=()=>{for(;;){const k='up'+(100000000+Math.floor(Math.random()*900000000));if(!st.logos[k])return k}},upOf=(club,name,taken)=>{for(let i=0;;i++){const k='up'+(100000000+parseInt(hashOf('logo|'+club+'|'+name+(i?'|'+i:'')),36)%900000000);if(!taken.has(k)){taken.add(k);return k}}};
const picsOf=l=>{const s=new Set();for(const d of listOf(l))for(const p of listOf(d?.pieces))for(const x of listOf(p?.prints))if(x?.what==='sponsor'&&typeof x.value==='string')s.add(x.value);return s};
const setCrest=k=>{st.crest=k;const l=st.logos[k],c=(l.colors||[]).find(h=>{const[x,a,b]=lab(h);return Math.hypot(a,b)>22&&x<80});if(!CLUBS[st.club]&&c&&!st.ownColor)st.ownColor=c;if(CLUBS[st.club])origOf(k).then(s=>s&&fixClub('crest',{orig:s}))};
const asSponsor=k=>{if(CLUBS[st.club])origOf(k).then(s=>s&&fixClub('sponsor_add',{orig:s,name:st.logos[k]?.name||''}))};
const fill=k=>{const n=x=>String(x).toLowerCase().replace(/[^\p{L}\d]/gu,''),m=n(logo(k).name);let hit=0;if(m.length>1)for(const p of st.pieces)for(const x of p.prints)if(x.what==='sponsor'&&!logo(x.value)){const q=n(x.value);if(q===m||(q.length>3&&m.startsWith(q))||(m.length>3&&q.startsWith(m))){x.value=k;hit++}}return hit};
async function bring(files,spot,own,photo){
 const got=[],n=[],m9=mark9();/* round 2 (B-5): a picture still being prepared when another design comes onto the page is not put into that one */
 for(const f of [...files].slice(0,6)){if(/pdf|postscript|illustrator/.test(f.type)||/\.(pdf|ai|eps|cdr)$/i.test(f.name)){n.push(T().upPdf(f.name));continue}
  if(f.size>12e6){n.push(T().upBad(f.name));continue}
  try{const t=/\.svg$/i.test(f.name)?'image/svg+xml':f.type,l=await Logo.prepare(new Blob([f],{type:t}));if(!still9(m9))return;const k=upNew();st.logos[k]={...l,name:Logo.name(f.name)};keepOrig(k,new Blob([f],{type:t}),f.name);got.push(k);if(l.small)n.push(T().upSmall(st.logos[k].name||T().theLogo));did({upload:k,name:f.name})}catch(e){console.warn('upload',e);n.push(T().upBad(f.name))}}
 if(!got.length){note(n);if(st.view==='welcome'&&n.length)st.view='studio';if(st.view==='hello'&&n.length)st.oops=n[0];return draw()}
 if(own){setCrest(got[0]);note(n);return draw()}
 if(spot){snap();const p=act();for(const k of got){fill(k);put(p,{what:'sponsor',value:k,spot,tone:'auto',size:'m'},n)}note(n);return draw()}
 if(st.view==='hello'||st.view==='home'){if(st.club){if(!club().crest||own)setCrest(got[0])}else{st.club='own';setCrest(got[0]);step()}return draw()}
 if(busy||spent()){note([...n,T().upLater]);return draw()}
 if(photo)return ask(Z().photoSay,got,1);
 note(n);{const nm=got.map(k=>st.logos[k].name).filter(Boolean),line=T().upSay(nm,got.length),s=aiWords(line);ask(line,got,s===2&&nm.some(x=>Names.hasFirst(x))?0:s)}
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
async function hunt(a){const as=['crest','sponsors'].includes(a.as)?a.as:'sponsor',name=String(a.name||'').slice(0,40),url=String(a.url||'').slice(0,200),site=url.replace(/^https?:\/\/(www\.)?/i,'').split('/')[0],sid=st.sid;let n=0,fed=false;
 try{for(const x of(await H.logo({url,name,as,...(CLUBS[st.club]||as==='sponsor'?{}:{own:st.ownName||''})})).items){try{const l=await Logo.prepare(new Blob([Uint8Array.from(atob(x.data),c=>c.charCodeAt(0))],{type:x.type}));if(st.sid!==sid)return;const k=upNew();st.logos[k]={...l,name:String(as==='sponsors'?x.name||site:name||x.name||site).slice(0,40),site,...(x.orig?{orig:x.orig}:{})};if(as==='crest')setCrest(k);else{fill(k);asSponsor(k)}n++;if(as!=='sponsors')break}catch(e){console.warn('logo',e)}}}catch(e){console.warn('hunt',e?.code||e);fed=e?.code==='federation'}
 if(st.sid!==sid)return;const h=Z().hunt;did({hunt:fed?'':site,got:n});say('n',fed?Z().fed:!n?h.none(site):as==='sponsors'?h.many(n,site):h.got(name||site,site));if(!busy)draw();else save()}
async function seek(a){const name=String(a.name||'').replace(/\s+/g,' ').trim().slice(0,40),town=String(a.town||club().town||'').replace(/\s+/g,' ').trim().slice(0,40),sid=st.sid,h=Z().hunt;if(name.length<2||!H?.sponsor)return;let k='',site='',err='';
 try{const r=await H.sponsor({name,town,lang:st.lang});site=String(r.site||'');const x=r.items?.[0];
  if(x){const l=await Logo.prepare(new Blob([Uint8Array.from(atob(x.data),c=>c.charCodeAt(0))],{type:x.type}));if(st.sid!==sid)return;k=upNew();st.logos[k]={...l,name,site,ask:1,...(x.orig?{orig:x.orig}:{})};fill(k)}}catch(e){console.warn('seek',e?.code||e);err=e?.code==='list'||e?.code==='names'?'people':'fail'}
 if(st.sid!==sid)return;did({seek:name,site,got:k?1:0});if(k)say('a',h.ask(name,site),{confirm:k});else say('n',err&&!site?h[err](name):site?h.none(site):h.nosite(name));/* an error is said as an error: nothing was searched (third review, 29 Dec) */if(!busy)draw();else save()}
let doubt=null;
const whole=d=>{let t=' '+String(d.text||'').slice(0,20000).normalize('NFC').toLowerCase()+' ';/* NFC as in list.js (fifth review): letters typed as letter plus mark are put together, as the rows are */for(const r of d.rows)for(const w of[...String(r.name||'').toLowerCase().split(/\s+/),String(r.number||'').toLowerCase(),String(r.size||'').toLowerCase()]){if(!w)continue;const i=t.indexOf(w);if(i>=0)t=t.slice(0,i)+' '+t.slice(i+w.length)}return!/[\p{L}\p{N}]/u.test(t.replace(/(^|[^\p{L}\p{N}])(und|og|and|nr|no)(?=[^\p{L}\p{N}])/giu,' '))};
const doubtHtml=()=>{if(!doubt)return'';const z=Z().names,d=doubt,opening=d.at!=='ask',b=(a,t)=>`<button data-a="${a}">${t}</button>`;
 return`<div class="doubt" role="group" aria-label="${z.h}"><p ${opening?'class="oops" ':''}role="status">${esc(d.kind==='rest'?z.rest(d.rows.length):d.kind==='kept'?z.kept:d.kind==='tolist'?z.toList:d.kind==='maybe'?z.ask:opening?Z().listLater:z.offer(d.rows.length,st.pieces.some(p=>p.qty!=null)))}</p>${d.kind==='maybe'?`<div class="ch">${b('namesyes',z.yes)}${b('namesno',z.no)}</div>`:d.kind==='list'&&!opening?`<div class="ch">${b('namesyes',z.take)}${b('namesno',z.leave)}</div>`:''}</div>`};
const inList=rows=>rows.length>0&&rows.every(r=>st.players.some(p=>p.name===r.name&&String(p.number??'')===String(r.number??'')&&String(p.size??'')===String(r.size??'')));
const names=(text,at,logos)=>{const k=Team.kind(text);if(k.kind==='no')return false;doubt={text,at,kind:k.kind,rows:k.rows,...(logos?{logos}:{})};if(at==='ask'&&k.kind==='list'&&inList(k.rows)&&!whole(doubt))doubt.kind='rest';did({names:doubt.kind});draw();return true};
const aiWords=t=>{const k=Team.kind(t).kind;return k==='list'?0:k==='maybe'?2:1};
async function ask(text,logos,sure){
 text=text.trim();if(!text||busy)return;hush();doubt=null;
 if(!sure&&names(text,'ask',logos))return;
 if(spent()){if(st.view==='welcome')st.view='studio';if(!st.pieces.length){piece(firstPiece(),null,[]);st.active=st.pieces[0].id}if(st.msgs.at(-1)?.text!==Z().rest.now)say('n',Z().rest.now);return draw()}
 const on=st.view==='proposal'||kit()?'':act()?.id||'',hand=[...(st.missed||[]),...changed(st.seen,design())].slice(-20),pr=on&&sel&&act().prints.find(p=>p.spot===sel),picked=pr?`${label(pr)} at ${sel}`:'';st.seen=design();st.missed=[];const heard=()=>{st.missed=changed(st.seen,design())};say('u',text,{...(sure===2?{nn:1}:{}),...(logos?{logos}:{}),...(on?{on}:{}),...(hand.length?{hand}:{}),...(picked?{picked}:{})});st.view=st.view==='proposal'?'proposal':'studio';busy=true;live='';sel=add=null;
 const my=++askN,m9=mark9(),gone9=()=>{if(askN===my&&still9(m9))return false;if(askN===my){askN++;busy=false;live=''}return true};draw();
 await aiReady;if(gone9())return;
 if(!sample){busy=false;say('n',T().noai);(logos||[]).forEach(k=>{if(!CLUBS[st.club]&&!st.crest)setCrest(k)});if(!st.pieces.length){piece(firstPiece(),null,[]);st.active=st.pieces[0].id}return draw()}
 spend();
 const h=[];for(const m of st.msgs.slice(-24)){const role=m.r==='a'?'assistant':'user';let c=m.r==='n'?`(The page changed this by itself: ${m.text})`:m.r==='a'?(m.raw||m.text):m.logos?`${m.text}\n(Uploaded just now: ${m.logos.map(k=>`key ${k}, file name "${st.logos[k]?.name||'says nothing'}"`).join('; ')}. ${canSee?'The picture is attached. Look at it.':'You cannot see the picture; go by the name.'})`:m.text;if(m.picked)c=`(Selected with a click: ${m.picked})\n${c}`;if(m.on)c=`(Open on the screen: ${m.on})\n${c}`;if(m.hand?.length&&m.r==='u')c=`(Changed on the page by hand since your last answer: ${m.hand.join('; ')})\n${c}`;if(h.length&&h[h.length-1].role===role)h[h.length-1].content+='\n'+c;else h.push({role,content:c})}
 if(h[0].role==='assistant')h.unshift({role:'user',content:'(The person has just arrived.)'});
 let screen='';const told=selmaPrompt({...st,pieces:inView(),open:on,who:who()},cfg.prices,{...club(),sponsors:sponsorsNow().filter(k=>!st.logos[k])},logo,false,shop).replace(/NOW ON THE SCREEN\n[\s\S]*?\n\n(?=HOW YOU ACT\n)/,x=>{screen=x;return''});
 h.at(-1).content=`(Written by the page, not by the person)\n${screen}(End of what the page wrote)\n${h.at(-1).content}`;
 h[0].content=told+'\n\n=== THE CONVERSATION ===\n'+h[0].content;
 try{
  if(H){const eyes=logos?await Promise.all(logos.map(k=>forEyes(st.logos[k].src))):[];if(gone9())return;const r=await H.talk({st:{...st,pieces:inView(),open:on,who:who()},text,notNames:sure===2,pics:eyes,logos,onText:t=>{if(askN!==my)return;live=t;showLive(t)}});if(gone9())return;own8(r);heard();const[t,acts]=parse(r.text),x=acts?run(acts,on||undefined):{notes:[]};x.notes.push(...promised(t,acts,text,on));say('a',t||'…',{raw:1,choices:x.choices});note(x.notes);st.seen=design();for(const a of(Array.isArray(acts)?acts:[]).filter(a=>a?.do==='fetch'||a?.do==='find').slice(0,3))a.do==='find'?seek(a):hunt(a);
  }else{const pics=logos&&canSee?await Promise.all(logos.map(k=>forEyes(st.logos[k].src))):null;const r=await sample(h,{cache:false,...(pics?{images:pics}:{}),modelTier:'default',onText:({text:t})=>{if(askN!==my)return;live=t;showLive(t)}});if(gone9())return;
  heard();const [t,acts]=parse(r.text);const x=acts?run(acts,on||undefined):{notes:[]};x.notes.push(...promised(t,acts,text,on));say('a',t||'…',{raw:r.text,choices:x.choices});note(x.notes);st.seen=design()}
 }catch(e){console.warn(e);if(gone9())return;if(H&&(e?.code==='list'||e?.code==='names')){/* the server's own check said so: the sentence is taken out of the talk again and the person is asked */const i=st.msgs.findLastIndex(m=>m.r==='u');if(i>=0)st.msgs.splice(i,1);st.q.n=Math.max(0,st.q.n-1);doubt={text,at:'ask',kind:e.code==='list'?'list':'maybe',rows:Team.kind(text).rows,...(logos?{logos}:{})}}else if(live&&e?.code!=='refused'&&parse(live)[0])say('a',parse(live)[0]);if(H&&doubt){}else if(H){const w=stopped(e);if(w)say('n',w)}else say('n',e?.code==='rate_limited'?T().busy:e?.code==='not_granted'?T().noai:T().fail)}
 if(asked()>=WARN&&!spent()&&st.warned!==today8()&&(st.warned=today8()))say('n',Z().rest.soon(MAX-WARN));if(spent())say('n',Z().rest.now);
 busy=false;live='';draw();keep(1);
}

let ctx;const tw=(s,w)=>{ctx??=document.createElement('canvas').getContext('2d');ctx.font=`${w} 100px ${fontOf().css}`;return Math.max(30,ctx.measureText(s).width)};
const fontLoad=()=>{const f=fontOf();document.fonts?.load(`${f.w} 100px ${f.css}`,'AÅÜ 10').then(()=>{if(!busy)draw()},()=>{})};
const ARC=1.35,r1=n=>Math.round(n*10)/10;let arcN=0;
const arcOf=L=>{const t=Math.min(1.25,Math.max(.35,L/620)),R=L/t,s=R*(1-Math.cos(t/2)),x=80*Math.sin(t/2)+6;return{R:r1(R),W:r1(2*R*Math.sin(t/2)+2*x),H:r1(s+98),x:r1(x),y:r1(s+96)}};
function art(pr,b){const k=look(pr,b);if(k.src)return k.color?`<span class="mk" style="background:${esc(k.color)};--m:url('${k.src}')"></span>`:`<img src="${k.src}" alt="">`;if(ghost(pr))return'';const f=fontOf(),s=words(pr),w=tw(s,f.w)*1.04,as=`font-family="${f.css}" font-weight="${f.w}" font-size="100" fill="${esc(k.color)}"`;
 if(pr.arc&&pr.what==='text'&&s.trim().length>1){const A=arcOf(w),id='arc'+(arcN++);return`<svg class="arc" viewBox="0 0 ${A.W} ${A.H}" preserveAspectRatio="xMidYMid meet"><path id="${id}" d="M${A.x} ${A.y}A${A.R} ${A.R} 0 0 1 ${r1(A.W-A.x)} ${A.y}" fill="none"/><text text-anchor="middle" ${as}><textPath href="#${id}" startOffset="50%">${esc(s)}</textPath></text></svg>`}
 return`<svg viewBox="0 0 ${w} 76" preserveAspectRatio="xMidYMid meet"><text x="${w/2}" y="74" text-anchor="middle" ${as}>${esc(s)}</text></svg>`}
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
 const prs=p.prints.filter(x=>g.spots[x.spot]?.v===v).map(x=>{const s=at(p,x.spot),z={s:.72,m:1,l:1.25}[x.size]||1,ah=x.arc&&x.what==='text'?ARC:1;return`<${live?`button type="button" data-in="${x.spot}" aria-label="${esc(label(x))}"`:`span data-in="${x.spot}"`} class="pr ${live&&sel===x.spot?'sel':''}" ${live?`data-pr="${x.spot}"`:''} style="left:${s.x}%;top:${s.y+s.h*z*(ah-1)/2}%;width:${s.w*z}%;height:${s.h*z*ah}%${s.rot?`;rotate:${s.rot}deg`:''}">${art(x,b)}</${live?'button':'span'}>`}).join('');
 const sp=live&&add?.what?Object.entries(g.spots).filter(([k,s])=>s.v===v&&(add.what!=='initials'||SMALL.includes(k))).map(([k])=>[k,at(p,k)]).map(([k,s])=>`<button class="spot ${s.brand?'br':''}" data-spot="${k}" aria-label="${esc(L(SPOTS[k]))}" style="left:${s.x}%;top:${s.y}%;width:${s.w}%;height:${s.h}%${s.rot?`;rotate:${s.rot}deg`:''}"></button>`).join(''):'';
 return`<figure class="v ${a?'arm':''}"><div class="g" data-v="${v}" style="aspect-ratio:${a?'272/'+(CUT[g.cut].h||480):ph.w+'/'+ph.h}">${a?arm(p,v==='left'):`<img class="ph" src="${I(`img/${g.img}-${p.color}-${v==='back'?'b':'f'}.webp`)}" alt="${esc(L(g))}">`}${v==='front'?p.prints.filter(x=>x.spot==='arm_right'||x.spot==='arm_left').map(x=>{const f=onFront(p,x.spot),z={s:.72,m:1,l:1.25}[x.size]||1;return`<span class="pr tiny" data-mini="${x.spot}" style="left:${f.x}%;top:${f.y}%;width:${f.w*z}%;height:${f.h*z}%;rotate:${f.rot}deg">${art(x,b)}</span>`}).join(''):''}${prs}${sp}</div><figcaption>${T()[v]}</figcaption></figure>`}
const views=(p,live)=>{const s=G(p.id).sleeve;return`<div class="views ${s?'':'two'}">${(s?['right','front','left','back']:['front','back']).map(v=>view(p,v,live)).join('')}</div>`};

const kitView=a=>`<div class="views kit" style="--n:${Math.min(a.length,3)}">${a.map(p=>`<button class="kc" data-p="${p.id}"><span class="mini">${view(p,'front')}${view(p,'back')}</span><b>${L(G(p.id))}</b><small>${G(p.id).brand} ${G(p.id).model}${(l=>l&&l.unit!=null?', '+tag(l,l.print==null?l.unit:l.each)+(p.prints.length&&l.print==null?' '+T().noPrint:''):'')(lineOf(quote(),p.id))}</small></button>`).join('')}</div>`; // a price that leaves the prints out says so on the card itself, at every width (page reviewer H, 29 Dec: in "Alles zeigen" the price stood bare, and on a phone the sentence about print in the foot is hidden)
const main=()=>{const a=kit();return a?kitView(a):views(act(),true)};
let ro;function links(){document.querySelectorAll('.views').forEach(V=>{V.querySelector('.links')?.remove();const R=V.getBoundingClientRect(),sx=V.scrollLeft-R.left,sy=V.scrollTop-R.top;let d='';
 V.querySelectorAll('[data-mini]').forEach(m=>{const big=V.querySelector(`.arm [data-in="${m.dataset.mini}"]`);if(!big)return;const g=big.closest('.g').getBoundingClientRect(),a=big.getBoundingClientRect(),b=m.getBoundingClientRect(),r=m.dataset.mini==='arm_right';if(r?g.right>b.left+b.width:g.left<b.right-b.width)return;
  const x1=(r?g.left+g.width*.87:g.right-g.width*.87)+sx,y1=a.top+a.height/2+sy,x2=(r?b.left-3:b.right+3)+sx,y2=b.top+b.height/2+sy;d+=`<path d="M${x1} ${y1}L${x2} ${y2}"/><circle cx="${x1}" cy="${y1}" r="4.5"/><circle cx="${x2}" cy="${y2}" r="4.5"/>`});
 if(d)V.insertAdjacentHTML('beforeend',`<svg class="links" aria-hidden="true" style="width:${V.scrollWidth}px;height:${V.scrollHeight}px">${d}</svg>`)})}
const watchLinks=()=>{ro?.disconnect();ro=new ResizeObserver(()=>links());document.querySelectorAll('.views').forEach(v=>ro.observe(v));links()};

let ending=null;const begun=()=>TESTING&&(st.msgs.length>0||st.pieces.length>0);
const endView=()=>{const e=Z().end;return`<div class="over mailo"><form class="wrap slim" id="ef"><h2>${e.h}</h2><p class="s">${e.s}</p><textarea id="endt" rows="4" maxlength="3000" aria-label="${e.h}" placeholder="${e.ph}"></textarea>${ending.err?`<p class="note" role="status">${e.err}</p>`:''}<div class="acts"><button class="btn k" ${ending.on?'disabled':''}>${e.go}</button><button type="button" class="btn" data-a="endno" ${ending.on?'disabled':''}>${e.no}</button><button type="button" class="btn" data-a="endback" ${ending.on?'disabled':''}>${e.back}</button></div></form></div>`};
async function finish(text){if(!ending||ending.on)return;const typed=text.trim().slice(0,3000);delete unsent.endt;ending={on:1};draw();if($('#endt'))$('#endt').value=typed;
 try{await aiReady;clearTimeout(keepT);while(keeping)await wait(100);if(db)await Promise.race([db.doc('sessions/'+st.sid).set({...record(),ended:true,end:typed,at:new Date().toISOString()}),wait(10000).then(()=>{throw new Error('time')})])}
 catch(e){console.warn('end',e?.code||e);ending={err:1};draw();if($('#endt'))$('#endt').value=typed;return}
 ending=null;if(H&&way())return void A.wayback();restart0();st.thanks=1;draw();scrollTo(0,0)}
const bar=()=>`<div class="bar"><b>${T().testbar}</b><span class="sp"></span>${way()?`<button data-a="wayback">‹ ${way().e?Z().backProf:Z().backMine}</button>`:''}${st.view==='studio'&&st.pieces.length&&!(st.deal&&st.deal.can!=='own')/* round 2 (A1): a colleague's shared design is never saved into this person's profile, so the profile's button is not there */?`<button data-a="save">${saveText()}</button>`:''}<button data-a="lang">${st.lang==='da'?'Deutsch':'Dansk'}</button>${H&&!H.me()?.admin?'':`<button data-a="admin">${T().admin}</button>`}${H&&H.me()?.admin?`<button data-a="clubs">${T().clubs}</button>`:''}${begun()?`<button data-a="end" ${busy?'disabled':''}>${Z().end.b}</button>`:`<button data-a="restart">${T().restart}</button>`}</div>`;
const crest=()=>{const c=club();if(!c.crest)return`<button class="bringin" data-a="upcrest"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 16V4M7 9l5-5 5 5M4 16v4h16v-4"/></svg><b>${T().upCrest}</b><span>${T().upHow}</span></button>`;return c.line?`<span class="mk" style="background:${c.ink};-webkit-mask:url('${crestSrc(c)}') center/contain no-repeat;mask:url('${crestSrc(c)}') center/contain no-repeat"></span>`:`<img ${c.tiny?'style="max-height:230px"':''} src="${crestSrc(c)}" alt="${esc(c.name)}">`};
const box=(ph,big)=>`<form class="ask" id="f"><textarea id="q" rows="${big?2:1}" placeholder="${esc(ph)}" aria-label="${T().say}"></textarea><button type="button" class="ic" data-a="up" aria-label="${T().up}" title="${T().up}"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="8.5" cy="9.5" r="1.6"/><path d="m4 18 5.5-5.5 3.5 3.5 3-3 4.5 4.5"/></svg></button>${ear?`<button type="button" class="ic ${ear.on?'on':''}" data-a="mic" aria-pressed="${!!ear.on}" aria-label="${ear.on?T().micStop:T().mic}" title="${ear.on?T().micStop:T().mic}"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg></button>`:''}<button class="go" ${busy?'disabled':''}>${T().send}</button></form>`;
let phi=0;
function welcome(){const t=T(),c=club();return`<main class="wel"><div><button class="lnk" data-a="change">‹ ${Z().change}</button><div class="hi">${esc(t.hi(st.name))}</div><h1>${esc(c.own&&!st.ownName?t.leadOwn:t.lead(c.name))}</h1>${st.otherBrand?`<p class="oops">${esc(Z().nobrand(st.otherBrand))}</p>`:''}<p class="sub">${st.base==='now'&&!c.today?Z().photo:t.sub2}${ear?' '+t.subMic:''} ${t.subUp}</p>${box(t.ph[phi%3],1)}${doubtHtml()}<p class="or">${t.or}</p><div class="routes">${st.base==='now'&&!c.today?`<button data-a="photo">${Z().photoB}</button>`:''}<button data-a="ideas">${t.ideas}</button>${c.today?`<button data-a="today">${t.today}</button>`:''}<button data-a="self">${t.self}</button></div>${c.sponsors.length?`<div class="found"><b>${Z().spH}</b> ${c.sure?.sponsor==='machine'?Z().spFound+' ':''}${Z().spS}<div class="chips">${c.sponsors.map(k=>`<button data-off="${esc(k)}" aria-pressed="${!st.off.includes(k)}" class="${st.off.includes(k)?'off':''}" aria-label="${esc(logo(k)?.name||k)}">${logo(k)?`<img src="${logoSrc(k)}" alt="">`:esc(k)}</button>`).join('')}</div></div>`:''}${db?`<p class="or" style="margin-top:22px">${t.kept}</p>`:''}</div><div><div class="crestbig">${crest()}</div>${c.crest?`<button class="lnk mid" data-a="upcrest">${Z().crestNew}</button>`:''}</div></main>`}
let seen=9,seenT,sug='';
const told=k=>k==='club'?!!st.club:k==='name'?!!st.name:k==='teams'?st.teams.length||st.teamsOwn:k==='count'?!!st.size:!!st[k];
const val=k=>k==='count'?st.size:st[k], opt=(k,n)=>k==='base'?['now','new'][n]:k==='brand'?['TK','Osaka','advise'][n]:Z().o[k][n];
function step(){const i=ASK.indexOf(st.step);st.step=(st.review?ASK[i+1]:ASK.slice(Math.max(0,i)).find(k=>!told(k)&&!(st.skipped||[]).includes(k)))||'';if(!st.step){st.view=st.ret||'welcome';st.ret='';st.review=0;phi=0;if(!st.pieces.length&&st.view==='welcome'&&st.base==='now'&&club().today)startToday();if(st.wish&&!st.pieces.length)setTimeout(()=>{const q=$('#q');if(q&&!q.value)q.value=st.wish})}}
function pick(k){if(st.club!==k){const old=picsOf(st.designs);door({...st,club:k,off:[],crest:'',logos:Object.fromEntries(Object.entries(st.logos).filter(([u])=>old.has(u))),ownName:'',ownColor:''},ticket(1));const m=CLUBS[k];if(m){st.off=m.mineOff.filter(x=>m.sponsors.includes(x));const taken=new Set();m.mineLogos.forEach(x=>{const u=upOf(k,x.name,taken);st.logos[u]={...x.l,name:x.name};if(x.as==='crest')st.crest=u})}}loadOffer();seen=0;clearInterval(seenT);seenT=setInterval(()=>{seen++;const p=$('#prep');if(p)p.innerHTML=prep();if(seen>4)clearInterval(seenT)},650)}
function prep(){const z=Z(),c=club(),g=z.got;if(!st.club)return'';if(c.own&&!c.crest)return`<div class="crestbig">${crest()}</div><p class="new">${z.new}</p>`;
 const l=[c.crest&&g.crest,g.color,c.own?'':c.sponsors.length?g.sponsors(c.sponsors.length):g.nosp,c.today&&g.today].filter(Boolean);
 return`<div class="crestbig">${crest()}</div><ul class="prep"><li class="t">${esc(z.prep(c.name))}</li>${l.slice(0,seen).map(x=>`<li>${x}</li>`).join('')}</ul>`}
const sugHtml=f=>f.length?`<div class="routes opts">${f.map(c=>`<button type="button" data-club="${esc(c.key)}">${esc(c.name)}</button>`).join('')}</div>`:'';
let sugN=0,sugT,finding=false;
function suggest(q,now){clearTimeout(sugT);const n=++sugN,go=async()=>{const f=await clubFind(q),why=findWhy,e=$('#sug');if(e&&n===sugN&&!finding)e.innerHTML=why==='limit'?`<p class="or" role="status" id="findpause">${Z().findPause}</p>`:sugHtml(f)};if(now)return go();sugT=setTimeout(go,H?300:0)}
function hello(){const z=Z(),k=st.step||'club',i=ASK.indexOf(k),o=z.o[k];
 return`<main class="wel"><div><div class="dots" role="img" aria-label="${z.step(i+1,ASK.length)}">${ASK.map((_,n)=>`<i class="${n<=i?'on':''}"></i>`).join('')}</div>${i===0?`${st.thanks?`<p class="oops" role="status">${z.end.thanks}</p>`:''}<div class="hi">${z.hi}</div>`:`<button class="lnk" data-a="stepback">‹ ${z.back}</button>`}<h1>${esc(z.q[k](st.name))}</h1><p class="sub">${z.h[k]}</p>
 ${o||told(k)?`<div class="routes opts">${(o||[]).map((x,n)=>`<button data-o="${n}" aria-pressed="${k==='teams'?st.teams.includes(n):opt(k,n)===val(k)}" class="${(k==='teams'?st.teams.includes(n):opt(k,n)===val(k))?'on':''}">${x}</button>`).join('')}${told(k)?`<button class="fwd" data-a="stepon">${z.next}</button>`:''}</div>`:''}
 ${busy?`<p class="reads">${z.listen} …</p>`:box(z.ph[k],0)}${st.oops?`<p class="oops" role="status">${esc(st.oops)}</p>`:''}${doubtHtml()}
 ${k==='club'?`${TESTING?`<p class="or">${z.end.read}</p>`:''}<div id="sug"></div><p class="or">${z.been} <button class="lnk in" data-a="been">${z.mailGo}</button></p>${st.been?mailForm(z.beenH):''}`:`<p class="or"><button class="lnk in" data-a="skip">${z.skip}</button> <button class="lnk in" data-a="skipall">${z.all}</button></p>`}</div>
 <div id="prep">${prep()||`<img class="tee" src="${I('img/luzern-navy-f.webp')}" alt="">`}</div></main>`}
const setBrand=t=>{const b=Team.scan(t).brand;st.brand=b||'TK';if(!b){if(/egal|berat|råd|weiß|ved ikke/i.test(t))st.brand='advise';else st.otherBrand=t.slice(0,30)}};
async function answer(t,sure){t=t.trim();if(!t||busy)return;hush();st.oops='';doubt=null;const k=st.step||'club',m9=mark9();/* round 2 (B-5): what arrives for a design that has left the page is dropped */let later='';
 if(!sure&&names(t,'answer'))return;
 if(sure)st.nn=[...new Set([...(st.nn||[]),{club:'ownName',name:'name',teams:'who',brand:'otherBrand',count:'size'}[k]||'when'])].slice(0,12);
 did({answer:k,text:t.slice(0,300),...(sure?{nn:1}:{})});
 const many=t.split(/\s+/).length>5||(k!=='when'&&t.split(/\s+/).length>3&&/[,.]/.test(t));
 if(many){await tell(t,sure);if(!still9(m9))return}
 else if(k==='club'){if(finding)return;finding=true;clearTimeout(sugT);sugN++;let f=[],paused=false;try{f=await clubFind(t);paused=findWhy==='limit';if(f.length===1&&!await clubLoad(f[0].key))f=[]}finally{finding=false}
  if(!still9(m9))return;
  if(f.length===1)pick(f[0].key);else if(f.length>1){sug=t;st.oops=Z().pickOne;draw();const q=$('#q');if(q)q.value=t;$('#sug').innerHTML=sugHtml(f);return}else{pick('own');st.ownName=t.slice(0,50);if(paused)later=Z().findPaused/* shown under the next question: the name was taken as typed because the search is paused, not because we do not know the club */}}
 else if(k==='name')st.name=t.replace(/^(ich bin( der| die)?|ich heiße|mein name ist|jeg hedder|jeg er|mit navn er)\s+/i,'').replace(/[.!]$/,'').slice(0,40);
 else if(k==='teams'){const o=Team.scan(t).teams;if(o)st.teams=[...new Set([...st.teams,...o])];else st.teamsOwn=t.slice(0,60)}
 else if(k==='base')st.base=Team.scan(t).base||(/neu|null|forfra|bunden|nyt/i.test(t)?'new':'now');
 else if(k==='brand')setBrand(t);
 else if(k==='count')st.size=t.slice(0,30);else st.when=t.slice(0,40);
 step();if(later)st.oops=later;draw()}
async function tell(t,sure){if(!sure&&names(t,'tell'))return;busy=true;const m9=mark9(),my9=++askN,drop9=()=>{if(still9(m9))return false;if(askN===my9){askN++;busy=false;live='';draw()}return true};/* round 3 (block 1): when what was read is dropped and no newer question runs (the door has not given `busy` to somebody else: askN is still this reading's), the page is given back: before, "Selma liest mit …" stayed and the field, the questions and "Test beenden" were locked until the page was loaded again */draw();if(!H)await fixture();const o=Team.scan(t);let a={};await aiReady;
 if(H&&sample&&!spent()){spend();try{a=await H.read(t,st.lang,!!sure);own8(a)}catch(e){console.warn('tell',e?.code||e);own8(e)}}else if(sample&&!spent()){spend();try{const r=(await sample([{role:'user',content:Team.prompt(t,st.lang)}],{cache:false,modelTier:'default'})).text;a=JSON.parse(r.slice(r.indexOf('{'),r.lastIndexOf('}')+1))}catch(e){console.warn('tell',e?.code||e)}}
 if(drop9())return;/* ninth look: another design or another key stands on the page by now: what was read for the one that left is dropped */
 const x=v=>typeof v==='string'?v.trim():v>0?String(v):'',c=x(a.club);let key=x(a.key);
 let paused=false;if(!key){const f=c?await clubFind(c):[];paused=findWhy==='limit';key=f.length===1?f[0].key:(!H&&o.club)||'';if(!key&&H&&!f.length){const g=await clubFind(t);paused=paused||findWhy==='limit';if(g.length===1)key=g[0].key}}
 const known=!!key&&await clubLoad(key);if(drop9())return;busy=false;
 if(known)pick(key);else if(c){pick('own');st.ownName=c.slice(0,50);if(paused)st.oops=Z().findPaused}
 const n=x(a.name)||o.name;if(n)st.name=n.slice(0,40);const g=[a.teams].flat().map(Number).filter(i=>i>=0&&i<7&&Number.isInteger(i)),h=Array.isArray(a.teams)&&g.length?g:o.teams;if(h)st.teams=[...new Set(h)];
 if(x(a.count)||o.count)st.size=(x(a.count)||o.count).slice(0,30);if(a.base==='now'||a.base==='new'||o.base)st.base=['now','new'].includes(a.base)?a.base:o.base;if(x(a.brand)||o.brand)setBrand(x(a.brand)||o.brand);if(x(a.when))st.when=x(a.when).slice(0,40);if(x(a.wish))st.wish=x(a.wish).slice(0,400);
 if(!st.club)st.oops=Z().ph.club+'?'}

const hex=async t=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t)))].slice(0,16).map(b=>b.toString(16).padStart(2,'0')).join('');
const putDoc=async(p,v)=>{if(db)return db.doc(p).set(v);localStorage.setItem(KEY+p,JSON.stringify(v))}, getDoc=async p=>{if(db){const s=await db.doc(p).get();return s.exists?JSON.parse(JSON.stringify(s.data())):null}try{return JSON.parse(localStorage.getItem(KEY+p))}catch{return null}};
const bodyOf=s=>{const f=FONTS[s.font]?s.font:'archivo';return{person:{name:s.name,email:s.email,teams:s.teams,teamsOwn:s.teamsOwn,base:s.base,brand:s.brand,size:s.size,when:s.when,lang:s.lang,nn:s.nn||[]},club:{club:s.club,ownName:s.ownName,ownColor:s.ownColor,crest:s.crest,off:s.off,logos:Object.keys(s.logos||{}),font:f,fontStandin:!FONTS_OK.includes(f),facts:s.facts||{}},draft:{pieces:s.pieces,active:s.active,players:s.players,msgs:listOf(s.msgs).slice(-60).filter(m=>!(H&&m.list)),wishes:s.wishes,sid:s.sid,at:Date.now()},designs:listOf(s.designs).slice(-12),q:s.q}},profileBody=()=>bodyOf(st);
const canon=v=>Array.isArray(v)?v.map(canon):v&&typeof v==='object'?Object.fromEntries(Object.keys(v).filter(k=>v[k]!=null).sort().map(k=>[k,canon(v[k])])):v,msgC=m=>{if(!m||typeof m!=='object')return m;const o={...m};for(const k of['logos','choices'])if(!listOf(o[k]).length)delete o[k];for(const k of['raw','nn','list'])if(o[k])o[k]=1;else delete o[k];if(!o.hand)delete o.hand;else if(!Array.isArray(o.hand))o.hand=1;return o},offs=ps=>listOf(ps).map(p=>p&&typeof p==='object'?{...p,off:{name:!!p.off?.name,number:!!p.off?.number}}:p);
const cmpOf=b=>JSON.stringify(canon({...b,person:{...b.person,lang:''},draft:{...b.draft,at:0,active:null,pieces:offs(b.draft.pieces),msgs:listOf(b.draft.msgs).map(msgC)},designs:listOf(b.designs).map(d=>d&&typeof d==='object'?{...d,pieces:offs(d.pieces)}:d)})),c0Of=s=>hashOf(cmpOf(bodyOf(s))),lsig=l=>(l?.name||'')+'|'+(l?.orig||''),pend=s=>Object.entries(s.logos||{}).filter(([u,l])=>(s.l0||{})[u]!==lsig(l)&&(s.lno||{})[u]!==lsig(l));
const dirty=s=>c0Of(s)!==s.c0,unsaved=s=>!!(s.pieces?.length||s.msgs?.length)&&dirty(s),saved=()=>!dirty(st)&&!pend(st).length;
let profT,running=null,last='',lastNo=0,bad='',badTold='',retryN=0,retryT=0,quiet=0;const wants=new Set(),refused=new WeakSet();
const tkOf=s=>s.token||(s===st&&H&&elsewhere&&(s.pieces.length||s.msgs.length)?H.key():''),tk=()=>tkOf(st);
const may=s=>started&&!aged&&!foreign&&!!tkOf(s)&&!(s.deal&&s.deal.can!=='own'),heir=(x,s)=>x===s||(!!s.ln&&x.ln===s.ln);
const carry=()=>st.pieces.length?{sid:st.sid,pieces:JSON.parse(JSON.stringify(st.pieces)),players:JSON.parse(JSON.stringify(st.players)),at:st.at||Date.now(),club:st.club}:null;
const saveState=()=>!st.token||(st.deal&&st.deal.can!=='own')/* ninth look: a colleague's shared design is never saved into this profile, so the bar shows no save state for it */?'':bad?'bad':dirty(st)||pend(st).length||running?'busy':'ok',saveText=()=>({ok:Z().saved+' ✓',bad:Z().savedNot,busy:Z().saving})[saveState()]||Z().save,paintBar=()=>{const n=$('.bar [data-a="save"]');if(n)n.textContent=saveText()};
const settle=(out,no)=>{last=out;lastNo=no;if(out==='stale')return void paintBar();/* ninth look: a refusal alone leaves the state as it was; what follows it decides (the other state is opened, or our server gives no answer) */
 if(out==='off'||out==='no'){bad=out==='off'?'off':no===401?'gone':'no';clearTimeout(retryT);if(out==='off')retryT=setTimeout(()=>profile(true),[5,10,20,40][retryN++]*1e3||6e4);
  if(badTold!==bad){badTold=bad;if(st.token&&!quiet)window.Offer?.say?.(Z()[bad==='off'?'saveOff':bad==='gone'?'saveGone':'saveNo'])}}
 else{bad=badTold='';retryN=0;clearTimeout(retryT)}
 paintBar()};
let askN=0,hand=0,reT=0,carry9=null;
const loose=()=>[...document.querySelectorAll('input,textarea')].filter(n=>!n.dataset.f&&!(mailing&&n.id==='mm')&&!['file','checkbox','radio','hidden','button','submit','color','range'].includes(n.type)&&n.value!==n.defaultValue).map(n=>n.id+'='+n.value).join('\n');
const ticket=click=>({s:st,ln:st.ln,k:tk(),c:c0Of(st),t:loose(),click:!!click}),holds=t=>!!t&&st===t.s&&st.ln===t.ln&&tk()===t.k&&c0Of(st)===t.c&&(t.click||(!busy&&!loose()));
function door(next,t){if(!holds(t))return false;
 if(busy&&next.ln!==st.ln){askN++;busy=false;live=''}/* Selma is answering the design that leaves: her answer is dropped when it arrives (ask) */
 for(const k of Object.keys(unsent))if(/^l[no]-\d+$/.test(k))delete unsent[k];/* letters typed into the list that leaves are not typed again into the one that comes */
 st=next;return true}
const mark9=()=>({ln:st.ln,k:H?.key?.()||''}),still9=m=>st.ln===m.ln&&(!m.k||(H?.key?.()||'')===m.k);
const READ9=6e4,within=(p,ms=6e4)=>!H?p:new Promise((y,n)=>{const t=setTimeout(()=>n(Object.assign(new Error('slow'),{code:'slow'})),ms);Promise.resolve(p).then(v=>{clearTimeout(t);y(v)},e=>{clearTimeout(t);n(e)})});
const resave=()=>{clearTimeout(reT);reT=setTimeout(()=>{if(!may(st)||!refused.has(st))return;if(busy||loose())return resave();profile(true)},1500)};
async function reopen(kk,sent,e){
 if(holds(sent)){if(await openProfile(kk,{hash:'keep',tick:sent,say:+e?.kept>0||e?.there?'newerKept':'newerPlain'}))return;
  if(openWhy!=='busy')return void settle(openWhy==='gone'?'no':'off',openWhy==='gone'?401:0)}
 if(!(heir(st,sent.s)&&tkOf(st)===sent.k))return;/* another design stands on the page: its own saves look after it */
 if(st!==sent.s||c0Of(st)!==sent.c)return void wants.add(st);/* more work since the save went out: one more save, now */
 resave()}
async function once(s){
 if(!may(s))return;const k=tkOf(s),kk=H?.key?.()||k;if(H&&k!==kk)return;/* never under another key than this tab holds */
 if(refused.has(s)&&s!==st)return;/* our server refused this state and kept its work, and another state stands on the page since: it is never sent again */
 const b=bodyOf(s),c=hashOf(cmpOf(b)),lg=pend(s),mine=x=>heir(x,s)&&tkOf(x)===k,both=f=>{for(const x of new Set([s,st]))if(mine(x))f(x)},sent={s,ln:s.ln,k,c,t:'',click:!!hand},pn=[];
 if(c===s.c0&&!lg.length){if(mine(st))settle('same',0);return}/* nothing changed: nothing is sent */
 const base=baseOf(s,kk),tr=1+Math.floor(Math.random()*9e15);let out='ok',no=0;
 /* A design that bears no mark of its own yet (from a browser of before the eighth look, or one that never had a profile) starts from the mark the
    tabs share. It is pinned NOW: a later try of the same state must not read that shared mark anew, because opening a newer state moves it, and the
    older work would then pass as if it had started from the newer save (found with row S6-2: 43 pieces went over the 41 our server had just kept them beside). */
 if(H&&!('at0' in s))s.at0=base;
 try{
  for(const[u,l]of lg)try{await within(putDoc('logos/'+k+'_'+u,{j:JSON.stringify(l)}));both(x=>{(x.l0??={})[u]=lsig(l)})}catch(e){if(!H)throw e;console.warn('logo',e?.code);const n=+e?.status||0;
   if(n===401){out='no';no=n}else if(n>=400&&n<500){both(x=>{(x.lno??={})[u]=lsig(l)});pn.push([l,n])}else if(out==='ok')out='off'}
  if(c!==s.c0){const r=await within(putDoc('people/'+k,{j:JSON.stringify(H?{...b,draft:{...b.draft,tr},base,tried:listOf(s.tried).slice(-5)}:b),at:new Date().toISOString()})),at=H&&Number.isFinite(+r?.at)?+r.at:b.draft.at;both(x=>{x.at0=at;x.c0=c;delete x.tried});if((H?.key?.()||k)===kk)atPut(kk,at)/* ninth look: the mark the tabs share is written only while the browser still holds that key */}
 }catch(e){console.warn('profile',e?.code||e);const n=+e?.status||0;
  if(H&&n===409){out='stale';refused.add(s);if(mine(st)){settle('stale',0);await reopen(kk,sent,e)}}
  else if(n>=400&&n<500){out='no';no=n}
  else{out='off';if(H)both(x=>{x.tried=[...listOf(x.tried),tr].slice(-5)})}}
 if(mine(st)){stash();if(out!=='stale'){settle(out,no);
  if(pn.length){const ok=out==='ok',d=ok||quiet?'':Z()[bad==='off'?'saveOff':bad==='gone'?'saveGone':'saveNo'];window.Offer?.say?.([d,...pn.map(([l,n])=>Z()[n===413?'picBig':n===429?'picMany':'picNo'](String(l?.name||'').slice(0,60),ok))].filter(Boolean).join(' '))}}}}
function pump(){clearTimeout(profT);if(running)return running;return running=(async()=>{try{while(wants.size){const s=wants.values().next().value;wants.delete(s);try{await once(s)}catch(e){console.warn(e)}}}finally{running=null;paintBar()}})()}
function profile(now){if(!may(st))return Promise.resolve();wants.add(st);paintBar();/* ninth look (B4, 1): every change shows in the bar at once, also a letter typed into the player list */if(now)return pump();if(!running){clearTimeout(profT);profT=setTimeout(pump,1800)}return Promise.resolve()}
async function put2(open){for(let w=0;busy&&w<200;w++)await wait(150);
 for(let i=0;i<4;i++){const ln=st.ln,k=tk();if(H&&k!==H.key())return'no';if(H&&st.deal&&st.deal.can!=='own')return'none';last='';hand++;try{await profile(true)}catch(e){console.warn(e)}finally{hand--}
  if(may(st)&&saved()){if(!H||last==='ok'||last==='stale')return'ok';const t=ticket(1);
   try{const sv=await within(H.peek(k),READ9);if(!holds(t)||!saved())continue;/* round 3 (4): also when a picture waits to be saved again (the ticket's hash holds the pictures' keys, not their content) */if(open&&sv.has&&sv.at!==baseOf(st,k)){if(!(await openProfile(k,{hash:'keep',tick:t}))){if(openWhy==='busy')continue;return openWhy==='gone'?'no':'off'}if(!(may(st)&&saved()))continue}return'ok'}catch(e){const n=+e?.status||0;return n>=400&&n<500?'no':'off'}}
  if(st.ln===ln)return H&&st.deal&&st.deal.can!=='own'?'none':last==='no'?'no':'off'}return'off'}
async function readProfile(k){const d=/^[a-f0-9]{16,40}$/.test(k)?await getDoc('people/'+k):null;if(!d)return null;const b=JSON.parse(d.j);b.pics={};/* eighth look: also the pictures the draft, the talk and the earlier designs point to, not only the club's list: after a new start that list no longer names them, and a kept design showed a key as text */const us=new Set([...listOf(b.club?.logos),b.club?.crest,...picsOf([b.draft,...listOf(b.designs)])].filter(u=>typeof u==='string'&&/^up\d{1,9}$/.test(u)));for(const m of listOf(b.draft?.msgs)){for(const u of listOf(m?.logos))us.add(u);if(m?.confirm)us.add(m.confirm)}for(const u of us){const l=await getDoc('logos/'+k+'_'+u);if(l)b.pics[u]=JSON.parse(l.j)}return b}
const listOf=v=>Array.isArray(v)?v:[],safeDesigns=v=>listOf(v).filter(d=>d&&typeof d==='object'&&Array.isArray(d.pieces)&&d.pieces.every(p=>p&&GARMENTS[p.id])).map(d=>({...d,at:+d.at||0,players:listOf(d.players)})).slice(-12);
const mend=()=>{if(st.lang!=='da')st.lang='de';for(const k of['name','email','teamsOwn','size','when','ownName','ownColor','crest','base','brand'])if(typeof st[k]!=='string')st[k]='';st.teams=listOf(st.teams).filter(i=>Number.isInteger(i)&&i>=0&&i<7);st.off=listOf(st.off).filter(x=>typeof x==='string');if(!st.facts||typeof st.facts!=='object')st.facts={};st.nn=listOf(st.nn).filter(x=>typeof x==='string');
 st.players=listOf(st.players);st.msgs=listOf(st.msgs).filter(m=>m&&['u','a','n'].includes(m.r)&&typeof m.text==='string');st.wishes=listOf(st.wishes).filter(w=>w&&typeof w.text==='string');st.designs=safeDesigns(st.designs);st.pieces=listOf(st.pieces).filter(p=>p&&GARMENTS[p.id]&&Shelf.drawn(p.id).length);for(const p of st.pieces){p.prints=listOf(p.prints);p.qty=p.qty==null?null:Math.max(0,Math.round(+p.qty)||0);const cs=Shelf.drawn(p.id);if(!cs.includes(p.color))p.color=cs[0]}};
let openWhy='';const whyNot=()=>openWhy==='off'?Z().linkOff:openWhy==='gone'?Z().linkGone:Z().linkNone;
async function openProfile(k,{carry:kp=null,hash='',told=0,say='',tick=null,click=0,sure=0}={}){openWhy='';const t=tick||(sure?null:ticket(click)),s0=st,b=await within(readProfile(k),READ9).catch(e=>(console.warn(e),openWhy=e?.code==='link'&&e?.status===401?'gone':'off',null));if(!b)openWhy=openWhy||'none';if(t&&!holds(t)){openWhy='busy';return false}if(!t&&st!==s0){openWhy='busy';return false}/* round 2: sure (belong) keeps the design that stood here when it asked; another one that came meanwhile (a new start) is not covered */if(hash!=='keep'&&!(hash==='off'&&openWhy==='off'))history.replaceState(null,'','#');if(!b)return false;const ks=[typeof kp==='function'?kp():kp].flat().filter(Boolean);/* seventh look: taken NOW, after our server has answered, so that what was typed while it was asked goes along */
 const only=(o,ks)=>Object.fromEntries(ks.filter(k=>o&&typeof o==='object'&&k in o).map(k=>[k,o[k]]));
 if(!door({...fresh(),...only(b.person,['name','email','teams','teamsOwn','base','brand','size','when','lang','nn']),...only(b.club,['club','ownName','ownColor','crest','off','font','fontStandin','facts']),...only(b.draft,['pieces','active','players','msgs','wishes','sid','at']),logos:b.pics&&typeof b.pics==='object'?b.pics:{},designs:b.designs||[],q:b.q||{d:'',n:0},token:k,step:'',view:'home'},t||ticket(1))){openWhy='busy';return false}
 H?.take?.(k);undo=[];sel=add=null;more=false;atPut(k,b.draft?.at);mend();window.Offer?.forget?.();if(!st.logos[st.crest])st.crest='';st.at0=+b.draft?.at||0;st.l0=Object.fromEntries(Object.entries(st.logos).map(([u,l])=>[u,lsig(l)]));st.c0=c0Of(st);/* eighth look: what our server gave is what it holds; a design carried along below makes the page differ from that, and the next save takes it there */bad=badTold='';retryN=0;clearTimeout(retryT);let n=0;const like=(a,c)=>JSON.stringify([a.pieces,a.players])===JSON.stringify([c.pieces,c.players]);for(let x of ks){if(like(x,st)||st.designs.some(d=>like(d,x)))continue;if(x.sid===st.sid||st.designs.some(d=>d.sid===x.sid))x={...x,sid:fresh().sid};st.designs=[...st.designs,x].slice(-12);n++}seen=9;if(st.club&&st.club!=='own'&&!CLUBS[st.club])draw();/* ninth look: while the club is fetched the page already shows the design that stands in st (before, the fields of the design that had left stood there, and a letter typed into them went into this one) */await clubLoad(st.club);loadOffer();draw();if(say)window.Offer.say(Z()[say]);else if(told&&n)window.Offer.say(Z().newerKept);return true}
let mailing=false;async function mailIt(m){if(mailing)return;mailing=true;try{return await mailNow(m)}finally{mailing=false}}
async function mailNow(m){m=m.trim();if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(m)){st.mailErr=Z().mailBad;return draw()}
 if(H){st.mailErr='';const had=st.token,was=st,ask=st.view==='hello';try{if(!ask){if(st.deal&&st.deal.can!=='own')return draw();st.token=H.key();st.email=m;quiet++;let got;try{got=await put2(1)}finally{quiet--}/* first the design, then the mail that says whose it is. Eighth look: when the design did not arrive, no mail is asked for (it would lead to a profile without this design), and the person reads why */if(got!=='ok'){const first=heir(st,was)&&!had;if(first){st.token=had;bad=badTold='';clearTimeout(retryT)}st.mailErr=got==='none'?''/* round 2: this page may not save this design at all: nothing is said about our server */:got==='off'?(first?Z().linkOff:Z().saveOff):lastNo===401?Z().saveGone:Z().saveNo;/* ninth look (B4, 5): the first save by mail that got no answer leaves everything as it was and is not tried again. linkOff says exactly that; saveOff promised tries that nobody made */return draw()}if(st.token!==H.key())return draw();/* ninth look: another profile stands on the page by now: no mail goes out in its name */}const r=await H.mail(m,ask,st.lang);/* ninth look: the language alone is no longer a save, so the mail request says in which language the page stands */if(ask){st.mailErr=r.held?Z().beenHeld:Z().beenSent;return draw()}st.askMail=0;did({mail:1});if(r.held)mail={to:m,token:st.token,name:st.name,club:club().name};else note([Z().mailSent(m)])}catch(e){if(st===was)st.token=had;/* our server's newer design may have been opened meanwhile (sync): that one keeps its key */st.mailErr=e?.code==='email'?Z().mailBad:e?.code==='limit'?Z().mailMany:T().fail}return draw()}
 st.mailErr='';const id='mails/'+await hex(m.toLowerCase());let had=null;try{had=(await getDoc(id))?.token}catch{}
 if(st.view==='hello'){if(!had){st.mailErr=Z().beenNo;return draw()}const b=await readProfile(had);if(!b){st.mailErr=Z().beenNo;return draw()}mail={to:m,token:had,name:b.person.name,club:CLUBS[b.club.club]?.name||b.club.ownName||T().yours};return draw()}
 if(had&&had!==st.token){const b=await readProfile(had).catch(()=>null);if(b){st.designs=[...(b.designs||[]),...(b.draft.pieces?.length&&b.draft.sid!==st.sid?[{pieces:b.draft.pieces,players:b.draft.players,at:b.draft.at,club:b.club.club}]:[]),...st.designs]}}
 st.token=had||st.token||[...crypto.getRandomValues(new Uint8Array(16))].map(b=>b.toString(16).padStart(2,'0')).join('');st.email=m;st.askMail=0;
 try{await profile(true);await putDoc(id,{token:st.token})}catch(e){console.warn('mail',e?.code||e)}
 did({mail:1});mail={to:m,token:st.token,name:st.name,club:club().name};draw()}
let mail=null;
const mailForm=(h,s)=>`<form class="mf" id="mf" novalidate><b>${h}</b>${s?`<span>${s}</span>`:''}<div><input id="mm" type="email" autocomplete="email" placeholder="${Z().mailPh}" aria-label="${Z().mailPh}" value="${esc(st.email)}"><button class="btn y">${Z().mailGo}</button>${s?`<button type="button" class="btn" data-a="nomail">${Z().mailNo}</button>`:''}</div>${st.mailErr?`<p role="status">${st.mailErr}</p>`:''}</form>`;
function mailView(){const m=Z().mail;return`<div class="over mailo"><div class="wrap slim"><p class="note">${m.test}</p><article class="letter"><dl><dt>${m.from}</dt><dd>Selma, Hockey24</dd><dt>${m.to}</dt><dd>${esc(mail.to)}</dd><dt>${m.sub}</dt><dd><b>${esc(m.subject(mail.club))}</b></dd></dl><p>${esc(m.hello(mail.name))}</p>${m.body.map(x=>`<p>${x}</p>`).join('')}<p><button class="btn y" data-a="openlink">${m.btn}</button></p>${m.after.map(x=>`<p>${x}</p>`).join('')}<p>${m.bye}<br>${m.sign}</p></article><p>${m.try}</p><button class="btn" data-a="nolink">${m.close}</button></div></div>`}
const when8=t=>new Date(t||Date.now()).toLocaleDateString(st.lang==='de'?'de-DE':'da-DK',{day:'numeric',month:'long',year:'numeric',timeZone:'Europe/Copenhagen'});
function home(){const z=Z(),c=club(),info=[who(),st.brand!=='advise'&&st.brand,st.size,st.when].filter(Boolean).join(' · '),j=x=>JSON.stringify([x.pieces,x.players]),draftOpen=st.pieces.length&&!st.designs.some(d=>j(d)===j(st));
 const card=(d,h,b,s)=>`<article class="idea"><div class="mini">${d.pieces.slice(0,3).map(p=>view(p,'front')).join('')}</div><h3>${h}</h3><p>${[when8(d.at),z.pieces(+d.pieces.length|0),(+d.players?.length|0)>0&&z.pl(+d.players.length|0)].filter(Boolean).join(' · ')}${s?`<br>${s}`:''}</p>${b}</article>`;
 return`<main class="wel hm"><div class="top"><div><div class="hi">${esc(z.homeHi(st.name))}</div><h1>${z.home}</h1><p class="sub">${esc(c.name)}${info?' · '+esc(info):''} <button class="lnk in" data-a="change">${z.change}</button></p></div><div class="crestbig">${crest()}</div></div><div class="ideas">
 ${draftOpen?card({pieces:st.pieces,players:st.players,at:st.at},z.draft,`<button class="btn k" data-a="goon">${z.on}</button>`):''}${[...st.designs].map((d,i)=>[d,i]).reverse().slice(0,5).map(([d,i])=>card(d,d.ok&&!H?z.ok:z.older,`<button class="btn y" data-again="${i}">${z.again}</button>`,z.againS)).join('')}
 <article class="idea"><div class="mini one">${crest()}</div><h3>${z.fresh}</h3><p>${z.freshS}</p><button class="btn" data-a="anew">${z.fresh}</button></article></div></main>`}

const blank=p=>!p.name&&!p.number&&!p.size&&!Object.values(p.sizes||{}).some(v=>v&&v!=='-');
function row(p,i,dup){const l=Z().list,b=blank(p),w=new Set(st.pieces.flatMap(x=>x.prints.map(y=>y.what)));
 return`<tr data-i="${i}" class="${i===st.pv&&st.players.length?'on':''}"><td><input data-f="name" id="ln-${i}" value="${esc(p.name)}" class="${!b&&!p.name&&(w.has('name')||w.has('initials'))?'bad':''}" aria-label="${l.name} ${i+1}" autocomplete="off" maxlength="40"></td><td><input data-f="number" id="lo-${i}" inputmode="numeric" maxlength="3" value="${esc(p.number)}" class="${!b&&!p.number&&w.has('number')||dup(p)?'bad':''}" ${dup(p)?`title="${l.dupe}"`:''} aria-label="${l.no} ${i+1}" autocomplete="off"></td>${st.pieces.map(x=>{const v=b?'':sizeOf(p,x.id),n=Shelf.norm(v),o=sizesOf(x),hit=o.find(q=>q.size===n),odd=!!v&&v!=='-'&&!hit;return`<td><select data-f="size" data-id="${x.id}" id="ls-${i}-${x.id}" class="${!b&&(!v||shop.may&&(odd||hit&&!hit.ok))?'bad':''}" aria-label="${l.size} ${L(G(x.id))} ${i+1}"><option value=""></option>${(odd?[{size:v,ok:true},...o]:o).map(q=>`<option value="${esc(q.size)}" ${q.size===n||q.size===v?'selected':''} ${q.ok||q.size===n?'':'disabled'}>${esc(q.size)}${q.ok?'':' ('+T().out+')'}</option>`).join('')}<option value="-" ${v==='-'?'selected':''}>${l.none}</option></select></td>`}).join('')}<td>${b?'':`<button class="x" data-del="${i}" aria-label="${l.del} ${i+1}">×</button>`}</td></tr>`}
const rowsHtml=()=>{const d=dupes();return[...st.players,{name:'',number:'',size:''}].map((p,i)=>row(p,i,d)).join('')};
const lsum=()=>{const l=Z().list,n=st.players.length;if(!n)return`<span>${l.empty}</span>`;const g=gaps(),q=quote(),d=dupes(),dd=st.players.some(d),bad=q&&q.may&&q.why.some(c=>c==='gone'||c==='color');return`<span>${l.sum(n,st.pieces.reduce((s,p)=>s+count(p),0))}</span>${g?`<span class="bad">${l.miss(g)}</span>`:''}${dd?`<span class="bad">${l.dupe}</span>`:''}${q&&q.may&&q.n&&!bad?`<strong>${l.total(tag(q,q.total),q.pct)}${q.printOpen?', '+T().noPrint:''}</strong>`:''}`};
function listing(){const l=Z().list;return`<section class="list" aria-label="${l.h}"><button class="lh" data-a="list" aria-expanded="${!!st.list}"><b>${l.h}</b><span id="lsum">${lsum()}</span><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="${st.list?'m6 9 6 6 6-6':'m6 15 6-6 6 6'}" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>${st.list?`<div class="lb">${window.Offer?.listNote?.()||''}<p class="tip" id="lpromise">${Z().names.promise}</p>${pasting?`<p>${l.pasteH}</p><textarea id="pl" rows="5" aria-label="${l.paste}" placeholder="Emma Schulz  7  M"></textarea><div class="acts"><button class="btn k" data-a="take">${l.take}</button><button class="btn" data-a="nopaste">${T().cancel}</button></div>`:`<p class="tip">${l.tip} <button class="lnk in" data-a="paste">${l.paste}</button></p><table class="tb lt"><thead><tr><th>${l.name}</th><th>${l.no}</th>${st.pieces.map(p=>`<th>${st.pieces.length>1?`${L(G(p.id)).split(',')[0]} <small>${G(p.id).model}</small>`:l.size}</th>`).join('')}<th></th></tr></thead><tbody id="rows">${rowsHtml()}</tbody></table>`}</div>`:''}</section>`}
let pasting=false,snapRow=-1;
function takeRows(rows,at){snap();if(!st.pieces.length){piece(firstPiece(),null,[]);st.active=st.pieces[0].id}rows=rows.map(r=>({name:r.name,number:r.number,size:r.size,piece:act()&&kind(act().id)==='top'?act().id:''}));if(at==null||at>=st.players.length)st.players.push(...rows);else st.players.splice(at,1,...rows);st.players=st.players.slice(0,200);st.pieces.forEach(p=>p.qty=null);st.pv=Math.min(at??st.players.length-rows.length,st.players.length-1);st.list=true;pasting=false;dress()}
function repaint(back){const v=$('.stage .views');if(v){const x=v.scrollLeft;v.outerHTML=main();const V=$('.stage .views'),b=back&&V.scrollWidth>V.clientWidth+4&&V.querySelector('.g[data-v="back"]')?.closest('.v');V.scrollLeft=b?b.offsetLeft-(V.clientWidth-b.offsetWidth)/2:x;watchLinks();
  const t=document.createElement('template');t.innerHTML=stage();const tx=$('.stage .tabs')?.scrollLeft;for(const k of['.tabs','.foot']){const o=$('.stage '+k),n=t.content.querySelector(k);if(o&&n)o.replaceWith(n)}tabsSee(tx);const o=$('.stage .edit'),n=t.content.querySelector('.edit');if(o)n?o.replaceWith(n):o.remove()}const s=$('#lsum');if(s)s.innerHTML=lsum();const d=dupes();document.querySelectorAll('#rows tr').forEach((tr,i)=>{const p=st.players[i]||{name:'',number:''},t=document.createElement('tbody');t.innerHTML=row(p,i,d);const n=t.firstChild;tr.className=n.className;n.querySelectorAll('input,select').forEach(e=>{const o=document.getElementById(e.id);if(o){o.className=e.className;o.title=e.title;if(o!==document.activeElement&&o.value!==e.value)o.value=e.value}});if(!tr.lastChild.firstChild&&n.lastChild.firstChild)tr.lastChild.innerHTML=n.lastChild.innerHTML});save()}

function chat(){const last=st.msgs[st.msgs.length-1],lastA=[...st.msgs].reverse().find(m=>m.r!=='n');
 return`<section class="chat" aria-label="${T().talk}"><div class="log">${st.msgs.map(m=>`<div class="m ${m.r}">${m.logos?`<span class="got">${m.logos.filter(k=>st.logos[k]).map(k=>`<img src="${st.logos[k].src}" alt="${esc(st.logos[k].name)}">`).join('')}</span>`:''}${esc(m.text)}</div>`).join('')}${busy?`<div class="m a" id="live"></div><div class="m t" id="wait">${T().think}</div>`:lastA?.confirm&&st.logos[lastA.confirm]?.ask?`<div class="ch"><img class="found" src="${st.logos[lastA.confirm].src}" alt="${esc(st.logos[lastA.confirm].name)}"><button data-right="${lastA.confirm}">${Z().hunt.yes}</button><button data-wrong="${lastA.confirm}">${Z().hunt.no}</button></div>`:lastA?.choices?.length?`<div class="ch">${lastA.choices.map(c=>`<button data-say="${esc(c)}">${esc(c)}</button>`).join('')}</div>`:''}</div>${doubtHtml()}${spent()?`<p class="resting">${Z().rest.now}</p>`:box(T().say)}${mailLine()}</section>`}
const mailLine=()=>{const z=Z();if(st.view!=='studio'||st.token||(st.deal&&st.deal.can!=='own'))return'';/* round 2 (A1): nor the line that offers a link by mail */if(st.askMail)return`<form class="ml" id="mf" novalidate><input id="mm" type="email" autocomplete="email" placeholder="${z.mailPh}" aria-label="${z.mailPh}" value="${esc(st.email)}"><button class="btn y">${z.mailGo}</button><button type="button" class="x" data-a="nomail" aria-label="${z.mailNo}" title="${z.mailNo}">×</button>${st.mailErr?`<p role="status">${st.mailErr}</p>`:''}</form>`;
 return !st.noMail&&st.pieces.length&&st.msgs.filter(m=>m.r==='a').length>1?`<p class="ml"><button class="lnk" data-a="save">${z.mailLine}</button><button class="x" data-a="nomail" aria-label="${z.mailNo}" title="${z.mailNo}">×</button></p>`:''};
function editor(p){const t=T(),g=G(p.id);
 if(add&&!add.what)return`<div class="edit"><p>${t.what}</p>${club().crest?`<button class="btn dk" data-w="crest" aria-label="${t.crest}">${club().line?t.crest:`<img src="${crestSrc(club())}" alt=""> ${t.crest}`}</button>`:`<button class="btn" data-w="crest">${t.crest}</button>`}<button class="btn y" data-a="up">${t.up}</button>${sponsorsNow().map(s=>`<button class="btn ${logo(s)?'dk':''}" data-w="sponsor" data-x="${esc(s)}" aria-label="${esc(logo(s)?.name||s)}">${logo(s)?`<img src="${logoSrc(s)}" alt="">`:esc(s)}</button>`).join('')}${g.spots.number?`<button class="btn" data-w="number">${t.number}</button><button class="btn" data-w="name">${t.name}</button>`:''}${SMALL.some(k=>g.spots[k]&&!g.spots[k].brand)?`<button class="btn" data-w="initials">${t.initials}</button>`:''}<input id="own" placeholder="${t.newsp}" aria-label="${t.newsp}"><button class="btn" data-w="sponsor" data-own="1">${t.newsp}</button><button class="btn" data-w="text" data-own="1">${t.text}</button><button class="btn dk" data-a="noadd">${t.cancel}</button></div>`;
 if(add)return`<div class="edit"><p>${t.where}</p><button class="btn dk" data-a="noadd">${t.cancel}</button></div>`;
 const x=p.prints.find(q=>q.spot===sel);if(!x)return'';const a=asset(x),letters=Shelf.LETTERS.includes(x.what),tones=a?(a.line?['original','white','black']:[]):['auto','white','black','red','yellow','navy','royal','green'];
 const m=Measure.cm(p.id,p.color,x.spot,x.size),ah=x.arc&&x.what==='text'?ARC:1,ck=a?checkOf(p,x):null,ia=inkAsk?.spot===sel?inkAsk:null,dot=c=>`<span style="display:inline-block;width:18px;height:18px;border-radius:50%;background:${c};border:1px solid #888;vertical-align:-3px"></span>`;
 const chk=a?`<small class="chk ${ck?ck.level:'unknown'}" data-chk="${ck?ck.level:'unknown'}">${esc(ck?t.chk[ck.level](ck):t.chk.unknown)} · ${t.chk.open}</small>`:'';
 const ink=!a||a.line?`${x.ink?`<button class="btn on" data-ink="1" aria-pressed="true">${dot(x.tone)} ${esc(Ink.name(x.ink))}</button>`:''}<input id="ink" placeholder="${t.ink.ph}" aria-label="${t.ink.label}" maxlength="40" autocomplete="off"><button class="btn" data-a="ink">${t.ink.go}</button>${x.ink?`<small class="inkn" data-inkn="${esc(Ink.name(x.ink))}">${esc(t.ink.note(Ink.name(x.ink)))}</small>`:''}${ia?`<small class="inkn warn" role="status">${esc(ia.bad?t.ink.bad(ia.bad):ia.miss.near?t.ink.near(Ink.name(ia.miss),Ink.name(ia.miss.near)):t.ink.none(Ink.name(ia.miss)))}</small>${ia.miss?.near?`<button class="btn y" data-a="inknear">${dot(ia.miss.near.hex)} ${esc(t.ink.take(Ink.name(ia.miss.near)))}</button>`:''}`:''}`:'';
 const fonts=letters?`<span class="fonts" role="group" aria-label="${t.font.h}"><small>${t.font.h}</small>${Object.entries(FONTS).map(([k,f])=>`<button class="btn ${fontId()===k?'on':''}" data-font="${k}" aria-label="${f.name}, ${L(f)}" aria-pressed="${fontId()===k}" style="font-family:${f.css};font-weight:${f.w}">Abc 10</button>`).join('')}${FONTS_OK.includes(fontId())?'':`<small class="standin">${t.font.standin}</small>`}</span>`:'';
 return`<div class="edit"><p>${esc(label(x))}, ${L(SPOTS[x.spot])}</p>${m?`<small class="cm" data-cm="${m.w}x${Math.round(m.h*ah)}">${t.cm(m.w,Math.round(m.h*ah))}${Measure.ok(p.id,x.spot)?'':' · '+t.cmOpen}</small>`:''}${chk}${tones.map(o=>`<button class="btn ${(x.tone||'auto')===o||(o==='original'&&x.tone==='auto')?'on':''}" data-tone="${o}">${o==='original'||o==='auto'?t.orig:`<span style="display:inline-block;width:18px;height:18px;border-radius:50%;background:${TONE[o]};border:1px solid #888;vertical-align:-3px"></span>`}</button>`).join('')}${ink}${x.what==='text'?`<button class="btn ${x.arc?'on':''}" data-a="arc" aria-pressed="${!!x.arc}">${t.arc}</button>`:''}${['s','m','l'].map(z=>`<button class="btn ${x.size===z?'on':''}" data-size="${z}">${z.toUpperCase()}</button>`).join('')}${fonts}<button class="btn" data-a="move">${t.move}</button><button class="btn" data-a="del">${t.remove}</button><button class="btn dk" data-a="unsel">${t.done}</button></div>`}
let more=false,inkAsk=null;
function setInk(p,x,i){snap();inkAsk=null;x.tone=i.hex;x.ink={sys:i.sys,code:i.code};delete x.sure;const k=look(x,bg(p)),n=[];if(k.fixed){n.push(T().clash(x.what==='text'?words(x):label(x),L(COLORS[p.color]),k.color===TONE.white?T().white:T().black));x.tone='auto';delete x.ink}else n.push(T().ink.note(Ink.name(x.ink)));note(n,1)}
function priceBox(p,all){const t=T(),q=quote(),l=lineOf(q,p.id),bad=q&&q.may&&q.why.some(c=>c==='gone'||c==='color');let h='';
 if(q&&q.may&&all)h=q.n&&!bad?`<span>${t.rab(q.n,q.pct,tag(q,q.total))}${q.printOpen?' '+t.printSum:''}</span>${q.printOpen?`<i class="pn">${t.noPrint} · ${t.printOpen}</i>`:''}`:''; // .pn: the short line a phone shows in place of the long one (style.css), here too since reviewer H
 else if(q&&q.may&&l&&l.unit!=null){const n=p.prints.length,pr=`${n} ${st.lang==='de'?(n>1?'Drucke':'Druck'):'tryk'}`,v=l.print==null?l.unit:l.each;
  h=`<strong>${tag(l,v)}</strong> ${t.each}${n&&l.print==null?' '+t.noPrint:''}${n&&l.print==null?`<i class="pn">${t.noPrint} · ${t.printOpen}</i>`:''}<br><span>${t.blank} ${tag(l,l.unit)}${n?` + ${pr}${l.print==null?': '+t.printOpen:' '+kr(l.print)}`:''}. ${q.n?t.rab(q.n,q.pct,tag(l,r2(v*(1-q.pct/100)))):t.full(q.pct)}</span>`}
 return`<div class="pb ${q?.old?'old':''}" id="pb" aria-live="polite">${h}${h&&st.facts?.h24==='yes'?`<br><span class="h24">${t.h24Open}</span>`:''}</div>`}
const notices=ps=>{const t=T(),o=[];if(shop.at&&!shop.may)o.push(t.noShop);for(const p of ps)if(left(p))o.push(colorsOf(p.id).length?t.goneC(nameOf(p.id),L(COLORS[p.color])):t.goneG(nameOf(p.id)));return`<div id="warn">${o.map(x=>`<p class="warn" role="status">${esc(x)}</p>`).join('')}</div>`};
function priced(all){if(busy)return;if(all&&!typing())return draw();/* the timed look at the shop never draws the whole page new while somebody is in a field */const t=document.createElement('template');
 if($('.stage')){t.innerHTML=stage();const tx=$('.stage .tabs')?.scrollLeft;for(const k of['.tabs','#warn','#pb','.sw']){const o=$('.stage '+k),n=t.content.querySelector(k);if(o&&n)o.replaceWith(n)}tabsSee(tx);document.querySelectorAll('.stage .kc small').forEach((o,i)=>{const n=t.content.querySelectorAll('.kc small')[i];if(n)o.replaceWith(n)});const s=$('#lsum');if(s)s.innerHTML=lsum()}
 if($('#sum')){t.innerHTML=proposal();for(const k of['#sum','#go'])$(k)?.replaceWith(t.content.querySelector(k));document.querySelectorAll('.over .calc').forEach((o,i)=>{const n=t.content.querySelectorAll('.calc')[i];if(n)o.replaceWith(n)})}}
function stage(){const p=act(),all=kit();if(!p)return'<section class="stage"></section>';const g=G(p.id),t=T();
 return`<section class="stage ${st.list?'listing':''}" aria-label="${t.design}"><div class="tabs">${st.pieces.map(x=>`<button class="${x===p&&!all?'on':''} ${left(x)?'gone':''}" data-p="${x.id}">${L(G(x.id))}<small>${G(x.id).brand} ${G(x.id).model} · ${left(x)?t.goneTab:cutName(x.id)}</small></button>`).join('')}${st.pieces.length>1?`<button class="${all?'on':''}" data-a="all" aria-pressed="${!!all}">${t.kit}</button>`:''}${more?Object.keys(GARMENTS).filter(k=>!P(k)&&sells(k)).map(k=>`<button class="plus" data-new="${k}">${L(G(k))}<small>${G(k).brand} ${G(k).model} · ${cutName(k)}${fromTag(k)?', '+fromTag(k):''}</small></button>`).join(''):''}<button class="plus" data-a="more">${more?t.cancel:'+ '+t.piece}</button></div>
 ${notices(all?st.pieces:[p])}${main()}${all?'':editor(p)}${listing()}
 <div class="foot">${all?'':`<div class="sw">${[...new Set([...colorsOf(p.id),p.color])].map(c=>`<button data-c="${c}" class="${c===p.color?'on':''} ${colorsOf(p.id).includes(c)?'':'gone'}" aria-label="${L(COLORS[c])}" title="${L(COLORS[c])}" style="background:${PHOTO[`${g.img}-${c}-f`].c}"></button>`).join('')}</div><button class="btn y" data-a="add">+ ${t.print}<i> ${t.addx}</i></button>`}${undo.length?`<button class="btn" data-a="undo" aria-label="${t.undo}" title="${t.undo}"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 14 4 9l5-5M4 9h10a6 6 0 0 1 0 12h-3"/></svg></button>`:''}${priceBox(p,all)}<button class="btn k" data-a="see">${t.seeS}</button></div></section>`}
function ideas(){const t=T();return`<div class="over"><div class="wrap"><h2>${t.ideasT}</h2><p class="s">${t.ideasS}</p><div class="ideas">${st.ideas.map((x,i)=>{const ps=build(x);return`<article class="idea"><div class="mini">${ps.map(p=>view(p,'front')+(ps.length===1?view(p,'back'):'')).join('')}</div><h3>${esc(x.title)}</h3><p>${esc(x.why)}</p><button class="btn k" data-idea="${i}">${t.pick}</button></article>`}).join('')}</div><div class="acts"><button class="btn" data-a="noideas">${t.cancel}</button></div></div></div>`}
function build(x){const keep=st.pieces;st.pieces=[];const out=x.pieces.map(q=>{const p=piece(q.id,q.color,[]);(q.prints||[]).forEach(r=>put(p,clean(r),[]));return p});st.pieces=keep;return out}
function calc(p,l,q){const t=T();if(!q)return'…';if(!q.may)return esc(t.noShop);if(!l)return'';if(l.gone)return`<span class="bad">${esc(t.goneG(nameOf(p.id)))}</span>`;if(l.nocolor)return`<span class="bad">${esc(t.goneC(nameOf(p.id),L(COLORS[p.color])))}</span>`;
 const mixed=new Set(l.parts.filter(x=>x.price!=null).map(x=>x.price)).size>1,f=l.faults.filter(x=>x.kind==='soldout'||x.kind==='size');
 return`${t.blank} ${tag(l,l.unit)}${p.prints.map((x,i)=>` + ${esc(label(x))} ${l.prints[i]?.price!=null?kr(l.prints[i].price):`<i>${t.printOpen}</i>`}`).join('')}${l.print!=null?` = <b style="color:var(--ink)">${tag(l,l.each)}</b> ${t.each}`:''}${mixed?`<br>${l.parts.filter(x=>x.price!=null).map(x=>`${x.n} × ${esc(x.size)} ${kr(x.price)}`).join(', ')}`:''}${f.length?`<br><span class="bad">${f.map(x=>esc(t.why[x.kind](x.size))).join(' ')}</span>`:''}`}
function proposal(){const t=T(),q=quote(),bad=q&&q.may&&q.why.some(c=>c==='gone'||c==='color'),w=whys(q);
 return`<div class="over"><div class="wrap"><button class="btn" data-a="back">${t.backto}</button><h2 style="margin-top:18px">${t.prop}</h2><p class="s">${esc(club().name)}. ${t.propS}</p>${st.pieces.map(p=>`<section class="row"><header><h3>${L(G(p.id))}, ${L(COLORS[p.color])} <small style="font-weight:400">${G(p.id).brand} ${G(p.id).model} · ${cutName(p.id)}</small></h3><label>${t.qty} <input type="number" min="0" inputmode="numeric" data-q="${p.id}" id="q-${p.id}" value="${+count(p)||''}"></label></header>${views(p)}<div class="calc">${calc(p,lineOf(q,p.id),q)}</div></section>`).join('')}
 ${st.players.length?`<section class="row"><header><h3>${t.players}</h3><button class="btn" data-a="tolist">${Z().list.open}</button></header><table class="tb"><tr><th>${t.pl[0]}</th><th>${t.pl[1]}</th>${st.pieces.map(p=>`<th>${st.pieces.length>1?`${L(G(p.id)).split(',')[0]} <small>${G(p.id).model}</small>`:t.pl[2]}</th>`).join('')}</tr>${(d=>st.players.map(r=>{const m='<span class="bad">'+t.miss+'</span>';return`<tr><td>${esc(r.name)||m}</td><td>${r.number?(d(r)?`<span class="bad">${t.dupe} ${esc(r.number)}</span>`:esc(r.number)):m}</td>${st.pieces.map(p=>`<td>${esc(sizeOf(r,p.id)).replace(/^-$/,'–')||m}</td>`).join('')}</tr>`}).join(''))(dupes())}</table></section>`:`<p><button class="btn" data-a="tolist">${Z().list.h}</button></p>`}
 <section class="sum ${q?.old?'old':''}" id="sum">${!q?'<span class="w">…</span>':!q.may?`<span class="w">${esc(t.noShop)}</span>`:bad?`<span class="w">${t.blocked}</span>`:q.n?`<span>${t.subt}, ${q.n}</span><span>${tag(q,q.sub)}</span><span>${q.agreed?t.discMan(q.pct):t.disc(q.pct)}</span><span>−${kr(q.off)}</span><span class="big">${t.total}</span><span class="big">${tag(q,q.total)}</span><span>${t.perp}</span><span>${tag(q,r2(q.total/q.n))}</span>${q.printOpen?`<span class="w">${t.printSum}</span>`:''}${q.agreed&&cfg.offer.note?`<span class="w">${esc(cfg.offer.note)}</span>`:''}`:`<span class="w">${t.zero}</span>`}</section>
 <div id="go">${w.length?`<div class="why" role="status"><b>${t.why.h}</b><ul>${w.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`:''}${H?'':`<div class="acts"><button class="btn k" data-a="fake" ${q?.can_order?'':'disabled'}>${t.yes}</button><button class="btn" data-a="fake" ${q?.can_order?'':'disabled'}>${t.board}</button></div>`}</div>${window.Offer?Offer.box():''}<p id="fake" role="status">${st.said||''}</p>${st.said&&!st.token?mailForm(Z().mailH,Z().mailS):''}</div></div>`}
function admin(){const o=cfg.offer,a=T().adm;return`<div class="over"><div class="wrap"><button class="btn" data-a="noadmin">${a.close}</button><h2 style="margin-top:18px">${T().admin}</h2><p class="s">${a.intro} ${db?a.shared:a.local} ${a.examples}</p><div class="adm">
 <section class="row"><h3>${a.print}</h3>${['logo','name','number','text'].map((k,i)=>`<label>${a.kinds[i]}<input type="number" step="0.5" min="0" data-price="${k}" id="pr-${k}" value="${cfg.prices[k]??''}" placeholder="${a.open}"></label>`).join('')}<p style="margin:8px 0 0">${a.printHow}</p></section>
 <section class="row"><h3>${a.auto}</h3><p style="margin:0">${a.floor(Shelf.FLOOR)}</p></section>
 <section class="row"><h3>${a.special(esc(club().name))}</h3><p style="margin:0 0 8px">${a.how}</p><label>${a.pct}<input type="number" min="0" max="60" step="0.5" id="opct" value="${Number.isFinite(o.pct)?o.pct:''}"></label><label style="display:block">${a.note}<input class="w" id="onote" value="${esc(o.note||'')}" maxlength="140"></label></section></div><p id="admsg" role="status"></p>${window.Offer?Offer.rules():''}</div></div>`}
let lastStep='';const keepQ=k=>{const s=st.view+st.step,same=s===lastStep;lastStep=s;return same?k:''};
function tabsSee(x){const tb=$('.stage .tabs');if(!tb)return;if(x!=null)tb.scrollLeft=x;const a=tb.querySelector('[data-new]')||tb.querySelector('.on');if(!a)return;const r=a.getBoundingClientRect(),b=tb.getBoundingClientRect();if(r.left<b.left||r.right>b.right)tb.scrollLeft+=r.left-b.left-12}
let unsent={},acting=0,drawing=0;const typing=()=>{const a=document.activeElement;return!!a&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)&&!['button','submit','checkbox','radio','file'].includes(a.type)};
const HOLD=new Set(['pl','endt','own','ink']),heldAt={},whereNow=k=>k==='own'||k==='ink'?[st.view,st.active||'',sel||'',add?1:0].join('|'):String(st.view);
addEventListener('input',e=>{const n=e.target;if(!drawing&&n?.id&&n.id!=='q'&&n.id!=='mm'&&!['file','checkbox','radio'].includes(n.type)){unsent[n.id]=n.value;if(HOLD.has(n.id))heldAt[n.id]=whereNow(n.id)}},true);
const live8=new WeakSet(),acted=e=>{if(live8.has(e)){live8.delete(e);acting--}};
for(const k of['click','submit','change','keydown']){addEventListener(k,e=>{if(drawing){if(k==='change')e.stopImmediatePropagation();return}if(k==='keydown'&&(e.key!=='Enter'||e.target?.tagName==='TEXTAREA'))return;if(k==='change'&&!HOLD.has(e.target?.id))delete unsent[e.target?.id];acting++;live8.add(e);setTimeout(()=>acted(e),0)},true);addEventListener(k,acted)}
const unsentBack=()=>{for(const[k,v]of Object.entries(unsent)){const n=document.getElementById(k);if(!n||!('value'in n)||HOLD.has(k)&&heldAt[k]!==whereNow(k)){delete unsent[k];continue}if(n.value===v)continue;n.value=v;
 let seen1=0;n.addEventListener('change',()=>{seen1=1},{once:true});n.addEventListener('blur',()=>{if(!seen1&&n.isConnected)n.dispatchEvent(new Event('change',{bubbles:true}))},{once:true})}};
function draw(){
 if(acting)unsent=Object.fromEntries(Object.entries(unsent).filter(([k])=>HOLD.has(k)&&heldAt[k]===whereNow(k)));
 const ae=document.activeElement,caret=ae?.id&&typeof ae.selectionStart==='number'?[ae.selectionStart,ae.selectionEnd,ae.selectionDirection||'none',ae.value]:null;
 const f=document.activeElement?.id,keep=$('#q')?.value||'',mm=$('#mm')?.value,sc=$('.over')?.scrollTop,vx=$('.stage .views')?.scrollLeft,ly=$('.lb')?.scrollTop,tx=$('.stage .tabs')?.scrollLeft;
 document.documentElement.lang=st.lang;const c=club(),r=document.documentElement.style;r.setProperty('--club',c.color);r.setProperty('--on',c.ink);
 const adm=location.hash==='#priser'&&(!H||!!H.me()?.admin);
 const html8=bar()+(st.view==='welcome'?welcome():st.view==='hello'?hello():st.view==='home'?home():`<main class="st ${st.pieces.length?'':'talk'} ${st.list?'lists':''}">${chat()}${stage()}</main>`)+(st.ideas?.length?ideas():'')+(st.view==='proposal'?proposal():'')+(mail?mailView():'')+(ending?endView():'')+(adm?admin():'')+(window.Offer?Offer.over():'');drawing=1;try{app.innerHTML=html8}finally{drawing=0}
 if(mm&&$('#mm'))$('#mm').value=mm;if($('#q')&&!busy)$('#q').value=keepQ(keep);if(doubt&&$('#q')&&!busy)$('#q').value=doubt.text;/* asked about: the text stays in the field */unsentBack();
 {const q=$('#q');if(q&&!finding&&st.view==='hello'&&(st.step||'club')==='club'&&q.value.trim().length>1&&q.value.split(/\s+/).length<6&&!/\n/.test(q.value.trim())&&Team.kind(q.value).kind==='no')suggest(q.value)}
 const l=$('.log');if(l)l.scrollTop=1e6;if(ly&&$('.lb'))$('.lb').scrollTop=ly;if(sc&&$('.over'))$('.over').scrollTop=sc;const vw=$('.stage .views');if(vw)vw.scrollLeft=vx??(vw.scrollWidth-vw.clientWidth)*.28;tabsSee(tx);
 if(f&&document.getElementById(f)){const n=document.getElementById(f);n.focus({preventScroll:true});
  if(caret&&n.value===caret[3])try{n.setSelectionRange(caret[0],caret[1],caret[2])}catch(e){}}
 watchLinks();save();window.Offer?.drawn();
}
function startToday(){const miss=today();st.view='studio';say('a',L(club().todaySay)||T().today1);const cut=club().today.filter(x=>cutFor(x[0])!==x[0]);if(cut.length&&!miss.length)say('n',kidsOnly()&&cut.some(x=>kind(x[0])==='top')?Z().cutKids:Z().cut);note(miss);if(st.otherBrand)say('n',Z().nobrand(st.otherBrand));if((st.brand==='Osaka'||P('osaka'))&&!(st.teams.length&&st.teams.every(i=>i===0)))say('n',Z().osakaMen)}
const only=(...a)=>st.teams.length>0&&!st.teamsOwn&&st.teams.every(i=>a.includes(i));
const kidsOnly=()=>only(2,3);
const cutFor=id=>kidsOnly()&&['sofia','luzern'].includes(id)?'luzernjr':only(0,2)&&id==='sofia'?'luzern':only(1)&&id==='luzern'?'sofia':only(0,2)&&id==='paulista'?'cairo':id;
function today(){undo=[];snap();const n=[],miss=[],had=new Set();for(const[id0,c,ps]of club().today){const id=cutFor(id0);if(had.has(id))continue;had.add(id);const cs=colorsOf(id),c2=cs.includes(c)?c:c==='royal'&&cs.includes('navy')?'navy':null,p=piece(id,c2,n);if(c2!==c&&cs.length)miss.push(T().nocolor(`${L(G(id))} ${G(id).model}`,L(COLORS[c]),cs.map(x=>L(COLORS[x])).join(', ')));ps.forEach(([what,value,spot,tone])=>put(p,{what,value,spot,tone:tone||'auto',size:'m'},n))}if(st.brand==='Osaka'){const o=st.pieces.find(p=>kind(p.id)==='top'&&p.id!=='osaka');if(o)run([{do:'swap',from:o.id,to:'osaka',color:o.color},...st.pieces.filter(p=>p!==o&&kind(p.id)==='top').map(p=>({do:'drop',id:p.id}))])}st.active=(st.pieces.find(p=>kind(p.id)==='top')||st.pieces[0]).id;return miss}

let wayOn=false;
const A={
 wayback(){const w=way();if(!w||wayOn)return;wayOn=true;(async()=>{try{
   let sv;try{sv=await within(H.peek(w.k),READ9)}catch(e){return window.Offer.say(e?.code==='link'&&e?.status===401?Z().linkGone:Z().linkOff)}
   if(st.deal&&st.deal.can!=='own')await window.Offer.leave(); // somebody else's shared design is on the page: first back to the own design of this key, which is what gets saved
   let extra=null;if(st.token){const r=await put2();if(r==='off')return window.Offer.say(Z().linkOff);if(r==='no'||r==='none')lostAdd(st)/* seventh look: our server refuses this profile for good (its key counts no more, a limit). Waiting changes nothing, so the step is taken and a copy of what stood here stays in this browser. Before, the button answered "our server did not answer" for ever, and so did the new start and the end of a test */}else extra=carry();
   const plus=o=>extra?{...o,designs:[...listOf(o.designs),extra].slice(-12)}:o;
   const a=ways(),rest=a.slice(a.findIndex(x=>x.k===w.k)+1),fits=!!w.s&&(!sv.has||sv.at===(+w.at||0)),s=fits?JSON.stringify(plus({...w.s,bk:w.k})):w.e&&!sv.has?JSON.stringify(plus({...fresh(),lang:w.l==='da'?'da':'de',bk:w.k})):'';
   let put=false;if(s)try{wayPut(rest);localStorage.setItem(KEY,s);put=true}catch{}
   if(!put){const lone=w.u&&w.s?.pieces?.length?{sid:w.s.sid,pieces:w.s.pieces,players:w.s.players||[],at:w.s.at||Date.now(),club:w.s.club}:null;/* seventh look: a copy that was the only place of work our server never got is not dropped when our server holds something newer: it goes along as an earlier design */if(await openProfile(w.k,{carry:[lone,extra],told:lone?1:0,click:1})){try{wayPut(rest)}catch{}}else if(openWhy==='busy')setTimeout(()=>A.wayback(),300);/* ninth look: the page went on while our server was asked: the step is taken again, with what stands here now */else window.Offer.say(whyNot());return}
   atPut(w.k,sv.at);H.setKey(w.k);history.replaceState(null,'',location.pathname);location.reload()
  }finally{wayOn=false}})();return 1},
 namesyes(){const d=doubt;if(!d)return;if(d.kind==='maybe'){d.kind=d.at!=='ask'||d.rows.length>=2&&whole(d)?'list':'tolist';did({names:'yes'});return}if(d.kind!=='list'||d.at!=='ask'||d.rows.length<2)return;const all=whole(d);doubt=all?null:{...d,kind:'rest'};/* the text holds more than the names: it stays in the field, and the person is told so */const q=$('#q');if(q&&all)q.value='';if(st.view!=='proposal')st.view='studio';takeRows(d.rows);const g=gaps();say('a',Z().list.got(d.rows.length)+(g?' '+Z().list.gaps(g):''),{choices:null})},
 namesno(){const d=doubt;if(!d)return;if(d.kind==='list'){d.kind='kept';return}if(d.kind!=='maybe')return;doubt=null;did({names:'no'});const q=$('#q');if(q)q.value='';if(d.at==='ask')ask(d.text,d.logos||null,2);else answer(d.text,2);return 1},
 up(){upFor={};$('#file').click();return 1},upcrest(){upFor={own:1};$('#file').click();return 1},mic(){listen();return 1},
 lang(){st.lang=st.lang==='da'?'de':'da'},// Sixth review (30 Dec). Point 4: in somebody else's profile (a way back stands in the bar) a new start would be a design without a home: under
 restart(){if(H&&way()){A.wayback();return 1}if(H&&(st.msgs.length||st.pieces.length)&&!self.confirm(Z().restartAsk))return 1;restart0()},
 skip(){(st.skipped??=[]).push(st.step);step()},skipall(){st.skipped=[...ASK];st.review=0;if(!st.club)st.club='own';step()},stepback(){const i=ASK.indexOf(st.step);st.step=ASK[Math.max(0,i-1)];st.skipped=[];st.review=1},stepon(){st.review=1;step()},
 change(){st.ret=st.view;st.view='hello';st.step='name';st.skipped=[];st.review=1},
 been(){st.been=!st.been},save(){if(st.deal&&st.deal.can!=='own')return;/* round 2 (A1): no letter "your design is saved" for a design that is not saved into this profile */if(st.token){if(saveState()!=='ok')profile(true);/* eighth look: a click tries at once */mail={to:st.email,token:st.token,name:st.name,club:club().name}}else{st.askMail=1;st.list=false;setTimeout(()=>$('.ml #mm')?.focus())}},nomail(){st.noMail=1;st.askMail=0;st.mailErr=''},
 openlink(){const k=mail.token;/* eighth look: the profile is opened from our server only when what is on the page has arrived there (before, a save that failed was followed by the opening all the same, and the older state took the place of the work) */const go=n=>(tk()?put2():Promise.resolve('ok')).then(r=>{if(r==='off')return window.Offer?.say?.(Z().linkOff);if(r==='no'||r==='none')lostAdd(st);mail=null;/* ninth look: a click's ticket, taken in the tick of put2's answer. Round 2 (A2): when the page moved while our server was read, the WHOLE step is taken again, the save first (before, only the opening was tried again, and what had been typed meanwhile was not sent) */return openProfile(k,{click:1}).then(ok=>{if(!ok&&openWhy==='busy'&&n<5)setTimeout(()=>go(n+1),300)})});go(0);return 1},nolink(){mail=null},
 end(){ending={};setTimeout(()=>$('#endt')?.focus())},endno(){finish('');return 1},endback(){ending=null},
 goon(){st.view='studio'},anew(){if(st.pieces.length&&!st.designs.some(d=>d.sid===st.sid))st.designs.push({sid:st.sid,pieces:st.pieces,players:st.players,at:Math.max(+st.at0||0,Date.now())/* eighth look: not older than the save it replaces on our server (app.ts) */});door({...st,pieces:[],players:[],msgs:[],wishes:[],all:null,active:null,list:false,said:'',view:'welcome',sid:fresh().sid,ev:[],seen:null,missed:[]},ticket(1));undo=[]},
 list(){st.list=!st.list;pasting=false},paste(){pasting=true;setTimeout(()=>$('#pl')?.focus())},nopaste(){pasting=false},take(){const r=Team.parse($('#pl').value);if(r.length){delete unsent.pl;takeRows(r)}else{$('#pl').focus();return 1}},
 tolist(){st.view='studio';st.list=true;if(!st.pieces.length){piece(firstPiece(),null,[]);st.active=st.pieces[0].id}},
 admin(){location.hash='priser';return 1},clubs(){location.hash='klubber';return 1},noadmin(){history.replaceState(null,'','#');},
 ideas(){ask(T().askIdeas);return 1},today(){startToday()},photo(){upFor={photo:1};$('#file').click();return 1},
 self(){st.view='studio';snap();const f=firstPiece();if(!P(f))piece(f,null,[]);st.active=f;if(club().crest)put(P(f),{what:'crest',value:'',spot:'heart',tone:'auto',size:'m'},[]);say('a',T().self1)},
 ink(){const v=($('#ink')?.value||'').trim(),p=act(),x=p?.prints.find(q=>q.spot===sel);if(!x)return 1;if(!v){$('#ink')?.focus();return 1}const i=Ink.read(v);if(!i||!i.hex){inkAsk=i?{spot:sel,miss:i}:{spot:sel,bad:v.slice(0,40)};return}delete unsent.ink;setInk(p,x,i)},
 inknear(){const p=act(),x=p?.prints.find(q=>q.spot===sel),i=inkAsk?.miss?.near;if(x&&i)setInk(p,x,i)},
 arc(){snap();const x=act()?.prints.find(q=>q.spot===sel);if(x&&x.what==='text'){if(x.arc)delete x.arc;else x.arc=1}},
 more(){more=!more},all(){st.all=kit()?null:[];sel=add=null;more=false},add(){sel=null;add={}},noadd(){add=null},unsel(){sel=null},see(){st.view='proposal'},back(){st.view='studio'},
 undo(){const s=undo.pop();if(s)[st.pieces,st.players,st.active]=JSON.parse(s);sel=add=null},
 move(){const x=act().prints.find(p=>p.spot===sel);add={...x,from:sel};sel=null},del(){snap();const x=act().prints.find(p=>p.spot===sel);if(x)keepOff(act(),sel),st.gone=[...(st.gone||[]),{piece:act().id,...x}].slice(-5);act().prints=act().prints.filter(p=>p.spot!==sel);sel=null},
 noideas(){st.ideas=null},fake(){if(H||!quote()?.can_order)return;st.said=T().test;st.designs=[...st.designs.filter(d=>d.sid!==st.sid),{ok:1,sid:st.sid,at:Date.now(),pieces:JSON.parse(JSON.stringify(st.pieces)),players:JSON.parse(JSON.stringify(st.players))}]}
};
function place(spot){did({place:spot,what:add.what,value:add.value||'',from:add.from||''});snap();const p=act(),n=[],{from,...x}=add;const before=p.prints;if(from)p.prints=p.prints.filter(q=>q.spot!==from);if(!put(p,{tone:'auto',size:'m',value:'',...x,spot},n))p.prints=before;note(n,1);add=null;draw()}
let dragged=0;
app.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;if(doubt&&!/^names/.test(d.a||''))doubt=null;if(Object.keys(d).length&&!(d.pr&&Date.now()-dragged<300))did({click:{...d}});
 if(st.view==='hello')st.oops='';
 if(d.a){if(!A[d.a]())draw();return}
 if(d.club){const k=d.club,n=e.target.closest('[data-club]')?.textContent||'',m9=mark9();clubLoad(k).then(ok=>{if(!still9(m9))return;/* round 2 (B-5) */if(ok)pick(k);else{pick('own');st.ownName=n.slice(0,50)}step();draw()});return}
 if(d.o){const n=+d.o;if(st.step==='teams')st.teams=st.teams.includes(n)?st.teams.filter(x=>x!==n):[...st.teams,n];else{const v=opt(st.step,n);if(st.step==='count')st.size=v;else st[st.step]=v;step()}return draw()}
 if(d.off){st.off=st.off.includes(d.off)?st.off.filter(x=>x!==d.off):[...st.off,d.off];fixClub(st.off.includes(d.off)?'sponsor_off':'sponsor_on',{sponsor:d.off});return draw()}
 if(d.del){snap();st.players.splice(+d.del,1);st.pv=Math.max(0,Math.min(st.pv,st.players.length-1));return draw()}
 if(d.again){const x=JSON.parse(JSON.stringify(st.designs[+d.again])),c=carry(),like=(a,b)=>JSON.stringify([a.pieces,a.players])===JSON.stringify([b.pieces,b.players]);
  const ds=c&&!st.designs.some(q=>like(q,c))?[...st.designs,{...c,sid:st.designs.some(q=>q.sid===c.sid)?fresh().sid:c.sid,at:Math.max(+st.at0||0,Date.now())}].slice(-12):st.designs;
  door({...st,designs:ds,pieces:x.pieces,players:x.players||[],active:x.pieces[0]?.id,view:'studio',list:true,msgs:[],wishes:[],all:null,said:'',sid:fresh().sid,ev:[],seen:null,missed:[]},ticket(1));undo=[];say('a',Z().againSay);return draw()}
 if(d.say)return void ask(d.say,null,aiWords(d.say));
 if(d.p){st.active=d.p;st.all=null;sel=add=null;return draw()}
 if(d.new){snap();piece(d.new,colorsOf(d.new).includes(act()?.color)?act().color:null,[]);if(club().crest&&G(d.new).spots.heart)put(P(d.new),{what:'crest',value:'',spot:'heart',tone:'auto',size:'m'},[]);st.active=d.new;st.all=null;more=false;return draw()}
 if(d.c){snap();const n=[];piece(act().id,d.c,n);note(n,1);return draw()}
 if(d.w){let v=d.x||'';if(d.own){v=$('#own').value.trim();if(!v)return $('#own').focus();if(d.w==='sponsor'){v=logoKey(v)}delete unsent.own}add={what:d.w,value:v.slice(0,40)};return draw()}
 if(d.spot)return place(d.spot);
 if(d.pr){if(Date.now()-dragged<300)return;sel=sel===d.pr?null:d.pr;add=null;return draw()}
 if(d.tone||d.size){snap();const p=act(),x=p.prints.find(q=>q.spot===sel),n=[];if(d.tone){x.tone=d.tone;delete x.sure;delete x.ink;inkAsk=null}if(d.size)x.size=d.size;if(d.tone){const k=look(x,bg(p));if(k.fixed){n.push(T().clash(label(x),L(COLORS[p.color]),k.color===TONE.white?T().white:T().black));x.tone='auto'}}note(n,1);return draw()}
 if(d.font){if(FONTS[d.font]&&d.font!==fontId()){st.font=d.font;fontLoad();note([T().font.set(FONTS[d.font].name)],1)}return draw()}
 if(d.right||d.wrong){const k=d.right||d.wrong,l=st.logos[k],h=Z().hunt;if(l?.ask){if(d.right){delete l.ask;asSponsor(k);st.msgs.forEach(m=>{if(m.confirm===k)delete m.confirm});say('n',h.kept(l.name))}else{const n=l.name;unlogo(k);say('n',h.wrong(n))}}return draw()}
 if(d.idea){const x=st.ideas[+d.idea];snap();const now=build(x),had=now.length&&now.every(p=>P(p.id));st.pieces=had?st.pieces.map(p=>{const q=now.find(n=>n.id===p.id);return q?{...q,qty:p.qty}:p}):now;st.active=now[0]?.id;st.ideas=null;return void ask(x.title,null,aiWords(x.title))}
});
const enter=v=>st.view==='hello'?answer(v):ask(v);
app.addEventListener('submit',e=>{e.preventDefault();if(e.target.id==='ef')return void finish($('#endt').value);if(e.target.id==='mf')return void mailIt($('#mm').value);const q=$('#q'),v=q.value;if(busy)return;if(!v.trim()){if(st.view!=='hello')return;/* an answer tapped, nothing typed: send means go on */if(told(st.step||'club')){st.oops='';A.stepon();return draw()}st.oops=(st.step||'club')==='club'?Z().ph.club+'?':Z().first;draw();return $('#q')?.focus()}q.value='';enter(v)});
app.addEventListener('input',e=>{const i=e.target,f=i.dataset.f;if(i.id==='q'&&doubt){doubt=null;document.querySelector('.doubt')?.remove()}/* the text was changed: the question no longer fits it */if(i.id==='q'&&st.view==='hello'&&(st.step||'club')==='club'&&i.value.split(/\s+/).length<6&&!/\n/.test(i.value.trim())){if(Team.kind(i.value).kind==='no')suggest(i.value);/* what could be players' names is not even looked up as a club */return}
 if(!f)return;const n=+i.closest('tr').dataset.i;if(snapRow!==n){snap();snapRow=n}let p=st.players[n];if(!p){p={name:'',number:'',size:'',piece:act()&&kind(act().id)==='top'?act().id:''};st.players.push(p);$('#rows').insertAdjacentHTML('beforeend',row({name:'',number:'',size:''},n+1,()=>false))}
 if(f==='size'){setSize(p,i.dataset.id,i.value);if(i.value&&i.value!=='-'&&P(i.dataset.id))st.active=i.dataset.id}else p[f]=f==='number'?i.value.replace(/\D/g,''):i.value;if(f==='number'&&i.value!==p.number)i.value=p.number;if(f==='number'&&i.id in unsent)unsent[i.id]=p.number;/* what is carried over a redraw is the cleaned text, not the letter that was just taken out */st.pieces.forEach(x=>x.qty=null);if(f==='size'&&!shirts().includes(act())){st.pv=n;sel=add=null;repaint()}else wear(n)});
app.addEventListener('focusin',e=>{const t=e.target.closest?.('#rows tr');if(!t)return;const n=+t.dataset.i;if(!st.players[n]||e.target.dataset.f==='size'&&n===st.pv||e.target.dataset.del)return;snap();if(!wear(n))undo.pop()});
app.addEventListener('keydown',e=>{const f=e.target.dataset?.f;if(!f||e.key!=='Enter')return;e.preventDefault();$(`#ln-${+e.target.closest('tr').dataset.i+1}`)?.focus()});
app.addEventListener('paste',e=>{const f=e.target.dataset?.f,t=e.clipboardData?.getData('text')||'';if(!f||!/[\n\t]/.test(t.trim()))return;const r=Team.parse(t);if(!r.length)return;e.preventDefault();takeRows(r,+e.target.closest('tr').dataset.i);draw()});
app.addEventListener('keydown',e=>{if(e.target.id==='q'&&e.key==='Enter'&&!e.shiftKey){e.preventDefault();$('#f').requestSubmit()}});
app.addEventListener('keydown',e=>{if(e.target.id==='ink'&&e.key==='Enter'){e.preventDefault();if(!A.ink())draw()}});
const later=(()=>{let t;return f=>{clearTimeout(t);t=setTimeout(f,500)}})();
async function store(path,v){const m=$('#admsg');if(!db){try{localStorage.setItem(KEY+path,JSON.stringify(v))}catch{}if(m)m.textContent=T().adm.saved;return}try{await db.doc(path).set(v);Q.key=Q.asked='';if(m)m.textContent=T().adm.saved}catch(e){console.warn(e);if(m)m.textContent=T().adm.nosave}}
app.addEventListener('change',e=>{const i=e.target,d=i.dataset;
 if(d.q){snap();P(d.q).qty=i.value===''?null:Math.max(0,Math.round(+i.value)||0);draw()}
 else if(d.price){cfg.prices[d.price]=i.value===''?null:Math.max(0,+i.value||0);store('config/prices',{prices:{...cfg.prices}})}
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
function setCfg(v){if(v?.prices)for(const k in cfg.prices)cfg.prices[k]=typeof v.prices[k]==='number'&&v.prices[k]>=0?v.prices[k]:null}
try{setCfg(JSON.parse(localStorage.getItem(KEY+'config/prices')))}catch{}
const relogo=()=>{for(const p of st.pieces)for(const x of p.prints)if(x.what==='sponsor')x.value=logoKey(x.value)}; // a logo added since last time takes its place
mend();browserEar();if(H){relogo();loadOffer();draw();if(st.club&&st.club!=='own')clubLoad(st.club).then(ok=>{if(ok){relogo();loadOffer();if(!busy)draw()}})}else fixture().then(()=>{relogo();loadOffer();draw()});stock();setInterval(stock,6e5);
async function fromLink(n9=0){const k=location.hash.match(/^#p=([a-f0-9]+)$/)?.[1];if(!k)return;const relink=()=>void setTimeout(()=>fromLink(n9+1),300);let t9=null;if(!n9)carry9=null;window.Offer?.say?.('');const mine=H?.key?.()||'',other=!!(H&&mine&&mine!==k);let same=false,stack=null,back=-1;const hit=[];
 if(other){try{same=!!(await within(H.same(k),READ9)).same}catch(e){console.warn('same',e?.code)}
  stack=ways();for(const w of stack){let h=w.k===k;if(!h)try{h=await within(H.sameAs(k,w.k),READ9)}catch(e){console.warn('same',e?.code);if(e?.code==='link'||e?.code==='slow')break}hit.push(h)}back=hit.indexOf(true);
  const foreign=!!(st.deal&&st.deal.can!=='own'),me=foreign?window.Offer.parked()||fresh():st;
  const full=!!(me.pieces.length||me.msgs.length),blank=!full&&!me.designs.length&&!me.token&&!me.deal;
  if(!same&&back<0&&!n9&&!self.confirm(blank?Z().otherLinkNew:Z().otherLink)){history.replaceState(null,'',location.pathname);return}
  if(foreign)await window.Offer.leave();
  const had=st.token,guest=stack.some(w=>w.k!==mine),was=st;let saved=false,sent='';if(had||(full&&!guest)){st.token=had||mine;sent=await put2();saved=sent==='ok';/* also when our server held a newer design: that one was opened with the page's work beside it, and saved (put2) */if(st===was)st.token=had}
  if(same||back>=0){if(full&&!saved){if(sent!=='no'&&sent!=='none'){history.replaceState(null,'',location.pathname);return void window.Offer.say(Z().linkOff)}lostAdd(st)/* seventh look: refused for good, so waiting would not help: the link is opened, and a copy of this design stays in this browser */}}
  else wayAdd(mine,st,blank,atOf(mine),full&&!saved)}
 t9=ticket(1);/* ninth look: from here on the work on the page is with our server or in the way back; whatever replaces it must find it unchanged */
 if(back>=0){const w=stack[back],rest=stack.slice(back).filter((x,j)=>!hit[back+j]||!!(x.u&&x.s&&x.k!==k));
  if(w.k===k&&w.s){let sv=null;try{sv=await within(H.peek(k),READ9)}catch(e){console.warn('peek',e?.code)}
   if(!sv&&w.u){history.replaceState(null,'',location.pathname);return void window.Offer.say(Z().linkOff)}
   if(sv&&(!sv.has||sv.at===(+w.at||0))){if(!holds(t9))return relink();let put=false;try{wayPut(rest);localStorage.setItem(KEY,JSON.stringify({...w.s,bk:k}));put=true}catch{}
    if(put){atPut(k,sv.at);H.setKey(k);history.replaceState(null,'',location.pathname);return void location.reload()}}}
  {const lone=w.k===k&&w.u&&w.s?.pieces?.length?{sid:w.s.sid,pieces:w.s.pieces,players:w.s.players||[],at:w.s.at||Date.now(),club:w.s.club}:null;/* seventh look: as with the button, a copy that was the only place of unsaved work goes along as an earlier design */if(await openProfile(k,{carry:lone,told:lone?1:0,tick:t9})){try{wayPut(rest)}catch{}return}}
 }else if(H&&!other){
  if(mine&&st.deal&&st.deal.can!=='own')await window.Offer.leave();
  let work=!!(mine&&(st.pieces.length||st.msgs.length))&&!strange(k);/* seventh look: never a design that bears another key's stamp */
  if(work&&nokey&&st.token!==k&&!(carry9??(carry9=self.confirm(Z().carryAsk)))){lostAdd(st);work=false}/* a design made here before this browser held any key goes into the profile only after a yes; after a no, a copy stays in this browser */
  if(work&&st.token===k){const r=await put2(1);history.replaceState(null,'',location.pathname);if(r==='off')return void window.Offer.say(Z().linkOff);return void draw()}
  if(await openProfile(k,{carry:work?carry():null,hash:'off',click:1}))return;if(openWhy==='busy')return n9<5?relink():void 0;
  return void window.Offer.say(whyNot())
 }else if(await openProfile(k,{tick:t9}))return;
 if(openWhy==='busy'){if(n9<5)return relink();if(other&&!same&&back<0)try{wayPut(stack)}catch{}return}
 if(!other)return void draw();
 if(!same&&back<0)try{wayPut(stack)}catch{}
 window.Offer.say(whyNot())}
fetch('pics.json').then(r=>r.json()).then(a=>{for(const x of a)BLOB[x.p]=URL.createObjectURL(new Blob([Uint8Array.from(atob(x.b),c=>c.charCodeAt(0))],{type:x.t}))}).catch(e=>console.warn('pictures',e)).finally(()=>{READY=true;if(!busy)draw()});
document.fonts?.ready.then(()=>{if(!busy)draw()});if(fontId()!=='archivo')fontLoad();
const use=n=>window.claude?.use?window.claude.use(n).catch(()=>null):Promise.resolve(null);
aiReady=Promise.race([use('sample').then(async s=>{sample=s;try{canSee=!!(await s?.limits?.())?.images}catch{}}),wait(20000)]);
use('dictation').then(d=>{if(d){hearing(d);if(!busy)draw()}});
function restart0(){profile(true);/* the state that leaves the page is saved as it stands, also when another save is still in the air (wants holds the state itself) */door({...fresh(),lang:st.lang},ticket(1));window.Offer?.forget?.();undo=[];sel=add=mail=null;more=pasting=false;seen=9;bad=badTold='';clearTimeout(retryT)}
let orphan=null;
const homeless=async(o,k)=>{const ok=o.token||o.bk;if(!ok||ok===k||!(o.pieces.length||o.msgs.length))return;if(ways().some(w=>w.k===ok&&w.s)){if(unsaved(o))lostAdd(o);return}let dead=false;try{await within(H.peek(ok),READ9)}catch(e){dead=e?.code==='link'&&e?.status===401}if(dead)lostAdd(o);else wayAdd(ok,o,false,baseOf(o,ok),unsaved(o))};
async function belong(again){if(!foreign)return;const k=H.key(),lang=st.lang;if(!again)orphan=st;const t0=ticket();
 const settle=async()=>{const o=orphan;orphan=null;if(o)await homeless(o,k);foreign=false;draw()},empty=()=>{if(st===orphan){door({...fresh(),lang},ticket(1));/* the design that leaves stays whole in orphan */undo=[];sel=add=null;window.Offer?.forget?.()}},later=()=>{empty();draw();setTimeout(()=>belong(1),5000)};
 if(again&&st!==orphan&&(st.msgs.length||st.pieces.length||st.token))return settle();if(again&&busy)return void setTimeout(()=>belong(1),5000);
 if(await openProfile(k,{hash:'keep',sure:st===orphan}))return settle();
 if(openWhy==='busy')return void setTimeout(()=>belong(1),5000);/* ninth look: the person has begun on the empty start while our server was asked: nothing is put over that */
 if(openWhy==='off')return later();
 const o=orphan,ok=o&&(o.token||o.bk);let dead=false,off=false;if(ok&&(o.pieces.length||o.msgs.length))try{await within(H.peek(ok),READ9)}catch(e){dead=e?.code==='link'&&e?.status===401;off=!dead}
 if(off)return later();
 if(dead){if(st!==o&&!door(o,t0))return void setTimeout(()=>belong(1),5000);orphan=null;st.token='';st.bk=k;delete st.at0;delete st.h0;delete st.c0;delete st.tried;delete st.l0;foreign=false;return void draw()}
 empty();return settle()}
const renew=async()=>{const k=H?.key?.(),was=st;if(!k||st.token!==k||elsewhere||aged||(st.deal&&st.deal.can!=='own'))return;if(dirty(st))return void await profile(true);const t=ticket();/* ninth look: the look takes its ticket before it asks */try{const sv=await within(H.peek(k),READ9);if(sv.has&&sv.at!==baseOf(was,k)&&holds(t))await openProfile(k,{hash:'keep',tick:t})}catch(e){console.warn('renew',e?.code||e)}};
addEventListener('storage',e=>{
 if(e.key===KEY){if(!started||elsewhere||foreign||aged||e.newValue==null||e.newValue===lastJ)return;let o=null;try{o=JSON.parse(e.newValue)}catch{}if(!o||(o.bk||'')!==(H?.key?.()||''))return;
  if(here()&&sig(o)===sig(st)){if('at0' in o){st.at0=o.at0;st.c0=o.c0}lastJ=e.newValue;return}/* the same design with the mark of a newer save, while the person is working here: only the mark is taken over */
  aged=true;return void fresher()}
 if(!H||e.key!=='h24key')return;const k=H.key();if(!k)return;const was=elsewhere;elsewhere=!!e.newValue&&e.newValue!==k;if(elsewhere&&!was&&!foreign&&!aged&&unsaved(st))profile(true)});
addEventListener('pagehide',()=>{try{if(H&&started&&elsewhere&&!foreign&&!aged&&!(st.deal&&st.deal.can!=='own')&&unsaved(st)){const k=H.key();if(k)wayAdd(k,st,false,baseOf(st,k),true)}}catch(e){}});
addEventListener('focus',fresher);document.addEventListener('visibilitychange',fresher);
use('db').then(async d=>{started=true;foreign=!!H&&strange(H.key());/* seventh look: asked again now that our server has said who this browser is: the key can have changed while the page started */const turned=phase();if(!d)return void fromLink();db=d;await belong();if(!/^#p=[a-f0-9]{40}$/.test(location.hash))await renew();keep();if((turned||['welcome','hello'].includes(st.view))&&!busy)draw();fromLink();db.doc('config/prices').onSnapshot(s=>{if(s.exists)setCfg(s.data());if(location.hash!=='#priser'&&!busy)draw()},()=>{});loadOffer()});

(()=>{
 const D=H?.deal;if(!D){window.Offer={box:()=>'',rules:()=>'',over:()=>'',drawn(){}};return}
 const X=()=>DealText[st.lang]||DealText.de,own=()=>st.deal?.can==='own',mayWrite=()=>!!st.deal&&st.deal.can!=='look',li=s=>`<li>${esc(s)}</li>`;
 const ISS=['shop','empty','gone','color','size','sizes','print'],MORE={de:{fresh:'Aktualisieren',dk:'Dänemark',de:'Deutschland'},da:{fresh:'Opdatér',dk:'Danmark',de:'Tyskland'}},M=()=>MORE[st.lang]||MORE.de;
 let sv={sent:'',t:0,on:null,stale:false,off:false},pr=null,prOn='',links=null,linksOn=false,shown=null,making=false,msg='',gone=false,arrive=null,mk=null,mkFail=0,rule=null,ruleOn=false,ruleMsg='';
 const reset=()=>{clearTimeout(sv.t);sv={sent:'',t:0,on:null,stale:false,off:false};pr=links=shown=null;msg='';gone=false;making=false};
 let memId='',memV=0;
 const fit=()=>{const id=st.deal?.id||'',v=st.deal?.v||0;if(id!==memId){memId=id;memV=v;links=shown=null;msg=askMsg=askTo=listMsg=listNeed=ysMsg='';if(!st.yes){ys=null;ticks={};iam=false}}else if(v!==memV){memV=v;askMsg=listMsg=listNeed=''}};
 const forget=()=>{reset();fit()};

 const WORDS=Object.keys(DealText.de.see).filter(k=>k!=='original');
 const seeOf=(x,p)=>{try{const k=look(x,bg(p));if(k.src&&!k.color)return'original';const c=String(k.color||'').toLowerCase();return WORDS.find(t=>TONE[t]===c)||(/^#[0-9a-f]{6}$/.test(c)?c:'')}catch{return''}};
 const content=()=>{const names={};for(const p of st.pieces)for(const x of p.prints)if(x.what==='sponsor'&&/^[a-z0-9][a-z0-9-]{0,39}$/.test(x.value||'')&&logo(x.value)?.name)names[x.value]=String(logo(x.value).name).slice(0,40);
  return{body:{lang:st.lang,club:CLUBS[st.club]?st.club:'own',ownName:st.ownName,ownColor:st.ownColor,crest:st.crest,font:fontId(),said:said(),facts:st.facts,off:st.off,names,
   logos:Object.fromEntries(Object.entries(st.logos).filter(([k,l])=>/^up\d{1,9}$/.test(k)&&/^data:image\/(webp|png|jpeg);base64,/.test(l?.src||'')&&l.src.length<400000)),
   pieces:st.pieces.slice(0,8).map(p=>({id:p.id,color:p.color,qty:p.qty,off:p.off,prints:p.prints.map(x=>({...x,see:seeOf(x,p)}))}))},
   players:st.players.map(r=>({name:r.name,number:r.number,size:r.size,piece:r.piece,sizes:r.sizes}))}};
 const settled=()=>!st.club||st.club==='own'||!!CLUBS[st.club];
 const local=()=>stash();
 const lost=()=>{if(st.deal&&!own())return void leave().then(()=>{gone=true;draw()});if(st.deal){delete st.deal;reset();local()}if(!busy)draw()};

 function drawn(){if(!mayWrite()||sv.stale||gone||!settled()||!st.pieces.length)return;clearTimeout(sv.t);sv.t=setTimeout(push,busy?2500:900)}
 function push(){clearTimeout(sv.t);if(sv.on)return sv.on;if(!mayWrite()||sv.stale||gone||!settled())return Promise.resolve();const c=content(),j=JSON.stringify(c),d=st.deal;if(j===sv.sent)return Promise.resolve();
  return sv.on=(async()=>{try{const r=await D.put(d.id,{base:d.v,...c});if(st.deal!==d)return;sv.sent=j;sv.off=false;sv.list=!!r.list;if(!r.same){d.v=r.version;pr=null;local()}}
   catch(e){if(st.deal!==d)return;if(e.code==='stale')sv.stale=true;else if(e.code==='bad'||e.code==='link')return lost();else sv.off=true}
   finally{sv.on=null;paint()}})()}
 const ensure=()=>{if(mk||st.deal||!H.key()||!st.pieces.length||!settled()||Date.now()-mkFail<15000)return;const c=content(),j=JSON.stringify(c),was=st;
  mk=(async()=>{try{const r=await D.make(c);if(st===was||st.pieces===was.pieces){st.deal={id:r.id,v:r.version,can:'own',club:club().name};fit();sv.sent=j;local()}}catch(e){mkFail=Date.now();msg=X().offline}finally{mk=null;paint()}})()};
 const prKey=()=>st.deal?st.deal.id+':'+st.deal.v:'';
 async function loadPr(){const k=prKey();if(!k||prOn)return;prOn=k;try{await push();if(!st.deal)return;const k2=prKey(),r=await D.proposal(st.deal.id);if(prKey()===k2)pr={k:k2,...r}}catch(e){if(e.code==='bad'||e.code==='link')return lost();pr={k:prKey(),fail:1}}finally{prOn='';paint()}}
 async function loadLinks(){if(linksOn||!own())return;linksOn=true;try{links=(await D.shares(st.deal.id)).shares}catch{links=[]}finally{linksOn=false;paint()}}

 async function apply(z,t){const b=z.body,same=st.deal?.id===z.id;t=t||ticket(1);if(!holds(t))return false;/* ninth look: a newer version fetched after a wait comes with the ticket of before the wait; when the page went on meanwhile, nothing is put over it */
  if(z.can!=='own'&&!same&&(!st.deal||own())&&(st.pieces.length||st.msgs.length))try{localStorage.setItem(KEY+'own',JSON.stringify({k:H.key(),s:st}))}catch{} // one's own design waits until "back to my own design", with the key it belongs to beside it
  door({...(same?st:{...fresh(),token:st.token,email:st.email,name:st.name,designs:st.designs,q:st.q,step:'',view:'studio'}),lang:b.lang==='da'?'da':'de',club:b.club,ownName:b.ownName||'',ownColor:b.ownColor||'',crest:b.crest||'',font:b.font,facts:b.facts||{},off:b.off||[],logos:b.logos||{},
   pieces:b.pieces,players:z.players||[],size:b.said?String(b.said):(same?st.size:''),active:b.pieces.some(p=>p.id===st.active)&&same?st.active:b.pieces[0]?.id??null,deal:{id:z.id,v:z.version,can:z.can,club:z.club?.name||''}},t);
  if(st.view==='hello'||st.view==='welcome'||st.view==='home')st.view='studio';undo=[];sel=add=null;reset();
  if(st.club!=='own')await clubLoad(st.club);relogo();loadOffer();if(fontId()!=='archivo')fontLoad();sv.sent=JSON.stringify(content());
  if(z.can==='change'&&!same)note([X().shared(st.deal.club||club().name)]);draw()}
 const parked=()=>{let s=null;try{s=JSON.parse(localStorage.getItem(KEY+'own'))}catch{}return s&&s.k&&s.k===H.key()&&s.s?.v===3?s.s:null};
 async function leave(){const s=parked();door(s?{...fresh(),...s}:{...fresh(),lang:st.lang},ticket(1));reset();arrive=null;try{localStorage.removeItem(KEY+'own')}catch{}
  undo=[];sel=add=null;if(st.club&&st.club!=='own')await clubLoad(st.club);relogo();loadOffer();draw()}
 const tell=t=>{if(t)arrive={error:'said',msg:t};else if(arrive?.error==='said')arrive=null;else return;draw()}; // '' takes an earlier sentence of this kind away again (a link that is opened after one that was not)
 async function reload(){const t=ticket(1);try{await apply(await D.get(st.deal.id),t)}catch(e){if(e.code==='bad'||e.code==='link')lost()}}

 /* pictures of the design for the board's PDF: each side of each garment as the page shows it, drawn once more into a picture.
    The page's own files are put into the picture as data; nothing is fetched from anybody else. If a browser cannot do it, no picture is sent
    and the PDF says so: the prints stand there in words in any case. */
 const urls=new Map(),toData=u=>{if(/^data:/.test(u))return Promise.resolve(u);if(!urls.has(u))urls.set(u,(async()=>{const im=new Image();im.src=u;await im.decode();const k=Math.min(1,900/im.naturalWidth),c=document.createElement('canvas');c.width=Math.round(im.naturalWidth*k);c.height=Math.round(im.naturalHeight*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);return c.toDataURL('image/webp',.9)})());return urls.get(u)};
 const read=b=>new Promise((k,n)=>{const f=new FileReader();f.onload=()=>k(f.result);f.onerror=n;f.readAsDataURL(b)});
 let sheet=null;async function styles(){if(sheet)return sheet;const rules=[...document.styleSheets].flatMap(s=>{try{return[...s.cssRules]}catch{return[]}}),fam=fontOf().css;let o='';
  for(const r of rules){const t=r.cssText;if(!/^@font-face/.test(t)){o+=t;continue}const name=r.style.getPropertyValue('font-family').replace(/['"]/g,''),m=/url\(["']?([^"')]+)["']?\)/.exec(t);
   if(m&&fam.includes(name)&&/latin(-ext)?\.woff2/.test(m[1]))try{o+=t.replace(m[0],`url(${await read(await(await fetch(new URL(m[1],document.styleSheets[0].href||location.href))).blob())})`)}catch{}}
  return sheet={fam,css:o}}
 const grab=()=>{const out=[],box=document.createElement('div');box.style.cssText='position:fixed;left:-4000px;top:0;width:900px;pointer-events:none';box.setAttribute('aria-hidden','true');
  anon=true;try{box.innerHTML=st.pieces.slice(0,8).map(p=>`<section class="row">${views(p)}</section>`).join('')}finally{anon=false}document.body.append(box);
  [...box.children].forEach((sec,i)=>{for(const el of sec.querySelectorAll('.g[data-v]')){const r=el.getBoundingClientRect();if(r.width>1&&r.height>1)out.push({name:i+'-'+el.dataset.v,c:el.cloneNode(true),w:r.width,h:r.height})}});box.remove();return out}; async function render(jobs){const out=[];try{if(sheet&&sheet.fam!==fontOf().css)sheet=null;const css=(await styles()).css,vars=document.documentElement.style.cssText;
  for(const j of jobs){const c=j.c;c.querySelectorAll('.spot,.links').forEach(e=>e.remove());
   for(const im of c.querySelectorAll('img'))im.setAttribute('src',await toData(im.src||im.getAttribute('src')));
   for(const m of c.querySelectorAll('.mk')){const s=m.getAttribute('style')||'',u=/--m:\s*url\(['"]?([^'")]+)['"]?\)/.exec(s);if(u&&!/^data:/.test(u[1]))m.setAttribute('style',s.replace(u[1],await toData(u[1])))}
   const W=Math.round(j.w),Hh=Math.round(j.h),ow=W<200?300:440,oh=Math.round(ow*Hh/W),xml=new XMLSerializer().serializeToString(c);
   const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${ow}" height="${oh}" viewBox="0 0 ${W} ${Hh}"><foreignObject x="0" y="0" width="${W}" height="${Hh}"><div xmlns="http://www.w3.org/1999/xhtml" style="${esc(vars)};width:${W}px;height:${Hh}px;background:#fff"><style><![CDATA[${css}]]></style>${xml}</div></foreignObject></svg>`;
   const im=new Image();im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);await im.decode();await new Promise(k=>setTimeout(k,40));
   const cv=document.createElement('canvas');cv.width=ow;cv.height=oh;const g=cv.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,ow,oh);g.drawImage(im,0,0,ow,oh);const d=cv.toDataURL('image/jpeg',.85).split(',')[1];if(d&&d.length<700000)out.push({name:j.name,data:d})}
  }catch(e){console.warn('pictures',e?.message||e);return[]}return out}

 async function make(){if(making||!st.deal)return;making=true;msg='';paint();const d=st.deal,same=()=>st.deal===d&&!sv.stale&&!gone&&JSON.stringify(content())===sv.sent;
  try{await push();if(!same())await push();
   if(!same())msg=sv.stale?'':X().offline;
   else{const v=d.v,views=await render(grab());if(same()&&d.v===v){const r=await D.issue(d.id,{lang:st.lang,views,version:v});if(r?.issued===false&&(r.issue||[]).includes('pictures'))msg=X().noDraw;/* the number is the server's: a proposal made again after its end date has a new one */if(Number.isInteger(r?.proposal?.version)&&r.proposal.version!==d.v&&st.deal===d){d.v=r.proposal.version;local()}}}}
  catch(e){msg=e.code==='stale'?X().stale:X().offline}making=false;pr=null;paint()}
 const give=(blob,name)=>{const u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),60000)};
 async function pdf(){const P=pr?.proposal;if(!P||!st.deal)return;try{give(await D.pdf(st.deal.id,P.version),`hockey24-${st.lang==='da'?'tilbud':'angebot'}-${P.version}.pdf`)}catch{msg=X().pdfFail;paint()}}
 let sharing=false,asking=false; // the same lock as make(): a double click makes one link and sends one request
 async function share(kind){if(!own()||sharing)return;sharing=true;const d=st.deal;try{await push();const r=await D.share(d.id,{kind});if(st.deal===d){shown={kind,link:r.link};msg=''}}catch{msg=X().offline}sharing=false;links=null;paint()}
 async function unshare(id){try{await D.unshare(st.deal.id,{id})}catch{msg=X().offline}links=null;if(id==='approve')ys=null;paint()}
 async function copy(){const i=$('#deallink');if(!i)return;try{await navigator.clipboard.writeText(i.value)}catch{i.select();try{document.execCommand('copy')}catch{}}msg=X().copied;paint()}
 async function loadRules(){if(ruleOn)return;ruleOn=true;try{rule=await D.rules()}catch{rule={fail:1,waiting:[],order:null}}finally{ruleOn=false;paintRules()}}
 async function release(id){try{await D.release({id});ruleMsg=X().adm.released}catch(e){ruleMsg=e?.code==='old'?X().adm.relOld:e?.code==='changed'?X().adm.relChanged:e?.code==='shop'?X().adm.relShop:X().offline}rule=null;paintRules()}
 async function preview(id){try{give(await D.preview(id),'hockey24-'+id.slice(0,8)+'.pdf')}catch{ruleMsg=X().pdfFail;paintRules()}}

 const printsOf=(b,p,x,bare)=>p?.prints.length?`${bare?'':`<h4>${x.prints}</h4>`}<ul>${Deal.rows(b,p).map(r=>`<li>${esc([(r.what==='sponsor'?x.what.sponsor(r.text):r.what==='text'?x.what.text(r.text):x.what[r.what])+(r.arc?', '+x.arc:''),`${x.side[r.side]||''}, ${L(SPOTS[r.spot])||r.spot}`,r.cm?x.cm(r.cm.w,r.cm.h):'',r.ink?x.code(`${r.ink.sys==='HEX'?'':r.ink.sys+' '}${r.ink.code}`.trim()):x.see[r.see]||(r.see?x.code(r.see):'')].filter(Boolean).join(' · '))}${r.ok?'':` <small>(${x.unconfirmed})</small>`}</li>`).join('')}</ul>`:`<p>${x.noPrints}</p>`;
 const sums=(q,x)=>q?.n?`<p>${x.sub}, ${x.pieces(q.n)}: ${Deal.kr(q.sub)}<br>${x.disc(q.pct)}: – ${Deal.kr(q.off)}<br><b>${x.total}: ${Deal.kr(q.total)}</b></p>`:'';
 const termsOf=(t,x)=>t?`<h4>${x.termsH}${t.draft?` <span class="bad">${x.draft}</span>`:''}</h4><ul>${x.terms(t).map(li).join('')}</ul>`:'';
 const openOf=(q,open,x)=>{const t=[...(q?whys({...q,can_order:false,why:(q.why||[]).filter(c=>!ISS.includes(c))}):[]),...['release','country','wording'].filter(c=>open.includes(c)).map(c=>x.open[c])];return t.length?`<h4>${x.openH}</h4><ul>${t.map(li).join('')}</ul>`:''};
 const state=()=>{const d=st.deal;if(!d)return'none';if(!pr||pr.k!==prKey())return'loading';const P=pr.proposal;if(P&&P.state!=='ended'&&(d.can==='look'||P.version===d.v))return P.state;return pr.now?.issue?.length?'issue':'ready'};
 const sec=h=>`<section class="row deal" id="deal" data-v="${st.deal?.v||''}" data-state="${state()}" data-save="${sv.on?'on':sv.stale?'stale':sv.off?'off':sv.list?'list':st.deal&&JSON.stringify(content())===sv.sent?'ok':'due'}">${h}</section>`;
 function box(){fit();const x=X(),d=st.deal;if(!st.pieces.length||gone||d?.can==='look')return'';
  if(!H.key())return sec(`<h3>${x.title}</h3><p>${x.noLink}</p>`);
  if(!d){ensure();return sec(`<h3>${x.title}</h3><p role="status">${esc(msg)||x.saving}</p>`)}
  const head=`<header><h3>${x.title} · ${x.version(d.v)}</h3><span id="dealst" role="status">${sv.stale?'':sv.on?x.saving:sv.off?x.offline:sv.list?({shut:Y().listShut,open:Y().listDue})[listState()]||'':x.saved(d.v)}</span></header>`;
  if(!pr||pr.k!==prKey()){loadPr();return sec(head+`<p>…</p>`)}
  if(pr.fail)return sec(head+`<p role="status">${x.offline}</p><p><button class="btn" data-deal="refresh">${M().fresh}</button></p>`);
  const P=pr.proposal,cur=P&&P.version===d.v&&P.state!=='ended',f=cur?pr.frozen:null,now=pr.now||{},q=f?.quote||now.quote,b=content().body;let mid='';
  if(cur)mid=`<p><b>${P.state==='waiting'?x.waiting:P.state==='approved'?Y().why.done:x.until(Deal.day(P.ends,st.lang))}</b></p>${sums(q,x)}<p class="acts">${P.state==='released'||P.state==='approved'?`<button class="btn k" data-deal="pdf">${x.pdf}</button>`:''}<button class="btn" data-deal="refresh">${M().fresh}</button></p>`;
  else{const iss=[...(now.quote?whys({...now.quote,can_order:false,why:(now.quote.why||[]).filter(c=>ISS.includes(c))}):[]),...((now.issue||[]).includes('margin')?[x.margin]:[])];
   if(P&&P.state==='ended')mid+=`<p>${x.version(P.version)}: ${P.why==='date'?x.endedDate:P.why==='old'?x.endedOld:P.why==='price'||P.why==='terms'?x.endedPrice:x.endedChanged}</p>`;
   mid+=iss.length?`<div class="why" role="status"><b>${x.issueH}</b><ul>${iss.map(li).join('')}</ul></div>`:`<p>${x.noneYet}</p><p><button class="btn k" data-deal="make" ${making?'disabled':''}>${making?x.making:x.make}</button></p>`}
  const open=[...(f?.open||now.open||[]),...(cur&&P.state==='waiting'?['release']:[])];
  if(own()&&!links)loadLinks();
  const sh=own()?`<h4>${x.shareH}</h4><p>${x.shareS}</p><p class="acts"><button class="btn" data-deal="share" data-kind="look">${x.look}</button><button class="btn" data-deal="share" data-kind="change">${x.change}</button></p>${shown?`<div class="lk"><input readonly id="deallink" value="${location.origin+location.pathname}#s=${shown.link}" aria-label="${x[shown.kind]}"><button class="btn" data-deal="copy">${x.copy}</button></div><p><small>${x[shown.kind]}. ${x.once}</small></p>`:''}${links?(links.length?`<ul class="shares">${links.map(s=>`<li data-kind="${s.kind}"><span>${x[s.kind]||esc(s.kind)}</span><span>${s.kind==='approve'?'':x.people(s.people)}</span>${s.withdrawn?`<span>${x.withdrawn}</span>`:`<button class="btn sm" data-deal="unshare" data-id="${s.id}">${x.withdraw}</button>`}</li>`).join('')}</ul>`:`<p>${x.noShares}</p>`):''}`
   :`<p>${x.onlyOwner}</p><p><button class="btn" data-deal="leave">${x.leave}</button></p>`;
  return sec(head+mid+(msg?`<p role="status">${esc(msg)}</p>`:'')+yesBox(P,cur)+openOf(q,open,x)+b.pieces.map(p=>`<h4>${esc(L(G(p.id)))}, ${esc(L(COLORS[p.color]))}</h4>${printsOf(b,p,x,1)}`).join('')+termsOf(f?.terms||now.terms,x)+sh)}
 const card=(t,b)=>`<div class="over card deal" id="dealover" data-state="card"><div class="row"><p role="status">${t}</p><p>${b}</p></div></div>`;
 function over(){fit();const x=X(),d=st.deal;
  const said=typeof Y().entry[arrive?.why]==='string'?Y().entry[arrive.why]:'';
  if(arrive?.used)return card(esc(arrive.msg||said||Y().used),`${arrive.pressed||(arrive.why&&arrive.why!=='used')?'':`<button class="btn" data-deal="pressused">${Y().press}</button> `}<button class="btn k" data-deal="ok">OK</button>`);
  if(arrive?.error==='away')return card(x.away,`<button class="btn k" data-deal="again">${M().fresh}</button> <button class="btn" data-deal="ok">OK</button>`);
  if(arrive?.error||gone)return card(esc(arrive?.msg||said||x.gone),`<button class="btn k" data-deal="ok">OK</button>`);
  if(st.yes)return yesOver();
  if(!d)return'';if(sv.stale)return card(x.stale,`<button class="btn k" data-deal="reload">${x.reload}</button>`);if(d.can!=='look')return'';
  if(!pr||pr.k!==prKey())loadPr();const P=pr?.k===prKey()?pr.proposal:null,f=P&&pr.frozen,b=content().body,rows=Deal.list(b,st.players);
  return`<div class="over deal" id="dealover" data-state="${P?P.state:pr?.k===prKey()?'none':'loading'}"><div class="wrap"><p class="why" role="status">${x.lookOnly}</p><h2 style="margin-top:18px">${esc(d.club||club().name)}</h2><p class="s">${x.version(d.v)}</p>
   ${st.pieces.map((p,i)=>`<section class="row"><header><h3>${L(G(p.id))}, ${L(COLORS[p.color])} <small style="font-weight:400">${G(p.id).brand} ${G(p.id).model}</small></h3></header>${views(p)}${printsOf(b,b.pieces[i],x)}</section>`).join('')}
   ${rows.length?`<section class="row"><h3>${x.listH}</h3><table class="tb"><tr><th>${x.listNo}</th><th>${x.listBack}</th>${st.pieces.map(p=>`<th>${esc(G(p.id).model)}</th>`).join('')}</tr>${rows.map(r=>`<tr><td>${r.n}</td><td>${esc(r.number)||'–'}</td>${st.pieces.map(p=>`<td>${esc(r.sizes[p.id]||'?').replace(/^-$/,'–')}</td>`).join('')}</tr>`).join('')}</table></section>`:''}
   <section class="row" id="deal" data-v="${d.v}" data-state="${P?P.state:'none'}">${P&&f?`<h3>${x.title} · ${x.version(P.version)}</h3><p><b>${x.until(Deal.day(P.ends,st.lang))}</b></p>${sums(f.quote,x)}${msg?`<p role="status">${esc(msg)}</p>`:''}<p><button class="btn k" data-deal="pdf">${x.pdf}</button></p>${openOf(f.quote,f.open||[],x)}${termsOf(f.terms,x)}`:`<p>${x.lookNone}</p>`}</section>${yesLook(P)}
   <p class="acts"><button class="btn" data-deal="refresh">${M().fresh}</button><button class="btn" data-deal="leave">${x.leave}</button></p></div></div>`}
 function rules(){if(!H.me()?.admin)return'';const x=X().adm;if(!rule){loadRules();return`<section class="row deal" id="dealrules" style="margin-top:18px"><h3>${x.h}</h3><p>…</p></section>`}
  const o=rule.order;if(!o)return`<section class="row deal" id="dealrules" style="margin-top:18px"><h3>${x.h}</h3><p role="status">${X().offline}</p></section>`;
  const ck=(k,on,t)=>`<label>${t}<input type="checkbox" data-rule="${k}" id="rule-${k}" ${on?'checked':''}></label>`;
  return`<section class="row deal" id="dealrules" style="margin-top:18px"><h3>${x.h}</h3><h4>${x.wait}</h4>${rule.waiting.length?`<ul class="shares">${rule.waiting.map(w=>`<li><span>${esc(w.club)}</span><span>${X().version(w.version)}</span><span>${Deal.kr(w.total)}, ${X().pieces(w.n)}</span><button class="btn sm" data-deal="preview" data-id="${w.id}">PDF</button><button class="btn sm k" data-deal="release" data-id="${w.id}">${x.release}</button></li>`).join('')}</ul>`:`<p>${x.none}</p>`}
   <h4>${x.rules}</h4>${ck('pay_first',o.pay_first,x.pay)}${ck('release',o.release==='hockey24',x.rel)}<label>${x.margin}<input type="number" min="0" max="90" step="0.5" data-rule="min_margin" id="rule-min_margin" value="${o.min_margin??''}"></label>${ck('dk',o.countries.includes('dk'),x.countries+' '+M().dk)}${ck('de',o.countries.includes('de'),x.countries+' '+M().de)}${ck('wording',o.wording==='final',x.wording)}<p id="dealrmsg" role="status">${esc(ruleMsg)}</p></section>`}
 const swap=(id,h)=>{const e=document.getElementById(id);if(!e)return;if(h){const f=document.activeElement?.id;e.outerHTML=h;if(f&&id!=='dealover')document.getElementById(f)?.focus({preventScroll:true})}else e.remove()};
 const paintRules=()=>{if($('#dealrules'))swap('dealrules',rules())};
 function paint(){fit();const need=!!(arrive?.error||arrive?.used||st.yes||gone||sv.stale||st.deal?.can==='look');if(need||$('#dealover')){if(!busy)draw();return}if($('#deal'))swap('deal',box());const ld=$('#listdue');if(ld){const t=document.createElement('template');t.innerHTML=listNote();ld.replaceWith(t.content.firstChild)}}
 let ysT=0;const listState=()=>{const y=ys?.k===yKey()?ys:null;if(!y){loadYes();return''}if(y.fail){if(y.fail==='off'&&!ysT)ysT=setTimeout(()=>{ysT=0;if(ys?.fail==='off'){ys=null;paint()}},8000);return''}const ap=y.approval;return!ap?'':ap.closed||(ap.closes&&Date.now()>=+new Date(ap.closes))?'shut':'open'};
 const listNote=()=>{const due=!!(st.deal&&sv.list&&!sv.stale&&!gone),state=due?listState():'',shut=state==='shut';return state?`<p class="why" role="status" id="listdue">${esc(shut?Y().listShut:Y().listDueHere)}${shut?'':` <button class="lnk in" data-a="see">${T().seeS}</button>`}</p>`:'<p id="listdue" hidden></p>'};

 function Y(){return X().yes}
 const when=t=>Deal.when(t,st.lang),yKey=()=>st.yes?'y:'+st.yes.id:prKey(),canYes=()=>!!ys&&!ys.reasons?.length&&ys.logos.every(l=>ticks[l.key])&&iam&&!going;
 var ys=null,ysOn='',ysMsg='',askTo='',askMsg='',ticks={},iam=false,going=false,ypic={},listMsg='',listNeed='',ya=null,yaOn=false,yaMsg='',oF={club:'',name:'',email:''};
 async function loadYes(){const k=yKey(),id=st.yes?.id||st.deal?.id;if(!k||!id||ysOn)return;ysOn=k;
  try{if(!st.yes)await push();const r=await D.yes(id);if(yKey()!==k)return;ys={k,...r};const lg=r.frozen?.design?.lang;if(st.yes&&lg&&st.lang!==lg){st.lang=lg;local()}
   if(st.yes)for(const n of r.views)if(!ypic[id+n])D.yview(id,n).then(read).then(u=>{ypic[id+n]=u;const i=document.querySelector(`img[data-yv="${n}"]`);if(i)i.src=u}).catch(()=>{})}
  catch(e){if(yKey()===k)ys={k,fail:e.code==='bad'||e.code==='link'?'gone':'off'}}finally{ysOn='';paint()}}
 const chg=c=>{const y=Y().chg;return[...(c.sizes||[]).map(s=>(s.d>0?y.plus:y.minus)(Math.abs(s.d),s.size,G(s.id).model)),...(c.names?[y.names(c.names)]:[]),...(c.numbers?[y.numbers(c.numbers)]:[])].join(', ')};
 const addsOf=ap=>`<h4>${Y().addH}</h4>${ap.additions.length?`<ol class="adds">${ap.additions.map(a=>`<li data-n="${a.n}"><b>${Y().add(a.n,when(a.at))}</b>: ${esc(chg(a.changes))||'–'} · ${Y().newTotal(Deal.kr(a.total))}</li>`).join('')}</ol>`:`<p>${Y().addNone}</p>`}`;
 const doneOf=ap=>`<p class="ok" id="yesdone" role="status"><b>${ap.name?esc(Y().done(ap.name,when(ap.at))):Y().why.done}</b><br>${(ap.closed?Y().closed:Y().closes)(when(ap.closes))}</p>`;
 const whyOf=r=>r?.length?`<div class="why" id="yeswhy" role="status"><b>${Y().whyH}</b><ul>${r.map(c=>li(Y().why[c]||c)).join('')}</ul></div>`:'';
 function yesBox(P,cur){const y=Y(),d=st.deal;if(!P)return'';if(!ys||ys.k!==yKey()){loadYes();return''}if(ys.fail)return'';const ap=ys.approval;let h='';
  if(ap){h+=`<h4>${y.h}${ap.version!==d.v?' · '+X().version(ap.version):''}</h4>${doneOf(ap)}<p><small>${y.frozen}</small></p>${addsOf(ap)}`;
   if(ap.version===d.v&&!ap.closed)h+=`<p class="acts"><button class="btn" data-deal="listsave">${y.listSave}</button></p>`;
   if(listMsg)h+=`<p role="status" id="listmsg">${esc(listMsg)}</p>`;if(listNeed)h+=`<div class="why" role="status" id="listneed"><p>${esc(listNeed)}</p><p><button class="btn" data-deal="listfresh">${y.need.fresh}</button></p></div>`}
  if(cur&&P.state==='released'){h+=`<h4>${y.h}</h4>`;
   if(own())h+=`<p>${y.askS}</p><div class="lk"><input type="email" id="askmail" autocomplete="off" value="${esc(askTo)}" aria-label="${y.askMail}" placeholder="${y.askMail}"><button class="btn k" data-deal="ask">${y.ask}</button></div>${ys.asked?`<p id="askedby"><small>${y.askedBy}</small></p>`:''}`;
   else h+=`<p><button class="btn" data-deal="pressyes">${y.press}</button></p>`;
   if(askMsg)h+=`<p role="status" id="askmsg">${esc(askMsg)}</p>`;h+=whyOf(ys.reasons)}
  return h}
 function yesLook(P){if(!P)return'';if(!ys||ys.k!==yKey()){loadYes();return''}if(ys.fail)return'';const ap=ys.approval;
  return ap?`<section class="row" id="yes"><h3>${Y().h}</h3>${doneOf(ap)}${addsOf(ap)}</section>`:P.state==='released'?`<section class="row" id="yes"><h3>${Y().h}</h3><p><button class="btn" data-deal="pressyes">${Y().press}</button></p>${askMsg?`<p role="status" id="askmsg">${esc(askMsg)}</p>`:''}</section>`:''}
 function yesOver(){const x=X(),y=Y(),id=st.yes.id;if(!ys||ys.k!==yKey()){loadYes();return`<div class="over deal" id="dealover" data-state="yes" data-yes="loading"><div class="wrap"><p>…</p></div></div>`}
  if(ys.fail||!ys.frozen)return card(ys.fail==='off'?x.offline:ys.fail?x.gone:esc(y.why[ys.reasons?.[0]]||y.why.none),`<button class="btn" data-deal="refresh">${M().fresh}</button> <button class="btn k" data-deal="yesleave">OK</button>`);
  const f=ys.frozen,b=f.design,q=f.quote,ap=ys.approval&&ys.approval.version===f.version?ys.approval:null,who=ys.orderer?.name||'',club=f.club.name||ys.club,rs=ys.reasons||[];
  const pic=i=>{const v=ys.views.filter(n=>n.startsWith(i+'-'));return v.length?`<div class="ypics">${v.map(n=>`<figure><img data-yv="${n}" src="${ypic[id+n]||''}" alt="${x.side[n.split('-')[1]]||''}"><figcaption>${x.side[n.split('-')[1]]||''}</figcaption></figure>`).join('')}</div>`:''};
  return`<div class="over deal" id="dealover" data-state="yes" data-yes="${ap?'done':rs.length?'blocked':'ready'}"><div class="wrap"><p class="why" role="status">${esc(y.forYou(who,club))}</p><h2 style="margin-top:18px">${esc(club)}</h2><p class="s" id="yeshead">${x.title} · ${x.version(f.version)} · ${x.until(Deal.day(f.ends,st.lang))}</p>
   ${b.pieces.map((p,i)=>{const l=q.lines[i];return`<section class="row"><header><h3>${L(G(p.id))}, ${L(COLORS[p.color])} <small style="font-weight:400">${G(p.id).brand} ${G(p.id).model}</small></h3></header>${pic(i)}${printsOf(b,p,x)}${l?`<p>${x.pieces(l.n)}${l.each!=null?` · ${Deal.kr(l.each)} ${x.each}`:''}${l.sum!=null?` · <b>${Deal.kr(l.sum)}</b>`:''}</p>`:''}</section>`}).join('')}
   ${f.list.length?`<section class="row"><h3>${x.listH}</h3><table class="tb"><tr><th>${x.listNo}</th><th>${x.listBack}</th>${b.pieces.map(p=>`<th>${esc(G(p.id).model)}</th>`).join('')}</tr>${f.list.map(r=>`<tr><td>${r.n}</td><td>${esc(r.number)||'–'}</td>${b.pieces.map(p=>`<td>${esc(r.sizes[p.id]||'?').replace(/^-$/,'–')}</td>`).join('')}</tr>`).join('')}</table></section>`:''}
   <section class="row" id="deal" data-v="${f.version}" data-state="${f.state}">${sums(q,x)}<p><button class="btn" data-deal="ypdf">${x.pdf}</button></p>${termsOf(f.terms,x)}</section>
   <section class="row" id="yes"><h3>${y.h}</h3>${ap?`${doneOf(ap)}<p><small>${y.frozen}</small></p>${addsOf(ap)}`
    :`${ys.logos.length?`<h4>${y.rightsH}</h4><p>${y.rightsS}</p>${ys.logos.map(l=>`<label class="ck"><input type="checkbox" data-yright="${esc(l.key)}" ${ticks[l.key]?'checked':''}><span>${esc(y.right(l.key==='crest'?y.crest:l.name))}</span></label>`).join('')}`:''}
     <label class="ck"><input type="checkbox" id="yiam" data-yiam ${iam?'checked':''}><span>${esc(y.iam(who,club))}</span></label>${whyOf(rs)}<p><small>${y.binds}</small></p>
     <p class="acts"><button class="btn k" id="yesgo" data-deal="yesgo" ${canYes()?'':'disabled'}>${going?y.going:y.go}</button></p>${ysMsg?`<p role="status" id="yesmsg">${esc(ysMsg)}</p>`:''}`}</section>
   <p class="acts"><button class="btn" data-deal="refresh">${M().fresh}</button><button class="btn" data-deal="yesleave">${y.back}</button></p></div></div>`}
 async function ask(){const y=Y(),to=($('#askmail')?.value||askTo).trim(),d=st.deal;if(asking||!d)return;if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(to)){askMsg=y.askBad;return paint()}
  asking=true;let said='',done=false;try{await push();await D.ask(d.id,{email:to});done=true;said=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(st.email||'')?y.asked:y.askedBare}catch(e){said=e.code==='email'?y.askBad:e.code==='limit'?y.askMany:X().offline}
  asking=false;fit();if(st.deal===d){askMsg=said;if(done)askTo=''}ys=null;links=null;paint()}
 async function pressYes(){const y=Y();try{const r=await D.say(st.deal.id,{});askMsg=r.pressed?y.pressed:y.pressNone}catch(e){askMsg=e.code==='limit'?y.askMany:X().offline}paint()}
 async function pressUsed(){const y=Y();try{const r=await D.press(arrive.share);arrive.msg=r.pressed?y.pressed:y.pressNone;arrive.pressed=true}catch(e){arrive.msg=e.code==='limit'?y.askMany:X().offline}draw()}
 async function yesGo(){if(!canYes()||!ys?.frozen)return;going=true;ysMsg='';draw();try{await D.say(st.yes.id,{version:ys.frozen.version,iam:true,rights:Object.keys(ticks).filter(k=>ticks[k])});ys=null}catch(e){if(e.code==='open'&&ys)ys.reasons=e.reasons;else ysMsg=Y().fail}going=false;draw()}
 async function yPdf(){try{give(await D.ypdf(st.yes.id),`hockey24-${st.lang==='da'?'tilbud':'angebot'}-${ys.frozen.version}.pdf`)}catch{ysMsg=X().pdfFail;draw()}}
 let adding=false;async function listSave(){if(adding)return;adding=true;try{await listSave0()}finally{adding=false}} // a double click sends the list once
 async function listSave0(){const y=Y(),ap=ys?.approval,row=st.lang==='da'?'række ':'Zeile ';if(!ap)return;listMsg=listNeed='';
  try{const r=await D.list(st.deal.id,{players:content().players,base:ap.additions.length});sv.list=false;listMsg=r.same?y.same:`${y.add(r.n,when(new Date()))} · ${y.newTotal(Deal.kr(r.total))}`}
  catch(e){if(e.code==='yes')listNeed=e.need==='more'?y.need.more(Deal.kr(e.was),Deal.kr(e.total)):e.need==='soldout'?y.need.soldout(e.sizes.join(', ')):e.need==='step'?y.need.step:e.need==='empty'?y.need.empty:y.need.size;
   else listMsg=e.code==='list'?y.need.list+' '+[...new Set(Object.values(e.faults||{}).flat())].sort((a,b)=>a-b).map(n=>row+n).join(', '):e.code==='closed'?y.need.closed:e.code==='stale'?y.need.stale:e.code==='check'?y.why.check:X().offline}
  ys=null;paint()}
 async function listFresh(){const d=st.deal,c=content();try{const r=await D.put(d.id,{base:d.v,...c,fresh:true});d.v=r.version;sv.sent=JSON.stringify(c);pr=null;ys=null;listNeed='';local()}catch{listMsg=X().offline}paint()}
 async function loadAdm(){if(yaOn)return;yaOn=true;try{ya=await D.yadm()}catch{ya={fail:1}}finally{yaOn=false;paintAdm()}}
 function paintAdm(){if($('#yesadm'))swap('yesadm',yesAdm())}
 function yesAdm(){const A=Y().adm,sec=h=>`<section class="row deal" id="yesadm" style="margin-top:18px"><h3>${A.h}</h3>${h}</section>`;if(!ya){loadAdm();return sec('<p>…</p>')}if(ya.fail)return sec(`<p role="status">${X().offline}</p>`);
  const inp=(k,t,ty)=>`<label>${t}<input type="${ty||'text'}" id="o-${k}" data-of="${k}" value="${esc(oF[k])}" autocomplete="off"></label>`,det=c=>c.kind==='address'?c.detail.what:c.kind==='crest'?c.detail.other:c.kind==='word'?`${c.detail.word} (${c.detail.where})`:'';
  return sec(`<h4>${A.who}</h4>${ya.orderers.length?`<ul class="shares" id="orderers">${ya.orderers.map(o=>`<li><span>${esc(o.club_name)}</span><span>${esc(o.name)}</span><span>${esc(o.email)}</span><button class="btn sm" data-deal="orem" data-id="${o.id}">${A.remove}</button></li>`).join('')}</ul>`:`<p>${A.whoNone}</p>`}
   ${inp('club',A.club)}${inp('name',A.name)}${inp('email',A.email,'email')}<p><button class="btn k" data-deal="oadd">${A.add}</button></p><p id="yamsg" role="status">${esc(yaMsg)}</p>
   <h4>${A.cases}</h4>${ya.cases.length?`<ul class="shares" id="cases">${ya.cases.map(c=>`<li data-kind="${c.kind}"><span>${A.kind[c.kind]}</span><span>${esc(c.club_name||c.club)}${c.club&&c.club!=='own'?` (${esc(c.club)})`:''}, ${X().version(c.version)}</span><span>${esc(det(c))}</span><button class="btn sm" data-deal="cdone" data-id="${c.id}" data-to="cleared">${A.clear}</button><button class="btn sm" data-deal="cdone" data-id="${c.id}" data-to="refused">${A.refuse}</button></li>`).join('')}</ul>`:`<p>${A.casesNone}</p>`}
   ${ya.stuck?.length?`<div class="why" id="yastuck" role="alert"><b>${A.stuckH}</b><p>${A.stuckSay}</p><ul>${ya.stuck.map(s=>`<li data-why="${esc(s.why)}">${esc(s.club)}, ${X().version(s.version)} · ${esc(A.stuckDue(when(s.closes)))} · ${esc((Object.hasOwn(A.stuckWhy,s.why)?A.stuckWhy[s.why]:A.stuckWhy.fail)(String(s.what||'')))}</li>`).join('')}</ul></div>`:''}<h4>${A.yeses}</h4>${ya.approvals.length?`<ul class="shares" id="yeses">${ya.approvals.map(a=>`<li><span>${esc(a.club)}, ${X().version(a.version)}</span><span>${esc(a.name)}, ${when(a.at)}</span><span>${Deal.kr(a.total)}</span><span>${a.stuck?A.stuckRow:(a.closed?Y().closed:Y().closes)(when(a.closes))}</span></li>`).join('')}</ul>`:`<p>${A.yesNone}</p>`}
   <h4>${A.out}</h4>${ya.outbox.length?`<div id="outbox">${ya.outbox.map(m=>`<details data-kind="${m.kind}"><summary>${esc(m.to_name)} &lt;${esc(m.to_email)}&gt; · ${esc(m.subject)} · <em>${A.notSent}</em></summary><pre class="mail">${esc(m.body)}</pre></details>`).join('')}</div>`:`<p>${A.outNone}</p>`}<p><button class="btn" data-deal="yafresh">${M().fresh}</button></p>`)}
 async function oAdd(){try{await D.yadmDo('orderer',{club:oF.club.trim(),name:oF.name.trim(),email:oF.email.trim()});oF={club:'',name:'',email:''};yaMsg=''}catch{yaMsg=Y().adm.bad}ya=null;paintAdm()}
 async function admDo(p,b){try{await D.yadmDo(p,b);yaMsg=''}catch{yaMsg=X().offline}ya=null;paintAdm()}

 app.addEventListener('click',e=>{const b=e.target.closest('button[data-deal]');if(!b)return;const id=b.dataset.id;
  ({make,pdf,leave,reload,copy,refresh(){pr=null;ys=null;msg='';paint()},ok(){arrive=null;gone=false;draw()},again(){location.reload()},share:()=>share(b.dataset.kind),unshare:()=>unshare(id),preview:()=>preview(id),release:()=>release(id),
   ask,pressyes:pressYes,pressused:pressUsed,yesgo:yesGo,ypdf:yPdf,yesleave(){delete st.yes;ys=null;ticks={};iam=false;local();draw()},listsave:listSave,listfresh:listFresh,oadd:oAdd,orem:()=>admDo('orderer/remove',{id}),cdone:()=>admDo('case',{id:+id,state:b.dataset.to}),yafresh(){ya=null;paintAdm()}})[b.dataset.deal]?.()});
 app.addEventListener('input',e=>{const i=e.target;if(i.id==='askmail')askTo=i.value;else if(i.dataset?.of)oF[i.dataset.of]=i.value});
 app.addEventListener('change',e=>{const i=e.target;if(i.dataset?.yright!=null)ticks[i.dataset.yright]=i.checked;else if(i.dataset?.yiam!=null)iam=i.checked;else return;const g=$('#yesgo');if(g&&ys)g.disabled=!canYes()});
 app.addEventListener('change',async e=>{const i=e.target,k=i.dataset?.rule;if(!k||!rule?.order)return;const o=rule.order;
  const b=k==='pay_first'?{pay_first:i.checked}:k==='release'?{release:i.checked?'hockey24':'none'}:k==='wording'?{wording:i.checked?'final':'draft'}:k==='min_margin'?{min_margin:i.value.trim()===''?null:+i.value.replace(',','.')}:{countries:['dk','de'].filter(c=>c===k?i.checked:o.countries.includes(c))};
  try{rule.order=(await D.order(b)).order;ruleMsg=X().adm.saved}catch{ruleMsg=X().offline}paintRules()});

 window.Offer={box,rules:()=>{const r=rules();return r?r+yesAdm():''},over,drawn,state,push,forget,listNote,parked,leave,say:tell};
 (async()=>{const o=await D.opened().catch(()=>null);
  if(o?.error){arrive=o;if((o.lang==='da'||o.lang==='de')&&!st.msgs.length&&!st.pieces.length)st.lang=o.lang;return void draw()}
  if(o?.kind==='approve'){if(o.other){arrive={used:true,why:o.why,share:o.share};if((o.lang==='da'||o.lang==='de')&&!st.msgs.length&&!st.pieces.length)st.lang=o.lang}else{st.yes={id:o.design};ys=null;local()}return void draw()}
  if(o){try{await apply(await D.get(o.design))}catch{arrive={error:'bad'};draw()}return}
  if(!st.deal)return;if(!H.key()){if(!own())lost();return}
  const t=ticket();try{const z=await D.get(st.deal.id);if(z.version!==st.deal.v||z.can!==st.deal.can)await apply(z,t)}catch(e){if(e.code==='bad'||e.code==='link')lost()}})();
})();
}
