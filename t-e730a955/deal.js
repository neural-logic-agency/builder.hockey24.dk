const Deal=(()=>{
 const sizeOf=(pieces,r,id)=>{const o=r.sizes?.[id];if(o!=null)return o;const same=pieces.filter(x=>group(x.id)===group(id));if(same.some(x=>r.sizes?.[x.id]&&r.sizes[x.id]!=='-'))return'-';if(r.piece&&same.some(x=>x.id===r.piece))return r.piece===id?(r.size||''):'-';return same[0]?.id===id?(r.size||''):'-'};
 const count=(d,players,p)=>p.qty??(players.length?players.filter(r=>sizeOf(d.pieces,r,p.id)!=='-').length:(d.said|0));
 const check=(d,x)=>{if(x.what!=='crest'&&x.what!=='sponsor')return{};const a=x.what==='crest'?d.logos?.[d.crest]:d.logos?.[x.value];if(!a)return{};return{spot:x.spot,size:['s','m','l'].includes(x.size)?x.size:'m',...(a.vec?{vec:true}:a.ow>0&&a.oh>0?{px:[a.ow,a.oh]}:{}),...(/^[a-f0-9]{64}$/.test(a.orig||'')?{orig:a.orig}:{})}};
 const order=(d,players)=>({club:d.club,font:d.font,pieces:d.pieces.slice(0,8).map(p=>{const n=count(d,players,p),sizes={};if(players.length&&p.qty==null)for(const r of players){const z=sizeOf(d.pieces,r,p.id),k=Shelf.family(z)?Shelf.norm(z):'?';if(z&&z!=='-')sizes[k]=(sizes[k]||0)+1}
  return{id:p.id,color:p.color,prints:p.prints.slice(0,14).map(x=>({what:x.what,...check(d,x)})),sizes,open:Math.max(0,n-Object.values(sizes).reduce((a,b)=>a+b,0))}})});
 const sides=id=>GARMENTS[id].sleeve?['front','back','right','left']:['front','back'];
 /** a brought picture that has no name (a phone's IMG_1234.png, a photo, a file name that starts with a digit, or a picture that is not there)
  *  is never called by its key ("up" and digits). The nameless ones are counted over the WHOLE design, in the order their keys first appear in
  *  the garments and their prints (the order Deal.logos walks): {key: 1, key: 2, …}. The list of prints says "Logo 1" (rows gives the number,
  *  what.sponsor puts "Logo " before it) and the rights tick box says „Logo 1“ (Deal.logos), the same number for the same picture. */
 const unnamed=d=>{const o={};let n=0;for(const p of d?.pieces||[])for(const x of p?.prints||[]){const k=String(x?.value||'');if(x?.what==='sponsor'&&/^up\d{1,9}$/.test(k)&&!o[k]&&!(d.logos?.[k]?.name||d.names?.[k]))o[k]=++n}return o};
 const rows=(d,p)=>{const u=unnamed(d);return p.prints.map(x=>{const m=Measure.cm(p.id,p.color,x.spot,x.size||'m');return{what:x.what,text:x.what==='text'?String(x.value||''):x.what==='sponsor'?String(d.logos?.[x.value]?.name||d.names?.[x.value]||u[x.value]||x.value||''):'',spot:x.spot,side:GARMENTS[p.id].spots[x.spot]?.v||'front',cm:m?{w:m.w,h:m.h}:null,see:x.see||'',ink:x.ink||null,arc:!!x.arc,ok:Measure.ok(p.id,x.spot)}})};
 const list=(d,players)=>players.map((r,i)=>({n:i+1,number:String(r.number||''),sizes:Object.fromEntries(d.pieces.map(p=>[p.id,sizeOf(d.pieces,r,p.id)||'']))}));
 const kr=n=>n.toLocaleString('da-DK',{minimumFractionDigits:n%1?2:0,maximumFractionDigits:2})+' kr';
 const day=(iso,lang)=>new Date(iso+'T12:00:00Z').toLocaleDateString(lang==='de'?'de-DE':'da-DK',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'});
 return{sizeOf,count,order,sides,rows,list,kr,day,unnamed};
})();
const DealText={
 de:{
  title:'Angebot',version:v=>`Fassung ${v}`,forClub:c=>`für ${c}`,until:d=>`Gültig bis ${d}. So lange halten wir diese Preise.`,
  waiting:'Dieses Angebot wartet noch auf die Freigabe durch Hockey24. Erst danach gilt es, und erst dann könnt ihr es weitergeben.',
  endedChanged:'Das Design wurde seither geändert. Dieses Angebot gilt nicht mehr.',endedDate:'Die Frist dieses Angebots ist abgelaufen.',endedOld:'Dieses Angebot hat länger als sieben Tage auf unsere Freigabe gewartet und gilt deshalb nicht mehr. Erstellt es bitte neu.',endedPrice:'Seit dieses Angebot erstellt wurde, haben sich bei uns Preise, Lagerbestand oder Bedingungen geändert. Es gilt deshalb nicht mehr. Erstellt es bitte neu, dann rechnen wir mit dem Stand von heute.',noDraw:'Euer Browser konnte die Bilder für das Angebot nicht zeichnen, und ohne Bilder erstellen wir kein Angebot. Versucht es bitte noch einmal oder in einem anderen Browser.',
  draft:'Entwurf',draftNote:'Entwurf: Die Sätze zu Rückgabe, Datenschutz und Kindernamen sind noch nicht endgültig.',
  what:{crest:'Vereinswappen',sponsor:n=>`Logo ${n}`.trim(),text:t=>`Schriftzug „${t}“`,name:'Spielername',number:'Rückennummer',initials:'Initialen'},
  arc:'im Bogen',cm:(w,h)=>`bis ca. ${w} × ${h} cm`,unconfirmed:'Platz und Maß von der Druckerei noch nicht bestätigt',
  see:{original:'in den Farben des Logos',white:'Weiß',black:'Schwarz',red:'Rot',yellow:'Gelb',navy:'Marineblau',royal:'Königsblau',green:'Grün'},code:c=>`nach Farbcode ${c}`,
  side:{front:'Vorne',back:'Hinten',right:'Rechter Ärmel',left:'Linker Ärmel'},
  pieces:n=>n===1?'1 Stück':`${n} Stück`,each:'je Stück',sizes:'Größen',noSizes:'Größen noch offen',garment:'Kleidung ohne Druck',printOpen:'Preis folgt von der Druckerei',
  sub:'Zwischensumme',disc:p=>`Vereinsrabatt ${p} %`,total:'Gesamt',perPerson:'pro Stück im Schnitt',
  listH:'Spielerliste (Listennummern, keine Namen)',listNo:'Nr.',listBack:'Rückennummer',
  termsH:'Was dazu gilt',
  terms:o=>[`Alle Preise in dänischen Kronen, einschließlich ${o.vat} % dänischer Mehrwertsteuer.`,
   o.freight==null?'Versand: steht noch nicht fest und wird genannt, bevor ihr Ja sagt.':`Versand: ${Deal.kr(o.freight)}.`,
   o.setup==null?'Einrichtungskosten je Logo: folgen von der Druckerei.':`Einrichtung je Logo, einmalig: ${Deal.kr(o.setup)}.`,
   o.pay_first?'Zahlung: Bei der ersten Bestellung eines Vereins wird bezahlt, bevor der Druck beginnt.':'Zahlung: wie mit Hockey24 vereinbart.',
   o.weeks?`Lieferzeit: ${o.weeks[0]} bis ${o.weeks[1]} Wochen nach eurem Ja.`:'Lieferzeit: folgt von der Druckerei.',
   'Bedruckte Teile mit Namen fertigen wir eigens für euch an. Sie können nicht zurückgegeben werden.',
   'Farben sehen auf jedem Bildschirm etwas anders aus. Gedruckt wird nach dem Farbcode, nicht nach dem Bild.',
   'In diesem Angebot stehen Listennummern, keine Namen von Spielerinnen und Spielern.'],
  picsH:'So sieht es aus',noPics:'Zu diesem Angebot wurden keine Bilder gespeichert. Die Drucke stehen unten in Worten.',
  issueH:'Für ein Angebot mit Nummer fehlt noch:',
  margin:'Für dieses Design kann Hockey24 im Moment noch kein verbindliches Angebot ausstellen. Gestalten könnt ihr weiter, und meldet euch gern bei uns.',
  openH:'Bevor bestellt werden kann, ist noch offen:',
  open:{country:'Bestellungen aus Deutschland sind noch nicht möglich. Gestalten und das Angebot ansehen könnt ihr schon.',wording:'Die Sätze zu Rückgabe, Datenschutz und Kindernamen sind noch ein Entwurf.',release:'Hockey24 hat dieses Angebot noch nicht freigegeben.',soldout:x=>`Gerade ausverkauft: ${x}.`,font:'Die Schrift ist noch ein Platzhalter, bis die Druckerei ihre Schriften genannt hat.',logo:'Ein Logo ist für die gewählte Größe zu klein. Dafür braucht es eine bessere Datei.'},
  make:'Angebot mit Nummer erstellen',making:'Das Angebot wird erstellt …',pdf:'PDF für den Vorstand',pdfFail:'Das PDF konnte gerade nicht geholt werden. Versucht es bitte noch einmal.',
  noLink:'Dafür braucht ihr euren persönlichen Link.',
  shareH:'Andere aus dem Verein einladen',shareS:'Jeder Link ist ein eigener Schlüssel. Kopiert ihn und schickt ihn selbst weiter; wir verschicken nichts. Ihr könnt jeden Link wieder zurückziehen.',
  look:'Link zum Ansehen',change:'Link zum Ändern',kind:{look:'ansehen',change:'ändern',approve:'freigeben'},copy:'Kopieren',copied:'Kopiert',withdraw:'Zurückziehen',withdrawn:'zurückgezogen',people:n=>n===1?'1 Person':`${n} Personen`,onlyOwner:'Einladen kann nur, wer das Design angelegt hat.',
  stale:'Jemand anderes hat das Design inzwischen gespeichert. Eure letzte Änderung wurde nicht übernommen, damit nichts überschrieben wird.',reload:'Neueste Fassung laden',
  lookOnly:'Ihr seht dieses Design nur an. Ändern kann es, wer einen Link zum Ändern hat.',gone:'Dieser Link gilt nicht mehr.',away:'Wir konnten diesen Link gerade nicht öffnen, weil unser Server nicht geantwortet hat. Am Link selbst hat sich dadurch nichts geändert. Ladet die Seite bitte gleich noch einmal.',/* away: our server could not be asked (fifth review, 29 Dec); before, the page said "gilt nicht mehr" */
  saved:v=>`Gespeichert, Fassung ${v}`,saving:'Wird gespeichert …',offline:'Das Design konnte gerade nicht gespeichert werden. Wir versuchen es gleich noch einmal.',
  noneYet:'Zu dieser Fassung gibt es noch kein Angebot mit Nummer.',lookNone:'Zu diesem Design gibt es noch kein freigegebenes Angebot.',
  shared:c=>`Ihr arbeitet am Design von ${c} mit. Was ihr ändert, sehen die anderen.`,leave:'Zurück zu meinem eigenen Design',
  once:'Der Link wird nur jetzt gezeigt. Kopiert ihn gleich.',noShares:'Noch kein Link.',prints:'Drucke',noPrints:'ohne Druck',heldAt:d=>`erstellt am ${d}`,
  adm:{h:'Angebote und Regeln',wait:'Warten auf Freigabe',none:'Kein Angebot wartet.',release:'Freigeben',released:'freigegeben',relOld:'Dieses Angebot wartet seit mehr als 7 Tagen. Es wird nicht mehr freigegeben; der Verein erstellt es neu.',relChanged:'Seit dieses Angebot erstellt wurde, haben sich Preis, Rabatt oder Bedingungen geändert. Es wird nicht freigegeben; der Verein erstellt es neu.',relShop:'Der Shop lässt sich gerade nicht lesen, deshalb ist nichts freigegeben. Das Angebot wartet weiter. Bitte in ein paar Minuten noch einmal freigeben.',rules:'Regeln (alle stehen auf der geschlossenen Seite, bis Hockey24 sie ändert)',pay:'Neuer Verein zahlt vor dem Druck',rel:'Jedes Angebot braucht die Freigabe durch Hockey24',margin:'Mindestmarge in Prozent (leer: es wird kein Angebot ausgestellt)',countries:'Bestellen dürfen Vereine aus',wording:'Die Sätze zu Rückgabe, Datenschutz und Kindernamen sind endgültig',saved:'Gespeichert.'}
 },
 da:{
  title:'Tilbud',version:v=>`version ${v}`,forClub:c=>`til ${c}`,until:d=>`Gælder til og med ${d}. Så længe holder vi priserne.`,
  waiting:'Tilbuddet venter på, at Hockey24 frigiver det. Først derefter gælder det, og først da kan I sende det videre.',
  endedChanged:'Designet er ændret siden. Tilbuddet gælder ikke længere.',endedDate:'Tilbuddets frist er udløbet.',endedOld:'Tilbuddet har ventet mere end syv dage på vores godkendelse og gælder derfor ikke længere. Lav det igen.',endedPrice:'Siden tilbuddet blev lavet, har priser, lager eller vilkår ændret sig hos os. Derfor gælder det ikke længere. Lav det igen, så regner vi med tallene fra i dag.',noDraw:'Jeres browser kunne ikke tegne billederne til tilbuddet, og uden billeder laver vi ikke et tilbud. Prøv igen, eller prøv i en anden browser.',
  draft:'Udkast',draftNote:'Udkast: Teksterne om returnering, persondata og børns navne er ikke endelige endnu.',
  what:{crest:'Klubmærke',sponsor:n=>`Logo ${n}`.trim(),text:t=>`Tekst „${t}“`,name:'Spillernavn',number:'Rygnummer',initials:'Initialer'},
  arc:'i bue',cm:(w,h)=>`op til ca. ${w} × ${h} cm`,unconfirmed:'plads og mål er ikke bekræftet af trykkeriet endnu',
  see:{original:'i logoets egne farver',white:'hvid',black:'sort',red:'rød',yellow:'gul',navy:'marineblå',royal:'kongeblå',green:'grøn'},code:c=>`efter farvekode ${c}`,
  side:{front:'Forfra',back:'Bagfra',right:'Højre ærme',left:'Venstre ærme'},
  pieces:n=>`${n} stk.`,each:'pr. stk.',sizes:'Størrelser',noSizes:'størrelser mangler endnu',garment:'Tøj uden tryk',printOpen:'pris følger fra trykkeriet',
  sub:'Subtotal',disc:p=>`Klubrabat ${p} %`,total:'I alt',perPerson:'pr. stk. i snit',
  listH:'Spillerliste (listenumre, ingen navne)',listNo:'Nr.',listBack:'Rygnummer',
  termsH:'Det gælder for tilbuddet',
  terms:o=>[`Alle priser er i danske kroner og inklusive ${o.vat} % moms.`,
   o.freight==null?'Fragt: er ikke fastlagt endnu og bliver oplyst, før I siger ja.':`Fragt: ${Deal.kr(o.freight)}.`,
   o.setup==null?'Opstartspris pr. logo: følger fra trykkeriet.':`Opstart pr. logo, én gang: ${Deal.kr(o.setup)}.`,
   o.pay_first?'Betaling: Ved en klubs første ordre betales der, før trykningen går i gang.':'Betaling: som aftalt med Hockey24.',
   o.weeks?`Leveringstid: ${o.weeks[0]} til ${o.weeks[1]} uger, efter at I har sagt ja.`:'Leveringstid: følger fra trykkeriet.',
   'Tøj med påtrykt navn bliver lavet særligt til jer og kan ikke returneres.',
   'Farver ser lidt forskellige ud fra skærm til skærm. Der trykkes efter farvekoden, ikke efter billedet.',
   'I tilbuddet står der listenumre, ikke spillernes navne.'],
  picsH:'Sådan ser det ud',noPics:'Der er ikke gemt billeder til dette tilbud. Trykkene står beskrevet nedenfor.',
  issueH:'Før vi kan give et tilbud med nummer, mangler der:',
  margin:'Til dette design kan Hockey24 endnu ikke give et bindende tilbud. I kan tegne videre, og I er velkomne til at skrive til os.',
  openH:'Før der kan bestilles, mangler der stadig:',
  open:{country:'Der kan endnu ikke bestilles fra Tyskland. I kan allerede tegne og se tilbuddet.',wording:'Teksterne om returnering, persondata og børns navne er stadig et udkast.',release:'Hockey24 har ikke frigivet tilbuddet endnu.',soldout:x=>`Udsolgt lige nu: ${x}.`,font:'Skrifttypen er en pladsholder, indtil trykkeriet har oplyst sine skrifttyper.',logo:'Et logo er for lille til den valgte størrelse. Der skal bruges en bedre fil.'},
  make:'Lav tilbud med nummer',making:'Tilbuddet bliver lavet …',pdf:'PDF til bestyrelsen',pdfFail:'PDF\'en kunne ikke hentes lige nu. Prøv igen om lidt.',
  noLink:'Det kræver jeres personlige link.',
  shareH:'Invitér andre fra klubben',shareS:'Hvert link er sin egen nøgle. Kopiér det, og send det selv videre; vi sender ikke noget. I kan trække hvert link tilbage igen.',
  look:'Link til at se',change:'Link til at ændre',kind:{look:'se',change:'ændre',approve:'godkende'},copy:'Kopiér',copied:'Kopieret',withdraw:'Træk tilbage',withdrawn:'trukket tilbage',people:n=>n===1?'1 person':`${n} personer`,onlyOwner:'Kun den, der har oprettet designet, kan invitere.',
  stale:'En anden har gemt designet i mellemtiden. Jeres seneste ændring er ikke gemt, så intet bliver overskrevet.',reload:'Hent nyeste version',
  lookOnly:'I kan se designet, men ikke ændre det. Det kan de, der har et link til at ændre.',gone:'Linket gælder ikke længere.',away:'Vi kunne ikke åbne linket lige nu, fordi vores server ikke svarede. Det har ikke ændret noget ved selve linket. Prøv at indlæse siden igen om lidt.',
  saved:v=>`Gemt, version ${v}`,saving:'Gemmer …',offline:'Designet kunne ikke gemmes lige nu. Vi prøver igen om lidt.',
  noneYet:'Der er endnu ikke lavet et tilbud med nummer på denne version.',lookNone:'Der er endnu ikke frigivet et tilbud på dette design.',
  shared:c=>`I arbejder med på designet fra ${c}. Det, I ændrer, kan de andre se.`,leave:'Tilbage til mit eget design',
  once:'Linket vises kun nu. Kopiér det med det samme.',noShares:'Ingen links endnu.',prints:'Tryk',noPrints:'uden tryk',heldAt:d=>`lavet den ${d}`,
  adm:{h:'Tilbud og regler',wait:'Venter på frigivelse',none:'Ingen tilbud venter.',release:'Frigiv',released:'frigivet',relOld:'Tilbuddet har ventet i mere end 7 dage. Det bliver ikke længere frigivet; klubben laver det igen.',relChanged:'Siden tilbuddet blev lavet, har pris, rabat eller vilkår ændret sig. Det bliver ikke frigivet; klubben laver det igen.',relShop:'Shoppen kan ikke læses lige nu, så intet er frigivet. Tilbuddet venter stadig. Prøv at frigive det igen om et par minutter.',rules:'Regler (alle står på den lukkede side, indtil Hockey24 ændrer dem)',pay:'Ny klub betaler før trykning',rel:'Hvert tilbud skal frigives af Hockey24',margin:'Mindste avance i procent (tom: der gives intet tilbud)',countries:'Der må bestilles af klubber fra',wording:'Teksterne om returnering, persondata og børns navne er endelige',saved:'Gemt.'}
 }
};

Deal.faults=(d,players)=>{const o={sizes:[],names:[],numbers:[],double:[]},add=(k,n)=>{if(!o[k].includes(n))o[k].push(n)};
 for(const p of d.pieces){if(p.qty!=null)continue;const need=w=>p.prints.some(x=>w.includes(x.what)),seen={};
  players.forEach((r,i)=>{const z=Deal.sizeOf(d.pieces,r,p.id);if(z==='-')return;if(!z||!Shelf.family(z))add('sizes',i+1);
   if(need(['name','initials'])&&!String(r.name||'').trim())add('names',i+1);
   if(need(['number'])){const n=String(r.number||'').trim();if(!n)add('numbers',i+1);else(seen[n]=seen[n]||[]).push(i+1)}});
  for(const v of Object.values(seen))if(v.length>1)v.forEach(n=>add('double',n))}
 for(const k in o)o[k].sort((a,b)=>a-b);return o};
Deal.logos=d=>{const o=[],u=Deal.unnamed(d),has=k=>o.some(x=>x.key===k);for(const p of d.pieces)for(const x of p.prints){if(x.what==='crest'&&!has('crest'))o.push({key:'crest',name:''});if(x.what==='sponsor'&&x.value&&!has(x.value))o.push({key:String(x.value),name:String(d.logos?.[x.value]?.name||d.names?.[x.value]||(u[x.value]?'Logo '+u[x.value]:x.value))})}return o};
Deal.when=(iso,lang)=>new Date(iso).toLocaleString(lang==='de'?'de-DE':'da-DK',{day:'numeric',month:'long',year:'numeric',hour:'2-digit',minute:'2-digit',timeZone:'Europe/Copenhagen'});
Object.assign(DealText.de.open,{sizes:'In der Spielerliste fehlen noch Größen.',names:'In der Spielerliste fehlt ein Name, der gedruckt werden soll.',numbers:'In der Spielerliste fehlt eine Rückennummer.',double:'Eine Rückennummer ist doppelt vergeben.',place:'Die Druckerei hat Platz und Maß der Drucke noch nicht bestätigt.',file:'Zu einem Logo fehlt die Originaldatei. Ohne sie kann es nicht gedruckt werden.'});
Object.assign(DealText.da.open,{sizes:'Der mangler stadig størrelser på spillerlisten.',names:'Der mangler et navn på spillerlisten, som skal trykkes.',numbers:'Der mangler et rygnummer på spillerlisten.',double:'Et rygnummer er brugt to gange.',place:'Trykkeriet har endnu ikke bekræftet trykkenes plads og mål.',file:'Der mangler originalfilen til et logo. Uden den kan det ikke trykkes.'});
DealText.de.approve='Link zum Ja';DealText.da.approve='Link til ja';
DealText.de.yes={
 h:'Das Ja des Vereins',askS:'Ja sagen kann nur, wer für euren Verein bestellen darf. Tragt die Mailadresse dieser Person ein: Hockey24 gibt ihr einen Link weiter, der nur einmal gilt.',
 askMail:'Mailadresse der Person, die bestellen darf',ask:'Um das Ja bitten',askBad:'Das ist keine Mailadresse.',askMany:'Für dieses Angebot wurde schon mehrmals um das Ja gebeten. Meldet euch bitte bei Hockey24.',
 asked:'Danke. Darf diese Person für euren Verein bestellen, gibt Hockey24 den Link zum Ja an sie weiter. Wenn nicht, klärt Hockey24 zuerst, wer für euch bestellen darf, und meldet sich bei euch.',
 askedBare:'Danke. Darf diese Person für euren Verein bestellen, gibt Hockey24 den Link zum Ja an sie weiter. Wenn nicht, klärt Hockey24 zuerst, wer für euch bestellen darf. Von euch selbst hat Hockey24 keine Mailadresse und kann sich deshalb nicht bei euch melden: Kommt bei der Person kein Link an, meldet euch bitte bei Hockey24.',
 press:'Die Person, die bestellen darf, um das Ja bitten',pressed:'Ja sagen kann nur, wer für den Verein bestellen darf. Hockey24 gibt eure Bitte an diese Person weiter.',pressNone:'Bisher wurde niemand um das Ja gebeten. Das kann, wer das Design angelegt hat.',
 used:'Dieser Link wurde schon benutzt. Er gilt nur einmal, und nur für die Person, für die er ausgestellt wurde.',
 entry:{full:'Im Moment können wir niemanden neu in den Builder lassen, alle Plätze sind vergeben. Am Link liegt es nicht, und er ist auch nicht verbraucht. Versucht es bitte später noch einmal oder meldet euch bei Hockey24.',
  withdrawn:'Dieser Link wurde zurückgezogen oder durch einen neueren ersetzt. Er öffnet nichts mehr.',
  ended:'Das Angebot, zu dem dieser Link gehört, gilt nicht mehr. Zu einem neuen Angebot gehört ein neuer Link.',
  date:'Die Frist des Angebots, zu dem dieser Link gehört, ist abgelaufen. Zu einem neuen Angebot gehört ein neuer Link.',
  done:'Zu dem Angebot, zu dem dieser Link gehört, wurde schon Ja gesagt. Der Link wird nicht mehr gebraucht.',
  expired:'Dieser Link ist abgelaufen. Wer das Design angelegt hat, kann noch einmal um das Ja bitten, dann gibt es einen neuen Link.'},
 forYou:(n,c)=>`${n}, das ist das Angebot für ${c}. Mit dem Ja wird daraus die Bestellung des Vereins.`,
 whyH:'Noch kann niemand Ja sagen:',
 why:{none:'Zu diesem Design gibt es kein Angebot.',done:'Zu diesem Angebot wurde schon Ja gesagt.',release:'Hockey24 hat das Angebot noch nicht freigegeben.',ended:'Das Angebot gilt nicht mehr: Das Design wurde geändert oder die Frist ist abgelaufen. Es braucht ein neues Angebot.',
  price:'Seit dem Angebot hat sich ein Preis geändert. Es braucht ein neues Angebot.',terms:'Seit dem Angebot haben sich die Bedingungen geändert. Es braucht ein neues Angebot.',
  shop:'Der Shop ist gerade nicht erreichbar. Ohne aktuelle Preise und Bestände kann niemand bestellen.',empty:'Im Design ist noch kein Teil.',gone:'Ein Teil gibt es im Shop nicht mehr.',color:'Eine Farbe gibt es im Shop nicht mehr.',size:'Eine Größe aus der Liste gibt es bei diesem Teil nicht.',
  sizes:'In der Spielerliste fehlen noch Größen.',names:'In der Spielerliste fehlt ein Name, der gedruckt werden soll.',numbers:'In der Spielerliste fehlt eine Rückennummer.',double:'Eine Rückennummer ist doppelt vergeben.',
  print:'Die Preise für den Druck fehlen noch. Sie kommen von der Druckerei.',margin:'Für dieses Design kann Hockey24 noch kein verbindliches Angebot ausstellen.',soldout:'Eine Größe ist gerade ausverkauft.',
  font:'Die Schrift ist noch ein Platzhalter, bis die Druckerei ihre Schriften genannt hat.',logo:'Ein Logo ist für die gewählte Größe zu klein. Dafür braucht es eine bessere Datei.',file:'Zu einem Logo fehlt die Originaldatei. Ohne sie kann es nicht gedruckt werden.',
  place:'Die Druckerei hat Platz und Maß der Drucke noch nicht bestätigt.',country:'Bestellungen aus Deutschland sind noch nicht möglich.',wording:'Die Sätze zu Rückgabe, Datenschutz und Kindernamen sind noch ein Entwurf.',
  check:'Hockey24 sieht sich dieses Design noch einmal an, bevor es bestellt werden kann. Wir melden uns.',rights:'Bestätigt bitte für jedes Logo, dass der Verein es verwenden darf.',
  pictures:'Zu diesem Angebot gibt es keine Bilder des Designs. Ohne sie kann niemand Ja sagen. Meldet euch bitte bei Hockey24.'},
 rightsH:'Rechte an den Logos',rightsS:'Bestätigt bitte für jedes Logo einzeln, dass der Verein es auf seine Kleidung drucken darf.',right:n=>`Der Verein darf „${n}“ auf seine Kleidung drucken.`,crest:'das Vereinswappen',
 iam:(n,c)=>`Ich bin ${n} und darf für ${c} bestellen.`,go:'Ja, verbindlich bestellen',going:'Einen Moment …',fail:'Das hat gerade nicht geklappt. Versucht es bitte noch einmal.',
 binds:'Mit dem Ja stehen Design, Stückpreise und Rabatt fest. Die Spielerliste könnt ihr danach noch bis zum genannten Zeitpunkt ändern.',
 done:(n,d)=>`${n} hat am ${d} Ja gesagt. Damit ist bestellt.`,closes:d=>`Die Spielerliste kann noch bis ${d} Uhr geändert werden. Danach steht sie fest, und Hockey24 gibt die Bestellung weiter.`,closed:d=>`Die Spielerliste ist seit ${d} Uhr geschlossen.`,
 frozen:'Das Design steht fest. Wer es jetzt ändert, legt eine neue Fassung an, und die braucht ein neues Angebot und ein neues Ja.',
 addH:'Nachträge zur Spielerliste',add:(n,d)=>`Nachtrag ${n} vom ${d} Uhr`,addNone:'Bisher kein Nachtrag.',newTotal:t=>`neue Gesamtsumme ${t}`,listSave:'Geänderte Spielerliste als Nachtrag übernehmen',same:'Die Liste ist dieselbe wie zuletzt.',
 listDue:'Die geänderte Spielerliste ist noch nicht übernommen. Übernehmt sie unten mit „Geänderte Spielerliste als Nachtrag übernehmen“.',listDueHere:'Die geänderte Spielerliste ist noch nicht übernommen. Übernehmt sie unter „Zum Angebot“ mit „Geänderte Spielerliste als Nachtrag übernehmen“.',/* listDueHere: the same hint where the list is edited; the button stands in the proposal, which the studio opens with "Zum Angebot" */listShut:'Die Spielerliste ist geschlossen. Diese Änderung ist nicht übernommen.',
 chg:{plus:(n,z,g)=>`${n} × ${z} mehr (${g})`,minus:(n,z,g)=>`${n} × ${z} weniger (${g})`,names:n=>n===1?'1 Name geändert':`${n} Namen geändert`,numbers:n=>n===1?'1 Rückennummer geändert':`${n} Rückennummern geändert`},
 back:'Zurück zu meinem Design',pics:'So sieht es aus',askedBy:'Für diese Fassung wurde um das Ja gebeten. Hockey24 gibt den Link an die Person weiter, die für euch bestellen darf.',
 need:{fresh:'Neue Fassung mit dieser Liste anlegen',more:(a,b)=>`Mit dieser Liste kostet die Bestellung ${b} statt ${a}. Mehr Geld braucht ein neues Ja.`,step:'Mit dieser Liste gilt ein anderer Rabatt. Das braucht ein neues Ja.',soldout:x=>`Inzwischen ausverkauft: ${x}. Das braucht ein neues Ja.`,list:'Die Liste ist so noch nicht vollständig:',closed:'Die Liste ist geschlossen. Für Änderungen meldet euch bitte bei Hockey24.',stale:'Jemand anderes hat die Liste inzwischen geändert. Ladet die Seite neu.',size:'Eine Größe aus der Liste gibt es bei diesem Teil nicht.',empty:'Mit dieser Liste bekommt niemand mehr etwas. Das ist kein Nachtrag, dafür braucht es ein neues Ja.'},
 mail:{approve:{s:(c,v)=>`Angebot für ${c}, Fassung ${v}: Bitte um euer Ja`,b:(n,c,v,until,link)=>`Hallo ${n},\n\nfür ${c} liegt ein Angebot von Hockey24 vor (Fassung ${v}, gültig bis ${until}). Ihr dürft für den Verein bestellen, deshalb geht dieser Link nur an euch:\n\n${link}\n\nDer Link gilt einmal. Dort seht ihr Design, Preise und Bedingungen und könnt Ja sagen. Gebt ihn bitte nicht weiter.\n\nViele Grüße\nHockey24`},
  press:{s:c=>`${c}: Jemand aus dem Verein bittet um euer Ja`,b:(n,c,v)=>`Hallo ${n},\n\njemand aus ${c} möchte das Angebot in Fassung ${v} bestellen und hat um euer Ja gebeten. Den Link dazu habt ihr schon von uns bekommen.\n\nViele Grüße\nHockey24`},
  closed:{s:(c,v)=>`${c}: Die Spielerliste zu Fassung ${v} ist geschlossen`,b:(n,c,v,total,rows)=>`Hallo ${n},\n\ndie Spielerliste für die Bestellung von ${c} (Fassung ${v}) ist jetzt geschlossen. So geht sie in den Druck:\n\n${rows}\n\nGesamtsumme: ${total}\n\nViele Grüße\nHockey24`}},
 adm:{h:'Das Ja: wer bestellen darf, was zu prüfen ist, was hinausginge',who:'Wer für einen Verein bestellen darf',whoNone:'Noch niemand eingetragen.',club:'Verein (Schlüssel)',name:'Name',email:'Mailadresse',add:'Eintragen',remove:'Entfernen',
  cases:'Von einem Menschen zu prüfen',casesNone:'Nichts zu prüfen.',kind:{club:'Verein, den wir nicht führen',nobody:'Für diesen Verein darf noch niemand bestellen',address:'Adresse steht nicht auf der Liste',crest:'Wappen eines anderen Vereins',word:'Wort, das ein Mensch ansehen soll'},clear:'In Ordnung',refuse:'Ablehnen',
  out:'Postausgang (nichts davon wurde verschickt)',outNone:'Leer.',notSent:'nicht verschickt',yeses:'Bestellungen mit Ja',yesNone:'Noch kein Ja.',/* fifth review, note 1: an order whose list is due and could not be closed (server/yes.ts, Stuck) is named here */stuckH:'Spielerlisten, die sich nicht schließen ließen',stuckSay:'Diese Listen sind fällig, ließen sich aber nicht schließen. Gespeichert wurde dabei nichts, und im Postausgang liegt keine Mail dazu. Bei jedem Öffnen dieser Seite versuchen wir es wieder.',stuckDue:d=>`fällig seit ${d} Uhr`,stuckRow:'Liste fällig, aber noch nicht geschlossen',stuckWhy:{garment:w=>`Ein Kleidungsstück der Bestellung führen wir nicht mehr (${w})`,list:()=>'Die Mail mit der geschlossenen Liste ließ sich nicht schreiben',write:()=>'Die Datenbank hat den Eintrag nicht angenommen',busy:()=>'Währenddessen kamen immer wieder Nachträge dazu',fail:()=>'Unser Server konnte die Bestellung gerade nicht lesen'},bad:'Das ging nicht. Stimmen Verein, Name und Adresse?'}
};
DealText.da.yes={
 h:'Klubbens ja',askS:'Kun den, der må bestille for jeres klub, kan sige ja. Skriv personens mailadresse her, så giver Hockey24 vedkommende et link, der kun kan bruges én gang.',
 askMail:'Mailadresse på den, der må bestille',ask:'Bed om et ja',askBad:'Det er ikke en mailadresse.',askMany:'Der er allerede bedt om et ja flere gange for dette tilbud. Skriv til Hockey24.',
 asked:'Tak. Hvis personen må bestille for jeres klub, giver Hockey24 linket til ja videre til vedkommende. Ellers finder Hockey24 først ud af, hvem der må bestille for jer, og vender tilbage.',
 askedBare:'Tak. Hvis personen må bestille for jeres klub, giver Hockey24 linket til ja videre til vedkommende. Ellers finder Hockey24 først ud af, hvem der må bestille for jer. Hockey24 har ikke jeres egen mailadresse og kan derfor ikke vende tilbage til jer. Får personen ikke noget link, så skriv til Hockey24.',
 press:'Bed den, der må bestille, om et ja',pressed:'Kun den, der må bestille for klubben, kan sige ja. Hockey24 giver jeres ønske videre til vedkommende.',pressNone:'Der er endnu ikke bedt nogen om et ja. Det kan den, der har oprettet designet.',
 used:'Linket er allerede brugt. Det gælder kun én gang og kun for den, det er lavet til.',
 entry:{full:'Lige nu kan vi ikke lukke flere ind i Builderen, alle pladser er optaget. Der er ikke noget galt med linket, og det er heller ikke brugt. Prøv igen senere, eller skriv til Hockey24.',
  withdrawn:'Linket er trukket tilbage eller afløst af et nyere. Det åbner ikke noget længere.',
  ended:'Tilbuddet, som linket hører til, gælder ikke længere. Et nyt tilbud får sit eget link.',
  date:'Fristen for tilbuddet, som linket hører til, er udløbet. Et nyt tilbud får sit eget link.',
  done:'Der er allerede sagt ja til tilbuddet, som linket hører til. Linket skal ikke bruges mere.',
  expired:'Linket er udløbet. Den, der har oprettet designet, kan bede om et ja igen, så bliver der lavet et nyt link.'},
 forYou:(n,c)=>`${n}, her er tilbuddet til ${c}. Når I siger ja, bliver det til klubbens ordre.`,
 whyH:'Der kan ikke siges ja endnu:',
 why:{none:'Der er ikke noget tilbud på dette design.',done:'Der er allerede sagt ja til dette tilbud.',release:'Hockey24 har ikke frigivet tilbuddet endnu.',ended:'Tilbuddet gælder ikke længere: Designet er ændret, eller fristen er udløbet. Der skal laves et nyt tilbud.',
  price:'En pris har ændret sig, siden tilbuddet blev lavet. Der skal laves et nyt tilbud.',terms:'Vilkårene har ændret sig, siden tilbuddet blev lavet. Der skal laves et nyt tilbud.',
  shop:'Shoppen kan ikke læses lige nu. Uden dagens priser og lager kan ingen bestille.',empty:'Der er ikke noget tøj i designet endnu.',gone:'Et stykke tøj findes ikke længere i shoppen.',color:'En farve findes ikke længere i shoppen.',size:'En størrelse på listen findes ikke til dette tøj.',
  sizes:'Der mangler stadig størrelser på spillerlisten.',names:'Der mangler et navn på spillerlisten, som skal trykkes.',numbers:'Der mangler et rygnummer på spillerlisten.',double:'Et rygnummer er brugt to gange.',
  print:'Priserne på tryk mangler endnu. De kommer fra trykkeriet.',margin:'Hockey24 kan endnu ikke give et bindende tilbud på dette design.',soldout:'En størrelse er udsolgt lige nu.',
  font:'Skrifttypen er en pladsholder, indtil trykkeriet har oplyst sine skrifttyper.',logo:'Et logo er for lille til den valgte størrelse. Der skal bruges en bedre fil.',file:'Der mangler originalfilen til et logo. Uden den kan det ikke trykkes.',
  place:'Trykkeriet har endnu ikke bekræftet trykkenes plads og mål.',country:'Der kan endnu ikke bestilles fra Tyskland.',wording:'Teksterne om returnering, persondata og børns navne er stadig et udkast.',
  check:'Hockey24 ser lige på designet en gang til, før det kan bestilles. I hører fra os.',rights:'Bekræft for hvert logo, at klubben må bruge det.',
  pictures:'Der er ingen billeder af designet til dette tilbud. Uden dem kan ingen sige ja. Skriv til Hockey24.'},
 rightsH:'Rettigheder til logoerne',rightsS:'Bekræft for hvert logo for sig, at klubben må trykke det på sit tøj.',right:n=>`Klubben må trykke „${n}“ på sit tøj.`,crest:'klubmærket',
 iam:(n,c)=>`Jeg er ${n} og må bestille for ${c}.`,go:'Ja, vi bestiller bindende',going:'Et øjeblik …',fail:'Det gik ikke lige nu. Prøv igen om lidt.',
 binds:'Når I har sagt ja, ligger design, stykpriser og rabat fast. Spillerlisten kan I stadig ændre indtil det nævnte tidspunkt.',
 done:(n,d)=>`${n} sagde ja den ${d}. Dermed er der bestilt.`,closes:d=>`Spillerlisten kan ændres indtil den ${d}. Derefter ligger den fast, og Hockey24 giver ordren videre.`,closed:d=>`Spillerlisten har været lukket siden den ${d}.`,
 frozen:'Designet ligger fast. Ændrer I det nu, bliver det til en ny version, og den kræver et nyt tilbud og et nyt ja.',
 addH:'Tilføjelser til spillerlisten',add:(n,d)=>`Tilføjelse ${n} fra den ${d}`,addNone:'Ingen tilføjelser endnu.',newTotal:t=>`ny samlet pris ${t}`,listSave:'Gem den ændrede spillerliste som tilføjelse',same:'Listen er den samme som sidst.',
 listDue:'Den ændrede spillerliste er ikke taget med endnu. Brug knappen „Gem den ændrede spillerliste som tilføjelse“ herunder.',listDueHere:'Den ændrede spillerliste er ikke taget med endnu. Gå til „Se forslaget“, og brug knappen „Gem den ændrede spillerliste som tilføjelse“ dér.',listShut:'Spillerlisten er lukket. Denne ændring er ikke taget med.',
 chg:{plus:(n,z,g)=>`${n} × ${z} mere (${g})`,minus:(n,z,g)=>`${n} × ${z} færre (${g})`,names:n=>n===1?'1 navn ændret':`${n} navne ændret`,numbers:n=>n===1?'1 rygnummer ændret':`${n} rygnumre ændret`},
 back:'Tilbage til mit eget design',pics:'Sådan ser det ud',askedBy:'Der er bedt om et ja til denne version. Hockey24 giver linket videre til den, der må bestille for jer.',
 need:{fresh:'Opret en ny version med denne liste',more:(a,b)=>`Med denne liste koster ordren ${b} i stedet for ${a}. Flere penge kræver et nyt ja.`,step:'Med denne liste gælder en anden rabat. Det kræver et nyt ja.',soldout:x=>`Udsolgt i mellemtiden: ${x}. Det kræver et nyt ja.`,list:'Listen er ikke komplet endnu:',closed:'Listen er lukket. Skriv til Hockey24, hvis noget skal ændres.',stale:'En anden har ændret listen i mellemtiden. Hent siden igen.',size:'En størrelse på listen findes ikke til dette tøj.',empty:'Med denne liste får ingen noget. Det er ikke en tilføjelse, det kræver et nyt ja.'},
 mail:{approve:{s:(c,v)=>`Tilbud til ${c}, version ${v}: Vi mangler jeres ja`,b:(n,c,v,until,link)=>`Hej ${n}\n\nDer ligger et tilbud fra Hockey24 til ${c} (version ${v}, gælder til og med ${until}). I må bestille for klubben, og derfor får kun I dette link:\n\n${link}\n\nLinket kan bruges én gang. Her kan I se design, priser og vilkår og sige ja. Send det ikke videre.\n\nVenlig hilsen\nHockey24`},
  press:{s:c=>`${c}: En fra klubben beder om jeres ja`,b:(n,c,v)=>`Hej ${n}\n\nEn fra ${c} vil gerne bestille tilbuddet i version ${v} og har bedt om jeres ja. Linket har I allerede fået fra os.\n\nVenlig hilsen\nHockey24`},
  closed:{s:(c,v)=>`${c}: Spillerlisten til version ${v} er lukket`,b:(n,c,v,total,rows)=>`Hej ${n}\n\nSpillerlisten til ordren fra ${c} (version ${v}) er nu lukket. Sådan går den i trykken:\n\n${rows}\n\nSamlet pris: ${total}\n\nVenlig hilsen\nHockey24`}},
 adm:{h:'Ja: hvem må bestille, hvad skal ses på, hvad ville blive sendt',who:'Hvem må bestille for en klub',whoNone:'Ingen er skrevet ind endnu.',club:'Klub (nøgle)',name:'Navn',email:'Mailadresse',add:'Tilføj',remove:'Fjern',
  cases:'Skal ses på af et menneske',casesNone:'Intet at se på.',kind:{club:'Klub, vi ikke har i registeret',nobody:'Ingen må bestille for denne klub endnu',address:'Adressen står ikke på listen',crest:'En anden klubs mærke',word:'Ord, et menneske skal se på'},clear:'I orden',refuse:'Afvis',
  out:'Udbakke (intet af det er sendt)',outNone:'Ingenting endnu.',notSent:'ikke sendt',yeses:'Ordrer med ja',yesNone:'Intet ja endnu.',stuckH:'Spillerlister, der ikke kunne lukkes',stuckSay:'Fristen for de her lister er udløbet, men de kunne ikke lukkes. Der er ikke gemt noget, og der ligger ingen mail om det i udbakken. Vi prøver igen, hver gang siden her bliver åbnet.',stuckDue:d=>`fristen udløb den ${d}`,stuckRow:'Fristen er udløbet, men listen er ikke lukket endnu',stuckWhy:{garment:w=>`Ordren indeholder et stykke tøj, som vi ikke længere fører (${w})`,list:()=>'Mailen med den lukkede liste kunne ikke skrives',write:()=>'Databasen ville ikke gemme lukningen',busy:()=>'Der blev ved med at komme tilføjelser imens',fail:()=>'Vores server kunne ikke læse ordren lige nu'},bad:'Det gik ikke. Passer klub, navn og adresse?'}
};
