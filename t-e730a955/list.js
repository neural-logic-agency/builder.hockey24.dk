const Names=(()=>{
 const isSize=x=>/^(x{0,3}s|m|x{0,4}l|[2-5]xl|1\d\d|9\d|\d\d[/-]\d\d|1\d\d[/-]1\d\d)$/i.test(x);
 const HEAD=/^(?:#|(?:rückennummer|nummer|number|nr|no|str|gr|größe|groesse|størrelse|size)(?=[\s.:\d]|$)\.?)\s*:?\s*/i;
 const parse=t=>String(t??'').normalize('NFC').replace(/\r/g,'').split('\n').map(l=>l.trim()).filter(Boolean).map(l=>{const r={name:'',number:'',size:''},tab=/[\t;|]/.test(l);let c=(tab?l.split(/[\t;|]/):l.replace(/^\d+[.)]\s+(?=\p{L})/u,'').split(/[,\s]+/)).map(x=>x.trim().replace(HEAD,'')).filter(Boolean),n=[];
  for(const x of c){if(!r.number&&/^\d{1,2}$/.test(x))r.number=x;else if(!r.size&&isSize(x))r.size=x.toUpperCase();else if(/^[-–:]$/.test(x))continue;else n.push(x)}
  r.name=n.join(' ').slice(0,40);return r}).filter(r=>!(/^(navn|name|spieler|spiller)/i.test(r.name)&&!r.number)&&(r.name||r.number)).slice(0,200);
 const set=s=>new Set(s.split(/\s+/).filter(Boolean));
 const PLAIN=set(`trikot trikots hemd hemden shirt shirts tshirt tshirts t-shirt t-shirts hose hosen rock röcke roecke skort skorts shorts stutzen socken strümpfe struempfe jacke jacken hoodie hoodies pullover pulli pullis sweatshirt sweatshirts sweater softshell kapuze polo polos tasche taschen mütze mützen anzug anzüge trainingsanzug trainingsanzüge leibchen set sets heim auswärts ausweich heimtrikot auswärtstrikot
  kappe kappen cap caps rucksack rucksäcke schal schals handschuhe schläger bälle ball trinkflasche trinkflaschen handtuch handtücher stirnband stirnbänder beutel weste westen kurzarm langarm
  trøje trøjer bluse bluser nederdel nederdele strømper sokker jakke jakker hætte hættetrøje hættetrøjer bukser taske tasker skirt skirts socks jacket jackets hjemme ude hjemmebane udebane
  kasket kasketter rygsæk rygsække halstørklæde halstørklæder hue huer handsker stav stave bold bolde drikkedunk drikkedunke vest veste
  windbreaker windbreakers top tops banner fahne fahnen flagge flaggen dragt dragter træningsdragt træningsdragter regnfrakke regnfrakker frakke frakker toppe bannere flag
  wappen logo logos sponsor sponsoren nummer nummern name namen text schrift bogen druck initialen farbe farben muster streifen design entwurf
  våbenskjold mærke sponsorer navn navne tekst skrift bue tryk initialer farve farver striber
  vorne vorn hinten brust rücken ruecken ärmel aermel bauch kragen links rechts oben unten mitte
  foran bagpå bagpaa bryst ryg ærme ærmer mave krave venstre højre øverst nederst midt
  herren damen jungen jungs knaben mädchen maedchen mädels kinder eltern jugend mannschaft mannschaften verein team teams erwachsene senioren männer maenner frauen bambini minis feldspieler feldspielerinnen spieler spielerinnen spielerin leute personen
  herrer damer drenge piger børn forældre ungdom hold klub klubben voksne seniorer mænd kvinder spillere spiller markspillere
  stück stueck stk stk. stykker styk mal paar par pieces
  saison halle feld platz liga gruppe jahr jahre woche wochen tag tage monat monate uhr euro kronen prozent sæson hal uge uger dag dage måned måneder kroner kr procent
  hockey club hockeyclub hockeyklub hc thc tsv sv sc tc tus vfl vfb atsv
  tk osaka reece adidas
  hallo hej hi moin guten tag liebe lieber kære viele grüße gruesse gruß gruss mvh hilsen venlig danke tak selma bitte ja nein nej`);
 const GARM=/.(trikots?|hosen?|jacken?|shirts?|taschen?|röcke|socken|stutzen|pullover|hoodies?|westen?|mützen?|anzug|anzüge|trøjer?|jakker?|bukser|tasker?|shorts|strømper|sokker|dragt|dragter|frakker?)$/i;
 const SOFT=set(`rot rote roten rotes roter weiß weiss weiße weißen weißer blau blaue blauen blauer gelb gelbe gelben grün gruen grüne grünen schwarz schwarze schwarzen schwarzer grau graue orange lila pink rosa gold silber navy royal dunkelblau hellblau bordeaux weinrot türkis marine beige petrol oliv mint anthrazit neon bunt
  rød røde hvid hvide blå gul gule grøn grønne sort sorte grå guld sølv mørkeblå lyseblå lyserød red white blue yellow green black grey gray
  groß gross große klein kleine stor store lille små lang kurz`);
 const STOP=set(`ich du er sie es wir ihr mich dich uns euch mir dir ihm ihn ihnen mein meine meinen meinem unser unsere unseren unserem unserer euer eure euren dein deine sein seine ihre ihren die das dem des ein eine einen einem einer eines kein keine keinen
  und oder aber auch nur noch schon nicht mit ohne für fuer vom zum in im an am auf aus bei nach über ueber unter vor hinter neben zwischen um bis seit durch gegen wie was wer wo wann warum welche welcher welches dass ob wenn weil als so sehr mehr weniger etwas alles alle allen viel vielen wenig ganz gern gerne doch dann jetzt heute morgen hier dort davon dazu dafür dabei damit dahinter davor daneben
  ist sind war waren bin bist seid sei wird werden wurde haben hat habe hatte hätte hätten kann können könnte könnten soll sollen sollte sollten will wollen wollte möchte möchten muss müssen darf dürfen mach mache macht machen brauche brauchen braucht geht gehen gibt geben nehmen nimmt kostet kosten spielen spielt heißt heisst heiße bleibt bleiben kommt kommen sieht sehen sagt wäre wären steht stehen fehlt fehlen
  gut gute super toll schön schöne perfekt genau okay ok klar je pro ca ca. etwa circa insgesamt zusammen gleich anders andere anderen neu neue neuen alt alte besser größer groesser kleiner dunkler heller dank herzlichen frohe frohes beste besten rest
  jeg han hun det vi mig dig os jer min mit mine vores vor din dit et og eller men også kun ikke med uden fra til på paa ved efter mellem om hvad hvem hvor hvornår hvorfor hvordan hvilken hvilke at hvis fordi som så meget mere mindre noget alt mange lidt nu her der
  er var være bliver blive har havde kan kunne skal skulle vil ville må gør gøre lav lave bruger brug bruge koster hedder sidder står mangler få faa
  god godt fint flot præcis cirka helst venlige hilsner resten ny nye nyt
  you he she it we they my our your the an and or but also only not with without for from to on at of by is are was were be have has can could should would want need please thanks thank yes how what who where when why which that if because as very more less some all many`);
 const ROLE=set('torwart torwartin torhüter torhueter torhüterin torfrau torwärtin tw kapitän kapitaen kapitänin captain spielführer spielführerin trainer trainerin betreuer betreuerin coach co-trainer målmand maalmand anfører træner traener holdleder goalie keeper');
 const LABEL=/^(nr|no|str|gr|größe|groesse|størrelse|nummer|rückennummer|size|number|jahrgang|jg|årgang|geb)\.?:?$/i;
 const PART=/^(von|van|de|der|den|af|zu|zur|la|le|di|da|ten|ter)$/i,ART=/^(der|den|da|zu|zur)$/i;
 const BIZ=/(haus|werke|werk|kasse|bank|gmbh|bäckerei|baeckerei|apotheke|versicherung|versicherungen|praxis|markt|service|bau|immobilien|reisen|hotel|gasthof|fleischerei|metzgerei|bageri|bageriet|sparekasse|aps|ag|kg|ohg|ug)$/i;
 const FIRST=set(`anna lena mia lea leah laura lisa julia sarah sara katharina katarina johanna marie maria sophie sofie sophia sofia charlotte emilia emily amelie luisa louisa lara leonie jana nele neele pia maja maya carla karla frida frieda mathilda matilda mathilde ella zoe zoé helena helene victoria viktoria isabel isabell isabella isabelle franziska stefanie stephanie melanie nicole sandra sabine petra monika susanne claudia andrea birgit anja kerstin katrin kathrin katja christina christine kristina kristine daniela martina silvia simone tanja ulrike vanessa jessica jennifer michelle kim hannah hanna emma mila lina lilly lilli lily clara klara greta ida lotta lotte marlene paula romy nina sina tina anke heike elke antje silke wiebke jule jula merle ronja tilda nora luna alma finja fiona paulina pauline annika anika antonia josefine josephine juliane julie jasmin yasmin elisa elisabeth elena eva ava amelia olivia marta martha thea theresa teresa tessa svenja swantje saskia rebecca rebekka ricarda carolin caroline carolina karoline carina karina kira kiara celina selina merit maike meike mareike marike imke inga inge ingrid irene iris judith jutta karin karen kathleen kristin ines miriam mirjam nadine natalie nathalie nadja ramona regina renate rita ruth sonja steffi stella susanna sylvia ursula ute uta vera verena veronika wilma yvonne angela angelika anette annette anne annett ann anni annie barbara bärbel beate bettina bianca brigitte britta christiane christa cornelia dagmar diana doris dorothea edith elfriede elke ellen elsa erika esther evelyn franka gabi gabriele gerda gisela gudrun hedwig heidi helga henrike hilde ilse janina jacqueline joana jolina josefin joy kaja katharine lia liane lieselotte liesel linda livia lucia lucie lucy lydia magdalena malin manuela margarete margit marianne marina marion marit meret mona nele nelly nike philippa rahel rieke rosalie sabrina samira sanja sibylle sigrid smilla tabea tamara talia thekla toni trude valentina valerie wanda xenia zoey alina leni mira milena
  paul ben jonas noah elias leon luis louis luca luka lukas lucas emil theo anton jakob jacob oskar oscar felix moritz henri henry linus jan tim nico niko nils niels ole erik eric finn fynn mika milan max maximilian alexander benjamin christoph christof johannes jonathan niklas niclas nick andreas michael christian sebastian tobias florian daniel david dennis dominik dominic fabian julian kevin marcel marco marko mario markus marcus martin matthias mathias mattis mats malte lars lasse sven jens kurt uwe kai kay bernd dirk frank gerd horst jörg joerg jürgen juergen klaus claus ralf rolf stefan stephan steffen torsten thorsten volker wolfgang patrick peter philipp philip phillip robert simon sascha thomas tom till timo tino arne pelle fiete piet hannes hendrik henrik henning holger ingo jannik jannis janis jonte joris joshua justus kilian konrad konstantin korbinian lennard lennart lenny leo leonard leopold levi liam lias linus lorenz ludwig magnus manuel matteo mattes maurice merlin michel mirko nikolas nicolas norbert oliver olaf otto pascal rafael raphael rainer reiner rené rene richard roland roman ruben rüdiger samuel silas stefan theodor thilo tilo titus valentin vincent walter werner wilhelm willi willy yannick yannik achim adrian albert alfred armin arthur artur axel bastian benedikt bennet benno bruno carl karl carsten karsten clemens cornelius detlef dieter eckhard edgar eduard emanuel erwin fabio falk ferdinand franz frederik friedrich fritz gabriel georg gerhard gregor guido günter günther gunnar gustav harald hartmut heiko heinrich heinz helmut herbert hermann hubert hugo jochen joachim johann jörn josef joseph julius jupp kaspar lothar lutz manfred marius marvin mehmet nikolai oswald ottmar paulus reinhard reinhold siegfried sören soeren stanislaw thore tjark torben ulf ulrich veit viktor victor winfried wolf xaver mathis levin joel aaron
  freja agnes josefine cecilie camilla louise mette hanne kirsten lone helle pernille birgitte nanna signe sille astrid asta liva vigga ane anja bente birthe bodil charlotte dorte dorthe ditte ea ebba emilie filippa frederikke gry gitte grethe henriette ingeborg jette johanne jytte kamilla katrine kirstine laerke lærke lisbeth lise lykke maj majbritt malene malou marie marlene merete mie mille naja rikke sidsel sofie stine susan thilde tine tove trine ulla vibeke viola
  william malthe valdemar aksel villads viggo johan mads rasmus mikkel jeppe kasper casper jesper søren morten mogens jørgen poul torben flemming jakob nikolaj christoffer kristoffer kristian bjørn troels esben asger sigurd bertram laurits anker ejnar aage allan anders bjarne bo børge brian carsten christen claes dan ebbe eigil ejvind elmer emil erling finn frede frode gorm gunnar hans harald helge ib ivar jes jonathan jørn kaj keld kjeld knud lau lauge leif mathias mikael nicklas nicolai niklas oluf otto palle peder per preben rune sebastian steen stig sune svend søren thor thorkild tobias tue ulrik vagn verner villy
  mohammed mohamed muhammad mohammad ali ahmed ahmet omar yusuf yousef ibrahim hassan hasan hussein fatima aisha aischa leyla leila elif zeynep emre mustafa deniz kemal murat ayse ayşe emine hatice meryem zehra burak cem enes kerem serkan tolga umut yasin amir amira nour noor layla malik karim samir tarek tariq youssef zainab
  john james jack harry george charlie emily amelia grace chloe matthew ryan luke adam alex sam chris mike tony steve andrew anthony brian charles edward jason jeff jim joe josh justin kyle mark nathan paul scott sean steven tyler ashley amanda betty carol donna helen jane kate katie megan rachel sally sharon
  pablo carlos juan diego javier jorge jose josé miguel pedro lucia marta ana carmen elena isabel giulia chiara francesca alessandro andrea giovanni giuseppe lorenzo luigi pierre jean jules manon camille chloé léa amelie antoine francois françois nicolas
  ivan igor olga natalia natascha tatjana svetlana dmitri sergej sergei andrej alexej piotr jakub zofia kasia magda agnieszka katarzyna tomasz krzysztof marek pavel petr
  bram daan sem lotte sanne fleur tess thijs jesse stijn pieter joost jeroen maarten wouter femke anouk marieke`);
 const WORDY=set('per mark max bo liv sten storm stig rune gry dan ask bent sol hans line tom lasse can else rose sky floor may june kim finn ole kai kay till falk wolf thor mie tue ib ea joy toni frank franz karl ruth');
 const SUR=set(`müller mueller schmidt schmitt schmitz schneider fischer weber meyer meier maier mayer wagner becker schulz schulze hoffmann hofmann schäfer schaefer koch bauer richter wolf schröder schroeder neumann zimmermann braun krüger krueger hartmann werner krause lehmann köhler koehler herrmann hermann könig koenig walter kaiser fuchs peters möller moeller weiß lang scholz huber mayr vogel friedrich keller günther frank berger winkler roth beck lorenz baumann franke albrecht schuster simon ludwig böhm boehm kraus martin schumacher krämer kraemer vogt jäger jaeger otto sommerfeld groß seidel heinrich brandt haas schreiber graf schulte dietrich ziegler kuhn kühn pohl engelhardt sauer arnold wolff pfeiffer thomas voigt busch bergmann lindner kurz hahn petersen hansen jensen nielsen pedersen andersen christensen larsen sørensen soerensen rasmussen jørgensen joergensen madsen kristensen olsen thomsen christiansen poulsen johansen mortensen knudsen jakobsen jacobsen mikkelsen olesen frederiksen laursen henriksen lund eriksen holm kristiansen clausen simonsen svendsen andreasen iversen østergaard jeppesen vestergaard nissen lauridsen kjær jespersen mogensen nørgaard jepsen frandsen søndergaard jessen carlsen dahl christoffersen bertelsen bruun lassen bach friis kjeldsen gregersen smith jones brown johnson williams taylor wilson yilmaz yildiz kaya demir çelik celik şahin sahin öztürk oeztuerk nowak kowalski kowalska nguyen`);
 const NUMW=set('eins zwei drei vier fünf fuenf sechs sieben acht neun zehn elf zwölf zwoelf dreizehn vierzehn fünfzehn sechzehn siebzehn achtzehn neunzehn zwanzig to tre fire fem seks syv otte ni ti elleve tolv tretten fjorten femten seksten sytten atten nitten tyve');
 const UP=/^\p{Lu}[\p{L}'’-]*$/u,LOW=/^\p{Ll}[\p{L}'’-]+$/u,INI=/^\p{Lu}\.$/u,TITLE=/^\p{Lu}\p{Ll}+(?:[-'’]\p{L}+)*$/u,CAPS=/^\p{Lu}[\p{Lu}'’-]+$/u;
 const hard=x=>{const l=x.toLowerCase();return PLAIN.has(l)||(STOP.has(l)&&x===l)||/^u\d{1,2}$/.test(l)||/\d/.test(l)||GARM.test(l)};
 const soft=x=>{const l=x.toLowerCase();return SOFT.has(l)||STOP.has(l)};
 const first=x=>{const l=x.toLowerCase(),h=l.split('-')[0];if(!(FIRST.has(l)||(h.length>1&&h!==l&&FIRST.has(h))))return false;return x!==l||!(STOP.has(l)||PLAIN.has(l)||SOFT.has(l)||WORDY.has(l))};
 const sur=x=>SUR.has(x.toLowerCase());
 const bare=p=>p.split(/\s+/).filter(Boolean).every(x=>/^#?\d{1,4}[.,]?$/.test(x)||isSize(x.replace(/[.,]$/,''))||/^[-–—:·.]+$/.test(x));
 const row=s=>{s=s.replace(/\([^()]*\)|\[[^\[\]]*\]/g,' ');const i=s.lastIndexOf(':');if(i>=0){const a=s.slice(i+1);s=a.trim()&&bare(a)?s.slice(0,i).replace(/:/g,' ')+' '+a:a}/* "Anna: 7" is Anna with a number; "U12: 14 Kinder" is what follows the heading */s=s.replace(/^\s*(\d{1,3}[.)]|[-–•*])\s+/,'');
  const r={name:'',number:'',size:''},w=[];let num=false,any=false;
  for(let x of s.split(/[\s|]+/)){if(x.length>60)x=x.slice(0,60);x=x.replace(/^[„"'«»“”‚‘]+|[„"'«»“”‘!?]+$/g,'');if(!x||/^[-–—:·.]+$/.test(x))continue;any=true;if(LABEL.test(x))continue;const d=x.replace(/^#/,'').replace(/[.,]$/,'');
   if(/^\d{1,3}$/.test(d)){num=true;if(!r.number&&d.length<3)r.number=d;else if(!r.size&&isSize(d))r.size=d}else if(/^(19|20)\d\d$/.test(d)||/^\d{1,2}\.\d{1,2}\.(\d\d|\d{4})$/.test(d))num=true;
   else if(isSize(d)&&!INI.test(x)){num=true;if(!r.size)r.size=d.toUpperCase()}else if(ROLE.has(d.toLowerCase()))continue;else w.push(INI.test(x)?x:x.replace(/[.,]$/,''))}
  if(!any)return null;const core=w.filter(x=>!PART.test(x)),clean=core.filter(x=>!soft(x)),no={p:false,sure:false,...r};
  if(!w.length||w.length>4||w.join(' ').length>=34||!clean.length||ART.test(w[0])||core.some(hard))return no;
  const up=core.every(x=>INI.test(x)||UP.test(x)),low=core.every(x=>LOW.test(x)),known=core.some(x=>first(x)||sur(x));if(clean.every(x=>INI.test(x)))return no;
  const named=x=>first(x)||sur(x);
  if(!(up||low)&&!(core.some(first)&&core.every(x=>named(x)||UP.test(x)||INI.test(x))))return no; // capital and small letters mixed in one row ("Anna schmidt"): only names we know
  if(low&&!num&&!core.every(named))return no; // small-written words without a number: only names we know ("anna schmidt"), never "eher sportlich"
  if(core.length===1&&!known&&!num)return no; // one word alone: a name we know, or a number beside it
  r.name=w.join(' ').slice(0,40);const full=core.length>=2&&clean.length===core.length&&(up||num)&&!core.some(x=>BIZ.test(x));
  return{p:true,weak:core.length===1&&!num,full,sure:full&&(num||core.some(first)),...r}};
 const rowsOf=t=>{const o=[];for(const l of t.split('\n')){let last=null;for(const p of l.split(/[,;\t\/]| [-–—] | (?:und|og|and|&|\+) /i)){if(!p.trim())continue;if(last!==null&&bare(p)){o[last]+=' '+p;continue}last=o.push(p)-1}}return o.map(row).filter(Boolean)};
 const SEP=/([,;:\/|·•*+&!?\n]+)/;
 const words=t=>{const o=[];let brk='^';for(const part of t.replace(/\([^()]*\)|\[[^\[\]]*\]/g,' , ').split(SEP)){if(!part)continue;if(/^[,;:\/|·•*+&!?\n]/.test(part)){brk=part[0];continue}
   for(let x of part.split(' ')){if(!x)continue;if(x.length>60)x=x.slice(0,60);const dot=/[.)]$/.test(x);x=x.replace(/^[#„"'«»“”‚‘(\[]+/,'');let e=x.length;while(e>0&&'„"\'«»“”‘.)]'.includes(x[e-1]))e--;x=x.slice(0,e);if(!x||/^[-–—.]+$/.test(x)){if(x)brk='-';continue}
    const l=x.toLowerCase(),k={x,brk,dot,c:'O',soft:false};
    if(/^\d{1,2}$/.test(x)||NUMW.has(l)||isSize(x))k.c='N';else if(LABEL.test(x)||ROLE.has(l))k.c='L';else if(first(x))k.c='F';else if(PART.test(x))k.c='P';else if(hard(x))k.c='X';
    else if(TITLE.test(x)||CAPS.test(x)){k.c='C';k.soft=soft(x)}else if(LOW.test(x))k.c=soft(x)?'X':'w';
    o.push(k);brk=dot&&k.c!=='L'?'.':''}}return o};
 const scan=t=>{const T=words(t),n=T.length,rows=[],fd=new Set(),sd=new Set();let Fg=0,Fatt=0,Pn=0,stretch=0,run4=false,loneC=-1;
  for(const k of T)if(k.c==='C'&&!k.soft&&sur(k.x))sd.add(k.x.toLowerCase());
  const f0=T.findIndex(k=>k.c==='F'),pre=f0>0&&T[f0-1].c==='N';
  for(let i=0;i<n;){const k=T[i];if(!(k.c==='F'||(k.c==='C'&&!k.soft))){i++;continue}
   const isF=k.c==='F',name=[k.x];let j=i+1,len=1,unknown=1,more=false,number='',size='',hasN=false;
   const takeN=m=>{hasN=true;if(/^\d{1,2}$/.test(m.x)){if(!number&&!(m.dot&&pre))number=m.x}else if(isSize(m.x)&&!size)size=m.x.toUpperCase()};
   while(j<n&&!T[j].brk){const m=T[j];
    if(m.c==='P'&&T[j+1]&&!T[j+1].brk&&(T[j+1].c==='C'||T[j+1].c==='P')){if(name.length<5)name.push(m.x);j++;continue}
    if(m.c==='C'||(isF&&m.c==='w'&&(sur(m.x)||(k.x===k.x.toLowerCase()&&T[j+1]&&T[j+1].c==='N')))){if(name.length<5)name.push(m.x);more=true;len++;if(!m.soft)unknown++;j++;continue}
    break}
   if(isF&&pre){if(i>0&&T[i-1].c==='N')takeN(T[i-1])}
   else{let c=0;while(j<n&&c<3){const m=T[j];if(m.c==='L'&&!m.brk){j++;continue}if(m.c==='N'&&(!m.brk||m.brk===':'||T[j-1].c==='L')){takeN(m);c++;j++;continue}break}}
   if(isF){// "Schmidt, Anna 7": a family name alone, a comma, then the first name
    if(!more&&i>0&&loneC===i-1&&k.brk===','){name.push(T[loneC].x);more=true}
    Fg++;fd.add(k.x.toLowerCase());if(more||hasN)Fatt++;if(hasN)Pn++;rows.push({name:name.join(' ').slice(0,40),number,size})}
   else if(hasN){Pn++;rows.push({name:name.join(' ').slice(0,40),number,size})}
   else{if(unknown>=4)run4=true;if(len>=2)stretch++;if(len===1)loneC=i}
   i=j}
  let v='no';if(fd.size>=3)v=Fatt*2>Fg?'list':'maybe';else if(fd.size===2&&Fatt===Fg)v='maybe';
  if(v!=='list'){if(Pn>=5)v='list';else if(Pn>=3||sd.size>=3||run4||stretch>=3)v='maybe'}
  return{v,rows}};
 const kind=t=>{t=String(t??'');if(t.length>20000)t=t.slice(0,20000);t=t.normalize('NFC').replace(/\r/g,'').replace(/[^\S\n]+/g,' ').replace(/(\p{Lu})\.(?=\p{Lu}\p{Ll})/gu,'$1. ');
  const r=rowsOf(t),p=r.filter(x=>x.p),s=p.filter(x=>x.sure),out=a=>a.map(x=>({name:x.name,number:x.number,size:x.size})).slice(0,200);
  if(s.length>=3&&s.length>=r.length*.6)return{kind:'list',rows:out(p)};
  const k=scan(t),f=p.filter(x=>x.full);if(k.v==='list')return{kind:'list',rows:out(f.length>=3&&f.length>=r.length*.6?p:k.rows)};
  if(p.filter(x=>!x.weak).length>=2||p.length>=3||k.v==='maybe'){const rows=out(p.length>=k.rows.length?p:k.rows);return{kind:'maybe',rows:rows.length>=2?rows:[]}}
  return{kind:'no',rows:[]}};
 const isList=t=>{const k=kind(t);return k.kind==='list'?k.rows:null};
 const hasFirst=t=>String(t??'').slice(0,2000).normalize('NFC').split(/[^\p{L}-]+/u).some(w=>w.length>1&&first(w));
 return{isSize,parse,isList,kind,hasFirst};
})();
