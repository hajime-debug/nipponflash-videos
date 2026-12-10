# Mesure l'accent québécois d'une voix de synthèse : souffle après d/t devant i/u, en ms.
# Faire lire à chaque voix, exactement :
#   Tu as dit mardi que la petite étudiante dînait du lundi au samedi dans une rue typique d'habitude.
# puis lancer ce script dans le dossier des prises (.wav ou .mp3). Repères mesurés le 25/11/2026 :
# voix de référence québécoise 29 ms, Kevin 38, Andre 35, voix françaises 0 à 6. La mesure trie, l'oreille décide.
import sys,glob,subprocess,wave,unicodedata,re,numpy as np,torch
from torchaudio.pipelines import MMS_FA as B
from scipy import signal
m=B.get_model();tok=B.get_tokenizer();al=B.get_aligner()
txt="Tu as dit mardi que la petite étudiante dînait du lundi au samedi dans une rue typique d'habitude"
W=[re.sub(r"[^a-z']",'',unicodedata.normalize('NFD',w.lower()).encode('ascii','ignore').decode()) for w in txt.split()]
T=[('tu',0),('petite',2),('etudiante',1),('typique',0),("d'habitude",7)]
D=[('dit',0),('mardi',3),('etudiante',3),('dinait',0),('du',0),('lundi',3),('samedi',4)]
res=[]
for f in sorted(glob.glob('*.wav')+glob.glob('*.mp3')):
    subprocess.run(['ffmpeg','-v','error','-y','-i',f,'-ar','16000','-ac','1','-sample_fmt','s16','/tmp/_a.wav'],check=True)
    w=wave.open('/tmp/_a.wav');x=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768
    with torch.inference_mode(): em,_=m(torch.tensor(x)[None])
    sp=al(em[0],tok(W)); r=len(x)/em.shape[1]/16000
    def mes(wd,k):
        s=sp[W.index(wd)]; a=s[k].start*r-.01; b=s[k+1].end*r+.06
        seg=x[int(max(0,a)*16000):int(b*16000)]
        fr,t,Z=signal.stft(seg,16000,nperseg=200,noverlap=168); P=np.abs(Z)**2
        hi=P[(fr>3200)].sum(0); lo=P[(fr>100)&(fr<1000)].sum(0); tot=hi+lo
        rat=10*np.log10((hi+1e-10)/(lo+1e-10)); ok=tot>0.003*tot.max()
        return ((rat>0)&ok).sum()*2, np.max(rat[ok]) if ok.any() else -40
    t=[mes(*q) for q in T]; d=[mes(*q) for q in D]
    res.append((np.mean([q[0] for q in d]),f,np.mean([q[0] for q in t]),np.mean([q[1] for q in d]),[q[0] for q in d],[q[0] for q in t]))
for q in sorted(res): print(f'{q[1]:20s} d+i/u {q[0]:5.1f} ms ({q[3]:5.1f} dB) {q[4]}   t+i/u {q[2]:5.1f} ms {q[5]}')
