(()=>{
 if(self!==top){self.stop?.();document.documentElement.replaceChildren();return} // never inside somebody else's page
 const API=(document.currentScript.dataset.api||'')+'/api/',KEY='h24key';let key='',me=null,opened=null;
 const get=()=>{try{return localStorage.getItem(KEY)||''}catch{return''}},put=k=>{key=k;try{localStorage.setItem(KEY,k)}catch{}};
 const born=!get(); // this browser held no key when the page was loaded (app.js, nokey)
 const send=(m,p,b,bare,as)=>fetch(API+p,{method:m,headers:{...((as||key)&&!bare?{authorization:'Bearer '+(as||key)}:{}),...(b?{'content-type':'application/json'}:{})},body:b?JSON.stringify(b):undefined});
 const call=async(m,p,b,bare,as)=>{const r=await send(m,p,b,bare,as),j=await r.json().catch(()=>({}));if(!r.ok)throw Object.assign(new Error(j.error||'fail'),j,{code:j.error||'fail',status:r.status});return j};
 addEventListener('hashchange',()=>{if(/^#[is]=[a-f0-9]{40}$/.test(location.hash))location.reload()});
 const hash=()=>location.hash,ready=(async()=>{const linked=/^#p=([a-f0-9]{40})$/.exec(hash())?.[1]||'',mine=get();key=mine||linked;const i=/^#i=([a-f0-9]{40})$/.exec(hash())?.[1],s=/^#s=([a-f0-9]{40})$/.exec(hash())?.[1];
  let away=false;const tryKey=async()=>{for(let n=0;n<3&&!me&&key;n++)try{me=await call('GET','me');put(key);away=false}catch(e){away=e.code!=='link';if(away)await new Promise(k=>setTimeout(k,700));else{try{if(get()===key)localStorage.removeItem(KEY)}catch{}key=''}}};
  await tryKey();if(!me&&!away&&linked&&linked!==mine){key=linked;await tryKey()}
  if(away)return; // our server is away for a moment: the person keeps the link, and no new place of the invitation is used
  let keep=false;const off=e=>!e.status||e.status>=500||(e.status===429&&!e.why);
  if(!me&&i)try{put((await call('POST','enter',{invite:i})).token);me=await call('GET','me')}catch(e){console.warn('invitation',e.code);if(!key&&off(e)){keep=true;opened={error:'away'}}}
  if(s){try{const o=await call('POST','share/open',{share:s},!me);if(o.token){put(o.token);me=await call('GET','me')}opened={design:o.design,kind:o.kind,...(o.other?{other:true,share:s,lang:o.lang,why:o.why}:{})}}catch(e){keep=off(e)||e.status===429;opened=off(e)?{error:'away',lang:e.lang}:{error:e.code,why:e.why,lang:e.lang}}} // other: the link to the yes lives but lets this visitor in nowhere (why: used by somebody else, or no place just now); its secret stays in memory only, to ask the person it went to. why on a refusal: what happened to a link we know (deal.ts, open)
  if((i||s)&&!keep)history.replaceState(null,'',location.pathname)})();
 const pics=new Map(),held=new Map(),snap=v=>({exists:v!=null,data:()=>v});
 const doc=path=>{const[k,id]=path.split('/');return{
  async get(){if(k==='people'){const other=id!==key;let m=me;
    if(other)m=await call('GET','me',null,false,id); // a key our server does not know (401) is handed on as that error (sixth review, 30 Dec: the page then says "this link no longer counts", not "nothing is saved there")
    const p=await call('GET','profile',null,false,id);if(other&&!p.body)return snap(null);
    try{m=await call('GET','me',null,false,id)}catch{}
    if(other)held.set(id,m);else{if(!get())put(id);me=m}/* !get(): a browser that holds no key yet and read the profile of its link while "me" could not be asked: the key is kept here too, or the link would be gone at the next loading (sixth review, point 7) */pics.clear();for(const[u,l]of Object.entries(p.logos))pics.set(id+'_'+u,l);return snap(p.body&&{j:JSON.stringify({...p.body,q:{d:new Date().toLocaleDateString('sv',{timeZone:'Europe/Copenhagen'}),n:m?Math.max(0,100-m.left):0}})})}
   if(k==='logos')return snap(pics.has(id)?{j:JSON.stringify(pics.get(id))}:null);return snap(null)},
  async set(v){if(k==='people')return call('PUT','profile',JSON.parse(v.j),false,id);if(k==='logos'){const[kk,u]=id.split('_');return call('PUT','profile/'+u,JSON.parse(v.j),false,kk)}if(k==='sessions'){if(!key)return;const{players,...saved}=v;return call('PUT','visit',{sid:id,saved})}
   if(k==='config')return call('PUT','prices',v);if(k==='offers')return call('PUT','offer',{club:id,...v})},
  onSnapshot(f){let on=true;ready.then(async()=>{const v=k==='config'?me&&{prices:me.prices}:k==='offers'&&me?await call('GET','offer?club='+encodeURIComponent(id)):null;if(on)f(snap(v))}).catch(()=>{});return()=>{on=false}}}};
 const peek=async k=>{const p=await call('GET','profile',null,false,k);return{has:!!p.body,at:+p.body?.draft?.at||0}},sameAs=async(k,other)=>!!(await call('POST','same',{other},false,k)).same;
 const b64=async b=>{const u=new Uint8Array(await b.arrayBuffer());let s='';for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode(...u.subarray(i,i+32768));return btoa(s)};
 const notes=m=>{const o=[];for(let i=m.length-2;i>=0&&!m[i].raw;i--)if(m[i].r!=='u')o.unshift(String(m[i].text).replace(/[^\s@<>()"']+@[^\s@<>()"']+\.[a-z]{2,}/gi,'…'));/* a mail address in a note of the page is nothing Selma needs */return o.slice(-8)};
 async function talk({st,text,pics,logos,onText,notNames}){const as=key; // ninth look: the question goes out with the key the browser held when it was asked (the pictures are read first, and that is a wait)
  const state={lang:st.lang,club:st.club,name:st.name,ownName:st.ownName,who:st.who,size:st.size,when:st.when,base:st.base,brand:st.brand,otherBrand:st.otherBrand,crest:st.crest,off:st.off,gone:st.gone,changed:st.msgs.at(-1)?.hand,picked:st.msgs.at(-1)?.picked,open:st.open,all:st.all,players:st.players.length,wishes:st.wishes.map(w=>w.text),nn:st.nn,font:st.font,facts:st.facts,logos:Object.fromEntries(Object.entries(st.logos).map(([k,l])=>[k,{name:l.name,photo:l.photo,ask:l.ask,site:l.site}])),pieces:st.pieces.map(p=>({id:p.id,color:p.color,qty:p.qty,off:p.off,prints:p.prints}))};
  if(logos)text+=`\n(Uploaded just now: ${logos.map(k=>`key ${k}, file name "${st.logos[k]?.name||'says nothing'}"`).join('; ')}. ${logos.length>3?'The first three pictures are':'The picture is'} attached. Look at it.)`;
  const r=await send('POST','talk',{sid:st.sid,text,...(notNames?{notNames:true}:{}),notes:notes(st.msgs),state,pics:await Promise.all(pics.slice(0,3).map(async b=>({type:b.type,data:await b64(b)})))},false,as);
  if(!(r.headers.get('content-type')||'').includes('event-stream')){const j=await r.json().catch(()=>({}));throw Object.assign(new Error(j.error||'fail'),j,{code:j.error||'fail'})}
  let buf='',full='';const rd=r.body.pipeThrough(new TextDecoderStream()).getReader();
  for(;;){const{value,done}=await rd.read();if(done)throw Object.assign(new Error('cut'),{code:'fail'});buf+=value;let i;while((i=buf.indexOf('\n\n'))>=0){const x=JSON.parse(buf.slice(6,i));buf=buf.slice(i+2);if(x.t){full+=x.t;onText(full)}else if(x.error)throw Object.assign(new Error(x.error),x,{code:x.error});else if(x.done)return x}}
 }
 const ai=Object.assign(async()=>{throw new Error('use h24')},{limits:async()=>({images:true})});
 const price=async o=>{await ready;if(!key)throw Object.assign(new Error('link'),{code:'link'});return call('POST','price',o)};
 const original=async(blob,name)=>{const r=await fetch(API+'original?name='+encodeURIComponent(String(name||'').slice(0,80)),{method:'PUT',headers:{authorization:'Bearer '+key,'content-type':'application/octet-stream'},body:blob}),j=await r.json().catch(()=>({}));if(!r.ok)throw Object.assign(new Error(j.error||'fail'),j,{code:j.error||'fail'});return j};
 const file=async p=>{const r=await send('GET',p);if(!r.ok){const j=await r.json().catch(()=>({}));throw Object.assign(new Error(j.error||'fail'),j,{code:j.error||'fail'})}return r.blob()};
 const D=id=>'design/'+id,deal={opened:async()=>{await ready;const o=opened;opened=null;return o},make:b=>call('POST','design',b),get:id=>call('GET',D(id)),put:(id,b)=>call('PUT',D(id),b),mine:()=>call('GET','designs'),
  share:(id,b)=>call('POST',D(id)+'/share',b),shares:id=>call('GET',D(id)+'/shares'),unshare:(id,b)=>call('POST',D(id)+'/unshare',b),proposal:id=>call('GET',D(id)+'/proposal'),issue:(id,b)=>call('POST',D(id)+'/proposal',b),
  pdf:(id,v)=>file(D(id)+'/proposal/'+v+'/pdf'),rules:()=>call('GET','admin/deal'),order:b=>call('POST','admin/deal/order',b),release:b=>call('POST','admin/deal/release',b),preview:id=>file('admin/deal/pdf?id='+id),
  yes:id=>call('GET',D(id)+'/yes'),ask:(id,b)=>call('POST',D(id)+'/ask',b),say:(id,b)=>call('POST',D(id)+'/yes',b),list:(id,b)=>call('POST',D(id)+'/list',b),yview:(id,n)=>file(D(id)+'/yes/view/'+n),ypdf:id=>file(D(id)+'/yes/pdf'),
  press:s=>call('POST','share/press',{share:s}),yadm:()=>call('GET','admin/yes'),yadmDo:(p,b)=>call('POST','admin/yes/'+p,b)};
 window.claude={h24:{deal,talk,shelf:()=>call('GET','shelf',null,true),price,read:(text,lang,notNames)=>call('POST','read',{text,lang,...(notNames?{notNames:true}:{})}),logo:b=>call('POST','logo',b),sponsor:async b=>{await ready;return call('POST','sponsor',b)},clubs:async(q,lang)=>{await ready;return call('POST','clubs',{q,lang})},club:async k=>{await ready;return call('GET','club?key='+encodeURIComponent(k))},fix:async b=>{await ready;return call('POST','club/fix',b)},original:async(b,n)=>{await ready;return original(b,n)},mail:(email,ask,lang)=>call('POST','mail',{email,...(lang==='da'||lang==='de'?{lang}:{})},ask),/* ninth look: the page's language goes along (a change of language alone is no longer stored, app.ts mail) */admin:async(m,p,b)=>{await ready;return call(m,'admin/'+p,b)},key:()=>key,born:()=>born,me:()=>me,same:async k=>{await ready;return call('POST','same',{other:k})},sameAs,peek,setKey:k=>put(k),take:k=>{if(k&&k!==key){put(k);if(held.has(k))me=held.get(k)}held.clear()}},
  use:async k=>{await ready;return k==='db'?{doc}:k==='sample'?(me?.ai?ai:null):null}};
})();
