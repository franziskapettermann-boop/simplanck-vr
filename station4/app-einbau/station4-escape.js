/* Vorbereitet, noch NICHT in SIMPlanck eingebaut.
   Escape Game „Station 4 · Nachtdienst“ (Hygiene) als Station unter Stationen › Sonstiges.
   Einbau: Ordner module/STATION4/ mit index.html und img/s0.webp … s7.webp anlegen, diese Datei im app.html nach escape193.js laden.
   Aufbau wie escape193.js (Dekubitus-Escape). Bilder mit KI erstellt. */
(function(){
 const ID='escape-station4';
 const CASE={id:ID,name:'Escape Game: Station 4 · Nachtdienst',title:'Hygiene: Personalhygiene, Händedesinfektion, Schutzkleidung, Flächendesinfektion, Tourenplanung',day:'',category:'Sonstiges',duration:45,image:'module/STATION4/img/s0.webp',
  desc:'Digitales Exit-Game als Teamstation ohne Lehrkraft: fünf Räume, Funksprüche, UV-Lampe, Zwischenfälle, Teamfrage für die Nachbesprechung.',status:'Neu · fachlich prüfen',station4:true};
 try{if(!HUB_DATA.cases.some(c=>c.id===ID))HUB_DATA.cases.push(CASE)}catch(e){console.error(e)}
 function page(){const t=typeof teacher==='function'&&teacher();
  return `<div class="esc193"><p class="sol117-crumb"><a href="#/${t?'catalog':'simtag'}">‹ ${t?'Stationen':'SimTag'}</a></p>
  ${t?`<details class="card esc193-teacher"><summary><strong>Für Lehrkräfte</strong> · Lösungen und Hinweise</summary><p>Teamstation ohne Lehrkraft, 45 Minuten, ein Gerät pro Team. Codes: Umkleide 8752 · Spiegelschrank HAUT · Waschraum 31524 · Lager 479318 · Arbeitsraum 3426 · Isolierzimmer 2975 · Ausgang HÄNDE. Zwischenfälle: Handschuhe ablegen und Hände desinfizieren (Antwort 2), Stichverletzung (Antwort 3), Mia hat recht (Antwort 1), Zimmer 5 (Antwort 2). Alltagsfragen: Bad (Antwort 2), Blutzuckermessgerät (1), Laken am Boden (3), Bettwäsche (3), Steckbecken im Krankenhaus (3), Verbandwagen (1). Ein Fehlversuch kostet 1 Minute, ein Tipp 2 Minuten. Am Ende kopieren die Lernenden ihr Ergebnis und die Teamfrage in ihr SoL-Dokument.</p><p>Fiktiver Fall, Bilder mit KI erstellt.</p></details>`:''}
  <iframe class="esc193-frame" title="Escape Game: Station 4 · Nachtdienst" src="module/STATION4/index.html?embed=1" loading="eager"></iframe></div>`}
 const R=window.render;
 window.render=render=function(...a){const o=R.apply(this,a);try{
  if(route()==='baustein/'+ID){const m=document.querySelector('main');if(m){m.innerHTML=page();document.body.dataset.r97='escape193'}}
 }catch(e){console.error(e)}return o};
 try{render()}catch(e){}
})();
