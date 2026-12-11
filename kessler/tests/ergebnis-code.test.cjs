// Prüft den Dreiwort-Code (Format für SimPlanck/Power App): Hin- und Rückweg, alte Codes, Reihenfolgefehler.
const assert = require('node:assert/strict');
global.window = {}; require('../ergebnis-daten.js'); require('../ergebnis-code.js');
const E = window.ERG, C = window.KesslerCode;
let n = 0, vertauscht = 0, erkannt = 0;
for (const st of ['a', 'b']) for (let vari = 0; vari < (st === 'a' ? E.MOODS.length : E.VERLAEUFE.length); vari++)
  for (let satz = 0; satz < E.SAETZE.length; satz++) for (let a = 0; a < 81; a++) {
    const amp = [27, 9, 3, 1].map(d => Math.floor(a / d) % 3 + 1), it = E.ITEMS[st], offen = [it[(a + satz) % it.length], it[it.length - 1 - (a % 5)]];
    const code = C.encode(E, { st, vari, satz, amp, offen }), ids = code.split(' · ').map(w => E.WOERTER.indexOf(w));
    assert.equal(ids.length, 3);
    const d = C.decode(E, ids); assert(d, code);
    assert.deepEqual([d.st, d.vari, d.satz, d.amp, d.offen], [st, vari, E.SAETZE[satz], amp, offen]);
    const sw = [ids[1], ids[0], ids[2]]; if (sw[0] !== sw[1]) { vertauscht++; if (!C.decode(E, sw)) erkannt++; }
    n++;
  }
// Codes aus Spielläufen vor der Überarbeitung (03.12.) müssen gültig bleiben
for (const w of ['Anorak · Linse · Tanne', 'Spaten · Linse · Ring', 'Hering · Nudel · Sack', 'Rettich · Auge · Ruder', 'Grotte · Drache · Bast', 'Dorf · Hut · Bank', 'Dorf · Busch · Tulpe'])
  assert(C.decode(E, w.split(' · ').map(x => E.WOERTER.indexOf(x))), w);
assert.equal(C.decode(E, [1, 2, 3, 4]), null);
console.log(n + ' Hin-und-Rückweg ok · alte Codes ok · vertauschte Wörter abgelehnt: ' + erkannt + ' von ' + vertauscht);
