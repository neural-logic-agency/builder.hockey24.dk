const Shelf=(()=>{
 const ADULT=['XXS','XS','S','M','L','XL','XXL','3XL','4XL','5XL'],ALIAS={'2XL':'XXL','XXXL':'3XL','XXXXL':'4XL','XXXXXL':'5XL'};
 const KIDS=['92','98','104','110','116','122','128','134','140','146','152','158','164','170','176'];
 const CUT={luzern:'men',sofia:'women',luzernjr:'kids',osaka:'men',cairo:'adults',paulista:'women',caracas:'adults',sweater:'adults',softmen:'men',softwomen:'women'};
 const CUTS={men:{da:'herre',de:'Herren',en:'men'},women:{da:'dame',de:'Damen',en:'women'},kids:{da:'børn',de:'Kinder',en:'kids'},adults:{da:'voksne',de:'Erwachsene',en:'adults'}};
 const FLOOR=15;
 const NOPRICES=()=>({logo:null,text:null,name:null,number:null});
 const kindOf=w=>w==='crest'||w==='sponsor'?'logo':w==='initials'?'name':['logo','text','name','number'].includes(w)?w:'';
 const LETTERS=['text','name','number','initials'];
 const norm=s=>{const u=String(s??'').trim().toUpperCase().replace(/\s+/g,'');return ALIAS[u]||u};
 const family=s=>{const u=norm(s);return ADULT.includes(u)?'adult':KIDS.includes(u)?'kids':''};
 const own=id=>CUT[id]==='kids'?'kids':'adult';
 const rank=s=>{const u=norm(s),i=ADULT.indexOf(u);return i>=0?1000+i:+u||9999};
 const usual=id=>own(id)==='kids'?['128','140','152','164']:['XS','S','M','L','XL','XXL'];
 const drawn=id=>{const g=GARMENTS[id];return g?Object.keys(COLORS).filter(c=>PHOTO[`${g.img}-${c}-f`]):[]};
 const has=(sh,id)=>!!(sh&&sh.may&&sh.shelf&&Object.prototype.hasOwnProperty.call(sh.shelf,id));
 const colors=(sh,id)=>has(sh,id)?drawn(id).filter(c=>Object.prototype.hasOwnProperty.call(sh.shelf[id].colors,c)):[];
 const sizes=(sh,id,color)=>colors(sh,id).includes(color)?[...sh.shelf[id].colors[color]].sort((a,b)=>rank(a.size)-rank(b.size)):[];
 const from=(sh,id,color)=>{const all=(color?[color]:colors(sh,id)).flatMap(c=>sizes(sh,id,c)),ok=all.filter(x=>x.ok),of=ok.length?ok:all;return of.length?Math.min(...of.map(x=>x.price)):null};
 const r2=n=>Math.round(n*100)/100;
 /** The price of a design, the same on the page and on the server.
  *  pieces: [{id,color,prints:[{what}],sizes:{M:3,L:1},open:2}]; open = pieces whose size is not known yet. Never a name.
  *  prints: our price per kind of print, null = not known yet. offer: a discount agreed with this club, if there is one.
  *  why: everything that stands between this design and an order. Empty = it can be ordered.
  *  font: the club's print font (data.js, FONTS). While it is a stand-in, a design with letters or numbers cannot be ordered: why 'font'.
  *  A logo print may carry {spot,size,px:[w,h]|vec}: the original file's pixels. Too few for the width it is printed in: why 'logo', with the
  *  place, the pixels it has and would need, and the size that would cure it (data.js, Check). Both block the yes, never the designing (rule 14). */
 function quote({shelf,may,pieces,prints,offer,font}){
  if(!may)return{may:false,lines:[],n:0,can_order:false,why:['shop']};
  const sh={shelf,may},why=new Set(),lines=[];let n=0,sub=0,isFrom=false,printOpen=false,unsized=0;
  for(const p of Array.isArray(pieces)?pieces:[]){
   const want=Object.entries(p.sizes||{}).filter(([,k])=>k>0),open=Math.max(0,p.open|0),count=want.reduce((s,[,k])=>s+k,0)+open;
   const marks=(p.prints||[]).map(x=>{const k=kindOf(x.what),v=prints?.[k];return{what:x.what,price:k&&typeof v==='number'&&v>=0?v:null}}),unknown=marks.some(x=>x.price==null),print=marks.reduce((s,x)=>s+(x.price||0),0);
   const l={id:p.id,color:p.color,n:count,prints:marks,print:unknown?null:print,parts:[],faults:[]};lines.push(l);n+=count;
   if(marks.length&&unknown){printOpen=true;why.add('print')}
   if(marks.some(x=>LETTERS.includes(x.what))&&!FONTS_OK.includes(FONTS[font]?font:'archivo'))why.add('font');
   for(const x of p.prints||[])if((x.what==='crest'||x.what==='sponsor')&&x.spot){const c=Check.print(p.id,p.color,x);if(c&&c.level==='small'){l.faults.push({kind:'logo',spot:x.spot,w:c.w,has:x.px[0],need:c.need,fit:c.fit,cure:c.cure});why.add('logo')}}
   if(!has(sh,p.id)||!colors(sh,p.id).length){l.gone=true;l.faults.push({kind:'gone'});why.add('gone');continue}
   if(!colors(sh,p.id).includes(p.color)){l.nocolor=true;l.faults.push({kind:'color'});why.add('color');continue}
   const zs=sizes(sh,p.id,p.color);l.unit=from(sh,p.id,p.color);let sum=0;
   for(const[z,k]of want.sort((a,b)=>rank(a[0])-rank(b[0]))){const s=zs.find(x=>x.size===norm(z));
    if(!s){l.faults.push({kind:'size',size:norm(z),n:k});why.add('size');l.parts.push({size:norm(z),n:k,price:null});continue}
    if(!s.ok){l.faults.push({kind:'soldout',size:s.size,n:k});why.add('soldout')}
    l.parts.push({size:s.size,n:k,price:s.price,ok:s.ok});sum+=k*(s.price+print)}
   const flat=new Set(zs.map(x=>x.price)).size===1;
   if(open){l.open=open;unsized+=open;sum+=open*(l.unit+print);if(!flat){isFrom=true;why.add('sizes')}}
   const exact=[...new Set(l.parts.filter(x=>x.price!=null).map(x=>x.price))];if(flat){l.unit=zs[0].price;l.flat=true}/* flat is said on the line: only then may the unit price stand for a size that was not ordered (yes.ts) */else if(!open&&exact.length===1)l.unit=exact[0];else l.from=true;
   l.each=l.unit+print;l.sum=r2(sum);sub+=sum}
  if(!n)why.add('empty');
  const agreed=typeof offer==='number'&&Number.isFinite(offer)&&offer>FLOOR,pct=agreed?Math.min(offer,60):FLOOR,off=r2(sub*pct/100);
  return{may:true,lines,n,sub:r2(sub),pct,agreed,off,total:r2(sub-off),from:isFrom,open:unsized,printOpen,can_order:!why.size,why:[...why]};
 }
 return{ADULT,KIDS,CUT,CUTS,FLOOR,NOPRICES,LETTERS,kindOf,norm,family,own,rank,usual,drawn,has,colors,sizes,from,quote};
})();
