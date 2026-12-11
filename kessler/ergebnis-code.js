/* V2: four spoken words, shared by game, phone and class view. */
(function(root) {
  const N=512, VERSION=2;
  const checksum=bits=>{let c=0x5a; for(const b of bits) c=((c<<1)^((c>>7)^Number(b)?0x1d:0))&255; return c;};
  const bin=(n,w)=>n.toString(2).padStart(w,'0');
  function encode(E,{st,vari,satz,amp,offen}) {
    const ids=offen.slice(0,2).map(t=>E.ITEMS[st].indexOf(t)+1);
    const bits=bin(VERSION,2)+(st==='b'?'1':'0')+bin(vari,2)+bin(satz,3)+amp.map(a=>bin(a,2)).join('')+bin(ids[0]||0,6)+bin(ids[1]||0,6);
    const full=bits+bin(checksum(bits),8);
    return Array.from({length:4},(_,i)=>E.WOERTER[parseInt(full.slice(i*9,i*9+9),2)]).join(' · ');
  }
  function decode(E,nr) {
    if(nr.length!==4||nr.some(n=>!Number.isInteger(n)||n<0||n>=N)) return null;
    const b=nr.map(n=>bin(n,9)).join(''), num=(a,z)=>parseInt(b.slice(a,z),2);
    if(num(0,2)!==VERSION||checksum(b.slice(0,28))!==num(28,36)) return null;
    const st=b[2]==='1'?'b':'a', vari=num(3,5), satz=num(5,8), ids=[num(16,22),num(22,28)];
    if(vari >= (st==='a'?E.MOODS.length:E.VERLAEUFE.length)||satz>=E.SAETZE.length||ids.some(i=>i>E.ITEMS[st].length)) return null;
    return {st,vari,satz:E.SAETZE[satz],amp:[0,1,2,3].map(i=>num(8+i*2,10+i*2)),offen:ids.filter(Boolean).map(i=>E.ITEMS[st][i-1]),code:nr.map(i=>E.WOERTER[i]).join(' · '),url:nr.map(i=>E.WOERTER[i]).join('-')};
  }
  root.KesslerCode={encode,decode};
})(typeof window==='undefined'?globalThis:window);
