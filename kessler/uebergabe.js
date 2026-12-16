/* Übergabe Frau Kessler bei Ankunft auf Station (Station B → Simulation/Skills Lab).
   Gemeinsam genutzt von spiel.html (Ende Station B) und ergebnis.html (Handy/SimPlanck).
   verlauf: ruhig | schmerz | kreislauf | atmung · o.falschMit: trotz Befund gefahren · o.ueGefragt: true/false/undefined (unbekannt) */
(function (root) {
  function uebergabe(verlauf, o = {}) {
    const spaet = verlauf !== 'ruhig';                      // gestoppt oder zurückgefahren: Ankunft 16:10 Uhr
    const zurueck = !!o.falschMit && verlauf !== 'ruhig';
    const V = {
      ruhig: { werte: 'Blutdruck 118/74 · Puls 76 · Atemfrequenz 14 · Sättigung 97 % ohne Sauerstoff · wach · Schmerz 3 in Ruhe, 5 beim Husten',
        ereignis: ['Unauffälliger Verlauf im Aufwachraum'], massnahmen: ['14:45 Uhr Metamizol 1 g i. v.'],
        anordnung: ['Überwachung nach Stationsstandard'] },
      schmerz: { werte: 'Blutdruck 128/80 · Puls 86 · Atemfrequenz 14 · wach · Schmerz 3 in Ruhe (vorher 7)',
        ereignis: [zurueck ? 'Im Aufzug Schmerzkrise (8–9 von 10), zurück in den Aufwachraum' : 'Im Aufwachraum Schmerz 7 in Ruhe, krampfartig, zunehmend'],
        massnahmen: ['14:45 Uhr Metamizol 1 g i. v.', 'Bedarfsmittel (Opioid) im Aufwachraum, danach Schmerz, Atmung und Wachheit kontrolliert'],
        anordnung: ['Nach dem Opioid: Atmung und Wachheit beobachten'] },
      kreislauf: { werte: 'Blutdruck 110/68 · Puls 92 · wach · Vorlage fast trocken · Pflaster am Nabel durchgeblutet, ca. 5 cm, seit der Kontrolle nicht größer · Urin 40 ml dunkel seit 13:30 Uhr',
        ereignis: [zurueck ? 'Im Aufzug Kreislaufeinbruch (82/50), Notruf, zurück in den Aufwachraum' : 'Im Aufwachraum Blutdruck 94/56, Puls 112, Nachblutung am Nabel'],
        massnahmen: ['Anästhesistin und Operateur haben sie untersucht', 'Infusion schneller', 'Transport danach ärztlich freigegeben'],
        anordnung: ['Vitalzeichen, Verband und Vorlage alle 15 Minuten', 'Urinmenge stündlich', 'Wird der Fleck größer oder fällt der Druck: sofort ärztlich melden'] },
      atmung: { werte: 'Atemfrequenz 13 · Sättigung 96 % ohne Sauerstoff · wach · Blutdruck 112/70 · Puls 70',
        ereignis: [zurueck ? 'Im Aufzug Atemdepression (Sättigung 85 %), zurück in den Aufwachraum' : 'Im Aufwachraum sehr schläfrig, Atemfrequenz 8, Sättigung 90 %'],
        massnahmen: ['15:00 Uhr Piritramid 3 mg i. v.', 'Sauerstoff, 30 Minuten Überwachung, danach ärztlich freigegeben'],
        anordnung: ['Atmung und Wachheit eng beobachten', 'Kein weiteres starkes Schmerzmittel ohne Rücksprache'] } }[verlauf];
    if (!V) return null;
    const offen = [];
    if (!(o.falschMit && verlauf !== 'ruhig')) offen.push(o.ueGefragt === true ? 'Bedarfsmittel gegen Übelkeit: im Aufwachraum noch nicht gegeben, noch offen' : o.ueGefragt === false ? 'Unklar, was sie gegen Übelkeit bekommen hat (im Aufzug übel)' : 'Übelkeit: Was hat sie bekommen, was darf sie noch haben?');
    offen.push('Zusätzlich Schulter: Schmerz 2, ziehend (nach Bauchspiegelung häufig)', 'Wunsch: Ehemann anrufen. Zu Hause lebt ihre Mutter (81), heute schaut nur die Nachbarin nach ihr');
    return {
      zeit: spaet ? '16:10' : '15:40',
      S: `Frau Kessler, 44 Jahre, zurück aus dem Aufwachraum nach laparoskopischer Hysterektomie. Es ist ${spaet ? '16:10' : '15:40'} Uhr.`,
      B: V.ereignis.join(' · ') + '. Maßnahmen: ' + V.massnahmen.join(' · '),
      A: 'Letzte Werte: ' + V.werte,
      R: [...V.anordnung, 'Blasenkatheter bleibt laut Anordnung bis morgen früh', ...offen]
    };
  }
  root.KesslerUebergabe = uebergabe;
})(typeof window === 'undefined' ? globalThis : window);
