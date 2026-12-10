# resserre les silences d'une voix (sans l'étirer) : serre.py entrée sortie.wav garde [t1:durée t2:durée ...] [--gain a-b:dB]
# garde = silence conservé partout ; t:durée = silence voulu pour la pause qui contient t (temps de la prise d'origine) ; --liste affiche les pauses
import sys,subprocess,re,numpy as np,wave
args=[a for a in sys.argv[1:] if not a.startswith('--')]; src,out,keep=args[0],args[1],float(args[2])
spec={float(a.split(':')[0]):float(a.split(':')[1]) for a in args[3:] if ':' in a and '-' not in a}
gains=[a[7:] for a in sys.argv if a.startswith('--gain=')]
subprocess.run(['ffmpeg','-v','error','-y','-i',src,'-ar','48000','-ac','1','-sample_fmt','s16','/tmp/_s.wav'],check=True)
w=wave.open('/tmp/_s.wav');sr=w.getframerate();x=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768
for g in gains:
    r,db=g.split(':');a,b=map(float,r.split('-'));i,j=int(a*sr),int(b*sr);x=x.copy();e=np.ones(j-i)*10**(float(db)/20);n=int(.02*sr);e[:n]=np.linspace(1,e[n],n);e[-n:]=np.linspace(e[-n],1,n);x[i:j]*=e
r=subprocess.run(['ffmpeg','-hide_banner','-i','/tmp/_s.wav','-af','silencedetect=noise=-40dB:d=0.12','-f','null','-'],capture_output=True,text=True).stderr
st=[max(0,float(v)) for v in re.findall(r'silence_start: ([-0-9.]+)',r)];en=[float(v) for v in re.findall(r'silence_end: ([0-9.]+)',r)]
D=len(x)/sr
if len(en)<len(st): en.append(D)
if '--liste' in sys.argv:
    print(' '.join(f'{a:.2f}-{b:.2f}' for a,b in zip(st,en)))
parts=[];p=0.0;f=int(.004*sr)
def seg(a,b,sil):
    y=x[int(a*sr):int(b*sr)].copy();n=min(f,len(y)//2)
    if n: y[:n]*=np.linspace(0,1,n);y[-n:]*=np.linspace(1,0,n)
    parts.append(y)
    if sil>0: parts.append(np.zeros(int(sil*sr),np.float32))
for a,b in zip(st,en):
    if a<=0.02: p=max(0,b-.04);continue
    if b>=D-.02: seg(p,a+.12,0);p=None;break
    want=next((v for t,v in spec.items() if a-.05<=t<=b+.05),None)
    k=want if want is not None else min(keep,b-a)
    if b-a<=k+.001: 
        if want is not None and want>b-a: seg(p,(a+b)/2,want-(b-a));p=(a+b)/2
        continue
    edge=min(.05,k*.45); seg(p,a+edge,k-2*edge); p=b-edge
if p is not None: seg(p,D,0)
y=np.concatenate(parts);y=np.concatenate([y,np.zeros(int(.05*sr),np.float32)])
w=wave.open(out,'wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(sr);w.writeframes((np.clip(y,-1,1)*32767).astype(np.int16).tobytes());w.close();print(out,round(D,2),'->',round(len(y)/sr,2))
