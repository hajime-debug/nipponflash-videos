# Niveau de chaque mot d'une voix off, et gains sur les mots trop faibles (les temps ne bougent pas).
#   python niveaux.py voix.wav mots.json                        -> liste les mots à plus de 7 dB sous la médiane
#   python niveaux.py voix.wav mots.json sortie.wav 18-20:6.5 45-49:2.5   -> gain en dB, du mot n° 18 au n° 20...
# Les numéros sont ceux de la liste. Rester sous +7 dB ; rampes de 30 ms, puis légère compression.
import sys,json,wave,os,subprocess,tempfile,numpy as np
src,mots=sys.argv[1:3]; W=json.load(open(mots))
w=wave.open(src); sr=w.getframerate(); x=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(float)/32768
if w.getnchannels()==2: x=x.reshape(-1,2).mean(1)
def niv(q):
    s=x[int(q['a']*sr):int(q['b']*sr)]; return 20*np.log10(np.sqrt(np.mean(s**2))+1e-9) if len(s) else -90
L=[niv(q) for q in W]; m=float(np.median(L))
if len(sys.argv)<4:
    for i,(q,l) in enumerate(zip(W,L)):
        if l-m<-7: print(f"{i:4d}  {q['a']:6.2f} s  {l-m:6.1f} dB  {q['w']}")
    sys.exit()
for g in sys.argv[4:]:
    r,db=g.split(':'); a,b=(r.split('-')+[r])[:2]; db=float(db)
    p=max(0,int((W[int(a)]['a']-.02)*sr)); q=min(len(x),int((W[int(b)]['b']+.12)*sr)); f=int(.03*sr)
    e=np.full(q-p,10**(db/20)); e[:f]=np.linspace(1,e[f],f); e[-f:]=np.linspace(e[-f],1,f); x[p:q]*=e
t=tempfile.mktemp('.wav'); o=wave.open(t,'wb'); o.setnchannels(1); o.setsampwidth(2); o.setframerate(sr)
o.writeframes((np.clip(x,-1,1)*32767).astype(np.int16).tobytes()); o.close()
subprocess.run(['ffmpeg','-v','error','-y','-i',t,'-af','highpass=f=70,acompressor=threshold=0.05:ratio=2.2:attack=4:release=90:makeup=1.8','-ar',str(sr),'-ac','1',sys.argv[3]],check=True); os.remove(t)
print('ok',sys.argv[3])
