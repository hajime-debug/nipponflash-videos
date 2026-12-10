# Bibliothèque son : instruments, bruitages et mixage, tout en synthèse (numpy + scipy + ffmpeg). Importée par mix_*.py.
import sys,json,os,wave,unicodedata,re,subprocess
import numpy as np
from scipy import signal
SR=48000; rng=np.random.default_rng(3); ROOT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..')
def rd(p):
    subprocess.run(['ffmpeg','-v','error','-y','-i',p,'-ar',str(SR),'-ac','1','-sample_fmt','s16','/tmp/_in.wav'],check=True)
    w=wave.open('/tmp/_in.wav');return np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float64)/32768
def wr(p,x):
    w=wave.open(p,'wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((np.clip(x,-1,1)*32767).astype(np.int16).tobytes());w.close()
T=lambda d:np.arange(int(d*SR))/SR
def env(n,a,d): 
    t=np.arange(n)/SR; return np.minimum(1,t/max(a,1e-4))*np.exp(-t/d)
# ---------- instruments
def pluck(f,d=0.5,b=0.5):
    n=int(SR/f); buf=rng.standard_normal(n); buf=signal.lfilter([b,1-b],[1],buf); N=int(d*SR); y=np.zeros(N); 
    for i in range(N):
        y[i]=buf[i%n]; buf[i%n]=0.5*(buf[i%n]+buf[(i+1)%n])*0.994
    return y*env(N,0.002,d*0.55)*0.5
def pizz(f,d=0.28):
    t=T(d);y=sum(np.sin(2*np.pi*f*k*t)*a*np.exp(-t*(9+5*k)) for k,a in [(1,1),(2,.55),(3,.3),(4,.16),(5,.1)]);y[:int(.004*SR)]+=rng.standard_normal(int(.004*SR))*.25
    return y*np.minimum(1,t/0.003)*0.42
def basse(f,d=0.35):
    t=T(d);return (np.sin(2*np.pi*f*t)+.35*np.sin(4*np.pi*f*t)*np.exp(-t*9)+.12*np.sin(6*np.pi*f*t)*np.exp(-t*14))*np.exp(-t*5.5)*np.minimum(1,t/.004)*.6
def marimba(f,d=0.4):
    t=T(d);return (np.sin(2*np.pi*f*t)*np.exp(-t*9)+.28*np.sin(2*np.pi*3.93*f*t)*np.exp(-t*24)+.1*np.sin(2*np.pi*9.2*f*t)*np.exp(-t*50))*np.minimum(1,t/.002)*.5
def basson(f,d=0.22):
    t=T(d);y=signal.sawtooth(2*np.pi*f*t);b,a=signal.butter(2,[f*.9/(SR/2),min(.95,f*5/(SR/2))],'band');y=signal.lfilter(b,a,y);return y*np.minimum(1,t/.015)*np.minimum(1,(d-t)/.04)*.5
def balai(d=0.09,lo=3500,hi=9000,g=.16):
    t=T(d);b,a=signal.butter(2,[lo/(SR/2),hi/(SR/2)],'band');return signal.lfilter(b,a,rng.standard_normal(len(t)))*np.exp(-t*32)*g
def grosse(d=.18):
    t=T(d);return np.sin(2*np.pi*np.cumsum(50+75*np.exp(-t*32))/SR)*np.exp(-t*17)*.6
# ---------- bruitages
def souffle(d=.34,f0=400,f1=2600,g=.5):
    n=int(d*SR);x=rng.standard_normal(n);u=np.linspace(0,1,n);y=np.zeros(n);zi=None
    for i in range(0,n,256):
        fc=f0+(f1-f0)*np.sin(np.pi*u[i])**1.5;b,a=signal.butter(2,[fc*.6/(SR/2),min(.95,fc*1.5/(SR/2))],'band')
        if zi is None: zi=signal.lfilter_zi(b,a)*0
        y[i:i+256],zi=signal.lfilter(b,a,x[i:i+256],zi=zi)
    return y*np.sin(np.pi*u)**2*g
def bop(f=420,d=.13,up=2.1,g=.5):
    t=T(d);return np.sin(2*np.pi*np.cumsum(f*(1+(up-1)*(t/d)))/SR)*np.exp(-t*24)*np.minimum(1,t/.003)*g
def choc(g=.9,d=.4):
    t=T(d);b,a=signal.butter(2,1600/(SR/2));n=signal.lfilter(b,a,rng.standard_normal(len(t)))*np.exp(-t*38)
    return (np.sin(2*np.pi*np.cumsum(46+95*np.exp(-t*26))/SR)*np.exp(-t*9)+n*.6)*g*.8
def tampon():
    y=choc(.8,.35);t=T(.35);b,a=signal.butter(2,[700/(SR/2),3200/(SR/2)],'band');y[:]+=signal.lfilter(b,a,rng.standard_normal(len(t)))*np.exp(-t*55)*.7;return y
def claque():
    d=.5;t=T(d);y=sum(np.sin(2*np.pi*f*t+k)*np.exp(-t*dc)*a for k,(f,dc,a) in enumerate([(310,18,.5),(780,24,.4),(1430,30,.35),(2610,36,.25),(4100,44,.2)]));n=rng.standard_normal(len(t))*np.exp(-t*60)*.6;return (y+n+choc(.6,d))*.55
def cloche(f=1320,d=.9,g=.35):
    t=T(d);return sum(np.sin(2*np.pi*f*k*t)*a*np.exp(-t*dc) for k,a,dc in [(1,1,5),(2.01,.5,7),(2.99,.28,10),(4.2,.15,14)])*g*np.minimum(1,t/.002)
def etincelles(d=.8,g=.22):
    y=np.zeros(int((d+.5)*SR))
    for i in range(9):
        s=cloche(1800+rng.random()*2200,.4,g*.6);p=int(rng.random()*d*SR);y[p:p+len(s)]+=s[:len(y)-p]
    return y
def croc(g=.5):
    y=np.zeros(int(.32*SR))
    for i in range(10):
        n=int((.012+.02*rng.random())*SR);p=int(rng.random()*.26*SR);b,a=signal.butter(2,[1500/(SR/2),7000/(SR/2)],'band');s=signal.lfilter(b,a,rng.standard_normal(n))*np.hanning(n);y[p:p+n]+=s[:len(y)-p]*g
    return y
def wah(notes=((311,.28),(294,.28),(277,.28),(262,.9)),g=.4):
    out=[]
    for f,d in notes:
        t=T(d);vib=1+.018*np.sin(2*np.pi*6*t)*np.minimum(1,t/.15);y=signal.sawtooth(2*np.pi*np.cumsum(f*vib)/SR);z=np.zeros_like(y);zi=None
        for i in range(0,len(y),256):
            fc=500+1100*abs(np.sin(np.pi*(i/SR)/max(d,.3)*1.0));b,a=signal.butter(2,[fc*.5/(SR/2),fc*1.6/(SR/2)],'band')
            if zi is None: zi=signal.lfilter_zi(b,a)*0
            z[i:i+256],zi=signal.lfilter(b,a,y[i:i+256],zi=zi)
        out.append(z*np.minimum(1,t/.02)*np.minimum(1,(d-t)/.06)*g)
    return np.concatenate(out)
def grince(d=.8,g=.3):
    t=T(d);f=420+120*np.sin(2*np.pi*1.3*t)+80*rng.standard_normal(len(t)).cumsum()/np.sqrt(np.arange(1,len(t)+1))*.1;y=np.sign(np.sin(2*np.pi*np.cumsum(f)/SR))*(.5+.5*np.sin(2*np.pi*23*t));b,a=signal.butter(2,[500/(SR/2),2600/(SR/2)],'band');return signal.lfilter(b,a,y)*np.sin(np.pi*t/d)*g
def cles(g=.3):
    y=np.zeros(int(.6*SR))
    for i in range(6):
        s=cloche(2600+rng.random()*1800,.18,g);p=int((i*.085+rng.random()*.02)*SR);y[p:p+len(s)]+=s[:len(y)-p]
    return y
def tic(g=.3): return bop(1500,.04,.8,g)
def flash(): return np.concatenate([tic(.5),souffle(.22,2000,7000,.35)])
def foule(d=1.0,g=.25):
    n=int(d*SR);y=np.zeros(n);t=T(d)
    for k in range(9):
        f=150+rng.random()*260;v=signal.sawtooth(2*np.pi*np.cumsum(f*(1+.5*np.minimum(1,t/.25)))/SR);b,a=signal.butter(2,[(500+rng.random()*400)/(SR/2),(1400+rng.random()*700)/(SR/2)],'band');y+=signal.lfilter(b,a,v)
    return y*np.sin(np.pi*np.minimum(1,t/d))**1.2*g*.25
def gong(g=.5):
    t=T(1.6);return sum(np.sin(2*np.pi*f*t+k)*np.exp(-t*dc)*a for k,(f,dc,a) in enumerate([(98,1.6,1),(147,2.2,.6),(233,3,.5),(311,4,.35),(466,5,.2)]))*g*.5
def scie(d=.6,g=.3):
    t=T(d);b,a=signal.butter(2,[1200/(SR/2),5200/(SR/2)],'band');return signal.lfilter(b,a,rng.standard_normal(len(t)))*(.3+.7*abs(np.sin(2*np.pi*3.4*t)))*g
def pas(g=.3): 
    t=T(.07);return np.sin(2*np.pi*np.cumsum(120+200*np.exp(-t*70))/SR)*np.exp(-t*50)*g
def sirene(d=.8,g=.2):
    t=T(d);f=650+250*np.sin(2*np.pi*2.4*t);y=np.sin(2*np.pi*np.cumsum(f)/SR)+.3*np.sin(4*np.pi*np.cumsum(f)/SR);return y*np.minimum(1,t/.03)*np.minimum(1,(d-t)/.1)*g

def roulis(d=1.0,g=.3):
    n=int(d*SR);t=T(d);b,a=signal.butter(2,[180/(SR/2),900/(SR/2)],'band');y=signal.lfilter(b,a,rng.standard_normal(n))*(.55+.45*np.sin(2*np.pi*13*t))*.5
    p=0
    while p<d-.05:
        k=int(p*SR);c=int(.02*SR);y[k:k+c]+=rng.standard_normal(c)*np.exp(-np.arange(c)/(.004*SR))*.45;p+=.17+.02*rng.random()
    return y*np.minimum(1,t/.06)*np.minimum(1,(d-t)/.08)*g
def queue(x,d=.3): x=x.copy(); n=int(d*SR); x[-n:]*=np.linspace(1,0,n)**1.5; return x
def goutte(g=.5): return bop(700,.12,2.6,g)
def pop(f=1000,g=.6): return bop(f,.1,1.7,g)
def sifflet(notes=((1568,.18),(1760,.18),(1976,.3)),g=.35):
    out=[]
    for f,d in notes:
        t=T(d);v=f*(1+.012*np.sin(2*np.pi*7*t));y=np.sin(2*np.pi*np.cumsum(v)/SR)+.05*rng.standard_normal(len(t));out.append(y*np.minimum(1,t/.02)*np.minimum(1,(d-t)/.03)*g)
    return np.concatenate(out)
def pousse(g=.9):
    y=souffle(.22,700,3200,.8);z=choc(g,.3);o=np.zeros(int(.5*SR));o[:len(y)]+=y;k=int(.14*SR);o[k:k+len(z)]+=z[:len(o)-k];return o
def ralenti(x,t0,t1,fin=.38):
    a=int(t0*SR);b=int(t1*SR);n=b-a;v=np.linspace(1,fin,n);pos=a+np.cumsum(v);x[a:b]=np.interp(pos,np.arange(len(x)),x)*np.linspace(1,.75,n)
def bande(d=1.1,f0=(523.2,659.2,784.0)):
    t=T(d);v=1-.72*(t/d)**1.4;w=1+.006*np.sin(2*np.pi*5*t);return sum(np.sin(2*np.pi*np.cumsum(f*v*w)/SR)+.3*np.sin(4*np.pi*np.cumsum(f*v*w)/SR) for f in f0)*np.minimum(1,t/.02)*np.minimum(1,(d-t)/.15)*.22
def coupe(x,t0,t1,f=.03,g=0.0):
    a=int(t0*SR);b=min(len(x),int(t1*SR));k=int(f*SR);e=np.full(b-a,g);e[:k]=np.linspace(1,g,k);e[-k:]=np.linspace(g,1,k) if b<len(x) else g;x[a:b]*=e


# ---------- mixage d'un short
class Short:
    def __init__(self,dossier,mots,duree):
        self.d=dossier; self.N=int(duree*SR); self.words=json.load(open(mots))
        self.voix=rd(f'{ROOT}/public/{dossier}/voix.wav'); self.mus=np.zeros(self.N+SR*3); self.sfx=np.zeros(self.N+SR*3); self.n=0
    norm=staticmethod(lambda s:re.sub(r"[^a-z0-9' ]",'',unicodedata.normalize('NFD',s.lower()).encode('ascii','ignore').decode()))
    def say(self,q,n=1):
        """temps (s) de la n-ième fois où la voix dit q"""
        q=self.norm(q).split();k=0
        for i in range(len(self.words)-len(q)+1):
            if all(x in self.norm(self.words[i+j]['w']) for j,x in enumerate(q)):
                k+=1
                if k==n: return self.words[i]['a']
        raise SystemExit('introuvable : '+' '.join(q))
    def put(self,b,t,x,g=1.0):
        p=int(max(0,t)*SR)
        if p<len(b): b[p:p+len(x)]+=x[:max(0,len(b)-p)]*g
    def bruit(self,t,x,g=1.0): self.put(self.sfx,t,x,g); self.n+=1
    def musique(self,fichier): x=rd(fichier); self.mus[:min(len(x),len(self.mus))]=x[:len(self.mus)]
    def coupe_musique(self,t0,t1): coupe(self.mus,t0,t1)
    def ralentit_musique(self,t0,t1): ralenti(self.mus,t0,t1)
    def mixe(self,mus_db=-12,bruits=0.36,aigus=0.3):
        rms=lambda v:np.sqrt(np.mean(v[np.abs(v)>1e-3]**2)+1e-12); N=self.N
        v=np.zeros(N); v[:min(N,len(self.voix))]=self.voix[:N]; v*=0.135/rms(v)
        b,a=signal.butter(2,75/(SR/2),'high'); v=signal.lfilter(b,a,v)
        mu=self.mus[:N]
        if aigus: hb,ha=signal.butter(2,2500/(SR/2),'high'); mu=mu+aigus*signal.lfilter(hb,ha,mu)
        if np.abs(mu).max()>0: mu=mu*(0.135*10**(mus_db/20)/rms(mu))
        e=np.abs(v); k=int(.12*SR); e=np.convolve(e,np.ones(k)/k,'same'); mu=mu*(1-0.38*np.clip(e/0.06,0,1))
        fo=int(.5*SR); mu[-fo:]*=np.linspace(1,0,fo)
        fx=self.sfx[:N]*bruits; fx[-int(.2*SR):]*=np.linspace(1,0,int(.2*SR))
        mx=v+mu+fx; mx=np.tanh(mx*1.15)/1.15
        wr('/tmp/_pre.wav',np.stack([mx,mx],1)); out=f'{ROOT}/public/{self.d}/mix.wav'
        def lufs(flt=''):
            r=subprocess.run(['ffmpeg','-hide_banner','-i','/tmp/_pre.wav','-af',flt+'ebur128=peak=true','-f','null','-'],capture_output=True,text=True).stderr
            return float(re.findall(r'I:\s+(-?[\d.]+) LUFS',r)[-1])
        g=-14-lufs()
        for _ in range(3):  # gain fixe puis limiteur : les silences et les chocs restent, rien ne pompe
            flt=f'volume={g:.2f}dB,aresample=192000,alimiter=limit=0.84:attack=2:release=60:level=disabled,aresample=48000,'; g+=-14-lufs(flt)
        subprocess.run(['ffmpeg','-v','error','-y','-i','/tmp/_pre.wav','-af',flt.rstrip(','),'-ar','48000',out],check=True)
        print('mix',out,self.n,'bruitages')
m=lambda n:440*2**((n-69)/12)  # note MIDI -> Hz
