# Erzeugt kessler/ergebnis-daten.js aus spiel.html und setzt ERG_ITEMS/ERG_SAETZE in spiel.html (Reihenfolge bleibt stabil, Neues wird angehängt)
import re, json, os, subprocess
D='/home/claude/simplanck-vr/kessler/'
s=open(D+'spiel.html').read()
lines=s.split('\n')
def fl(name): return next(i for i,l in enumerate(lines) if l.startswith('async function '+name+'('))
a0,b0,endA=min(fl('akte'),fl('a1')),fl('b0'),fl('ende')
items={'a':[], 'b':[]}; ber={}
for i,l in enumerate(lines):
    for seg in re.split(r"\bpkt\(", l)[1:]:
        d=1; q=None; j=0
        for j,ch in enumerate(seg):
            if q:
                if ch=='\\': continue
                if ch==q: q=None
            elif ch in "'`\"": q=ch
            elif ch=='(': d+=1
            elif ch==')':
                d-=1
                if d==0: break
        call=seg[:j]
        mb=re.match(r"'(\w+)',", call); mt=re.search(r"'([^']+)'\s*$", call)
        if not mb or not mt: continue
        b,t=mb.group(1),mt.group(1)
        if a0<=i<b0: st='a'
        elif b0<=i<endA: st='b'
        else: continue
        ber.setdefault(t,b)
        if t not in items[st]: items[st].append(t)
HYG=json.loads('{'+re.search(r"const HYG_TEXT = \{(.*?)\};",s).group(1).replace("'",'"').replace('m1:','"m1":').replace('m3:','"m3":').replace('m4:','"m4":').replace('m5:','"m5":')+'}')
for t in HYG.values():
    ber.setdefault(t,'sicherheit')
    for st in 'ab':
        if t not in items[st]: items[st].append(t)
# Abendsätze
_i=s.index('function abendSatz'); ab=s[_i:s.index('\n}\n',_i)]
saetze=re.findall(r"'([^']{25,})'",ab)
# bestehende Reihenfolge beibehalten
old=None
m=re.search(r"^const ERG_ITEMS = (.*);$",s,re.M)
if m:
    old=json.loads(m.group(1))
    FIX={'a':{'schwierig':'Beobachtung statt Bewertung'},'b':{'essen':'Zimmer für die Rückkehr vorbereitet','zahl':'Schmerz genau erfragt: Ort, Art, Stärke in Ruhe und Bewegung, Verlauf'}}
    for st in 'ab':
        old[st]=[FIX[st].get(t,t) for t in old[st]]
        items[st]=old[st]+[t for t in items[st] if t not in old[st]]
    olds=json.loads(re.search(r"^const ERG_SAETZE = (.*);$",s,re.M).group(1))
    saetze=olds+[x for x in saetze if x not in olds]
# Objekte per node auswerten
js=''
for name in ['BEREICHE','BESSER','MOMENTE']:
    i=s.index('const '+name+' =')
    # bis zum passenden Ende: erstes "\n};" bzw "];" nach i
    j=min([k for k in [s.find('};\n',i), s.find('}];\n',i)] if k>0])
    js+=s[i:j+3]+'\n'
js+='const MOODS='+re.search(r"const MOODS = (\[[^\]]*\])",s).group(1)+';const TF='+re.search(r"const TF = (\{[^}]*\})",s).group(1)+';\n'
js+='console.log(JSON.stringify({BEREICHE,BESSER,MOMENTE,MOODS,TF}))'
open('/tmp/erg_eval.js','w').write(js)
data=json.loads(subprocess.check_output(['node','/tmp/erg_eval.js']))
data['WOERTER']=json.load(open(D+'ergebnis_woerter.json'));data['ITEMS']=items; data['BER']=ber; data['SAETZE']=saetze
VL=re.search(r"const VL = \{",s)
data['VERLAEUFE']=re.findall(r"(\w+): \{ name: '([^']+)'", s[VL.start():VL.start()+20000])[:4] if VL else []
open(D+'ergebnis-daten.js','w').write('// automatisch erzeugt aus spiel.html (gen.py) – nicht von Hand ändern\nwindow.ERG = '+json.dumps(data,ensure_ascii=False)+';\n')
# in spiel.html einsetzen
blk="const ERG_ITEMS = "+json.dumps(items,ensure_ascii=False)+";\nconst ERG_SAETZE = "+json.dumps(saetze,ensure_ascii=False)+";\nconst ERG_WOERTER = "+json.dumps(data['WOERTER'],ensure_ascii=False)+";\n"
if m:
    s=re.sub(r"^const ERG_ITEMS = .*;\nconst ERG_SAETZE = .*;\n(const ERG_WOERTER = .*;\n)?", lambda _: blk, s, flags=re.M)
else:
    s=s.replace('const BEREICHE = [', blk+'const BEREICHE = [',1)
open(D+'spiel.html','w').write(s)
print({k:len(v) for k,v in items.items()}, len(saetze), data['VERLAEUFE'], data['MOODS'], data['TF'])
