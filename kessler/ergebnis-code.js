/* Ergebnis-Code Frau Kessler: drei Wörter (je 9 Bit = 27 Bit), gemeinsam genutzt von Spiel, Handy-Seite und Klassenüberblick.
   Format NICHT ändern – SimPlanck (Vorschau und Power App) liest genau diese drei Wörter.
   Bits: Station 1 · Verlauf/Tagesform 2 · Abendsatz 3 · Ampel je Lernziel 7 (Dreiersystem, gut/teilweise/ausbaufähig)
         · wichtigster offener Punkt 6 · zweiter offener Punkt 6 · Prüfbits 2 (Summe der Positionen der 1-Bits mod 4). */
(function (root) {
  const bin = (n, w) => n.toString(2).padStart(w, '0');
  const pruef = bits => { let p = 0; for (let i = 0; i < bits.length; i++) if (bits[i] === '1') p += i + 1; return p % 4; };
  // amp: je Lernziel 1 = gut, 2 = teilweise, 3 = ausbaufähig (0 = nicht bewertet, wird als „gut“ übertragen)
  function encode(E, { st, vari, satz, amp, offen }) {
    const items = E.ITEMS[st], nr = t => (t && items.indexOf(t) >= 0 ? items.indexOf(t) + 1 : 0);
    let bits = (st === 'b' ? '1' : '0') + bin(vari, 2) + bin(satz, 3) +
      bin(amp.reduce((z, a) => z * 3 + Math.max(0, a - 1), 0), 7) + bin(nr(offen[0]), 6) + bin(nr(offen[1]), 6);
    bits += bin(pruef(bits), 2);
    return [0, 9, 18].map(k => E.WOERTER[parseInt(bits.slice(k, k + 9), 2)]).join(' · ');
  }
  // nr: drei Wortnummern (0–511). Ergebnis oder null.
  function decode(E, nr) {
    if (!Array.isArray(nr) || nr.length !== 3 || nr.some(n => !Number.isInteger(n) || n < 0 || n > 511)) return null;
    const bits = nr.map(k => bin(k, 9)).join('');
    if (pruef(bits.slice(0, 25)) !== parseInt(bits.slice(25, 27), 2)) return null;
    const st = bits[0] === '1' ? 'b' : 'a', items = E.ITEMS[st];
    const vari = parseInt(bits.slice(1, 3), 2), satz = parseInt(bits.slice(3, 6), 2);
    let z = parseInt(bits.slice(6, 13), 2); if (z > 80) return null;
    const amp = [0, 0, 0, 0]; for (let k = 3; k >= 0; k--) { amp[k] = z % 3 + 1; z = Math.floor(z / 3); }
    const offen = [parseInt(bits.slice(13, 19), 2), parseInt(bits.slice(19, 25), 2)].filter(x => x > 0 && x <= items.length).map(x => items[x - 1]);
    return { st, vari, satz: E.SAETZE[satz] || '', amp, offen, code: nr.map(k => E.WOERTER[k]).join(' · '), url: nr.map(k => E.WOERTER[k]).join('-') };
  }
  root.KesslerCode = { encode, decode, VERSION: 1, WOERTER: 3 };
})(typeof window === 'undefined' ? globalThis : window);
