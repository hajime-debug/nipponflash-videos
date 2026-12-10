# mots minutés : alignement forcé du script connu sur la voix (torchaudio MMS_FA). mots.py voix.wav script.txt sortie.json
import sys,json,re,unicodedata,subprocess,wave,numpy as np,torch,torchaudio
from torchaudio.pipelines import MMS_FA as B
src,txt,out=sys.argv[1:4]
subprocess.run(['ffmpeg','-v','error','-y','-i',src,'-ar','16000','-ac','1','-sample_fmt','s16','/tmp/_m.wav'],check=True)
w=wave.open('/tmp/_m.wav');x=torch.tensor(np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768)[None]
words=[v for v in re.split(r'[ \n]+',re.sub(r' ([!?:;])',lambda m:'\u00a0'+m.group(1),re.sub(r'\[[^\]]*\]','',open(txt).read()))) if v]
norm=lambda s:re.sub(r"[^a-z']",'',unicodedata.normalize('NFD',s.lower().replace('’',"'").replace('œ','oe')).encode('ascii','ignore').decode())
keep=[(i,norm(v)) for i,v in enumerate(words) if norm(v).strip("'")]
m=B.get_model();tok=B.get_tokenizer();al=B.get_aligner()
with torch.inference_mode(): em,_=m(x)
spans=al(em[0],tok([v for _,v in keep]));r=x.shape[1]/em.shape[1]/16000
o=[]
for (i,_),s in zip(keep,spans): o.append({'w':words[i].replace(' ',' '),'a':round(s[0].start*r,3),'b':round(s[-1].end*r+.04,3)})
json.dump(o,open(out,'w'),ensure_ascii=False);print(len(o),'mots',o[-1]['b'],'s');print(' '.join(f"{y['w']}@{y['a']:.2f}" for y in o))
