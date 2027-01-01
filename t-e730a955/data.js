const COLORS={white:{da:'hvid',de:'Weiß'},black:{da:'sort',de:'Schwarz'},red:{da:'rød',de:'Rot'},navy:{da:'marineblå',de:'Marineblau'},green:{da:'mørkegrøn',de:'Dunkelgrün'},grey:{da:'lysegrå',de:'Hellgrau'},bordeaux:{da:'bordeaux',de:'Bordeaux'},royal:{da:'kongeblå',de:'Königsblau'},yellow:{da:'gul',de:'Gelb'}};
const BACK=(n,i,m,l)=>({neck:{v:'back',x:50,y:n,w:38,h:6},number:{v:'back',x:50,y:i,w:36,h:22},name:{v:'back',x:50,y:m,w:44,h:7},low_back:{v:'back',x:50,y:l,w:42,h:10}});
const SLIM=(b,w)=>({...b,name:{...b.name,w},low_back:{...b.low_back,w}});
const ARMS={arm_right:{v:'right',x:50,y:37,w:40,h:14},arm_left:{v:'left',x:50,y:37,w:40,h:14}};
const LOW=(x,y,w=9,h=7)=>({low_left:{v:'front',x:100-x,y,w,h},low_right:{v:'front',x,y,w,h}});
const POLO='M96 40C102 12 170 12 176 40L184 58C152 46 120 46 88 58Z';
const CUT={
 men:{body:'M36 112C38 70 70 42 98 34L174 34C202 42 234 70 236 112C238 190 238 330 240 462C190 474 82 474 32 462C34 330 34 190 36 112Z',hem:'M33 450C84 462 188 462 239 450',top:POLO,sleeve:'M136 56C187 58 203 128 234 143L216 240C170 249 102 249 56 240L38 143C69 128 85 58 136 56Z',cuff:'M218 229C171 238 101 238 54 229',front:{luzern:{x:10.5,y:30,w:12,h:6,rot:15}}},
 women:{body:'M50 112C52 72 76 44 100 36L172 36C196 44 220 72 222 112C222 160 210 200 210 236C212 310 230 380 236 458C190 472 82 472 36 458C42 380 60 310 62 236C62 200 50 160 50 112Z',hem:'M37 446C84 460 188 460 235 446',top:POLO,sleeve:'M136 62C180 64 196 126 224 140L208 220C166 229 106 229 64 220L48 140C76 126 92 64 136 62Z',cuff:'M210 209C167 218 105 218 62 209',front:{all:{x:12,y:27,w:11,h:5.6,rot:28}}},
 hoodie:{body:'M36 116C38 78 66 54 94 46L178 46C206 54 234 78 236 116C238 200 238 330 236 430L228 466C186 474 86 474 44 466L36 430C34 330 34 200 36 116Z',hem:'M37 430C86 440 186 440 235 430',top:'M84 60C70 34 92 6 138 6C186 6 204 34 190 62C158 48 116 48 84 60Z',sleeve:'M136 60C187 62 203 130 234 145C226 250 206 350 190 424L186 462C152 468 120 468 86 462L82 424C66 350 46 250 38 145C69 130 85 62 136 60Z',cuff:'M189 424C152 432 120 432 83 424',front:{all:{x:11.5,y:33,w:10,h:5.5,rot:7}}}
};
CUT.short={...CUT.men,h:384,body:'M36 112C38 70 70 42 98 34L174 34C202 42 234 70 236 112C238 180 238 280 239 370C190 380 82 380 33 370C34 280 34 180 36 112Z',hem:'M34 358C84 368 188 368 238 358',front:{all:{x:11,y:28.5,w:11,h:7,rot:22}}};
CUT.hoodie.front.softmen={x:11,y:36,w:9,h:5,rot:6};CUT.hoodie.front.softwomen={x:12,y:36,w:9,h:5,rot:6};
CUT.sweat={...CUT.hoodie,top:'M96 46C108 34 164 34 176 46L184 58C152 46 120 46 88 58Z',front:{all:{x:7.5,y:36,w:9,h:5,rot:5}}};
const TOP=(bx,by,hx,hy,cy)=>({heart:{v:'front',x:hx,y:hy,w:14,h:11},right_chest:{v:'front',x:bx,y:by,w:14,h:9,brand:1},chest:{v:'front',x:50,y:cy,w:42,h:11}});
const GARMENTS={
 luzern:{img:'luzern',cut:'men',brand:'TK',model:'Luzern',da:'Kampbluse, herre',de:'Trikot Herren',en:'match shirt, men',sleeve:'short',tall:74,spots:{...TOP(36,25,64,25,41),belly:{v:'front',x:50,y:61,w:42,h:11},...LOW(33,80),...ARMS,...BACK(16,36,53,69)}},
 sofia:{img:'sofia',cut:'women',brand:'TK',model:'Sofia',da:'Kampbluse, dame',de:'Trikot Damen',en:'match shirt, women',sleeve:'short',tall:64,arm:27,spots:{...TOP(32,26,67,27,43),belly:{v:'front',x:50,y:63,w:36,h:11},...LOW(35,80,10,8),...ARMS,...BACK(17,37,54,70)}},
 luzernjr:{img:'luzern',cut:'men',brand:'TK',model:'Luzern Junior',da:'Kampbluse, børn',de:'Trikot Kinder',en:'match shirt, youth',sleeve:'short',tall:60,arm:23,spots:{...TOP(36,25,64,25,41),belly:{v:'front',x:50,y:61,w:42,h:11},...LOW(33,80,11,9),...ARMS,...BACK(16,36,53,69)}},
 osaka:{img:'osaka',cut:'short',brand:'Osaka',model:'Polo Jersey',da:'Kampbluse, herre',de:'Trikot Herren',en:'match shirt, men',sleeve:'short',tall:74,spots:{...TOP(39,26,64,27,46),belly:{v:'front',x:50,y:68,w:42,h:12},...LOW(33,85,7,7),...ARMS,...BACK(17,39,57,73)}},
 cairo:{img:'cairo',brand:'TK',model:'Cairo',da:'Shorts',de:'Shorts',en:'shorts',tall:46,spots:{leg_right:{v:'front',x:22,y:86,w:20,h:9,brand:1},leg_left:{v:'front',x:77,y:84,w:24,h:12},leg_back:{v:'back',x:26,y:82,w:24,h:12}}},
 paulista:{img:'paulista',brand:'TK',model:'Paulista',da:'Nederdel',de:'Skort',en:'skort',tall:38,spots:{leg_right:{v:'front',x:16,y:83,w:18,h:12,brand:1},leg_left:{v:'front',x:77,y:78,w:25,h:16},leg_back:{v:'back',x:26,y:78,w:25,h:16},waist_back:{v:'back',x:50,y:22,w:32,h:11}}},
 caracas:{img:'caracas',cut:'hoodie',brand:'TK',model:'Caracas',da:'Hættetrøje',de:'Hoodie',en:'hoodie',sleeve:'long',tall:82,spots:{...TOP(33,24,67,26,45),...LOW(27,84,8,6),...ARMS,...BACK(36,53,69,80)}},
 sweater:{img:'sweater',cut:'sweat',brand:'TK',model:'Round Neck Sweater',da:'Sweatshirt',de:'Sweatshirt',en:'sweatshirt without hood',sleeve:'long',tall:70,spots:{...TOP(31,22,67,23,40),belly:{v:'front',x:50,y:62,w:42,h:11},...LOW(32,79),...ARMS,...BACK(15,35,52,69)}},
 softmen:{img:'softmen',cut:'hoodie',brand:'TK',model:'Softshell',da:'Softshelljakke, herre',de:'Softshelljacke Herren',en:'softshell jacket with hood, men',sleeve:'long',tall:86,no:{chest:'zip',belly:'zip',low_left:'pocket',low_right:'pocket'},spots:{heart:{v:'front',x:66,y:31,w:14,h:11},right_chest:{v:'front',x:34,y:30,w:20,h:24,brand:1},...ARMS,...SLIM(BACK(40,55,72,84),42)}},
 softwomen:{img:'softwomen',cut:'hoodie',brand:'TK',model:'Softshell',da:'Softshelljakke, dame',de:'Softshelljacke Damen',en:'softshell jacket with hood, women',sleeve:'long',tall:80,arm:27,no:{chest:'zip',belly:'zip',low_left:'pocket',low_right:'pocket'},spots:{heart:{v:'front',x:65,y:30,w:13,h:10},right_chest:{v:'front',x:34,y:30,w:20,h:24,brand:1},...ARMS,...SLIM(BACK(42,57,73,85),38)}}
};
const PLACES_OK={};
const Measure=(()=>{
 const Z={s:.72,m:1,l:1.25},ARM=29,r=n=>Math.round(n); // ARM: the centimetres the arm view's whole width (272) stands for, unless the garment says `arm`
 const cm=(id,color,spot,size='m')=>{const g=GARMENTS[id],s=g?.spots[spot];if(!s||!g.tall)return null;const z=Z[size]||1;
  if(s.v==='right'||s.v==='left'){const u=(g.arm||ARM)/272;return{w:r(s.w*2.72*u*z),h:r(s.h*4.8*u*z),top:r((s.y-s.h*z/2)*4.8*u),off:0}}
  const e=s.v==='back'?'b':'f',c=PHOTO[`${g.img}-${color}-${e}`]?color:Object.keys(COLORS).find(c=>PHOTO[`${g.img}-${c}-${e}`]),ph=PHOTO[`${g.img}-${c}-${e}`];if(!ph)return null;const u=g.tall/ph.h/100;
  return{w:r(s.w*ph.w*u*z),h:r(s.h*ph.h*u*z),top:r((s.y-s.h*z/2)*ph.h*u),off:r((e==='b'?50-s.x:s.x-50)*ph.w*u)}};
 const no=(id,spot)=>GARMENTS[id]?.no?.[spot]||'', ok=(id,spot)=>Array.isArray(PLACES_OK[id])&&PLACES_OK[id].includes(spot);
 const list=id=>Object.entries(GARMENTS[id].spots).filter(([,s])=>!s.brand).map(([k])=>{const m=cm(id,'',k);return m?`${k} ${m.w}x${m.h}`:k}).join(', ');
 return{cm,no,ok,list};
})();
const SPOTS={heart:{da:'over hjertet',de:'auf dem Herzen'},right_chest:{da:'højre bryst',de:'rechte Brust'},chest:{da:'midt på brystet',de:'Brust Mitte'},belly:{da:'på maven',de:'Bauch'},low_left:{da:'forneden til venstre',de:'vorne unten links'},low_right:{da:'forneden til højre',de:'vorne unten rechts'},arm_right:{da:'højre ærme',de:'rechter Ärmel'},arm_left:{da:'venstre ærme',de:'linker Ärmel'},neck:{da:'øverst på ryggen',de:'oben am Rücken'},number:{da:'midt på ryggen',de:'Rücken Mitte'},name:{da:'under nummeret',de:'unter der Nummer'},low_back:{da:'nederst på ryggen',de:'unten am Rücken'},leg_right:{da:'højre ben',de:'rechtes Bein'},leg_left:{da:'venstre ben',de:'linkes Bein'},leg_back:{da:'ben, bagpå',de:'Bein, hinten'},waist_back:{da:'bagpå, lige under linningen',de:'hinten, direkt unter dem Bund'}};
const FONTS={archivo:{name:'Archivo',css:'Archivo',w:750,da:'kraftig grotesk',de:'kräftige Grotesk',en:'a sturdy sans'},oswald:{name:'Oswald',css:'Oswald',w:600,da:'smal sportsskrift',de:'schmale Sportschrift',en:'a condensed sport face'},zilla:{name:'Zilla Slab',css:"'Zilla Slab'",w:700,da:'skrift med kraftige fødder',de:'Schrift mit kräftigen Serifen',en:'a slab serif'}};
const FONTS_OK=[];
const PRINT={good:60,min:30};
const Check=(()=>{
 const R={s:0,m:1,l:2},at=(id,color,spot,size,px)=>{const m=Measure.cm(id,color,spot,size);if(!m||!Array.isArray(px)||!(px[0]>0)||!(px[1]>0))return null;const w=Math.max(1,Math.min(m.w,m.h*px[0]/px[1])),ppc=px[0]/w;return{w:Math.round(w*10)/10,ppc:Math.round(ppc),level:ppc>=PRINT.good?'good':ppc>=PRINT.min?'edge':'small'}};
 const print=(id,color,x)=>{if(x.vec)return Measure.cm(id,color,x.spot,x.size)?{level:'good',vec:1}:null;const a=at(id,color,x.spot,x.size,x.px);if(!a)return null;
  if(a.level==='small'){a.need=Math.ceil(a.w*PRINT.min);a.fit=Math.floor(x.px[0]/PRINT.min*10)/10;a.cure=['m','s'].filter(z=>R[z]<(R[x.size]??1)).find(z=>at(id,color,x.spot,z,x.px).level!=='small')||''}
  return a};
 return{at,print};
})();
const CLUBS={}, LOGOS={};
