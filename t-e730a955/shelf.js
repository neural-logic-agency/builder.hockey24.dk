const Shelf=(()=>{
 const ADULT=['XXS','XS','S','M','L','XL','XXL','3XL','4XL','5XL'],ALIAS={'2XL':'XXL','XXXL':'3XL','XXXXL':'4XL','XXXXXL':'5XL'};
 const KIDS=['92','98','104','110','116','122','128','134','140','146','152','158','164','170','176'];
 const CUT={luzern:'men',sofia:'women',luzernjr:'kids',osaka:'men',cairo:'adults',paulista:'women',caracas:'adults',sweater:'adults',softmen:'men',softwomen:'women'};
 const CUTS={men:{da:'herre',de:'Herren',en:'men'},women:{da:'dame',de:'Damen',en:'women'},kids:{da:'børn',de:'Kinder',en:'kids'},adults:{da:'voksne',de:'Erwachsene',en:'adults'}};
 const FLOOR=15;
 const KINDS=['logo','logo_big','name','number','number_big','text'],WIDE=['chest','belly','neck','number','name','low_back','waist_back'];
 const NOPRICES=()=>Object.fromEntries(KINDS.map(k=>[k,null]));
 /** the price of one kind of print, null = not known. A row stored before there were two sizes has one price for both: only where the large kind
  *  is not named at all does the small one stand for it; a large kind that is named and empty is open. */
 const priceOf=(prices,k)=>{let v=prices?.[k];if(v===undefined&&/_big$/.test(k))v=prices?.[k.slice(0,-4)];return KINDS.includes(k)&&typeof v==='number'&&Number.isFinite(v)&&v>=0?v:null};
 const kindOf=(w,spot)=>{const k=w==='crest'||w==='sponsor'?'logo':w==='initials'?'name':['logo','text','name','number'].includes(w)?w:'';return(k==='logo'||k==='number')&&WIDE.includes(spot)?k+'_big':k};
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
 const r2=n=>Math.round(+(n*100).toFixed(6))/100;
 /** The price of a design, the same on the page and on the server.
  *  pieces: [{id,color,prints:[{what}],sizes:{M:3,L:1},open:2}]; open = pieces whose size is not known yet. Never a name.
  *  prints: our price per kind of print, null = not known yet. offer: a discount agreed with this club, if there is one.
  *  why: everything that stands between this design and an order. Empty = it can be ordered.
  *  font: the club's print font (data.js, FONTS). While it is a stand-in, a design with letters or numbers cannot be ordered: why 'font'.
  *  A logo print may carry {spot,size,px:[w,h]|vec}: the original file's pixels. Too few for the width it is printed in: why 'logo', with the
  *  place, the pixels it has and would need, and the size that would cure it (data.js, Check). Both block the yes, never the designing (rule 14). */
 /** What goes off, as the lines an offer shows. rows: [{id,sum,pct}], base = the club's own discount. One discount for all of it: one line. Otherwise
  *  one line for everything at the club's own discount and one for each garment with a higher one of its own. Each line is rounded by itself, so
  *  the lines add up to the whole. The addition to an approved order (yes.ts) is reckoned with the same sum. */
 function cuts(rows,base){const rs=rows.filter(r=>r.sum>0),one=new Set(rs.map(r=>r.pct)).size<2,by=new Map();
  if(one)return[{pct:rs[0]?.pct??base,off:r2(rs.reduce((s,r)=>s+r.sum,0)*(rs[0]?.pct??base)/100)}];
  for(const r of rs){const k=r.pct===base?'':r.id,o=by.get(k)||{...(k?{id:k}:{}),pct:r.pct,sum:0};o.sum+=r.sum;by.set(k,o)}
  return[...by].sort((a,b)=>(a[0]?1:0)-(b[0]?1:0)).map(([,{sum,...o}])=>({...o,off:r2(sum*o.pct/100)}))}
 function quote({shelf,may,pieces,prints,offer,less,font}){
  if(!may)return{may:false,lines:[],n:0,can_order:false,why:['shop']};
  const agreed=typeof offer==='number'&&Number.isFinite(offer)&&offer>FLOOR,base=agreed?Math.min(offer,60):FLOOR,pctOf=id=>{const n=less?.[id];return typeof n==='number'&&n>base?Math.min(n,60):base},rows=[];
  const sh={shelf,may},why=new Set(),lines=[];let n=0,sub=0,isFrom=false,printOpen=false,unsized=0;
  for(const p of Array.isArray(pieces)?pieces:[]){
   const want=Object.entries(p.sizes||{}).filter(([,k])=>k>0),open=Math.max(0,p.open|0),count=want.reduce((s,[,k])=>s+k,0)+open;
   const marks=(p.prints||[]).map(x=>{const k=kindOf(x.what,x.spot);return{what:x.what,kind:k,...(x.spot?{spot:x.spot}:{}),price:priceOf(prints,k)}}),unknown=marks.some(x=>x.price==null),print=marks.reduce((s,x)=>s+(x.price||0),0);
   const l={id:p.id,color:p.color,n:count,pct:pctOf(p.id),prints:marks,print:unknown?null:print,parts:[],faults:[]};lines.push(l);n+=count;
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
   l.each=l.unit+print;l.sum=r2(sum);sub+=sum;rows.push({id:p.id,sum,pct:l.pct})}
  if(!n)why.add('empty');
  const list=cuts(rows,base),off=r2(list.reduce((s,c)=>s+c.off,0)),pct=list.length>1?base:list[0].pct;
  return{may:true,lines,n,sub:r2(sub),pct,base,agreed:agreed&&list.some(c=>!c.id&&c.pct===base),...(list.length>1?{cuts:list}:{}),off,total:r2(sub-off),from:isFrom,open:unsized,printOpen,can_order:!why.size,why:[...why]};
 }
 /** What an order costs us in kroner without VAT: every garment and every print of a quote. buy: {rate,pair,garments:{id:n},prints:{kind:n}}; rate =
  *  kroner per unit of these figures (they are entered in euro; a row without a rate is in kroner). pair: two sleeve logos on one garment
  *  are counted as one small print. missing: what we do not know yet; then there is no sum. */
 function cost(q,buy){
  const rate=buy?.rate==null?1:buy.rate,missing=new Set();let garments=0,prints=0;if(typeof rate!=='number'||!(rate>0))missing.add('rate');
  for(const l of q?.lines||[]){const g=buy?.garments?.[l.id];if(typeof g==='number'&&g>=0)garments+=l.n*g*rate;else missing.add('garments.'+l.id);let arms=0;
   for(const m of l.prints||[]){const k=m.kind||kindOf(m.what,m.spot),c=priceOf(buy?.prints,k);if(c==null){missing.add('prints.'+k);continue}
    if(buy.pair===true&&k==='logo'&&/^arm_/.test(m.spot||'')&&arms++%2)continue;prints+=l.n*c*rate}}
  return{garments:r2(garments),prints:r2(prints),cost:missing.size?null:garments+prints,missing:[...missing]};
 }
 return{ADULT,KIDS,CUT,CUTS,FLOOR,NOPRICES,KINDS,LETTERS,priceOf,cost,kindOf,norm,family,own,rank,usual,drawn,has,colors,sizes,from,quote,cuts,r2};
})();
