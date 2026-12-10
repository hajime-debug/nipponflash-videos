# Son d'un short : voix + musique + bruitages synthétisés, tout calé sur les mots. numpy + scipy seulement.
# usage : python3 son.py supermarche | prison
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

name=sys.argv[1]; key={'supermarche':'super','prison':'prison'}[name]
words=json.load(open(f'{ROOT}/src/shorts/{key}-words.json'))
norm=lambda s:re.sub(r"[^a-z0-9' ]",'',unicodedata.normalize('NFD',s.lower()).encode('ascii','ignore').decode())
def say(q,n=1):
    q=norm(q).split();k=0
    for i in range(len(words)-len(q)+1):
        if all(x in norm(words[i+j]['w']) for j,x in enumerate(q)):
            k+=1
            if k==n: return words[i]['a']
    raise SystemExit('introuvable '+q[0])
voix=rd(f'{ROOT}/public/{key}/voix.wav'); DUR={'super':39.6,'prison':40.0}[key]; N=int(DUR*SR)
mus=np.zeros(N+SR*3); sfx=np.zeros(N+SR*3)
def put(b,t,x,g=1.0):
    p=int(max(0,t)*SR)
    if p<len(b): b[p:p+len(x)]+=x[:max(0,len(b)-p)]*g
m=lambda n:440*2**((n-69)/12)
if key=='super':
    S={k:say(k) for k in ['piège','Papy venait','Et là','Il remplit',"Et c'est exactement",'En fait','Et les chips','Et son lait','La musique','Le caddie','Résultat','Sauf']}
    # ---- musique en code : marche malicieuse en la mineur, 118 à la noire
    bt=60/118; A=[57,60,64,69]; prog=[(45,[57,60,64]),(40,[56,59,64]),(45,[57,60,64]),(38,[57,62,65]),(45,[57,60,64]),(40,[56,59,62]),(41,[57,60,65]),(40,[56,59,64])]
    mel=[76,75,76,72,69,71,72,74,76,77,76,74,72,71,69,68]
    def bloc(t0,t1,mode,step=bt):
        t=t0;i=0
        while t<t1-0.02:
            root,ch=prog[(i//4)%8]; e=i%4
            if mode=='malin':
                put(mus,t,basse(m(root if e%2==0 else root+7),.32),.9)
                put(mus,t+step/2,pizz(m(ch[1]+12)),.5);put(mus,t+step/2,pizz(m(ch[2]+12)),.4)
                put(mus,t+step/2,balai(.05,5000,12000,.2),.9)
                if e in(1,3): put(mus,t,balai(),1.1)
                k=(i*2)%16; put(mus,t,marimba(m(mel[k])),.5); put(mus,t+step/2,marimba(m(mel[(k+1)%16])),.34)
                if e==0: put(mus,t,grosse(),.45)
            elif mode=='complot':
                put(mus,t,basson(m(root-0),step*.5),.75); put(mus,t+step/2,basson(m(root+1 if e==3 else root),step*.3),.4)
                if e==0: put(mus,t,grosse(.3),.8)
                put(mus,t+step*.5,pizz(m(ch[0]+12+ (1 if e%2 else 0)),.2),.35)
            elif mode=='lent':
                put(mus,t,marimba(m([72,76,79,76][e]),1.0),2.4);put(mus,t+step/2,marimba(m([67,72,76,72][e]),.9),1.35);put(mus,t,cloche(m([84,88,91,88][e]),.9,.16),1.6)
                if e%2==0: put(mus,t,basse(m([48,43][(i//2)%2]),.8),1.5)
            t+=step;i+=1
    bloc(0.05,S['piège']-.28,'malin');bloc(S['piège']+.0,S['Papy venait']-.1,'complot');bloc(S['Papy venait']-.05,S["Et c'est exactement"]-.1,'malin');bloc(S["Et c'est exactement"],S['En fait']-.05,'complot')
    bloc(S['En fait'],S['Et son lait']-.05,'malin');bloc(S['Et son lait'],S['La musique']-.1,'malin');bloc(S['La musique']-.05,say('donc il')-.06,'lent',bt*1.5);bloc(S['Le caddie']-.05,say('tout',2)-.02,'malin'); coupe(mus,say('donc il')-.04,S['Le caddie']-.06,.03); put(mus,say('donc il')-.03,bande(S['Le caddie']-say('donc il')-.06),0.95)
    E=[(0.25,souffle(.8,250,900,.35)),(say('fruits')-.37,souffle()),(say('fruits')-.02,pop(900)),(say('légumes')-.02,pop(1050)),(say('entrée')-.02,pop(1250)),(S['piège']-.42,souffle()),(S['piège']+.09,claque(),1.3),(S['piège']+.09,choc(1.0),.85),(S['piège']+.1,gong(),1.0),
       (say('lait')-.28,pop(1300)),(say('Et là')-.1,souffle()),(say('pommes')-.06,pop(950,.7)),(say('tomates')-.12,souffle(.26)),(say('tomates')-.02,pop(1150,.7)),(say('salades')-.12,souffle(.26)),(say('salades')-.02,pop(1350,.7))]
    E+=[(S['Il remplit']-.1+i*.105+.3,pop(900+120*(i%4),.5)) for i in range(12)]
    E+=[(say('sain')-.1,etincelles(.7)),(say('fier')-.12,cloche(1568,1.0,.3)),(say('fier')-.08,etincelles(.5),.6),(S["Et c'est exactement"]-.16,souffle(.26),.5),(S["Et c'est exactement"]+.13,gong(),.45),(say('attendaient')-.2,wah(((147,.16),(147,.16),(139,.5)),.3)),
        (S['En fait']-.1,souffle(.25)),(say('cerveau')-.08,bop(240,.22,3.2,.6)),(say('permission')-.08,souffle(.2,1500,5000,.3)),(say('permission'),cloche(1046,.6,.22)),(say('brocolis')-.06,pop(1000,.7)),(say('donc')-.03,tic(.4)),(say('paquet')-.1,croc()),(say('mérité')-.02,tampon(),1.1),
        (S['Et les chips']-.22,souffle(.4)),(say('chips',2)+.32,croc(.6)),(say('juste après')+.0,croc(.4))]
    E+=[(say('juste après')+.12+i*.15+.3,croc(.35)) for i in range(5)]
    E+=[(S['Et son lait']-.15,souffle(.9,300,1400,.4),.34),(say('tout au')-.02,bop(1300,.25,.4,.6)),(say('Alors il')-.12,souffle(.3)),(say('gâteaux')-.05,cloche(1760,.5,.18)),(say('il traverse',2)-.16,souffle(.25),.7),(S['La musique']-.2,souffle(.3),.6),(S['Le caddie']-.2,souffle(.25),.6),(say('immense')-.06,bop(140,.35,2.6,.7)),(say('immense')+.02,choc(.8)),(say('vide')-.6,souffle(.35)),
        (S['Résultat']-.12,souffle(.28)),(say('Il repart')-.1,souffle(.3))]
    E+=[(say('Il repart')+.05+i*.055,pop(700+i*70,.22)) for i in range(13)]
    E+=[(say('tout',2)+.24,queue(choc(1.0,.28),.12),1.2),(say('tout',2)+.24,queue(cloche(1046,.22,.3),.1)),(words[-1]['b']+.06,queue(wah(((233,.26),(220,.26),(208,.82)),.9),.3),1.45),(words[-1]['b']+1.0,goutte(),1.0)]
    E+=[(S['Papy venait']+.1,roulis(1.3,.45)),(S['Et les chips']-.15,roulis(2.4,.42)),(say('Alors il')+.06,roulis(S['La musique']-say('Alors il')-.15,.45)),(S['Le caddie'],roulis(.8,.4)),(S['Il remplit']-.1,roulis(.35,.4)),(say('attendaient')-.04,bop(260,.11,.55,.7))]
    E+=[(say('Alors il')+.1+i*.36,pas(.5)) for i in range(int((S['La musique']-say('Alors il')-.2)/.36))]+[(say('donc il')-.1+i*.6,pas(.5)) for i in range(2)]
    E+=[(say('gâteaux')+.06,pop(950,.7)),(say('gâteaux')+.25,pop(1100,.7)),(say('gâteaux')+.48,pop(1250,.7)),(say('le saucisson')+.2,pop(950,.7)),(say('le saucisson')+.5,pop(1150,.7))]
    for e in E: put(sfx,e[0],e[1],e[2] if len(e)>2 else 1)
    mg=0.34; GM=-11.0; GF=0.27
else:
    x=rd(f'{ROOT}/public/prison/musique.mp3'); mus[:min(len(x),len(mus))]=x[:len(mus)]; mg=None; GM=-13.0; GF=0.36
    if len(x)<N: mus[len(x):N]=x[int(8*SR):int(8*SR)+N-len(x)]
    s=say
    E=[(0.0,souffle(.5,250,1200,.4)),(0.7,pas(.5)),(1.2,pas(.5)),(1.8,souffle(.4)),(2.3,souffle(.5)),(s('La justice')-.22,souffle(.2),.4),(s('La justice')+.13,choc(.6),.8),(s('humain')-.06,bop(420,.16,2.2)),(s('humain'),cloche(1318,.7,.2)),(s('Alors Klaus')-.12,souffle()),(s('Alors Klaus')+.05,souffle(.18,2500,6000,.3)),
       (s("sauf qu'il")-.08,souffle(.25)),(s('piège')-.02,gong(),.9),(s('Casser')-.1,souffle()),(s('Casser'),scie(.65)),(s('Interdit'),tampon(),1.2),(s('Bousculer')-.12,souffle()),(s('Bousculer')+.25,pas()),(s('Bousculer')+.5,pas()),(s('gardien')+.24,pousse(1.0),1.2),(s('Interdit',2),tampon(),1.2),(s('Se faire')-.1,souffle()),(s('Se faire')+.1,bop(480)),
       (s("C'est le copain")-.1,souffle(.22)),(s('prison',2)-.02,claque(),1.2),(s('Donc')-.1,souffle(.22))]+[(s('Donc')+i*.11,tic(.28)) for i in range(11)]+[(s('Et un jour')-.1,souffle()),(s('Et un jour')-.08,sifflet(((1318,.14),(1568,.14),(1760,.2)),.16)),(s('Et un jour')+.5,cles(.2)),(s('oublie')+.15,grince(1.0),.65),(s('porte')-.08,cloche(1568,.6,.1)),(s('Il sort')-.3,souffle(.3),.5),(s('et là')-.36,sifflet(((1760,.12),(1976,.2)),.2))]
    E+=[(s('Il sort')+.1+i*.33,pas(.18)) for i in range(5)]
    E+=[(s('fige')-.02,choc(.9)),(s("L'uniforme")-.02,choc(1.0)),(s("L'uniforme"),gong(.4)),(s('Il appartient')-.04,bop(360,.14,2)),(s('délit')-.04,tampon(),1.2),(s('délit')+.34,sirene(.2,.2),.8),(s('En fait')-.14,souffle(.2),.5),(s('solution')+.0,cloche(1760,.8,.34)),(s('Tout nu')-.34,souffle(.2),.5),(s('Tout nu')+.39,choc(.6)),(s('Tout nu')+.2,bop(300,.3,3,.5),.8),
        (s('Rien cassé')-.04,bop(440)),(s('Rien cassé'),cloche(1318,.4,.18)),(s('Rien volé')-.04,bop(500)),(s('Rien volé'),cloche(1480,.4,.18)),(s('Personne')-.04,bop(560)),(s('Personne'),cloche(1661,.4,.18)),(s("L'évasion",2)-.1,souffle(.4)),(s("L'évasion",2),etincelles(.9,.25)),(s("L'évasion",2),cloche(1046,1.2,.25)),
        (s('Sauf que')-.12,souffle(.3)),(s('Sauf que')+.15,foule(1.5,.7)),(s('Sauf que')+.55,flash()),(s('monde')-.12,choc(.8)),(s('Alors il')-.06,souffle(.3)),(s('plante')-.03,bop(300,.14,2)),(s('plante')+.28,souffle(.35))]
    E+=[(s('plante')+.3+i*.12,pas(.4)) for i in range(8)]
    E+=[(s('Vol de')-.02,choc(.9)),(s('Retour')-.34,sirene(.7,.2),.63),(s('Retour')-.16,souffle(.25),.7),(s('prison',4)+.06,claque(),1.2),(s('prison',4)+.045,choc(1.0),.95),(words[-1]['b']+.06,wah(((233,.18),(220,.18),(208,.5)),.9),1.5)]
    for a0,b0 in ((s('délit'),s('En fait')-.05),(s('Vol de')-.05,s('Retour')-.05),(s('prison',4)-.02,40.0),(s('Il sort')-.02,s('Il appartient')-.05),(s('Sauf que')-.1,s('Sauf que')+.25)): coupe(mus,a0,b0)
    for e in E: put(sfx,e[0],e[1],e[2] if len(e)>2 else 1)
rms=lambda v:np.sqrt(np.mean(v[np.abs(v)>1e-3]**2)+1e-12)
v=np.zeros(N); v[:min(N,len(voix))]=voix[:N]; v*=0.135/rms(v)
b,a=signal.butter(2,75/(SR/2),'high'); v=signal.lfilter(b,a,v)
mu=mus[:N]
b,a=signal.butter(2,2500/(SR/2),'high'); mu=mu+(0.7 if key=='super' else 0.2)*signal.lfilter(b,a,mu); mu=mu*(0.135*10**(GM/20)/rms(mu))
e=np.abs(v); k=int(.12*SR); e=np.convolve(e,np.ones(k)/k,'same'); duck=1-0.38*np.clip(e/0.06,0,1); mu*=duck
fo=int(.5*SR); mu[-fo:]*=np.linspace(1,0,fo)
fx=sfx[:N]*GF; fx[-int(.2*SR):]*=np.linspace(1,0,int(.2*SR))
mx=v+mu+fx; mx=np.tanh(mx*1.15)/1.15
wr(f'/tmp/{key}_pre.wav',np.stack([mx,mx],1))
out=f'{ROOT}/public/{key}/mix.wav'
def lufs(p,flt=''):
    r=subprocess.run(['ffmpeg','-hide_banner','-i',p,'-af',flt+'ebur128=peak=true','-f','null','-'],capture_output=True,text=True).stderr
    return float(re.findall(r'I:\s+(-?[\d.]+) LUFS',r)[-1])
g=-14-lufs(f'/tmp/{key}_pre.wav')
for _ in range(3): # gain fixe puis limiteur : on garde les silences et les chocs, rien ne pompe
    flt=f'volume={g:.2f}dB,aresample=192000,alimiter=limit=0.84:attack=2:release=60:level=disabled,aresample=48000,'
    g+=-14-lufs(f'/tmp/{key}_pre.wav',flt)
subprocess.run(['ffmpeg','-v','error','-y','-i',f'/tmp/{key}_pre.wav','-af',flt.rstrip(','),'-ar','48000',out],check=True)
for n,x in (('musique-seule',mu),('bruitages-seuls',fx)): wr(f'{ROOT}/out/{key}-{n}.wav',np.stack([x,x],1))
print(name,'mix ok',len(E),'bruitages'); subprocess.run(['ffmpeg','-hide_banner','-i',out,'-af','ebur128=peak=true','-f','null','-'],stderr=open('/tmp/eb.txt','w')); print([l.strip() for l in open('/tmp/eb.txt') if re.search(r'^\s+(I|Peak|LRA):',l)])
