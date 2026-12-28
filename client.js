(()=>{
 if(self!==top){self.stop?.();document.documentElement.replaceChildren();return} // never inside somebody else's page
 const API=(document.currentScript.dataset.api||'')+'/api/',KEY='h24key';let key='',me=null;
 const get=()=>{try{return localStorage.getItem(KEY)||''}catch{return''}},put=k=>{key=k;try{localStorage.setItem(KEY,k)}catch{}};
 const send=(m,p,b,bare)=>fetch(API+p,{method:m,headers:{...(key&&!bare?{authorization:'Bearer '+key}:{}),...(b?{'content-type':'application/json'}:{})},body:b?JSON.stringify(b):undefined});
 const call=async(m,p,b,bare)=>{const r=await send(m,p,b,bare),j=await r.json().catch(()=>({}));if(!r.ok)throw Object.assign(new Error(j.error||'fail'),j,{code:j.error||'fail'});return j};
 const hash=()=>location.hash,ready=(async()=>{key=/^#p=([a-f0-9]{40})$/.exec(hash())?.[1]||get();const i=/^#i=([a-f0-9]{40})$/.exec(hash())?.[1];
  let away=false;if(key)for(let n=0;n<3&&!me&&key;n++)try{me=await call('GET','me');put(key);away=false}catch(e){away=e.code!=='link';if(away)await new Promise(k=>setTimeout(k,700));else{key='';try{if(get()===(/^#p=(.*)$/.exec(hash())?.[1]||get()))localStorage.removeItem(KEY)}catch{}}}
  if(away)return; // our server is away for a moment: the person keeps the link, and no new place of the invitation is used
  if(!me&&i)try{put((await call('POST','enter',{invite:i})).token);me=await call('GET','me')}catch(e){console.warn('invitation',e.code)}
  if(i)history.replaceState(null,'',location.pathname)})();
 const pics=new Map(),snap=v=>({exists:v!=null,data:()=>v});
 const doc=path=>{const[k,id]=path.split('/');return{
  async get(){if(k==='people'){if(id!==key){const was=key;key=id;try{me=await call('GET','me');put(id)}catch(e){key=was;return snap(null)}}const p=await call('GET','profile');pics.clear();for(const[u,l]of Object.entries(p.logos))pics.set(id+'_'+u,l);me=await call('GET','me');return snap(p.body&&{j:JSON.stringify({...p.body,q:{d:new Date().toLocaleDateString('sv',{timeZone:'Europe/Copenhagen'}),n:Math.max(0,100-me.left)}})})}
   if(k==='logos')return snap(pics.has(id)?{j:JSON.stringify(pics.get(id))}:null);return snap(null)},
  async set(v){if(k==='people')return call('PUT','profile',JSON.parse(v.j));if(k==='logos')return call('PUT','profile/'+id.split('_')[1],JSON.parse(v.j));if(k==='sessions'){if(!key)return;const{players,...saved}=v;return call('PUT','visit',{sid:id,saved})}
   if(k==='config')return call('PUT','prices',v);if(k==='offers')return call('PUT','offer',{club:id,...v})},
  onSnapshot(f){let on=true;ready.then(async()=>{const v=k==='config'?me&&{prices:me.prices,tiers:me.tiers}:k==='offers'&&me?await call('GET','offer?club='+encodeURIComponent(id)):null;if(on)f(snap(v))}).catch(()=>{});return()=>{on=false}}}};
 const b64=async b=>{const u=new Uint8Array(await b.arrayBuffer());let s='';for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode(...u.subarray(i,i+32768));return btoa(s)};
 const notes=m=>{const o=[];for(let i=m.length-2;i>=0&&!m[i].raw;i--)if(m[i].r!=='u')o.unshift(m[i].text);return o.slice(-8)};
 async function talk({st,text,pics,logos,onText}){
  const state={lang:st.lang,club:st.club,name:st.name,ownName:st.ownName,who:st.who,size:st.size,when:st.when,base:st.base,brand:st.brand,otherBrand:st.otherBrand,crest:st.crest,off:st.off,gone:st.gone,changed:st.msgs.at(-1)?.hand,picked:st.msgs.at(-1)?.picked,open:st.open,all:st.all,players:st.players.length,wishes:st.wishes.map(w=>w.text),logos:Object.fromEntries(Object.entries(st.logos).map(([k,l])=>[k,{name:l.name,photo:l.photo}])),pieces:st.pieces.map(p=>({id:p.id,color:p.color,qty:p.qty,off:p.off,prints:p.prints}))};
  if(logos)text+=`\n(Uploaded just now: ${logos.map(k=>`key ${k}, file name "${st.logos[k]?.name||'says nothing'}"`).join('; ')}. ${logos.length>3?'The first three pictures are':'The picture is'} attached. Look at it.)`;
  const r=await send('POST','talk',{sid:st.sid,text,notes:notes(st.msgs),state,pics:await Promise.all(pics.slice(0,3).map(async b=>({type:b.type,data:await b64(b)})))});
  if(!(r.headers.get('content-type')||'').includes('event-stream')){const j=await r.json().catch(()=>({}));throw Object.assign(new Error(j.error||'fail'),j,{code:j.error||'fail'})}
  let buf='',full='';const rd=r.body.pipeThrough(new TextDecoderStream()).getReader();
  for(;;){const{value,done}=await rd.read();if(done)throw Object.assign(new Error('cut'),{code:'fail'});buf+=value;let i;while((i=buf.indexOf('\n\n'))>=0){const x=JSON.parse(buf.slice(6,i));buf=buf.slice(i+2);if(x.t){full+=x.t;onText(full)}else if(x.error)throw Object.assign(new Error(x.error),x,{code:x.error});else if(x.done)return x}}
 }
 const ai=Object.assign(async()=>{throw new Error('use h24')},{limits:async()=>({images:true})});
 window.claude={h24:{talk,read:(text,lang)=>call('POST','read',{text,lang}),logo:b=>call('POST','logo',b),mail:(email,ask)=>call('POST','mail',{email},ask),key:()=>key,me:()=>me},
  use:async k=>{await ready;return k==='db'?{doc}:k==='sample'?(me?.ai?ai:null):null}};
})();
