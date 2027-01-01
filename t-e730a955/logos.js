const Logo=(()=>{
 const L=(r,g,b)=>{const f=v=>(v/=255)>.04045?((v+.055)/1.055)**2.4:v/12.92,y=.2126*f(r)+.7152*f(g)+.0722*f(b);return y>.008856?116*Math.cbrt(y)-16:903.3*y};
 const hex=(r,g,b)=>'#'+[r,g,b].map(v=>Math.round(v).toString(16).padStart(2,'0')).join('');
 const load=src=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=()=>no(new Error('unreadable'));i.src=src});
 /** a light drawing on an even dark ground (white letters in a dark-blue box): taken out of that ground like one on white paper, so that it can be
  *  printed in white on a dark shirt. Every pixel must be the ground, one of the drawing's colours, or a mixture of the two; otherwise it stays as it is. Dark is navy,
  *  black, bottle green; a box in a bright red or blue is the brand's own look and stays. */
 function night(p,n,m,edge,w){const far=(i,c)=>Math.hypot(p[i*4]-c[0],p[i*4+1]-c[1],p[i*4+2]-c[2]);// the ground is the commonest colour; a hairline round the picture may be a little lighter
  const all=new Map();for(let i=0;i<n;i+=3){const k=(p[i*4]>>4)<<8|(p[i*4+1]>>4)<<4|p[i*4+2]>>4,q=all.get(k)||[0,0,0,0];q[0]++;q[1]+=p[i*4];q[2]+=p[i*4+1];q[3]+=p[i*4+2];all.set(k,q)}const[N0,...s0]=[...all.values()].sort((a,b)=>b[0]-a[0])[0];m=s0.map(v=>v/N0);
  if(L(...m)>32||Math.max(...m)>150||edge.filter(i=>far(i,m)<26).length/edge.length<(edge.every(i=>far(i,m)<95)?0:.985))return false;
  const bins=new Map();let ink=0;for(let i=0;i<n;i++)if(far(i,m)>70){ink++;const k=(p[i*4]>>4)<<8|(p[i*4+1]>>4)<<4|p[i*4+2]>>4,q=bins.get(k)||[0,0,0,0];q[0]++;q[1]+=p[i*4];q[2]+=p[i*4+1];q[3]+=p[i*4+2];bins.set(k,q)}if(ink<n*.004||ink>n*.55)return false;
  const cs=[];for(const[N,r,g,b]of[...bins.values()].sort((a,b)=>b[0]-a[0]).slice(0,40)){const v=[r/N,g/N,b/N],s=cs.find(q=>Math.hypot(...q.v.map((e,i)=>e-v[i]))<62);if(s)s.n+=N;else cs.push({v,n:N})}cs.sort((a,b)=>b.n-a.n);if(!cs.length||L(...cs[0].v)<75)return false;
  const mix=(c,v)=>{const d=v.map((e,i)=>e-m[i]),a=Math.max(0,Math.min(1,d.reduce((s,e,i)=>s+e*(c[i]-m[i]),0)/d.reduce((s,e)=>s+e*e,0)));return[Math.hypot(...c.map((e,i)=>e-m[i]-a*d[i])),a]};
  const inks=[cs[0].v];for(const c of cs.slice(1))if(c.n>ink*.03&&inks.every(v=>mix(c.v,v)[0]>40))inks.push(c.v);
  const out=new Float32Array(n),which=new Uint8Array(n);let bad=0;for(let i=0;i<n;i++){const c=[p[i*4],p[i*4+1],p[i*4+2]];if(far(i,m)<18)continue;let b=1e9;inks.forEach((v,k)=>{const[r,a]=mix(c,v);if(r<b-4){b=r;out[i]=a;which[i]=k}});if(b>46)bad++}if(bad>ink*.03)return false;
  for(let i=0;i<n;i++){const v=inks[which[i]],X=i%w,a=out[i]<.06||(out[i]<.4&&(X<4||X>w-5||i<4*w||i>n-4*w))?0:out[i];for(let z=0;z<3;z++)p[i*4+z]=v[z];p[i*4+3]=Math.round(a*255)}return true}
 async function prepare(blob,max=560,whole=false){
  const url=URL.createObjectURL(blob);let im;try{im=await load(url)}finally{setTimeout(()=>URL.revokeObjectURL(url),4000)}
  const svg=/svg/.test(blob.type),nw=im.naturalWidth||600,nh=im.naturalHeight||600,k=svg?1000/Math.max(nw,nh):Math.min(1,1000/Math.max(nw,nh)),w=Math.max(1,Math.round(nw*k)),h=Math.max(1,Math.round(nh*k));
  const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0,w,h);const d=x.getImageData(0,0,w,h),p=d.data,n=w*h;
  const edge=[];for(let i=0;i<w;i++)edge.push(i,(h-1)*w+i);for(let j=0;j<h;j++)edge.push(j*w,j*w+w-1);
  if(edge.filter(i=>p[i*4+3]>60&&p[i*4+3]<=245).length/edge.length>.9)for(let i=0;i<n;i++){const a=p[i*4+3]/255;for(let z=0;z<3;z++)p[i*4+z]=p[i*4+z]*a+255*(1-a);p[i*4+3]=255}
  const solid=edge.filter(i=>p[i*4+3]>245).length/edge.length;let box=0,main=null;
  if(solid>.9){const m=[0,1,2].map(q=>{const v=edge.map(i=>p[i*4+q]).sort((a,b)=>a-b);return v[v.length>>1]}),near=(i,t)=>Math.abs(p[i*4]-m[0])+Math.abs(p[i*4+1]-m[1])+Math.abs(p[i*4+2]-m[2])<t,same=edge.filter(i=>near(i,48)).length/edge.length;
   if(same>.7&&L(...m)>93){ // white paper: take it away from the outside, and out of small holes such as the inside of an O
    const seen=new Uint8Array(n),fill=s=>{const q=[...s],got=[];s.forEach(i=>seen[i]=1);while(q.length){const i=q.pop();got.push(i);const X=i%w;for(const o of[X?i-1:-1,X<w-1?i+1:-1,i-w,i+w])if(o>=0&&o<n&&!seen[o]&&near(o,60)){seen[o]=1;q.push(o)}}return got};
    const clear=[fill(edge.filter(i=>near(i,60)))];for(let i=0;i<n;i++)if(!seen[i]&&near(i,60)){const g=fill([i]);if(g.length<n*.025)clear.push(g)}
    const gone=new Uint8Array(n);clear.flat().forEach(i=>gone[i]=1);
    for(let i=0;i<n;i++)if(gone[i])p[i*4+3]=0;else{const X=i%w;let by=0;for(const o of[X?i-1:-1,X<w-1?i+1:-1,i-w,i+w])if(o>=0&&o<n&&gone[o])by=1;if(by){const a=1-Math.min(p[i*4],p[i*4+1],p[i*4+2])/255;if(a<.75){const q=Math.max(a,.12);for(let z=0;z<3;z++)p[i*4+z]=Math.max(0,Math.min(255,(p[i*4+z]-255*(1-q))/q));p[i*4+3]=q*255}}}
   }else if(whole||!night(p,n,m,edge,w)){box=1;main=same>.6?[hex(...m)]:null}}
  x.putImageData(d,0,0);
  let x0=w,y0=h,x1=-1,y1=-1,area=0,rimN=0;const bins=new Map(),rims=new Map();for(let i=0;i<n;i++){const a=p[i*4+3];if(a<40)continue;const X=i%w,Y=(i/w)|0;if(X<x0)x0=X;if(X>x1)x1=X;if(Y<y0)y0=Y;if(Y>y1)y1=Y;if(a>200){area++;const r=p[i*4],g=p[i*4+1],b=p[i*4+2],key=(r>>4)<<8|(g>>4)<<4|b>>4,q=bins.get(key)||[0,0,0,0];q[0]++;q[1]+=r;q[2]+=g;q[3]+=b;bins.set(key,q);
    if(!X||!Y||X===w-1||Y===h-1||p[i*4-1]<=200||p[i*4+7]<=200||p[(i-w)*4+3]<=200||p[(i+w)*4+3]<=200){const e=rims.get(key)||[0,0,0,0];e[0]++;e[1]+=r;e[2]+=g;e[3]+=b;rims.set(key,e);rimN++}}}
  if(x1<0)throw new Error('empty');const W=x1-x0+1,H=y1-y0+1;
  const cs=[];for(const [N,r,g,b] of [...bins.values()].sort((a,b)=>b[0]-a[0]).slice(0,60)){const v=[r/N,g/N,b/N],s=cs.find(q=>Math.hypot(...q.v.map((e,i)=>e-v[i]))<62);if(s)s.n+=N;else cs.push({v,n:N})}
  const top=cs.filter(q=>q.n>area*.09).sort((a,b)=>b.n-a.n).slice(0,3).map(q=>hex(...q.v)),cover=area/(W*H);
  const rc=[];for(const [N,r,g,b] of [...rims.values()].sort((a,b)=>b[0]-a[0]).slice(0,40)){const v=[r/N,g/N,b/N],s=rc.find(q=>Math.hypot(...q.v.map((e,i)=>e-v[i]))<62);if(s)s.n+=N;else rc.push({v,n:N})}rc.sort((a,b)=>b.n-a.n);
  const rim=rc.length&&rc[0].n>rimN*.6?hex(...rc[0].v):''; // one colour runs round most of the outside
  if(!box&&cover>.6&&top.length>1)box=1;
  const big=cs.filter(q=>q.n>area*.03).map(q=>q.v),one=cs.length&&cs.reduce((m,q)=>Math.max(m,q.n),0)>area*.9;let meet=0;if(!box&&!one&&big.length>1){const of=new Uint8Array(n);for(let i=0;i<n;i++)if(p[i*4+3]>200){let b=1e9;big.forEach((v,k)=>{const d=Math.hypot(p[i*4]-v[0],p[i*4+1]-v[1],p[i*4+2]-v[2]);if(d<b){b=d;of[i]=k+1}})}
   for(let i=0;i<n-4*w;i++)if(of[i]){const a=i%w<w-4&&of[i+1]&&of[i+2]&&of[i+3]&&of[i+4],b=of[i+w]&&of[i+2*w]&&of[i+3*w]&&of[i+4*w];if(a&&a!==of[i]&&of[i-1]===of[i])meet++;if(b&&b!==of[i]&&of[i-w]===of[i])meet++}}
  const kind=box?{box:1}:one?{line:1}:meet<rimN*.3?{cut:1}:{};
  const s=Math.min(1,max/Math.max(W,H)),o=document.createElement('canvas');o.width=Math.max(1,Math.round(W*s));o.height=Math.max(1,Math.round(H*s));const y=o.getContext('2d');y.imageSmoothingQuality='high';y.drawImage(c,x0,y0,W,H,0,0,o.width,o.height);
  const webp=o.toDataURL('image/webp',.9),clear=()=>{const d=y.getImageData(0,0,o.width,o.height).data;for(let i=3;i<d.length;i+=4)if(d[i]<250)return true;return false},src=webp.startsWith('data:image/webp')||clear()?webp:o.toDataURL('image/jpeg',.9);
  return{src,main:main||(top.length?top:['#111111']),...kind,w:o.width,h:o.height,colors:top,small:!svg&&Math.max(W,H)<220?1:0,
   ...(svg?{vec:1}:{ow:Math.round(W/k),oh:Math.round(H/k)}),...(rim?{rim}:{})};
 }
 const PLATES=new Map(),plate=src=>{if(!PLATES.has(src))PLATES.set(src,(async()=>{const im=await load(src),q=Math.min(1,420/Math.max(im.naturalWidth,im.naturalHeight)),e=14,w=Math.round(im.naturalWidth*q)+2*e,h=Math.round(im.naturalHeight*q)+2*e,c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(im,e,e,w-2*e,h-2*e);
  const d=x.getImageData(0,0,w,h),p=d.data,out=new Uint8Array(w*h),q0=[0];out[0]=1;while(q0.length){const i=q0.pop(),X=i%w;for(const o of[X?i-1:-1,X<w-1?i+1:-1,i-w,i+w])if(o>=0&&o<w*h&&!out[o]&&p[o*4+3]<60){out[o]=1;q0.push(o)}}for(let i=0;i<w*h;i++){p[i*4]=p[i*4+1]=p[i*4+2]=255;p[i*4+3]=out[i]?0:255}
  const s=document.createElement('canvas');s.width=w;s.height=h;s.getContext('2d').putImageData(d,0,0);x.clearRect(0,0,w,h);for(let k=0;k<24;k++)x.drawImage(s,Math.cos(k*Math.PI/12)*9,Math.sin(k*Math.PI/12)*9);x.drawImage(im,e,e,w-2*e,h-2*e);return c.toDataURL('image/png')})());return PLATES.get(src)};
 const name=f=>/^(img|image|dsc|bild|billede|scan|unnamed|unbenannt|screenshot|bildschirmfoto|sk(æ|ae)rmbillede|download|foto|photo|\W|\d)/i.test(f)?'':f.replace(/\.\w+$/,'').replace(/[-_+.]+/g,' ').replace(/\b(logo|rgb|cmyk|final|web|neu|ny|transparent|kopie|copy|\d{2,}(x\d+)?)\b/gi,' ').replace(/\s+/g,' ').trim().slice(0,40);
 return{prepare,name,plate};
})();
