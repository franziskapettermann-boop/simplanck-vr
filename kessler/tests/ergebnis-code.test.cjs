const assert=require('node:assert/strict');
global.window={};require('../ergebnis-daten.js');require('../ergebnis-code.js');
const E=window.ERG,C=window.KesslerCode;
let n=0;
for(const st of ['a','b']) for(let vari=0;vari<(st==='a'?E.MOODS.length:E.VERLAEUFE.length);vari++) for(let satz=0;satz<E.SAETZE.length;satz++) for(let a=0;a<256;a++){
 const amp=[0,1,2,3].map(i=>(a>>(i*2))&3),offen=[E.ITEMS[st][0],E.ITEMS[st].at(-1)];
 const code=C.encode(E,{st,vari,satz,amp,offen}),ids=code.split(' · ').map(w=>E.WOERTER.indexOf(w));
 const d=C.decode(E,ids);assert(d);assert.deepEqual([d.st,d.vari,d.satz,d.amp,d.offen],[st,vari,E.SAETZE[satz],amp,offen]);
 assert.equal(C.decode(E,ids.slice(0,3)),null);
 const broken=ids.slice();broken[3]^=1;assert.equal(C.decode(E,broken),null);n++;
}
console.log(n+' round-trip checks passed');
